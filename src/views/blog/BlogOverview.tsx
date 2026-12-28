import type { ReactNode } from "react";
import { Link as RouterLink } from "react-router";
import { useTranslation } from "react-i18next";
import Box from "@mui/material/Box";
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";

import { useShellCompact } from "../main/shellCompact";
import { SearchField } from "../../design-system/components/forms";
import { asAppLanguage } from "../../i18n";
import { localizedText } from "../../lib/localizedText";
import { ArticleCards } from "./ArticleCards";
import { BLOG_ARTICLES, BLOG_SERIES, BLOG_SERIES_INDEX, blogArticlesInTreeOrder, blogFolderContents, type BlogArticleEntry } from "./articles";
import { articleMatches } from "./blogLobby";
import { useBlogSearch } from "./blogSearch";
import { InWords } from "./InWords";
import { SeriesList } from "./SeriesList";
import { SeriesPath } from "./SeriesPath";

/** The articles a topic shows on the Blog's own page — a row of them; its page has the rest. */
const MAX_PER_TOPIC = 4;
/** The series named after the first one; `/blog/series` has them all. */
const MAX_MORE_SERIES = 6;

const Part = ({ id, title, hint, children }: { id: string; title: string; hint?: string; children: ReactNode }) => (
  <Box component="section" aria-labelledby={id} sx={{ mt: 4 }}>
    <Typography id={id} variant="h5" component="h2" sx={{ fontWeight: 700 }}>
      {title}
    </Typography>
    {hint !== undefined && (
      <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
        {hint}
      </Typography>
    )}
    {children}
  </Box>
);

/** The series, on the Blog's own page: the first (by `order`) as a path for a new reader, the others by name after it. */
export function OverviewSeries() {
  const { t } = useTranslation();
  const [first, ...more] = BLOG_SERIES;
  if (first === undefined) return null;
  return (
    <>
      <Part id="blog-start" title={t("blog.overview.startTitle")} hint={t("blog.overview.startHint")}>
        <SeriesPath series={first} testId="blog-start-series" />
      </Part>
      {more.length > 0 && (
        <Part id="blog-more-series" title={t("blog.overview.moreSeries")}>
          <Box sx={{ mt: 1.5 }}>
            <SeriesList series={more.slice(0, MAX_MORE_SERIES)} testId="blog-index-series" />
          </Box>
          {more.length > MAX_MORE_SERIES && BLOG_SERIES_INDEX !== undefined && (
            <Link component={RouterLink} to={`/blog/${BLOG_SERIES_INDEX.path}`} sx={{ display: "inline-block", mt: 1.5 }}>
              {t("blog.overview.allSeries", { count: BLOG_SERIES.length })}
            </Link>
          )}
        </Part>
      )}
    </>
  );
}

/**
 * **The Blog's own page, as cards**: a search; the series to start with, a
 * numbered path; then the topics (the top folders), each with its first
 * articles — a row — and the way to the rest, so the page stays as long as the
 * number of topics, not of articles. On a narrow screen the cards are rows.
 * While a search is on, what it finds instead.
 */
export function BlogOverview() {
  const { t, i18n } = useTranslation();
  const language = asAppLanguage(i18n.language);
  const [query, search] = useBlogSearch();
  const found = query.trim() === "" ? undefined : BLOG_ARTICLES.filter((article) => articleMatches(article, query));
  const { folders, articles: loose } = blogFolderContents("");
  const compact = useShellCompact();
  // The hint says "every article" only while every article is there.
  const whole = folders.map((folder) => blogArticlesInTreeOrder(folder.path)).every((articles) => articles.length <= MAX_PER_TOPIC);

  const topic = (id: string, title: ReactNode, about: ReactNode, articles: readonly BlogArticleEntry[], more?: { to: string; name: string }) => (
    <Box key={id} component="section" aria-labelledby={`blog-topic-${id}`} data-testid={`blog-topic-${id}`} sx={{ mt: 3 }}>
      <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", columnGap: 1.5, borderTop: 2, borderColor: "text.primary", pt: 1, mb: 1.5 }}>
        <Typography id={`blog-topic-${id}`} variant="h6" component="h3" sx={{ fontWeight: 700 }}>
          {title}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {t("blog.articles", { count: articles.length })}
          {about}
        </Typography>
      </Box>
      <ArticleCards articles={more === undefined ? articles : articles.slice(0, MAX_PER_TOPIC)} view={compact ? "list" : "cards"} underTopic titleComponent="h4" testId={`blog-topic-${id}-articles`} />
      {more !== undefined && articles.length > MAX_PER_TOPIC && (
        <Link component={RouterLink} to={more.to} sx={{ display: "inline-block", mt: 1.5 }}>
          {t("blog.overview.allIn", { count: articles.length, topic: more.name })}
        </Link>
      )}
    </Box>
  );

  return (
    <>
      <Box sx={{ maxWidth: 420 }}>
        <SearchField label={t("blog.lobby.search")} value={query} clearLabel={t("blog.lobby.clear")} onChange={search} testId="blog-search" />
      </Box>
      {found !== undefined ? (
        <Box data-testid="blog-found" sx={{ mt: 3 }}>
          <Typography role="status" component="h2" variant="body1" sx={{ mb: 1.5 }}>
            {found.length === 0 ? t("blog.lobby.noMatch") : t("blog.overview.found", { count: found.length })}
          </Typography>
          <ArticleCards articles={found} view={compact ? "list" : "cards"} testId="blog-found-articles" />
        </Box>
      ) : (
        <>
          <OverviewSeries />
          <Part id="blog-topics" title={t("blog.overview.topicsTitle")} hint={t(whole ? "blog.overview.topicsHint" : "blog.overview.topicsHintCut")}>
            {folders.map((folder) =>
              topic(
                folder.path,
                <Link component={RouterLink} to={`/blog/${folder.path}`} color="inherit" underline="hover">
                  <InWords of={folder.title} language={language} />
                </Link>,
                folder.summary !== undefined && <> · <InWords of={folder.summary} language={language} /></>,
                blogArticlesInTreeOrder(folder.path),
                { to: `/blog/${folder.path}`, name: localizedText(folder.title, language) },
              ),
            )}
            {loose.length > 0 && topic("other", t("blog.overview.otherArticles"), null, loose)}
          </Part>
        </>
      )}
    </>
  );
}
