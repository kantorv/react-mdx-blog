import { Link as RouterLink } from "react-router";
import { useTranslation } from "react-i18next";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";

import { LabelChip } from "../../design-system/components/tables";
import type { AppLanguage } from "../../languages";
import { localizedTextOf, type LocalizedText } from "../../lib/localizedText";
import { InLanguage } from "../shared/InLanguage";
import type { SearchHit } from "./articleSearch";
import { blogFolderChain, blogSeriesOf } from "./articles";
import { formatBlogDate } from "./blogDates";
import { InWords } from "./InWords";
import { MarkedText } from "./MarkedText";
import { PageCover } from "./PageCover";

/**
 * **An article found** — where it sits, its name and summary, and why it was
 * found: the section that says the words, a link of its own to that section.
 */
export function SearchResult({ hit, words, language, testId }: { hit: SearchHit; words: readonly string[]; language: AppLanguage; testId: string }) {
  const { t } = useTranslation();
  const { article, section } = hit;
  const topic = blogFolderChain(article.path).at(-1);
  const inSeries = blogSeriesOf(article.path);
  const marked = (text: LocalizedText) => {
    const shown = localizedTextOf(text, language);
    return (
      <InLanguage language={shown.language}>
        <MarkedText text={shown.text} words={words} />
      </InLanguage>
    );
  };
  const to = `/blog/${article.path}`;
  return (
    <Card variant="outlined" component="article" data-testid={testId} sx={{ display: "flex", gap: 2, p: 1.5 }}>
      <PageCover of={article} language={language} testId={`${testId}-cover`} sx={{ width: { xs: 96, sm: 176 }, flexShrink: 0, alignSelf: "flex-start" }} />
      <Box sx={{ minWidth: 0, flexGrow: 1 }}>
        <Typography variant="caption" color="text.secondary" component="div">
          {topic !== undefined && <InWords of={topic.title} language={language} />}
          {inSeries !== undefined && (
            <>
              {" · "}
              {t("blog.series.part", { part: inSeries.index + 1, total: inSeries.series.articles.length })}
            </>
          )}
          {article.date !== undefined && <> · <time dateTime={article.date}>{formatBlogDate(article.date, language)}</time></>}
        </Typography>
        <Typography variant="subtitle1" component="h3" sx={{ fontWeight: 600, lineHeight: 1.35 }}>
          <Link component={RouterLink} to={to}>
            {marked(article.title)}
          </Link>
          {article.draft && <> <LabelChip label={t("blog.draft")} tone="warning" /></>}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {marked(article.summary)}
        </Typography>
        {section !== undefined && (
          <Typography
            variant="body2"
            component="div"
            data-testid={`${testId}-section`}
            sx={{ mt: 1, py: 0.75, px: 1.25, bgcolor: "background.sunken", borderInlineStart: 3, borderColor: "divider", overflowWrap: "anywhere" }}
          >
            <InLanguage language={section.language}>
              {section.heading !== undefined && (
                <>
                  <Link component={RouterLink} to={`${to}#${section.id}`} sx={{ fontWeight: 600 }}>
                    <MarkedText text={section.heading} words={words} />
                  </Link>
                  {section.excerpt !== "" && " — "}
                </>
              )}
              <MarkedText text={section.excerpt} words={words} />
            </InLanguage>
          </Typography>
        )}
      </Box>
    </Card>
  );
}
