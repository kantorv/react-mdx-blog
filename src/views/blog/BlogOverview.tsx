import type { ReactNode } from "react";
import { Link as RouterLink, useSearchParams } from "react-router";
import { useTranslation } from "react-i18next";
import Box from "@mui/material/Box";
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";

import { SearchField } from "../../design-system/components/forms";
import { asAppLanguage } from "../../i18n";
import { localizedText } from "../../lib/localizedText";
import { ArticleCards } from "./ArticleCards";
import { BLOG_ARTICLES, BLOG_SERIES, blogArticlesInTreeOrder, blogFolderContents, type BlogArticleEntry } from "./articles";
import { articleMatches } from "./blogLobby";
import type { BlogView } from "./blogView";
import { InWords } from "./InWords";
import { SeriesCards } from "./SeriesCards";
import { SeriesPath } from "./SeriesPath";

/** The articles a topic shows on the Blog's own page; its page has the rest. */
const MAX_PER_TOPIC = 8;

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

/** The series, on the Blog's own page: the first (by `order`) as a path for a new reader, the others after it. */
export function OverviewSeries({ view }: { view: BlogView }) {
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
          <SeriesCards series={more} view={view} testId="blog-index-series" />
        </Part>
      )}
    </>
  );
}

/**
 * **The Blog's own page, as cards**: a search; the series to start with, a
 * numbered path; then every article once, under its topic (its top folder).
 * While a search is on, what it finds instead.
 */
export function BlogOverview() {
  const { t, i18n } = useTranslation();
  const language = asAppLanguage(i18n.language);
  const [params, setParams] = useSearchParams();
  const query = params.get("q") ?? "";
  const search = (value: string) =>
    setParams(
      (now) => {
        const next = new URLSearchParams(now);
        if (value === "") next.delete("q");
        else next.set("q", value);
        return next;
      },
      { replace: true },
    );
  const found = query.trim() === "" ? undefined : BLOG_ARTICLES.filter((article) => articleMatches(article, query));
  const { folders, articles: loose } = blogFolderContents("");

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
      <ArticleCards articles={articles.slice(0, MAX_PER_TOPIC)} underTopic titleComponent="h4" testId={`blog-topic-${id}-articles`} />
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
          <ArticleCards articles={found} testId="blog-found-articles" />
        </Box>
      ) : (
        <>
          <OverviewSeries view="cards" />
          <Part id="blog-topics" title={t("blog.overview.topicsTitle")} hint={t("blog.overview.topicsHint")}>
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
