import type { ReactNode } from "react";
import { Link as RouterLink } from "react-router";
import { useTranslation } from "react-i18next";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

import { Breadcrumbs } from "../../design-system/components/navigation";
import { asAppLanguage } from "../../i18n";
import { localizedText } from "../../lib/localizedText";
import { useOwnPageHeading, usePageTitle } from "../main/pageTitle";
import ArticleBody from "./ArticleBody";
import { ArticleCards } from "./ArticleCards";
import { BLOG_SERIES, BLOG_SERIES_INDEX, type BlogFolder, type BlogSeries } from "./articles";
import { blogPageMeta } from "./blogPageMeta";
import { blogImageUrl } from "./blogRouteMeta";
import { useBlogView, type BlogView } from "./blogView";
import { BlogViewToggle } from "./BlogViewToggle";
import { InWords } from "./InWords";
import { SeriesCards } from "./SeriesCards";

type SeriesFrameProps = {
  of: BlogFolder | BlogSeries;
  kind: "folder" | "series";
  above?: BlogFolder;
  children: (view: BlogView) => ReactNode;
};

/** What the two pages share: the trail, the title beside the cover, the summary, the introduction, and the list or cards picked (`useBlogView`). */
function SeriesFrame({ of, kind, above, children }: SeriesFrameProps) {
  const { t, i18n } = useTranslation();
  const language = asAppLanguage(i18n.language);
  const [view, pickView] = useBlogView();
  usePageTitle(blogPageMeta(of.path, language).title);
  useOwnPageHeading();
  const crumbs = [
    { id: "root", label: t("blog.title"), link: { component: RouterLink, to: "/blog" } },
    ...(above === undefined ? [] : [{ id: above.path, label: <InWords of={above.title} language={language} />, link: { component: RouterLink, to: `/blog/${above.path}` } }]),
  ];
  const cover = of.image === undefined ? undefined : blogImageUrl(localizedText(of.image, language));
  return (
    <Box data-testid={kind === "series" ? "blog-series" : "blog-series-index"}>
      <Breadcrumbs ariaLabel={t("blog.breadcrumbs")} crumbs={crumbs} current={<InWords of={of.title} language={language} />} testId="blog-series-crumbs" />
      <Box sx={{ display: "flex", flexDirection: { xs: "column", sm: "row" }, gap: { xs: 2, sm: 3 }, mt: 1, mb: 3 }}>
        <Box sx={{ flexGrow: 1, minWidth: 0 }}>
          <Typography variant="h4" component="h1" sx={{ fontWeight: 600 }}>
            <InWords of={of.title} language={language} />
          </Typography>
          {of.summary !== undefined && (
            <Typography color="text.secondary" sx={{ mt: 0.5, mb: 2 }}>
              <InWords of={of.summary} language={language} />
            </Typography>
          )}
          <ArticleBody path={of.path} language={language} kind={kind} />
        </Box>
        {cover !== undefined && (
          <Box
            component="img"
            src={cover}
            alt={of.imageAlt === undefined ? "" : localizedText(of.imageAlt, language)}
            data-testid="blog-series-cover"
            sx={{ display: "block", flexShrink: 0, width: { xs: "100%", sm: 300 }, aspectRatio: "1.91 / 1", alignSelf: "flex-start", objectFit: "cover", border: 1, borderColor: "divider", borderRadius: 1 }}
          />
        )}
      </Box>
      <Box component="section" aria-labelledby="blog-series-holds">
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 2, mb: 1.5 }}>
          <Typography id="blog-series-holds" variant="overline" component="h2" color="text.secondary">
            {t(kind === "series" ? "blog.series.parts" : "blog.series.all")}
          </Typography>
          <BlogViewToggle value={view} onChange={pickView} />
        </Box>
        {children(view)}
      </Box>
    </Box>
  );
}

/** **A series' page**, `/blog/series/<name>`: its introduction and cover, then its articles in reading order, a list or cards, each with its own cover. */
export function BlogSeriesPage({ series }: { series: BlogSeries }) {
  return (
    <SeriesFrame of={series} kind="series" above={BLOG_SERIES_INDEX}>
      {(view) => <ArticleCards articles={series.articles} view={view} parts testId="blog-series-parts" />}
    </SeriesFrame>
  );
}

/** **Every series**, `/blog/series`, as a list or cards. */
export function BlogSeriesIndex({ folder }: { folder: BlogFolder }) {
  return (
    <SeriesFrame of={folder} kind="folder">
      {(view) => <SeriesCards series={BLOG_SERIES} view={view} testId="blog-series-cards" />}
    </SeriesFrame>
  );
}
