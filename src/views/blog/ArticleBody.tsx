import { Suspense } from "react";
import { useTranslation } from "react-i18next";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

import { ForceLTR } from "../../design-system/theme";
import type { AppLanguage } from "../../languages";
import type { ArticleFileKind } from "../../lib/articleFrontmatter";
import { articleDocument, folderDocument, seriesDocument } from "./articles";
import { useMdxComponents } from "./mdxComponents";

/** Where each kind of page keeps its document. */
const DOCUMENTS = { article: articleDocument, folder: folderDocument, series: seriesDocument } satisfies Record<ArticleFileKind, unknown>;

/**
 * **An article's document, rendered** — the article's MDX, its own lazy
 * chunk, through `mdxComponents`. In a language it has no document for, the
 * English one is shown left to right whatever the page's direction
 * (`ForceLTR`, the design system's one sanctioned exception) and marked
 * `lang="en"`. Of a `folder` or a `series`, its introduction: its file's
 * body, or nothing.
 */
export default function ArticleBody({ path, language, kind = "article" }: { path: string; language: AppLanguage; kind?: ArticleFileKind }) {
  const { t } = useTranslation();
  const components = useMdxComponents();
  const document = DOCUMENTS[kind](path, language);
  if (document === undefined && kind !== "article") return null;
  if (document === undefined) {
    return (
      <Typography color="text.secondary" data-testid="article-missing">
        {t("blog.missingArticle")}
      </Typography>
    );
  }
  const body = (
    <Suspense
      fallback={
        <Typography role="status" color="text.secondary">
          {t("blog.loading")}
        </Typography>
      }
    >
      <document.Content components={components} />
    </Suspense>
  );
  const shown =
    document.language === language ? (
      body
    ) : (
      <ForceLTR>
        <Box lang={document.language} data-testid="article-fallback">
          {body}
        </Box>
      </ForceLTR>
    );
  return kind !== "article" ? (
    <Box data-testid={`blog-${kind}-intro`} sx={{ mb: 3 }}>
      {shown}
    </Box>
  ) : (
    <Box data-testid="article-body">{shown}</Box>
  );
}
