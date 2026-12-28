/** The app's version, from `package.json` — defined by `vite.config.ts`. */
declare const __APP_VERSION__: string;

/** The Blog's manifest, made by `plugins/blogArticles.ts` from `src/views/blog/articles/` (`.claude/rules/blog.md`). */
declare module "virtual:blog-articles" {
  import type { ArticleManifestEntry } from "./lib/articleFrontmatter";
  import type { MDXContent } from "mdx/types";
  /** One article file's metadata, plus a lazy loader for its body (its own chunk) where it has one. */
  export const articles: readonly (ArticleManifestEntry & { load?: () => Promise<{ default: MDXContent }> })[];
  import type { AppLanguage } from "./languages";
  import type { ArticleSection } from "./lib/articleText";
  /** Each language's search text — every article's words, by section — a chunk of its own, loaded by the first search. */
  export const searchTexts: Record<AppLanguage, () => Promise<{ default: readonly { path: string; language: AppLanguage; sections: readonly ArticleSection[] }[] }>>;
}

/** The app's own `import.meta.env` variables (Vite's `ImportMetaEnv`, augmented). */
interface ImportMetaEnv {
  /**
   * The site's address — `https://example.org` — for every absolute URL in a
   * page's head: the canonical, `og:url`, the `hreflang` alternates, the share
   * image; and for `sitemap.xml` / `robots.txt` in `yarn build:static`. The
   * path comes from `BASE_PATH`. Unset, those tags are left out
   * (`.claude/rules/static-pages.md`).
   */
  readonly VITE_SITE_URL?: string;
  /** `"1"` under `yarn mdx-editor` (`.env.mdx-editor`): the MDX editor is on (`src/mdxEditor/enabled.ts`). */
  readonly VITE_MDX_EDITOR?: string;
}
