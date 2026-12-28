import type { ReactNode } from "react";
import { Link as RouterLink } from "react-router";
import { useTranslation } from "react-i18next";
import Box from "@mui/material/Box";
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";
import CollectionsBookmarkRoundedIcon from "@mui/icons-material/CollectionsBookmarkRounded";

import { CardGrid, MediaCard } from "../../design-system/components/cards";
import { Breadcrumbs } from "../../design-system/components/navigation";
import { LabelChip } from "../../design-system/components/tables";
import { asAppLanguage } from "../../i18n";
import { localizedText } from "../../lib/localizedText";
import { useOwnPageHeading, usePageTitle } from "../main/pageTitle";
import ArticleBody from "./ArticleBody";
import { BLOG_SERIES, BLOG_SERIES_INDEX, type BlogFolder, type BlogSeries } from "./articles";
import { formatBlogDate } from "./blogDates";
import { blogPageMeta } from "./blogPageMeta";
import { blogImageUrl } from "./blogRouteMeta";
import { InWords } from "./InWords";

/** What the two pages share: the trail, the title, the summary, the introduction. */
function SeriesFrame({ of, kind, above, children }: { of: BlogFolder | BlogSeries; kind: "folder" | "series"; above?: BlogFolder; children: ReactNode }) {
  const { t, i18n } = useTranslation();
  const language = asAppLanguage(i18n.language);
  usePageTitle(blogPageMeta(of.path, language).title);
  useOwnPageHeading();
  const crumbs = [
    { id: "root", label: t("blog.title"), link: { component: RouterLink, to: "/blog" } },
    ...(above === undefined ? [] : [{ id: above.path, label: <InWords of={above.title} language={language} />, link: { component: RouterLink, to: `/blog/${above.path}` } }]),
  ];
  return (
    <Box data-testid={kind === "series" ? "blog-series" : "blog-series-index"}>
      <Breadcrumbs ariaLabel={t("blog.breadcrumbs")} crumbs={crumbs} current={<InWords of={of.title} language={language} />} testId="blog-series-crumbs" />
      <Typography variant="h4" component="h1" sx={{ fontWeight: 600, mt: 1 }}>
        <InWords of={of.title} language={language} />
      </Typography>
      {of.summary !== undefined && (
        <Typography color="text.secondary" sx={{ mt: 0.5 }}>
          <InWords of={of.summary} language={language} />
        </Typography>
      )}
      <Box sx={{ mt: 3 }}>
        <ArticleBody path={of.path} language={language} kind={kind} />
        {children}
      </Box>
    </Box>
  );
}

/** **A series' page**, `/blog/series/<name>`: its introduction, then its articles as a numbered list, in reading order. */
export function BlogSeriesPage({ series }: { series: BlogSeries }) {
  const { t, i18n } = useTranslation();
  const language = asAppLanguage(i18n.language);
  return (
    <SeriesFrame of={series} kind="series" above={BLOG_SERIES_INDEX}>
      <Box component="section" aria-labelledby="blog-series-parts">
        <Typography id="blog-series-parts" variant="overline" component="h2" color="text.secondary" sx={{ display: "block", mb: 1 }}>
          {t("blog.series.parts")}
        </Typography>
        <Box component="ol" data-testid="blog-series-parts" sx={{ m: 0, paddingInlineStart: 3.5, "& > li": { mb: 2, paddingInlineStart: 0.5 }, "& > li::marker": { fontWeight: 600 } }}>
          {series.articles.map((article) => (
            <li key={article.path}>
              <Link component={RouterLink} to={`/blog/${article.path}`} sx={{ fontWeight: 600 }}>
                <InWords of={article.title} language={language} />
              </Link>
              {article.draft && <> <LabelChip label={t("blog.draft")} tone="warning" testId={`blog-draft-${article.path}`} /></>}
              <Typography variant="body2" color="text.secondary"><InWords of={article.summary} language={language} /></Typography>
              {article.date !== undefined && (
                <Typography variant="caption" color="text.secondary">
                  <time dateTime={article.date}>{formatBlogDate(article.date, language)}</time>
                </Typography>
              )}
            </li>
          ))}
        </Box>
      </Box>
    </SeriesFrame>
  );
}

/** **Every series**, `/blog/series`: a card each, with its own picture, its summary and how many articles it has. */
export function BlogSeriesIndex({ folder }: { folder: BlogFolder }) {
  const { t, i18n } = useTranslation();
  const language = asAppLanguage(i18n.language);
  return (
    <SeriesFrame of={folder} kind="folder">
      <CardGrid size="comfortable" testId="blog-series-cards">
        {BLOG_SERIES.map((series) => {
          const src = series.image === undefined ? undefined : blogImageUrl(localizedText(series.image, language));
          return (
            <MediaCard
              key={series.path}
              title={<InWords of={series.title} language={language} />}
              titleComponent="h2"
              description={<InWords of={series.summary} language={language} />}
              image={src === undefined ? undefined : { src, alt: series.imageAlt === undefined ? "" : localizedText(series.imageAlt, language) }}
              icon={<CollectionsBookmarkRoundedIcon />}
              meta={t("blog.articles", { count: series.articles.length })}
              link={{ component: RouterLink, to: `/blog/${series.path}` }}
              testId={`blog-series-card-${series.path}`}
            />
          );
        })}
      </CardGrid>
    </SeriesFrame>
  );
}
