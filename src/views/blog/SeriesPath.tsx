import { Link as RouterLink } from "react-router";
import { useTranslation } from "react-i18next";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";

import { paletteVar } from "../../design-system/theme";
import { asAppLanguage } from "../../i18n";
import type { BlogSeries } from "./articles";
import { InWords } from "./InWords";

/** A path of this many parts is drawn whole; a longer one shows its first few, then a step to the page with them all. */
const WHOLE = 5;
const FIRST = 4;

/**
 * **A series as what it is — a path**: its parts numbered in reading order
 * along a line, and a button to the first — a long one its first parts, then
 * the way to all of them on the series' page, so it never fills a screen. Unlike a card, so a reader does not
 * take it for one more topic or article.
 */
export function SeriesPath({ series, testId }: { series: BlogSeries; testId: string }) {
  const { t, i18n } = useTranslation();
  const language = asAppLanguage(i18n.language);
  const { length } = series.articles;
  const shown = length > WHOLE ? series.articles.slice(0, FIRST) : series.articles;
  return (
    <Card variant="outlined" data-testid={testId} sx={(theme) => ({ p: { xs: 2, sm: 3 }, borderInlineStart: `6px solid ${paletteVar(theme, "primary.main")}` })}>
      <Typography variant="caption" color="primary" component="div" sx={{ fontWeight: 700 }}>
        {t("blog.series.kind", { count: length })}
      </Typography>
      <Typography variant="h6" component="h3" sx={{ fontWeight: 700 }}>
        <Link component={RouterLink} to={`/blog/${series.path}`} color="inherit" underline="hover">
          <InWords of={series.title} language={language} />
        </Link>
      </Typography>
      <Typography color="text.secondary">
        <InWords of={series.summary} language={language} />
      </Typography>
      <Box
        component="ol"
        role="list"
        sx={{
          listStyle: "none",
          p: 0,
          my: 2,
          mx: 0,
          display: "grid",
          gridTemplateColumns: { xs: "1fr", sm: "repeat(auto-fit, minmax(150px, 1fr))" },
          rowGap: 2,
          "& > li": { position: "relative", display: { xs: "flex", sm: "block" }, gap: 1.5, paddingInlineEnd: { sm: 2 } },
          // The line from one part to the next: down on a narrow screen, across on a wide one.
          "& > li:not(:last-child)::before": {
            content: '""',
            position: "absolute",
            bgcolor: "divider",
            insetInlineStart: { xs: 15, sm: 32 },
            top: { xs: 32, sm: 15 },
            width: { xs: 2, sm: "calc(100% - 32px)" },
            height: { xs: "calc(100% - 16px)", sm: 2 },
          },
        }}
      >
        {shown.map((article, index) => (
          <li key={article.path}>
            <Box
              aria-hidden="true"
              sx={{ width: 32, height: 32, flexShrink: 0, borderRadius: "50%", display: "grid", placeItems: "center", bgcolor: "primary.main", color: "primary.contrastText", fontWeight: 700, mb: { sm: 1 } }}
            >
              {index + 1}
            </Box>
            <Box sx={{ minWidth: 0 }}>
              <Link component={RouterLink} to={`/blog/${article.path}`} sx={{ fontWeight: 600 }}>
                <InWords of={article.title} language={language} />
              </Link>
              <Typography variant="body2" color="text.secondary">
                <InWords of={article.summary} language={language} />
              </Typography>
            </Box>
          </li>
        ))}
        {shown.length < length && (
          <li>
            <Box
              aria-hidden="true"
              sx={{ minWidth: 32, width: "fit-content", px: 1, height: 32, flexShrink: 0, borderRadius: 4, display: "grid", placeItems: "center", border: 2, borderColor: "primary.main", color: "primary.main", fontWeight: 700, mb: { sm: 1 } }}
            >
              +{length - shown.length}
            </Box>
            <Link component={RouterLink} to={`/blog/${series.path}`} sx={{ fontWeight: 600 }}>
              {t("blog.series.allParts", { count: length })}
            </Link>
          </li>
        )}
      </Box>
      <Button variant="contained" disableElevation component={RouterLink} to={`/blog/${series.articles[0].path}`} data-testid={`${testId}-start`}>
        {t("blog.series.start")}
      </Button>
    </Card>
  );
}
