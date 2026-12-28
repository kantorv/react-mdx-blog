import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link as RouterLink, useLocation } from "react-router";
import { useTranslation } from "react-i18next";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import EditNoteRoundedIcon from "@mui/icons-material/EditNoteRounded";
import FormatListBulletedRoundedIcon from "@mui/icons-material/FormatListBulletedRounded";

import { IconAction } from "../../design-system/components/toolbars";
import { DocumentSections } from "../../design-system/patterns/content";
import { asAppLanguage } from "../../i18n";
import { START_PAGE_PATH } from "../../lib/articleFrontmatter";
import { localizedTextOf } from "../../lib/localizedText";
import { MDX_EDITOR_ENABLED } from "../../mdxEditor/enabled";
import { useOwnPageHeading, usePageTitle } from "../main/pageTitle";
import { useShellCompact } from "../main/shellCompact";
import ArticleBody from "./ArticleBody";
import { ArticleHeader } from "./ArticleHeader";
import { ArticleNav } from "./ArticleNav";
import { ArticleTags } from "./ArticleTags";
import { SeriesLine } from "./articleSeries";
import { blogSeriesOf, type BlogArticleEntry } from "./articles";
import { folderSiblingsOf } from "./folderSiblings";
import { PageCover } from "./PageCover";
import { seriesPartsOf } from "./seriesParts";

/** The "On this page" drawer's id — its toggle's `aria-controls`. */
export const ARTICLE_SECTIONS_ID = "blog-article-sections";

/**
 * **An article's page** — what a Blog article (`BlogArticle`, at
 * `/blog/<path>`) and the site's start page (`StartMain`, at `/`) both are:
 * a row with the trail (the start page has none), the editor's Edit (under
 * `yarn mdx-editor`) and the Sections toggle; the header (the page's `h1`, a
 * Draft chip, its dates); then the MDX document beside its sections — the
 * design system's `DocumentSections`, a drawer at the inline end, open by
 * default on a wide window, with the folder's other articles under the
 * sections (`folderSiblingsOf`). In a series, a line under the title says
 * which part it is and the panel lists the series' parts instead
 * (`articleSeries.tsx`, `seriesParts.tsx`). Its own cover opens the document
 * (`PageCover`), and the articles before and after it close it (`ArticleNav`), then its tags.
 */
export default function ArticlePage({
  article,
  trail,
  pageTitle,
  testId = "blog-article",
}: {
  /** `undefined`: the address names no article — "not found", under the trail. */
  article: BlogArticleEntry | undefined;
  /** The breadcrumbs at the row's start; none on the start page. */
  trail?: ReactNode;
  /** The record part of the page's title (`usePageTitle`); none on the start page, whose screen names it. */
  pageTitle?: string;
  testId?: string;
}) {
  const { t, i18n } = useTranslation();
  const language = asAppLanguage(i18n.language);
  const title = article === undefined ? undefined : localizedTextOf(article.title, language);
  usePageTitle(pageTitle);
  useOwnPageHeading();
  const compact = useShellCompact();
  const bodyRef = useRef<HTMLDivElement>(null);
  /* The sections drawer: open by default on a wide window, shut under
     the shell's breakpoint — until the reader says otherwise. */
  const [openOverride, setOpenOverride] = useState<boolean | null>(null);
  const sectionsOpen = openOverride ?? !compact;
  const [sectionCount, setSectionCount] = useState(0);
  /* An address that names a section (`#images`, a search's) opens the article there: the headings get their anchors
     once the document is in, so the browser's own jump finds none. Once per visit to the address. */
  const { hash, key } = useLocation();
  const shownRef = useRef("");
  useEffect(() => {
    if (hash === "" || sectionCount === 0 || shownRef.current === key + hash) return;
    const heading = bodyRef.current?.querySelector<HTMLElement>(`#${CSS.escape(decodeURIComponent(hash.slice(1)))}`);
    if (heading === null || heading === undefined) return;
    shownRef.current = key + hash;
    heading.scrollIntoView?.({ block: "start" });
    heading.focus({ preventScroll: true });
  }, [hash, key, sectionCount]);
  const found = article === undefined ? undefined : blogSeriesOf(article.path);
  const inSeries = found === undefined ? undefined : { ...found, language };
  const related = inSeries !== undefined ? seriesPartsOf(inSeries, t("blog.series.of"), t("blog.series.allParts", { count: inSeries.series.articles.length })) : article === undefined ? undefined : folderSiblingsOf(article, language, (count) => t("blog.allArticles", { count }));
  return (
    <Box data-testid={testId}>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        <Box sx={{ flexGrow: 1, minWidth: 0 }}>{trail}</Box>
        {/* Only under `yarn mdx-editor`: this page's file — its translation's, in a language it has one in — in the editor. */}
        {MDX_EDITOR_ENABLED && article !== undefined && (
          <IconAction
            label={t("blog.editInEditor")}
            link={{
              component: RouterLink,
              to: `/dev/mdx-editor/edit?article=${encodeURIComponent(language !== "en" && article.languages.includes(language) ? `${article.path}.${language}` : article.path)}`,
            }}
            testId="blog-article-edit"
          >
            <EditNoteRoundedIcon fontSize="small" />
          </IconAction>
        )}
        {article !== undefined && (sectionCount > 0 || related !== undefined) && (
          <Button
            size="small"
            variant={sectionsOpen ? "contained" : "outlined"}
            startIcon={<FormatListBulletedRoundedIcon fontSize="small" />}
            aria-expanded={sectionsOpen}
            aria-controls={ARTICLE_SECTIONS_ID}
            onClick={() => setOpenOverride(!sectionsOpen)}
            data-testid="blog-sections-toggle"
            sx={{ flexShrink: 0 }}
          >
            {t("blog.sections")}
          </Button>
        )}
      </Box>
      <Box sx={{ mt: 1, mb: 2 }}>
        {article === undefined || title === undefined ? (
          <Typography variant="h4" component="h1" sx={{ fontWeight: 600 }}>
            {t("blog.missingTitle")}
          </Typography>
        ) : (
          <ArticleHeader title={title.text} titleLanguage={title.language} draft={article.draft} date={article.date} updated={article.updated} />
        )}
        {inSeries !== undefined && <SeriesLine {...inSeries} />}
      </Box>
      {article === undefined ? (
        <Typography color="text.secondary" data-testid="blog-article-missing">
          {t("blog.missingArticle")}
        </Typography>
      ) : (
        <Box sx={{ display: "flex", alignItems: "flex-start", gap: 2 }}>
          <Box sx={{ flexGrow: 1, minWidth: 0 }}>
            <PageCover of={article} language={language} testId="article-cover" sx={{ mb: 3 }} />
            <Box ref={bodyRef}>
              <ArticleBody path={article.path} language={language} />
            </Box>
            <ArticleNav article={article} language={language} />
            {/* The start page is none of the Blog's articles, so no tag's page lists it. */}
            {article.path !== START_PAGE_PATH && <ArticleTags tags={article.tags ?? []} />}
          </Box>
          <DocumentSections
            containerRef={bodyRef}
            documentKey={`${article.path}:${language}`}
            open={sectionsOpen}
            onOpenChange={setOpenOverride}
            onCountChange={setSectionCount}
            compact={compact}
            related={related}
            labels={{
              title: t("blog.onThisPage"),
              sections: t("blog.sections"),
              close: t("blog.closeSections"),
              expand: (name) => t("blog.expandSection", { name }),
              collapse: (name) => t("blog.collapseSection", { name }),
            }}
            testId={ARTICLE_SECTIONS_ID}
          />
        </Box>
      )}
    </Box>
  );
}
