import { Link as RouterLink } from "react-router";
import { useTranslation } from "react-i18next";
import CollectionsBookmarkRoundedIcon from "@mui/icons-material/CollectionsBookmarkRounded";

import { MediaCard } from "../../design-system/components/cards";
import { asAppLanguage } from "../../i18n";
import { localizedText } from "../../lib/localizedText";
import type { BlogSeries } from "./articles";
import { blogImageUrl } from "./blogRouteMeta";
import type { BlogView } from "./blogView";
import { CardList } from "./CardList";
import { InWords } from "./InWords";

/** **Series as cards** or rows, as `ArticleCards` draws articles: each its own cover, its summary and how many articles it has. */
export function SeriesCards({ series, view, testId }: { series: readonly BlogSeries[]; view: BlogView; testId: string }) {
  const { t, i18n } = useTranslation();
  const language = asAppLanguage(i18n.language);
  return (
    <CardList view={view} testId={testId}>
      {series.map((one) => {
        const src = one.image === undefined ? undefined : blogImageUrl(localizedText(one.image, language));
        return (
          <MediaCard
            key={one.path}
            layout={view === "list" ? "row" : "card"}
            title={<InWords of={one.title} language={language} />}
            description={<InWords of={one.summary} language={language} />}
            image={src === undefined ? undefined : { src, alt: one.imageAlt === undefined ? "" : localizedText(one.imageAlt, language) }}
            icon={<CollectionsBookmarkRoundedIcon />}
            meta={t("blog.articles", { count: one.articles.length })}
            link={{ component: RouterLink, to: `/blog/${one.path}` }}
            testId={`${testId}-${one.path}`}
          />
        );
      })}
    </CardList>
  );
}
