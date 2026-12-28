import { useTranslation } from "react-i18next";
import Box from "@mui/material/Box";
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";
import { Link as RouterLink } from "react-router";

import { LabelChip } from "../../design-system/components/tables";
import type { AppLanguage } from "../../languages";
import { InLanguage } from "../shared/InLanguage";
import { blogTagPath } from "./articles";
import { formatBlogDate } from "./blogDates";

/** An article's title as the page's `h1`, a Draft chip when it is one, its dates under it, and its tags, each a link to its page (`/blog/tags/<slug>`). */
export function ArticleHeader({
  title,
  titleLanguage,
  draft = false,
  date,
  updated,
  tags = [],
}: {
  title: string;
  titleLanguage?: AppLanguage;
  draft?: boolean;
  date?: string;
  updated?: string;
  tags?: readonly string[];
}) {
  const { t, i18n } = useTranslation();
  const dates = [
    ...(date === undefined ? [] : [t("blog.published", { date: formatBlogDate(date, i18n.language) })]),
    ...(updated === undefined ? [] : [t("blog.updated", { date: formatBlogDate(updated, i18n.language) })]),
  ];
  return (
    <Box>
      <Box sx={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 1 }}>
        <Typography variant="h4" component="h1" sx={{ fontWeight: 600 }}>
          <InLanguage language={titleLanguage}>{title}</InLanguage>
        </Typography>
        {draft && <LabelChip label={t("blog.draft")} tone="warning" testId="article-draft" />}
      </Box>
      {dates.length > 0 && (
        <Typography variant="body2" color="text.secondary" data-testid="article-dates" sx={{ mt: 0.5 }}>
          {dates.join(" · ")}
        </Typography>
      )}
      {tags.length > 0 && (
        <Box component="ul" role="list" aria-label={t("blog.tags")} data-testid="article-tags" sx={{ listStyle: "none", display: "flex", flexWrap: "wrap", columnGap: 1.5, m: 0, mt: 0.5, p: 0 }}>
          {tags.map((tag) => (
            <li key={tag}>
              <Link component={RouterLink} to={`/blog/${blogTagPath(tag)}`} variant="body2" dir="auto">
                #{tag}
              </Link>
            </li>
          ))}
        </Box>
      )}
    </Box>
  );
}
