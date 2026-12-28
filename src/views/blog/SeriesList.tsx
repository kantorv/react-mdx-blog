import { Link as RouterLink } from "react-router";
import { useTranslation } from "react-i18next";
import Box from "@mui/material/Box";
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";

import { paletteVar } from "../../design-system/theme";
import { asAppLanguage } from "../../i18n";
import type { BlogSeries } from "./articles";
import { InWords } from "./InWords";

/** **Several series, briefly** — each its name, how long it is and what it is about, with the path's blue edge and no picture, so none reads as an article. */
export function SeriesList({ series, testId }: { series: readonly BlogSeries[]; testId: string }) {
  const { t, i18n } = useTranslation();
  const language = asAppLanguage(i18n.language);
  return (
    <Box component="ul" role="list" data-testid={testId} sx={{ listStyle: "none", m: 0, p: 0, display: "grid", gap: 2, gridTemplateColumns: { xs: "1fr", sm: "repeat(auto-fill, minmax(260px, 1fr))" } }}>
      {series.map((one) => (
        <Box
          component="li"
          key={one.path}
          sx={(theme) => ({ bgcolor: "background.paper", border: 1, borderColor: "divider", borderInlineStart: `4px solid ${paletteVar(theme, "primary.main")}`, borderRadius: 1, px: 2, py: 1.25 })}
        >
          <Link component={RouterLink} to={`/blog/${one.path}`} sx={{ fontWeight: 600 }}>
            <InWords of={one.title} language={language} />
          </Link>
          <Typography variant="caption" color="primary" component="div" sx={{ fontWeight: 600 }}>
            {t("nav.seriesParts", { count: one.articles.length })}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            <InWords of={one.summary} language={language} />
          </Typography>
        </Box>
      ))}
    </Box>
  );
}
