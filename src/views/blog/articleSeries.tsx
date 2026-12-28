import { useId } from "react";
import { Link as RouterLink } from "react-router";
import { useTranslation } from "react-i18next";
import Box from "@mui/material/Box";
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";
import { useTheme } from "@mui/material/styles";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";

import { IconCard } from "../../design-system/components/cards";
import type { AppLanguage } from "../../languages";
import type { BlogArticleEntry, BlogSeries } from "./articles";
import { InWords } from "./InWords";

/*
  An article's series, on the article's own page: the line under its title and
  the way on at its end (its parts in the sections panel: `seriesParts.tsx`).
  The series' own page is `BlogSeries.tsx`.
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

/** At the article's end: the part before it and the part after it, a card each. Nothing for a series of one. */
export function SeriesNav({ series, index, language }: InSeriesProps) {
  const { t } = useTranslation();
  const { direction } = useTheme();
  const headingId = useId();
  if (series.articles.length < 2) return null;
  // An arrow points the way the page reads: mirrored under RTL.
  const mirrored = direction === "rtl" ? { transform: "scaleX(-1)" } : undefined;
  const card = (article: BlogArticleEntry | undefined, way: "previous" | "next") =>
    article !== undefined && (
      <Box sx={{ gridColumn: { sm: way === "previous" ? 1 : 2 } }}>
        <IconCard
          icon={way === "previous" ? <ArrowBackRoundedIcon style={mirrored} /> : <ArrowForwardRoundedIcon style={mirrored} />}
          label=<InWords of={article.title} language={language} />
          description={t(`blog.series.${way}`)}
          link={{ component: RouterLink, to: `/blog/${article.path}` }}
          testId={`article-series-${way}`}
        />
      </Box>
    );
  return (
    <Box component="nav" aria-labelledby={headingId} data-testid="article-series-nav" sx={{ mt: 4, pt: 2, borderTop: 1, borderColor: "divider" }}>
      <Typography id={headingId} variant="body2" color="text.secondary" sx={{ mb: 1 }}>
        {t("blog.series.of")} <InWords of={series.title} language={language} />
      </Typography>
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 2 }}>
        {card(series.articles[index - 1], "previous")}
        {card(series.articles[index + 1], "next")}
      </Box>
    </Box>
  );
}
