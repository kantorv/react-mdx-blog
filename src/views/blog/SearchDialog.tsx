import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { Link as RouterLink, useNavigate } from "react-router";
import { useTranslation } from "react-i18next";
import Box from "@mui/material/Box";
import InputAdornment from "@mui/material/InputAdornment";
import Link from "@mui/material/Link";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";

import { BaseDialog } from "../../design-system/components/dialogs";
import { asAppLanguage } from "../../i18n";
import { localizedTextOf, type LocalizedText } from "../../lib/localizedText";
import { InLanguage } from "../shared/InLanguage";
import { searchArticles, searchSeries, searchWords } from "./articleSearch";
import { BLOG_ARTICLES, blogFolderChain } from "./articles";
import { InWords } from "./InWords";
import { MarkedText } from "./MarkedText";
import { useSearchTexts } from "./useSearchTexts";

/** The articles listed; the page of all articles has the rest. */
const MAX_ARTICLES = 7;
const MAX_SERIES = 3;

/** One result: where it leads, its name, and a line on where it sits or why it was found. */
type Option = { key: string; to: string; title: LocalizedText; about: ReactNode };

/**
 * **The search from any page** — a dialog over it (the header's button,
 * Ctrl+K): the articles and series that hold the words as they are typed, an
 * article at the section that says them. A combobox: the focus stays in the
 * field, the arrows move through the results, Enter opens one.
 */
export default function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t, i18n } = useTranslation();
  const language = asAppLanguage(i18n.language);
  const navigate = useNavigate();
  const id = useId();
  const listRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const { texts, failed } = useSearchTexts(language, open);

  const words = searchWords(query);
  const hits = words.length === 0 ? [] : searchArticles(BLOG_ARTICLES, query, texts);
  const series = searchSeries(query).slice(0, MAX_SERIES);
  const articles = hits.slice(0, MAX_ARTICLES).map(({ article, section }): Option => {
    // Why it was found: the section that says the words, else its summary.
    const said = section === undefined ? localizedTextOf(article.summary, language) : { text: [section.heading, section.excerpt].filter(Boolean).join(" — "), language: section.language };
    return {
      key: article.path,
      to: `/blog/${article.path}${section?.id === undefined ? "" : `#${section.id}`}`,
      title: article.title,
      about: (
        <>
          {blogFolderChain(article.path).slice(-1).map((folder) => <InWords key={folder.path} of={folder.title} language={language} />)}
          {" · "}
          <InLanguage language={said.language}>
            <MarkedText text={said.text} words={words} />
          </InLanguage>
        </>
      ),
    };
  });
  const groups: { name: string; options: readonly Option[] }[] = [
    { name: t("blog.articlesHeading"), options: articles },
    { name: t("nav.groups.series"), options: series.map((one) => ({ key: one.path, to: `/blog/${one.path}`, title: one.title, about: t("nav.seriesParts", { count: one.articles.length }) })) },
  ].filter((group) => group.options.length > 0);
  const options = groups.flatMap((group) => group.options);
  const current = Math.min(active, options.length - 1);
  const optionId = (at: number) => `${id}-option-${at}`;

  const close = () => {
    onClose();
    setQuery("");
    setActive(0);
  };
  const move = (to: number) => {
    setActive(to);
    listRef.current?.querySelector(`#${CSS.escape(optionId(to))}`)?.scrollIntoView?.({ block: "nearest" });
  };
  const onKeyDown = (event: KeyboardEvent) => {
    // A word still being composed (an input method's) is not finished by its Enter.
    if (event.nativeEvent.isComposing || options.length === 0) return;
    if (event.key === "ArrowDown") move((current + 1) % options.length);
    else if (event.key === "ArrowUp") move((current - 1 + options.length) % options.length);
    else if (event.key === "Enter") {
      void navigate(options[current].to);
      close();
    } else return;
    event.preventDefault();
  };

  return (
    <BaseDialog
      open={open}
      onClose={close}
      title={t("blog.search.title")}
      closeLabel={t("blog.search.close")}
      width="sm"
      testId="site-search"
      // From the top, so the field stays where it is while the results come and go.
      dialogProps={{ sx: { "& .MuiDialog-container": { alignItems: "flex-start" } } }}
    >
      <TextField
        fullWidth
        // eslint-disable-next-line jsx-a11y/no-autofocus -- the dialog is its field
        autoFocus
        size="small"
        value={query}
        onChange={(event) => {
          setQuery(event.target.value);
          setActive(0);
        }}
        onKeyDown={onKeyDown}
        placeholder={t("blog.search.placeholder")}
        slotProps={{
          htmlInput: {
            role: "combobox",
            "aria-label": t("blog.lobby.search"),
            "aria-expanded": options.length > 0,
            "aria-controls": `${id}-list`,
            "aria-autocomplete": "list",
            "aria-activedescendant": options.length > 0 ? optionId(current) : undefined,
            autoComplete: "off",
            dir: "auto",
            "data-testid": "site-search-input",
          },
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <SearchRoundedIcon fontSize="small" />
              </InputAdornment>
            ),
          },
        }}
      />
      <Typography role="status" variant="body2" color="text.secondary" sx={{ mt: 1.5 }}>
        {words.length === 0 ? t("blog.search.hint") : options.length === 0 ? t("blog.lobby.noMatch") : t("blog.search.found", { count: hits.length })}
        {failed && words.length > 0 && ` ${t("blog.search.partial")}`}
      </Typography>
      <Box ref={listRef} id={`${id}-list`} role="listbox" aria-label={t("blog.search.results")} hidden={options.length === 0} sx={{ mt: 1 }}>
        {groups.map((group, at) => {
          const before = groups.slice(0, at).reduce((sum, one) => sum + one.options.length, 0);
          return (
            <Box key={group.name} role="group" aria-labelledby={`${id}-group-${at}`}>
              <Typography id={`${id}-group-${at}`} variant="overline" component="div" color="text.secondary" sx={{ lineHeight: 2 }}>
                {group.name}
              </Typography>
              {group.options.map((option, inGroup) => {
                const index = before + inGroup;
                const shown = localizedTextOf(option.title, language);
                return (
                  <Box
                    key={option.key}
                    id={optionId(index)}
                    role="option"
                    aria-selected={index === current}
                    component={RouterLink}
                    to={option.to}
                    tabIndex={-1}
                    onClick={close}
                    onMouseMove={() => index !== current && setActive(index)}
                    sx={{ display: "block", color: "text.primary", textDecoration: "none", borderRadius: 1, px: 1.5, py: 1, bgcolor: index === current ? "action.selected" : undefined }}
                  >
                    <Typography component="div" variant="body2" sx={{ fontWeight: 600 }}>
                      <InLanguage language={shown.language}>
                        <MarkedText text={shown.text} words={words} />
                      </InLanguage>
                    </Typography>
                    <Typography component="div" variant="caption" color="text.secondary" sx={{ display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden", lineHeight: 1.5 }}>
                      {option.about}
                    </Typography>
                  </Box>
                );
              })}
            </Box>
          );
        })}
      </Box>
      {hits.length > 0 && (
        <Link component={RouterLink} to={`/blog?${new URLSearchParams({ q: query })}`} onClick={close} variant="body2" sx={{ display: "inline-block", mt: 1.5 }} data-testid="site-search-all">
          {t("blog.search.seeAll")}
        </Link>
      )}
    </BaseDialog>
  );
}
