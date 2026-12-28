import { useState, type ReactNode } from "react";
import { Link as RouterLink } from "react-router";
import { useTranslation } from "react-i18next";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import Chip from "@mui/material/Chip";
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";

import { SearchField, SelectField } from "../../design-system/components/forms";
import { asAppLanguage } from "../../i18n";
import { TAGS_FOLDER } from "../../lib/articleFrontmatter";
import { localizedText } from "../../lib/localizedText";
import { useArticleFilters } from "./articleFilters";
import { searchArticles, searchWords, sortHits, type SearchSort } from "./articleSearch";
import { BLOG_ARTICLES, BLOG_TAGS, blogFolderContents } from "./articles";
import { SearchResult } from "./SearchResult";
import { useSearchTexts } from "./useSearchTexts";
import { useTypedQuery } from "./useTypedQuery";

/** The tags offered, the most used first; the rest are on the tags' page. */
const MAX_TAGS = 10;

/** The select's "any topic": a select shows nothing for an empty value. */
const ANY = "any";

const under = (path: string, folder: string) => folder === "" || path.startsWith(`${folder}/`);

/**
 * **A page's search** — the words (in titles, summaries, tags and the
 * articles' text) and the tags, each with how many articles picking it would
 * leave; while either narrows the page, what is found instead of `children`:
 * how many, sorted and by topic, each with the section that says the words.
 * `root` is the folder searched, `""` the whole Blog.
 */
export function ArticleSearch({ root, children }: { root: string; children: ReactNode }) {
  const { t, i18n } = useTranslation();
  const language = asAppLanguage(i18n.language);
  const { filters, setQuery, setTopic, setSort, toggleTag, clear } = useArticleFilters();
  const { tags, topic, sort } = filters;
  const [query, type] = useTypedQuery(filters.query, setQuery);
  const active = query.trim() !== "" || tags.length > 0 || topic !== "";
  // The text is fetched when the reader comes to the field, so it is there by the first word.
  const [approached, setApproached] = useState(false);
  const { texts, failed } = useSearchTexts(language, approached || query.trim() !== "");
  const words = searchWords(query);

  const here = searchArticles(BLOG_ARTICLES.filter((article) => under(article.path, root)), query, texts);
  const tagged = here.filter(({ article }) => tags.every((tag) => article.tags?.includes(tag)));
  const hits = sortHits(tagged.filter(({ article }) => under(article.path, topic)), sort, language);

  const offered = BLOG_TAGS.map(({ name, articles }) => ({
    name,
    total: articles.length,
    left: hits.filter(({ article }) => article.tags?.includes(name)).length,
    on: tags.includes(name),
  }))
    .filter((tag) => tag.on || tag.left > 0)
    .sort((a, b) => b.total - a.total || a.name.localeCompare(b.name));
  const topics = root === "" ? blogFolderContents("").folders.filter((folder) => folder.path === topic || tagged.some(({ article }) => under(article.path, folder.path))) : [];

  return (
    <>
      <Card variant="outlined" component="search" data-testid="blog-search-panel" onFocus={() => setApproached(true)} sx={{ display: "block", p: 2 }}>
        <SearchField label={t("blog.lobby.search")} value={query} clearLabel={t("blog.lobby.clear")} onChange={type} testId="blog-search" />
        {offered.length > 0 && (
          <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 1, mt: 1.5 }}>
            <Typography variant="body2" color="text.secondary" id="blog-search-tags">
              {t("blog.tags")}
            </Typography>
            <Box role="group" aria-labelledby="blog-search-tags" sx={{ display: "contents" }}>
              {offered.filter((tag, at) => tag.on || at < MAX_TAGS).map((tag) => (
                <Chip
                  key={tag.name}
                  clickable
                  size="small"
                  variant={tag.on ? "filled" : "outlined"}
                  color={tag.on ? "primary" : "default"}
                  aria-pressed={tag.on}
                  onClick={() => toggleTag(tag.name)}
                  label={<bdi>{`${tag.name} (${tag.left})`}</bdi>}
                  data-testid={`blog-search-tag-${tag.name}`}
                />
              ))}
            </Box>
            {offered.length > MAX_TAGS && (
              <Link component={RouterLink} to={`/blog/${TAGS_FOLDER}`} variant="body2">
                {t("blog.tagPages.all")}
              </Link>
            )}
          </Box>
        )}
      </Card>
      {!active ? (
        children
      ) : (
        <Box component="section" aria-labelledby="blog-found-heading" data-testid="blog-found" sx={{ mt: 3 }}>
          <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 1.5, mb: 2 }}>
            <Box role="status">
              <Typography id="blog-found-heading" variant="h6" component="h2" sx={{ fontWeight: 700 }}>
                {hits.length === 0 ? t("blog.lobby.noMatch") : t("blog.search.found", { count: hits.length })}
              </Typography>
            </Box>
            <Button size="small" onClick={clear} data-testid="blog-search-clear-all">
              {t("blog.search.clearAll")}
            </Button>
            <Box sx={{ flexGrow: 1 }} />
            <Box sx={{ display: "flex", gap: 1.5, width: { xs: "100%", sm: "auto" }, "& > *": { width: { sm: 180 }, flex: { xs: 1, sm: "none" }, minWidth: 0 } }}>
              {topics.length > 0 && (
                <Box>
                  <SelectField
                    label={t("blog.search.topic")}
                    value={topic === "" ? ANY : topic}
                    onChange={(value) => setTopic(value === ANY ? "" : value)}
                    options={[{ value: ANY, label: t("blog.search.anyTopic") }, ...topics.map((folder) => ({ value: folder.path, label: localizedText(folder.title, language) }))]}
                    testId="blog-search-topic"
                  />
                </Box>
              )}
              <Box>
                <SelectField
                  label={t("blog.search.sort")}
                  value={sort}
                  onChange={setSort}
                  options={(words.length > 0 ? (["best", "newest", "title"] as const) : (["newest", "title"] as const)).map((value: SearchSort) => ({ value, label: t(`blog.search.sorts.${value}`) }))}
                  testId="blog-search-sort"
                />
              </Box>
            </Box>
          </Box>
          {failed && words.length > 0 && (
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }} data-testid="blog-search-partial">
              {t("blog.search.partial")}
            </Typography>
          )}
          <Box component="ol" role="list" data-testid="blog-found-articles" sx={{ listStyle: "none", m: 0, p: 0, display: "grid", gap: 1.5 }}>
            {hits.map((hit) => (
              <li key={hit.article.path}>
                <SearchResult hit={hit} words={words} language={language} testId={`blog-found-${hit.article.path}`} />
              </li>
            ))}
          </Box>
        </Box>
      )}
    </>
  );
}
