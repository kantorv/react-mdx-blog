import { Link as RouterLink } from "react-router";

import type { DocumentSectionsRelated } from "../../design-system/patterns/content";
import { localizedTextOf } from "../../lib/localizedText";
import type { InSeriesProps } from "./articleSeries";
import { InWords } from "./InWords";

/** The series' parts for the sections panel, numbered, this one marked, under `label` ("Series:") and its name — in place of the folder's articles, which the sidebar lists. */
export const seriesPartsOf = ({ series, index, language }: InSeriesProps, label: string): DocumentSectionsRelated => ({
  title: `${label} ${localizedTextOf(series.title, language).text}`,
  items: series.articles.map((article, at) => ({
    id: article.path.replaceAll("/", "-"),
    label: (
      <>
        {`${at + 1}. `}
        <InWords of={article.title} language={language} />
      </>
    ),
    link: { component: RouterLink, to: `/blog/${article.path}` },
    current: at === index,
  })),
});
