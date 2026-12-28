import { Link as RouterLink } from "react-router";
import { useTranslation } from "react-i18next";
import Box from "@mui/material/Box";
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";

import { blogTagPath } from "./articles";

/** An article's tags, at its end: each a link to its page (`/blog/tags/<slug>`), what else mentions the same. */
export function ArticleTags({ tags }: { tags: readonly string[] }) {
  const { t } = useTranslation();
  if (tags.length === 0) return null;
  return (
    <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", columnGap: 1.5, mt: 3 }}>
      <Typography variant="body2" color="text.secondary" id="article-tags">
        {t("blog.tags")}
      </Typography>
      <Box component="ul" role="list" aria-labelledby="article-tags" data-testid="article-tags" sx={{ listStyle: "none", display: "flex", flexWrap: "wrap", columnGap: 1.5, m: 0, p: 0 }}>
        {tags.map((tag) => (
          <li key={tag}>
            <Link component={RouterLink} to={`/blog/${blogTagPath(tag)}`} variant="body2" dir="auto">
              #{tag}
            </Link>
          </li>
        ))}
      </Box>
    </Box>
  );
}
