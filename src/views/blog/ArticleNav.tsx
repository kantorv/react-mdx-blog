import { useId, type ReactNode } from "react";
import { Link as RouterLink } from "react-router";
import { useTranslation } from "react-i18next";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { useTheme } from "@mui/material/styles";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";

import { IconCard } from "../../design-system/components/cards";
import type { AppLanguage } from "../../languages";
import { localizedTextOf } from "../../lib/localizedText";
import { blogFolderContents, blogParentOf, blogSeriesOf, findBlogFolder, BLOG_ROOT, type BlogArticleEntry } from "./articles";
import { InWords } from "./InWords";

/**
 * **The way on at an article's end**: the one before it and the one after, a
 * card each — in its series, else in its folder, in the sidebar's order.
 * Nothing for an article alone in both (the start page).
 */
export function ArticleNav({ article, language }: { article: BlogArticleEntry; language: AppLanguage }) {
  const { t } = useTranslation();
  const { direction } = useTheme();
  const headingId = useId();
  const found = blogSeriesOf(article.path);
  const folderPath = blogParentOf(article.path);
  const articles = found?.series.articles ?? blogFolderContents(folderPath).articles;
  const index = articles.findIndex((other) => other.path === article.path);
  if (index === -1 || articles.length < 2) return null;

  const folder = folderPath === "" ? BLOG_ROOT : findBlogFolder(folderPath);
  const heading: ReactNode =
    found !== undefined ? (
      <>
        {t("blog.series.of")} <InWords of={found.series.title} language={language} />
      </>
    ) : (
      t("blog.moreIn", { folder: folder === undefined ? folderPath : localizedTextOf(folder.title, language).text })
    );
  const words = found !== undefined ? ({ previous: "blog.series.previous", next: "blog.series.next" } as const) : ({ previous: "blog.previous", next: "blog.next" } as const);
  // An arrow points the way the page reads: mirrored under RTL.
  const mirrored = direction === "rtl" ? { transform: "scaleX(-1)" } : undefined;
  const card = (other: BlogArticleEntry | undefined, way: "previous" | "next") =>
    other !== undefined && (
      <Box sx={{ gridColumn: { sm: way === "previous" ? 1 : 2 } }}>
        <IconCard
          icon={way === "previous" ? <ArrowBackRoundedIcon style={mirrored} /> : <ArrowForwardRoundedIcon style={mirrored} />}
          label={<InWords of={other.title} language={language} />}
          description={t(words[way])}
          link={{ component: RouterLink, to: `/blog/${other.path}` }}
          testId={`article-${way}`}
        />
      </Box>
    );
  return (
    <Box component="nav" aria-labelledby={headingId} data-testid="article-nav" sx={{ mt: 4, pt: 2, borderTop: 1, borderColor: "divider" }}>
      <Typography id={headingId} variant="body2" color="text.secondary" sx={{ mb: 1 }}>
        {heading}
      </Typography>
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 2 }}>
        {card(articles[index - 1], "previous")}
        {card(articles[index + 1], "next")}
      </Box>
    </Box>
  );
}
