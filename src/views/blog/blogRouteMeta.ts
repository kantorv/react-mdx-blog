import type { UIMatch } from "react-router";

import type { AppLanguage } from "../../languages";
import type { PageMeta } from "../main/routeHandle";
import { START_PAGE_PATH } from "../../lib/articleFrontmatter";
import { articleDocument, BLOG_ROOT, blogPathOf, preloadBlogDocuments, START_PAGE } from "./articles";
import { localizedText } from "../../lib/localizedText";
import { blogPageMeta } from "./blogPageMeta";

/**
 * Every image beside an article, as the build publishes it — `getting-started/cover.png`
 * (relative to `articles/`, as `blogPageMeta` names a share image) → its hashed URL.
 * URLs only (never inlined as data, which no link preview reads); the files are the
 * ones an article already imports, so nothing new is emitted.
 */
const IMAGE_URLS: Record<string, string> = Object.fromEntries(
  Object.entries(
    import.meta.glob<string>("./articles/**/*.{png,jpg,jpeg}", { eager: true, query: "?url&no-inline", import: "default" }),
  ).map(([file, url]) => [file.slice("./articles/".length), url]),
);

/** A share image's published URL — `undefined` for a file the build does not have (the plugin fails the build first). */
export const blogImageUrl = (relative: string): string | undefined => IMAGE_URLS[relative];

/**
 * **The Blog route's `handle.meta`** (`routes.tsx`) — `blogPageMeta` for the
 * address, as the shell's head reads it (`routeHandle.ts` `PageMeta`): the
 * canonical path under `/blog/`, the share image as its published URL, and an
 * address that names nothing marked not to index.
 */
export const blogRouteMeta = (match: UIMatch, language: AppLanguage): PageMeta => {
  const meta = blogPageMeta(blogPathOf(match.pathname), language);
  if (meta.kind === "missing") return { index: false };
  const image = meta.image === undefined ? undefined : blogImageUrl(meta.image);
  return {
    ...(meta.title !== undefined && { title: meta.title }),
    ...(meta.description !== undefined && { description: meta.description }),
    kind: meta.kind === "article" ? "article" : "website",
    ...(meta.published !== undefined && { published: meta.published }),
    ...(meta.modified !== undefined && { modified: meta.modified }),
    ...(meta.tags !== undefined && { tags: meta.tags }),
    languages: meta.languages,
    path: meta.path === "" ? "/blog" : `/blog/${meta.path}`,
    ...(image !== undefined && { image, ...(meta.imageAlt !== undefined && { imageAlt: meta.imageAlt }) }),
  };
};

/** **The Blog route's `handle.preload`**: the page's body, so the app replaces a pre-rendered page with its text in place. */
export const blogRoutePreload = (match: UIMatch, language: AppLanguage): Promise<unknown> =>
  preloadBlogDocuments(blogPathOf(match.pathname), language);

/**
 * **The start page's `handle.meta`** (`/`, `routes.tsx`): its description,
 * languages and share image (its own, else the Blog's) from
 * `articles/start.mdx`, and its title: the tab's ("Welcome — MDX Blog", the
 * screen's name dropped at `/` by `shellPage.tsx`). A preview's headline on
 * `/` stays the site's name.
 */
export const startRouteMeta = (_match: UIMatch, language: AppLanguage): PageMeta => {
  if (START_PAGE === undefined) return {};
  const own = START_PAGE.image !== undefined ? START_PAGE : BLOG_ROOT?.image !== undefined ? BLOG_ROOT : undefined;
  const image = own?.image === undefined ? undefined : blogImageUrl(localizedText(own.image, language));
  return {
    title: localizedText(START_PAGE.title, language),
    description: localizedText(START_PAGE.description ?? START_PAGE.summary, language),
    languages: START_PAGE.languages,
    path: "/",
    ...(image !== undefined && {
      image,
      ...(own?.imageAlt !== undefined && { imageAlt: localizedText(own.imageAlt, language) }),
    }),
  };
};

/** **The start page's `handle.preload`**: its body, as the Blog route's is. */
export const startRoutePreload = (_match: UIMatch, language: AppLanguage): Promise<unknown> =>
  articleDocument(START_PAGE_PATH, language)?.preload() ?? Promise.resolve();
