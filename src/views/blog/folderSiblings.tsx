import { Link as RouterLink } from "react-router";

import type { DocumentSectionsRelated } from "../../design-system/patterns/content";
import type { AppLanguage } from "../../languages";
import { localizedTextOf } from "../../lib/localizedText";
import { InLanguage } from "../shared/InLanguage";
import { articleAddressOf, BLOG_ROOT, blogFolderContents, blogParentOf, findBlogFolder, type BlogArticleEntry } from "./articles";
import { neighboursOf } from "./neighbours";

/**
 * The other articles of `article`'s folder, for the sections panel: the
 * folder's name as the heading, its articles in the sidebar's order, this one
 * marked — of a long folder those around it, then the way to all of them.
 * `undefined` when the folder holds no other — the start page, alone at the
 * root, has none.
 */
export const folderSiblingsOf = (article: BlogArticleEntry, language: AppLanguage, allLabel: (count: number) => string): DocumentSectionsRelated | undefined => {
  const folderPath = blogParentOf(article.path);
  const articles = blogFolderContents(folderPath).articles;
  if (!articles.some((other) => other.path !== article.path)) return undefined;
  const folder = folderPath === "" ? BLOG_ROOT : findBlogFolder(folderPath);
  const folderName = folder === undefined ? undefined : localizedTextOf(folder.title, language).text;
  const shown = neighboursOf(articles, articles.findIndex((other) => other.path === article.path));
  return {
    title: folderName ?? folderPath.split("/").at(-1) ?? "",
    items: [...shown.items.map((other) => {
      const name = localizedTextOf(other.title, language);
      return {
        id: other.path.replaceAll("/", "-"),
        label: <InLanguage language={name.language}>{name.text}</InLanguage>,
        link: { component: RouterLink, to: articleAddressOf(other.path) },
        current: other.path === article.path,
      };
    }), ...(shown.whole ? [] : [{ id: "all", label: allLabel(articles.length), link: { component: RouterLink, to: folderPath === "" ? "/blog" : `/blog/${folderPath}` } }])],
  };
};
