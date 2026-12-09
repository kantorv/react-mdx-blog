import { Link as RouterLink, useLocation } from "react-router";
import { useTranslation } from "react-i18next";

import { Breadcrumbs } from "../../design-system/components/navigation";
import { asAppLanguage } from "../../i18n";
import { localizedTextOf } from "../../lib/localizedText";
import { InLanguage } from "../shared/InLanguage";
import ArticlePage from "./ArticlePage";
import { blogFolderChain, blogPathOf, findBlogArticle } from "./articles";
import { blogPageMeta } from "./blogPageMeta";

export { ARTICLE_SECTIONS_ID } from "./ArticlePage";

/**
 * A Blog article at `/blog/<path>`: `ArticlePage` under the trail from the
 * Blog down to the article's folder — or "not found" under it, for an address
 * that names none.
 */
export default function BlogArticle() {
  const { t, i18n } = useTranslation();
  const language = asAppLanguage(i18n.language);
  const path = blogPathOf(useLocation().pathname);
  const article = findBlogArticle(path);
  const title = article === undefined ? undefined : localizedTextOf(article.title, language);
  const crumbs = [
    { id: "root", label: t("blog.title"), link: { component: RouterLink, to: "/blog" } },
    ...blogFolderChain(path).map((folder) => {
      const name = localizedTextOf(folder.title, language);
      return {
        id: folder.path,
        label: <InLanguage language={name.language}>{name.text}</InLanguage>,
        link: { component: RouterLink, to: `/blog/${folder.path}` },
      };
    }),
  ];
  return (
    <ArticlePage
      article={article}
      pageTitle={blogPageMeta(path, language).title}
      trail={
        <Breadcrumbs
          ariaLabel={t("blog.breadcrumbs")}
          crumbs={crumbs}
          current={title === undefined ? t("blog.missingTitle") : <InLanguage language={title.language}>{title.text}</InLanguage>}
          testId="blog-article-crumbs"
        />
      }
    />
  );
}
