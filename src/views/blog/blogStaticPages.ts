import { TAGS_FOLDER } from "../../lib/articleFrontmatter";
import { BLOG_ARTICLES, BLOG_FOLDERS, BLOG_SERIES, BLOG_SERIES_INDEX, BLOG_TAGS } from "./articles";

/**
 * **The Blog's pages a static build writes** (`src/staticPages.ts`) — its
 * index, every folder, every series and every tag (and the list of each) and every published article, as unprefixed app paths.
 * A production manifest holds no draft; the filter keeps a dev or test run
 * honest too.
 */
export const blogStaticPaths = (): string[] => {
  const tags = BLOG_TAGS.filter((tag) => tag.articles.some((article) => !article.draft));
  return [
    "/blog",
    ...BLOG_FOLDERS.map((folder) => `/blog/${folder.path}`),
    ...(BLOG_SERIES_INDEX === undefined ? [] : [`/blog/${BLOG_SERIES_INDEX.path}`]),
    ...BLOG_SERIES.map((series) => `/blog/${series.path}`),
    ...BLOG_ARTICLES.filter((article) => !article.draft).map((article) => `/blog/${article.path}`),
    ...(tags.length === 0 ? [] : [`/blog/${TAGS_FOLDER}`, ...tags.map((tag) => `/blog/${tag.path}`)]),
  ];
};

/** The Blog's old addresses (`redirectFrom`) and where each leads — unprefixed app paths. */
export const blogRedirects = (): { from: string; to: string }[] =>
  BLOG_ARTICLES.filter((article) => !article.draft).flatMap((article) =>
    (article.redirectFrom ?? []).map((from) => ({ from: `/blog/${from}`, to: `/blog/${article.path}` })),
  );
