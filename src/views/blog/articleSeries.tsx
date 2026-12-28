import { Link as RouterLink } from "react-router";
import { useTranslation } from "react-i18next";
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";

import type { AppLanguage } from "../../languages";
import type { BlogSeries } from "./articles";
import { InWords } from "./InWords";

/*
  An article's series, on the article's own page: the line under its title (its
  parts in the sections panel: `seriesParts.tsx`; the way on at its end:
  `ArticleNav.tsx`). The series' own page is `BlogSeries.tsx`.
*/

export type InSeriesProps = {
  series: BlogSeries;
  /** Which part this article is, from 0. */
  index: number;
  language: AppLanguage;
};

/** Under the article's title: its series, a link to the series' page, and which part of it this is. */
export function SeriesLine({ series, index, language }: InSeriesProps) {
  const { t } = useTranslation();
  return (
    <Typography variant="body2" color="text.secondary" data-testid="article-series" sx={{ mt: 0.5 }}>
      {t("blog.series.of")}{" "}
      <Link component={RouterLink} to={`/blog/${series.path}`}>
        <InWords of={series.title} language={language} />
      </Link>
      {" · "}
      {t("blog.series.part", { part: index + 1, total: series.articles.length })}
    </Typography>
  );
}
