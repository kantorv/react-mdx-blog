import { Link as RouterLink } from "react-router";
import { useTranslation } from "react-i18next";
import ArticleRoundedIcon from "@mui/icons-material/ArticleRounded";

import { MediaCard } from "../../design-system/components/cards";
import { LabelChip } from "../../design-system/components/tables";
import { asAppLanguage } from "../../i18n";
import { localizedTextOf, type LocalizedText } from "../../lib/localizedText";
import { InLanguage } from "../shared/InLanguage";
import { blogSeriesOf, findBlogFolder, type BlogArticleEntry } from "./articles";
import { formatBlogDate } from "./blogDates";
import { blogImageUrl } from "./blogRouteMeta";
import type { BlogView } from "./blogView";
import { CardList } from "./CardList";

/** The tags a card shows; the rest are on the article's page. */
const MAX_TAGS = 3;

/** The folder an article sits in (`""` at the Blog's root). */
const folderOf = (path: string): string => path.split("/").slice(0, -1).join("/");

/**
 * **Articles as a blog's cards** — the Blog's card view, `<NavCards>` and
 * `<RecentArticles>`: each article a `MediaCard` with its own frontmatter
 * `image` on top (its share image; none, the tinted band), its folder's name
 * above the title when the cards come from more than one folder, the
 * summary, the date and up to three tags. Its test ids are
 * `<testId>-<path>` (and the card's `-open`, `-image`, `-band`).
 *
 * `view="list"` draws the same cards as rows. `parts`: the articles are a
 * series', so each says which part it is instead of its folder. Elsewhere an
 * article in a series says so under its summary.
 */
export function ArticleCards({
  articles,
  view = "cards",
  parts = false,
  underTopic = false,
  titleComponent,
  testId,
}: {
  articles: readonly BlogArticleEntry[];
  view?: BlogView;
  parts?: boolean;
  /** The Blog's own page, each topic's articles under its name: no folder, date or tags on the cards. */
  underTopic?: boolean;
  titleComponent?: "h3" | "h4";
  testId: string;
}) {
  const { t, i18n } = useTranslation();
  const language = asAppLanguage(i18n.language);
  const shown = (text: LocalizedText) => localizedTextOf(text, language);
  const marked = (text: LocalizedText) => {
    const { text: words, language: written } = shown(text);
    return <InLanguage language={written}>{words}</InLanguage>;
  };
  const folders = new Set(articles.map((article) => folderOf(article.path)));
  return (
    <CardList view={view} ordered={parts} size={underTopic ? "medium" : "comfortable"} testId={testId}>
      {articles.map((article, index) => {
        const folder = folders.size > 1 && !underTopic ? findBlogFolder(folderOf(article.path)) : undefined;
        const inSeries = parts ? undefined : blogSeriesOf(article.path);
        const src = article.image === undefined ? undefined : blogImageUrl(shown(article.image).text);
        return (
          <MediaCard
            key={article.path}
            layout={view === "list" ? "row" : "card"}
            title={article.draft ? <>{marked(article.title)} <LabelChip label={t("blog.draft")} tone="warning" testId={`blog-draft-${article.path}`} /></> : marked(article.title)}
            eyebrow={parts ? t("blog.series.partNumber", { part: index + 1 }) : folder === undefined ? undefined : marked(folder.title)}
            titleComponent={titleComponent}
            description={marked(article.summary)}
            note={inSeries && <>{t("blog.series.part", { part: inSeries.index + 1, total: inSeries.series.articles.length })} · {marked(inSeries.series.title)}</>}
            image={src === undefined ? undefined : { src, alt: article.imageAlt === undefined ? "" : shown(article.imageAlt).text }}
            icon={<ArticleRoundedIcon />}
            meta={article.date === undefined || underTopic ? undefined : <time dateTime={article.date}>{formatBlogDate(article.date, language)}</time>}
            tags={(article.tags?.length ?? 0) === 0 || underTopic ? undefined : article.tags!.slice(0, MAX_TAGS).map((tag) => <LabelChip key={tag} label={tag} tone="secondary" />)}
            link={{ component: RouterLink, to: `/blog/${article.path}` }}
            testId={`${testId}-${article.path}`}
          />
        );
      })}
    </CardList>
  );
}
