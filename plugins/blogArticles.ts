import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join, relative, resolve, sep } from "node:path";
import type { Plugin } from "vite";

import { publishedEntries, readArticleFiles, splitFrontmatter, START_PAGE_PATH, type ArticleManifestEntry, type ArticleSourceFile } from "../src/lib/articleFrontmatter.ts";
import { articleSections } from "../src/lib/articleText.ts";
import { supportedLanguages } from "../src/languages.ts";

/**
 * **The Blog's manifest** — a Vite plugin that reads every file
 * under `src/views/blog/articles/`, checks its frontmatter
 * (`src/lib/articleFrontmatter.ts`) and answers `virtual:blog-articles` with
 * the metadata of each, and a lazy loader for each one with a body:
 *
 * ```js
 * export const articles = [
 *   { file: "getting-started/first-steps", path: "getting-started/first-steps", language: "en", kind: "article",
 *     meta: { title: "First steps", … }, hasBody: true, draft: false,
 *     load: () => import("/src/views/blog/articles/getting-started/first-steps.mdx") },
 *   …
 * ];
 * ```
 *
 * `src/views/blog/articles.ts` builds the Blog's registry from it.
 *
 * - **Only metadata is eager.** Each body stays an `import()` — its own chunk,
 *   with the images it imports — so the entry chunk carries every article's
 *   title and none of its text. A frontmatter-only translation has no body,
 *   so no loader and no chunk.
 * - **A draft is left out of a production build** — no entry, so no title and
 *   no `import()`, so no chunk, and out of its series' list (`publishedEntries`): nothing of it is in `dist/`. In `yarn dev` and under
 *   Vitest (`command === "serve"`) it is listed, marked `draft`. This is why
 *   the manifest is one virtual module rather than an `import.meta.glob`:
 *   a glob's keys name every file it matches, drafts too, in the entry chunk.
 * - **A file that does not pass fails the build**, naming the file — a
 *   missing title, an unknown key, a structural key in a translation, an
 *   unsupported language, a translation with no English file, a `#` heading
 *   in a body, a share `image` that is not beside it, a series listing no
 *   such article. In `yarn dev` it is
 *   the error overlay; a folder without an `index.mdx` is a warning.
 * - **The search's text** is a module per language, `virtual:blog-search/<xx>`:
 *   every article's words by section (`src/lib/articleText.ts`), English where
 *   an article has no body in that language. The manifest's `searchTexts`
 *   imports each lazily, so it is a chunk loaded by the first search — and
 *   it is made of the same entries, so a build's has no draft.
 * - **In `yarn dev`** adding, removing or editing an article reloads the
 *   manifest.
 */

const MODULE_ID = "virtual:blog-articles";
const RESOLVED_ID = `\0${MODULE_ID}`;
const SEARCH_ID = "virtual:blog-search/";
const RESOLVED_SEARCH_ID = `\0${SEARCH_ID}`;

/** Every `.mdx` under `dir`, as text, named relative to it with `/` separators. */
export const readArticlesDir = (dir: string): ArticleSourceFile[] =>
  readdirSync(dir, { recursive: true, encoding: "utf8" })
    .filter((name) => name.endsWith(".mdx"))
    .map((name) => ({ name: name.split(sep).join("/"), text: readFileSync(join(dir, name), "utf8") }));

/** `virtual:blog-search/<language>`: each article's sections, in that language or English. */
const searchTexts = (language: string, entries: readonly ArticleManifestEntry[], files: readonly ArticleSourceFile[]): string => {
  const texts = new Map(files.map((file) => [file.name, file.text]));
  const documents = entries
    .filter((entry) => entry.kind === "article" && entry.language === "en" && entry.path !== START_PAGE_PATH)
    .map((english) => {
      const own = entries.find((entry) => entry.kind === "article" && entry.path === english.path && entry.language === language && entry.hasBody) ?? english;
      return { path: own.path, language: own.language, sections: articleSections(splitFrontmatter(texts.get(`${own.file}.mdx`) ?? "").body) };
    });
  return `export default ${JSON.stringify(documents)};\n`;
};

export function blogArticles({ dir }: { dir: string }): Plugin {
  const articlesDir = resolve(dir);
  let root = process.cwd();
  let includeDrafts = true;

  return {
    name: "blog-articles",
    configResolved(config) {
      root = config.root;
      includeDrafts = config.command === "serve";
    },
    resolveId(id) {
      if (id.startsWith(SEARCH_ID)) return `\0${id}`;
      return id === MODULE_ID ? RESOLVED_ID : undefined;
    },
    load(id) {
      if (id.startsWith(RESOLVED_SEARCH_ID)) {
        const files = readArticlesDir(articlesDir);
        const { entries } = readArticleFiles(files);
        return searchTexts(id.slice(RESOLVED_SEARCH_ID.length), includeDrafts ? entries : publishedEntries(entries), files);
      }
      if (id !== RESOLVED_ID) return undefined;
      const { entries, errors, warnings } = readArticleFiles(readArticlesDir(articlesDir));
      // The one check that needs the disk: a share image names a file beside the article.
      for (const { file, meta } of entries) {
        if (meta.image !== undefined && !existsSync(join(articlesDir, dirname(file), meta.image))) {
          errors.push(`articles/${file}.mdx: image ${meta.image} is not there`);
        }
      }
      for (const warning of warnings) this.warn(warning);
      if (errors.length > 0) this.error(`The Blog's articles do not pass (src/views/blog/articles/):\n${errors.join("\n")}`);

      const lines = (includeDrafts ? entries : publishedEntries(entries))
        .map(({ file, path, language, kind, meta, hasBody, draft }) => {
          const source = `/${relative(root, join(articlesDir, `${file}.mdx`)).split(sep).join("/")}`;
          const load = hasBody ? `() => import(${JSON.stringify(source)})` : "undefined";
          return `  { file: ${JSON.stringify(file)}, path: ${JSON.stringify(path)}, language: ${JSON.stringify(language)}, kind: ${JSON.stringify(kind)}, meta: ${JSON.stringify(meta)}, hasBody: ${hasBody}, draft: ${draft}, load: ${load} },`;
        });
      const searches = supportedLanguages.map((language) => `  ${language}: () => import("${SEARCH_ID}${language}"),`);
      return `export const articles = [\n${lines.join("\n")}\n];\nexport const searchTexts = {\n${searches.join("\n")}\n};\n`;
    },
    configureServer(server) {
      const refresh = (file: string) => {
        if (!file.startsWith(articlesDir) || !file.endsWith(".mdx")) return;
        for (const environment of Object.values(server.environments)) {
          for (const id of [RESOLVED_ID, ...supportedLanguages.map((language) => `${RESOLVED_SEARCH_ID}${language}`)]) {
            const module = environment.moduleGraph.getModuleById(id);
            if (module !== undefined) void environment.reloadModule(module);
          }
        }
      };
      server.watcher.on("add", refresh);
      server.watcher.on("unlink", refresh);
      server.watcher.on("change", refresh);
    },
  };
}
