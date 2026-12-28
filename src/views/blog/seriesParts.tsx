import { Link as RouterLink } from "react-router";

import type { DocumentSectionsRelated } from "../../design-system/patterns/content";
import { localizedTextOf } from "../../lib/localizedText";
import type { InSeriesProps } from "./articleSeries";
import { InWords } from "./InWords";
import { neighboursOf } from "./neighbours";

/** The series' parts for the sections panel, numbered, this one marked, under `label` ("Series:") and its name ; of a long series those around it, then the way to all of them (`allLabel`) — in place of the folder's articles, which the sidebar lists. */
export const seriesPartsOf = ({ series, index, language }: InSeriesProps, label: string, allLabel: string): DocumentSectionsRelated => {
  const { from, items, whole } = neighboursOf(series.articles, index);
  return {
    title: `${label} ${localizedTextOf(series.title, language).text}`,
    items: [
      ...items.map((article, at) => ({
        id: article.path.replaceAll("/", "-"),
        label: (
          <>
            {`${from + at + 1}. `}
            <InWords of={article.title} language={language} />
          </>
        ),
        link: { component: RouterLink, to: `/blog/${article.path}` },
        current: from + at === index,
      })),
      ...(whole ? [] : [{ id: "all", label: allLabel, link: { component: RouterLink, to: `/blog/${series.path}` } }]),
    ],
  };
};
