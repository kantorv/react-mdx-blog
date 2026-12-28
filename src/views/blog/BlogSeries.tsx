import { useTranslation } from "react-i18next";

import { asAppLanguage } from "../../i18n";
import ArticleBody from "./ArticleBody";
import { ArticleCards } from "./ArticleCards";
import { BLOG_SERIES, BLOG_SERIES_INDEX, type BlogFolder, type BlogSeries } from "./articles";
import { useBlogView } from "./blogView";
import { BlogViewToggle } from "./BlogViewToggle";
import { InWords } from "./InWords";
import { ListingPage } from "./ListingPage";
import { PageCover } from "./PageCover";
import { SeriesCards } from "./SeriesCards";

/** **A series' page**, `/blog/series/<name>`: its introduction and cover, then its articles in reading order, a list or cards, each with its own cover. */
export function BlogSeriesPage({ series }: { series: BlogSeries }) {
  const { t, i18n } = useTranslation();
  const language = asAppLanguage(i18n.language);
  const [view, pickView] = useBlogView();
  return (
    <ListingPage
      path={series.path}
      title={<InWords of={series.title} language={language} />}
      summary={<InWords of={series.summary} language={language} />}
      above={BLOG_SERIES_INDEX && { path: BLOG_SERIES_INDEX.path, title: <InWords of={BLOG_SERIES_INDEX.title} language={language} /> }}
      intro={<ArticleBody path={series.path} language={language} kind="series" />}
      cover={<PageCover of={series} language={language} testId="blog-series-cover" sx={{ flexShrink: 0, width: { sm: 300 }, alignSelf: "flex-start" }} />}
      heading={t("blog.series.parts")}
      actions={<BlogViewToggle value={view} onChange={pickView} />}
      testId="blog-series"
    >
      <ArticleCards articles={series.articles} view={view} parts testId="blog-series-parts" />
    </ListingPage>
  );
}

/** **Every series**, `/blog/series`, as a list or cards. */
export function BlogSeriesIndex({ folder }: { folder: BlogFolder }) {
  const { t, i18n } = useTranslation();
  const language = asAppLanguage(i18n.language);
  const [view, pickView] = useBlogView();
  return (
    <ListingPage
      path={folder.path}
      title={<InWords of={folder.title} language={language} />}
      summary={folder.summary && <InWords of={folder.summary} language={language} />}
      intro={<ArticleBody path={folder.path} language={language} kind="folder" />}
      heading={t("blog.series.all")}
      actions={<BlogViewToggle value={view} onChange={pickView} />}
      testId="blog-series-index"
    >
      <SeriesCards series={BLOG_SERIES} view={view} testId="blog-series-cards" />
    </ListingPage>
  );
}
