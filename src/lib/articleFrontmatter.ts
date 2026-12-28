import { parseDocument } from "yaml";

// With its extension: the build's Blog plugin (`plugins/blogArticles.ts`) runs this file in Node, outside Vite.
import { supportedLanguages, type AppLanguage } from "../languages.ts";

/**
 * **A Blog article's frontmatter** — the metadata an article file carries at
 * its top, between two `---` lines, read in one place: the build's Blog plugin
 * (`plugins/blogArticles.ts`, which turns every file under
 * `src/views/blog/articles/` into the Blog's manifest and fails the build on a
 * file that does not pass), the dist check (`scripts/check-dist-blog.js`) and
 * the tests. Pure: the files arrive as text. Ported from the chess app's Blog,
 * by way of the sublimation app's.
 *
 * ```mdx
 * ---
 * title: Every screen as cards
 * summary: "<NavCards>: the app's screens, by section."
 * order: 70
 * date: 2026-09-14
 * ---
 *
 * ## Cards
 * ```
 *
 * **Text keys** (`title`, `summary`, `description`, `image`, `imageAlt`)
 * belong to each file, in its own language. **Structural keys** (`order`,
 * `date`, `updated`, `tags`, `draft`, `redirectFrom`) belong to the article,
 * so they live once, in its English file — a translation that repeats one
 * fails, and two files can never disagree about where an article sits.
 *
 * A **folder** is described by its `index.mdx` (`guides/index.mdx`, and
 * `index.he.mdx` for its Hebrew name): `title`, `summary`, `description` and
 * `order`, its body an optional introduction. `index` is therefore no
 * article's name.
 *
 * A **series** is a file directly in `series/` (`series/first-article.mdx`):
 * articles read in an order, whatever folders they sit in — its `articles`
 * lists their paths, first part first. An article is in one series at most.
 */

/** The metadata one file carries. `title` is required, and an article's `summary`; the rest are optional. */
export type ArticleFrontmatter = {
  /** The article's name in this file's language — its `h1`, page title, breadcrumb, sidebar row and card. */
  title: string;
  /** One line under its title on the index pages. Required of an article; a folder may leave it out. */
  summary?: string;
  /** The page's `<meta name="description">` (else its summary) — read and checked, and handed on by `blogPageMeta`; nothing sets the meta tag yet. */
  description?: string;
  /** Pins the article to the top of its folder, in ascending order; a folder's place among its siblings. */
  order?: number;
  /** `YYYY-MM-DD` — published. A folder sorts its unpinned articles by it, newest first. */
  date?: string;
  /** `YYYY-MM-DD` — last changed in substance. */
  updated?: string;
  tags?: string[];
  /** In `yarn dev` only, marked; absent from a production build. */
  draft?: boolean;
  /**
   * The page's share image — a PNG or JPEG beside the file, named
   * relative to it (`./cover.png`, `../guides.png`), with `imageAlt`. A
   * translation's own is taken first in its language; a folder's index
   * gives one to every page under it that has none. Read and checked (the
   * build plugin also fails on a file that is not there), handed on by
   * `blogPageMeta` for the head, and the article's own is the picture on its
   * card (`ArticleCards`). An image in the text is an `<ArticleImage>`.
   */
  image?: string;
  imageAlt?: string;
  /** Old addresses (paths under `/blog/`) that redirect here — a moved article's links keep working. */
  redirectFrom?: string[];
  /** A series' own: the Blog paths of its articles, in reading order. */
  articles?: string[];
};

export type ArticleFileKind = "article" | "folder" | "series";

/**
 * **The folder of the series** — `articles/series/<name>.mdx` is a series,
 * at `/blog/series/<name>`; `series/index.mdx` names and introduces the page
 * that lists them, `/blog/series`. Only at the articles' root, and it holds
 * no article of its own.
 */
export const SERIES_FOLDER = "series";

/**
 * **The site's start page** — `articles/start.mdx` (+ `start.he.mdx`): an
 * article like any other, checked and compiled the same way, but shown at
 * `/` instead of `/blog/start`, and listed in no index, sidebar or card of
 * the Blog (`views/blog/articles.ts`, `START_PAGE`). Only at the articles'
 * root: `guides/start.mdx` is an ordinary article.
 */
export const START_PAGE_PATH = "start";

/** **The addresses of the tags' pages** — `/blog/tags`, `/blog/tags/<slug>`: made from the articles' `tags`, so no file may sit there. */
export const TAGS_FOLDER = "tags";

/** A tag's own part of its page's address: `Search engines` → `search-engines`. Empty for a tag with no Latin letter or digit. */
export const tagSlug = (tag: string): string =>
  tag.normalize("NFKD").replace(/\p{M}+/gu, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

/** Every key the schema knows, in the order a file lists them. */
export const FRONTMATTER_KEYS = [
  "title",
  "summary",
  "description",
  "order",
  "date",
  "updated",
  "tags",
  "draft",
  "image",
  "imageAlt",
  "redirectFrom",
  "articles",
] as const satisfies readonly (keyof ArticleFrontmatter)[];

export type FrontmatterKey = (typeof FRONTMATTER_KEYS)[number];

/** The keys an article's translation carries — the rest it takes from the English file. */
export const TRANSLATION_KEYS: readonly FrontmatterKey[] = ["title", "summary", "description", "image", "imageAlt"];

/** The keys a folder's `index.mdx` takes — its share image too, the one for every page under it with none nearer. */
export const FOLDER_KEYS: readonly FrontmatterKey[] = ["title", "summary", "description", "order", "image", "imageAlt"];

/** The keys an article's English file takes: every one but a series' list. */
export const ARTICLE_KEYS: readonly FrontmatterKey[] = FRONTMATTER_KEYS.filter((key) => key !== "articles");

/** The keys a series' file takes: its words, its place among the series, and its articles. */
export const SERIES_KEYS: readonly FrontmatterKey[] = [...FOLDER_KEYS, "articles"];

const ENGLISH_KEYS: Record<ArticleFileKind, readonly FrontmatterKey[]> = { article: ARTICLE_KEYS, folder: FOLDER_KEYS, series: SERIES_KEYS };

/** What a kind of file is called where a key is not its own. */
const KIND_WORDS: Record<ArticleFileKind, { whose: string; file: string }> = {
  article: { whose: "an article's", file: "an article" },
  folder: { whose: "a folder's", file: "a folder's index" },
  series: { whose: "a series'", file: "a series" },
};

/** The keys a file of this kind and language may carry. */
export const keysFor = (kind: ArticleFileKind, language: string): readonly FrontmatterKey[] =>
  language === "en" ? ENGLISH_KEYS[kind] : TRANSLATION_KEYS;

/* --- the file's text ------------------------------------------------ */

/** A `---` block at the very top of a file — the only place remark-frontmatter reads one. */
const FRONTMATTER_BLOCK = /^---[ \t]*\r?\n(?:([\s\S]*?)\r?\n)?---[ \t]*(?:\r?\n|$)/;

/**
 * A file's text as its frontmatter (the YAML between the fences, `undefined`
 * for a file with no block) and its body — the blank lines that separate the
 * two dropped, so `joinFrontmatter` puts the same file back together.
 */
export const splitFrontmatter = (source: string): { yaml: string | undefined; body: string } => {
  const match = FRONTMATTER_BLOCK.exec(source);
  if (match === null) return { yaml: undefined, body: source };
  const yaml = match[1] === undefined ? "" : `${match[1]}\n`;
  return { yaml, body: source.slice(match[0].length).replace(/^(?:[ \t]*\r?\n)+/, "") };
};

/** The one file again: `---`, the YAML, `---`, a blank line, the body. No YAML, no block. */
export const joinFrontmatter = (yaml: string | undefined, body: string): string => {
  if (yaml === undefined) return body;
  const block = `---\n${yaml === "" || yaml.endsWith("\n") ? yaml : `${yaml}\n`}---\n`;
  return body.trim() === "" ? block : `${block}\n${body}`;
};

/** The YAML parsed — or why it does not parse, and on which line of the YAML (1-based). */
export const parseFrontmatterYaml = (
  yaml: string,
): { ok: true; data: unknown } | { ok: false; message: string; line?: number } => {
  const document = parseDocument(yaml, { prettyErrors: true });
  const error = document.errors[0];
  // The message's first line, without the position the library writes after it — `line` carries that.
  if (error !== undefined) return { ok: false, message: error.message.split("\n")[0].replace(/ at line \d+, column \d+:?$/, ""), line: error.linePos?.[0].line };
  return { ok: true, data: document.toJS() as unknown };
};

/* --- the file's name ------------------------------------------------ */

export type ArticleFileName = {
  /** The file under `articles/`, without `.mdx` — `getting-started/first-steps.he`, `guides/index`. */
  file: string;
  /** The article's or the folder's address under `/blog/` — `getting-started/first-steps`, `guides`, `""` for the Blog's own index. */
  path: string;
  /** The two letters before `.mdx`, `en` when there are none. Not necessarily one the app ships — that is a validation. */
  language: string;
  kind: ArticleFileKind;
};

/**
 * `getting-started/first-steps.he.mdx` → the article `getting-started/first-steps` in Hebrew; `guides/index.mdx` → the
 * folder `guides`; `series/basics.mdx` → the series `series/basics`.
 */
export const articleFileName = (name: string): ArticleFileName => {
  const file = name.replace(/\.mdx$/, "");
  const match = /^(.+?)(?:\.([a-z]{2}))?$/.exec(file);
  const stem = match?.[1] ?? file;
  const language = match?.[2] ?? "en";
  const parts = stem.split("/");
  if (parts.at(-1) === "index") return { file, path: parts.slice(0, -1).join("/"), language, kind: "folder" };
  return { file, path: stem, language, kind: parts.length > 1 && parts[0] === SERIES_FOLDER ? "series" : "article" };
};

/* --- the schema ------------------------------------------------------ */

/** What is wrong with a file's metadata — under the key it is about, when it is about one. */
export type FrontmatterIssue = { key?: string; message: string };

const isText = (value: unknown): value is string => typeof value === "string" && value.trim() !== "";
const isTextList = (value: unknown): value is string[] => Array.isArray(value) && value.every(isText);
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const isIsoDate = (value: unknown): value is string =>
  typeof value === "string" && ISO_DATE.test(value) && new Date(`${value}T00:00:00Z`).toISOString().startsWith(value);
/** A Blog path — lower-case words and dashes, `/` between folders, no leading slash. */
const BLOG_PATH = /^[a-z0-9][a-z0-9-]*(?:\/[a-z0-9][a-z0-9-]*)*$/;

/** A share image's path: relative to the file (`./`, `../`), a PNG or a JPEG — what every previewer takes. */
const isShareImagePath = (value: unknown): value is string =>
  typeof value === "string" && /^\.\.?\/(?:[^/\\]+\/)*[^/\\]+\.(?:png|jpe?g)$/i.test(value);

const list = (keys: readonly string[]): string => `${keys.slice(0, -1).join(", ")} and ${keys.at(-1)}`;

/**
 * **One file's metadata, checked** against the schema — for a file of this
 * kind (an article or a folder's index) in this language. The frontmatter
 * comes back typed only when nothing is wrong with it.
 */
export const validateFrontmatter = (
  data: unknown,
  { kind, language }: { kind: ArticleFileKind; language: string },
): { frontmatter?: ArticleFrontmatter; issues: FrontmatterIssue[] } => {
  if (data === undefined || data === null) {
    return { issues: [{ message: "has no frontmatter — a --- block at its top holding at least its title" }] };
  }
  if (typeof data !== "object" || Array.isArray(data)) return { issues: [{ message: "its frontmatter is not a map of keys" }] };

  const issues: FrontmatterIssue[] = [];
  const record = data as Record<string, unknown>;
  const allowed = keysFor(kind, language);
  const known = new Set<string>(FRONTMATTER_KEYS);
  for (const key of Object.keys(record)) {
    if (!known.has(key)) issues.push({ key, message: `unknown key "${key}"` });
    else if (!allowed.includes(key as FrontmatterKey)) {
      issues.push({
        key,
        message:
          ENGLISH_KEYS[kind].includes(key as FrontmatterKey)
            ? `"${key}" belongs to the English file — a translation carries only ${list(TRANSLATION_KEYS)}`
            : `"${key}" is not ${KIND_WORDS[kind].whose} — ${KIND_WORDS[kind].file} takes ${list(allowed)}`,
      });
    }
  }

  const has = (key: FrontmatterKey) => record[key] !== undefined && record[key] !== null;
  if (!isText(record.title)) issues.push({ key: "title", message: has("title") ? "title must be words" : "title is required" });
  if (kind !== "folder" && !isText(record.summary)) issues.push({ key: "summary", message: has("summary") ? "summary must be words" : "summary is required" });
  else if (kind === "folder" && has("summary") && !isText(record.summary)) issues.push({ key: "summary", message: "summary must be words" });
  if (has("description") && !isText(record.description)) issues.push({ key: "description", message: "description must be words" });
  if (has("order") && (typeof record.order !== "number" || !Number.isFinite(record.order))) issues.push({ key: "order", message: "order must be a number" });
  for (const key of ["date", "updated"] as const) {
    if (has(key) && !isIsoDate(record[key])) issues.push({ key, message: `${key} must be a date, YYYY-MM-DD` });
  }
  if (has("tags") && !isTextList(record.tags)) issues.push({ key: "tags", message: "tags must be a list of words" });
  if (has("draft") && typeof record.draft !== "boolean") issues.push({ key: "draft", message: "draft must be true or false" });
  if (has("image") && !isShareImagePath(record.image)) {
    issues.push({ key: "image", message: "image must be a PNG or JPEG beside the file — ./cover.png, ../guides.jpg" });
  }
  if (has("imageAlt") && !isText(record.imageAlt)) issues.push({ key: "imageAlt", message: "imageAlt must be words" });
  if (language === "en" && has("image") && !has("imageAlt")) issues.push({ key: "imageAlt", message: "imageAlt is required with an image — what the image shows" });
  if (language === "en" && has("imageAlt") && !has("image")) issues.push({ key: "image", message: "imageAlt without an image" });
  if (has("redirectFrom") && !(isTextList(record.redirectFrom) && record.redirectFrom.every((path) => BLOG_PATH.test(path)))) {
    issues.push({ key: "redirectFrom", message: "redirectFrom must be a list of Blog paths — guides/old-name, no leading slash" });
  }
  if (kind === "series" && language === "en") {
    const { articles } = record;
    if (!isTextList(articles) || articles.length === 0 || !articles.every((path) => BLOG_PATH.test(path))) {
      issues.push({ key: "articles", message: "articles must list the series' articles in order, as Blog paths — guides/first-page, no leading slash" });
    } else {
      const twice = articles.filter((path, index) => articles.indexOf(path) !== index);
      if (twice.length > 0) issues.push({ key: "articles", message: `articles lists ${[...new Set(twice)].join(", ")} twice` });
    }
  }

  return issues.length === 0 ? { frontmatter: record as ArticleFrontmatter, issues } : { issues };
};

/* --- the body -------------------------------------------------------- */

/**
 * The first `# ` heading of a body, outside its fenced code — `undefined` for
 * none. The screen draws the title as the page's one `h1`, so a body's own
 * `#` would be a second.
 */
export const topLevelHeadingLine = (body: string): string | undefined => {
  // The open fence's run of backticks or tildes (three or more); it closes on a run of the same character, at least as long.
  let fence: string | undefined;
  for (const line of body.split(/\r?\n/)) {
    const marker = /^\s{0,3}(`{3,}|~{3,})(.*)$/.exec(line);
    if (marker !== null) {
      const [, run, rest] = marker;
      if (fence === undefined) fence = run;
      else if (run[0] === fence[0] && run.length >= fence.length && rest.trim() === "") fence = undefined;
      continue;
    }
    if (fence === undefined && /^\s{0,3}#(?:\s|$)/.test(line)) return line.trim();
  }
  return undefined;
};

/* --- the whole Blog --------------------------------------------------- */

/** One file of the Blog, read: what its name says, its metadata, and whether it has a document below it. */
export type ArticleManifestEntry = ArticleFileName & {
  language: AppLanguage;
  meta: ArticleFrontmatter;
  /** A body to render — a frontmatter-only translation has none, and shows its title over the English document. */
  hasBody: boolean;
  /** Its article's `draft`, translations included (the key lives in the English file). */
  draft: boolean;
};

/** A file under `articles/`, as text — `name` relative to it, `.mdx` and all. */
export type ArticleSourceFile = { name: string; text: string };

/** Problems that fail the build, each naming its file; and what only deserves a warning. */
export type ArticleManifest = { entries: ArticleManifestEntry[]; errors: string[]; warnings: string[] };

const isAppLanguage = (language: string): language is AppLanguage => (supportedLanguages as readonly string[]).includes(language);

/**
 * **Every file of the Blog, read and held to each other** — what the build
 * plugin turns into the manifest the app reads. Beyond each file's own
 * schema: a language the app ships, an English file under every
 * translation, a body under every English article, no path that is both an
 * article and a folder, every `redirectFrom` unique and naming no live page,
 * every series' article there and in no other series, every tag written one
 * way and with an address of its own; a folder with no
 * `index.mdx` is a warning (it is titled by its path).
 */
export const readArticleFiles = (files: readonly ArticleSourceFile[]): ArticleManifest => {
  const errors: string[] = [];
  const warnings: string[] = [];
  const read: (ArticleFileName & { language: AppLanguage; meta: ArticleFrontmatter; hasBody: boolean })[] = [];

  for (const { name, text } of [...files].sort((a, b) => a.name.localeCompare(b.name))) {
    const fileName = articleFileName(name);
    const where = `articles/${name}`;
    if (!isAppLanguage(fileName.language)) {
      errors.push(`${where}: "${fileName.language}" is not a language the app ships (${supportedLanguages.join(", ")})`);
      continue;
    }
    const { yaml, body } = splitFrontmatter(text);
    let data: unknown;
    if (yaml !== undefined) {
      const parsed = parseFrontmatterYaml(yaml);
      if (!parsed.ok) {
        // The YAML's line, plus the opening `---`: the file's.
        errors.push(`${where}: its frontmatter does not parse${parsed.line === undefined ? "" : ` (line ${parsed.line + 1})`} — ${parsed.message}`);
        continue;
      }
      data = parsed.data;
    }
    const { frontmatter, issues } = validateFrontmatter(data, fileName);
    if (frontmatter === undefined) {
      errors.push(...issues.map((issue) => `${where}: ${issue.message}`));
      continue;
    }
    const hasBody = body.trim() !== "";
    if (fileName.kind === "article" && fileName.language === "en" && !hasBody) {
      errors.push(`${where}: has no body — the English file is the article's document, which every language falls back to`);
      continue;
    }
    const topHeading = topLevelHeadingLine(body);
    if (topHeading !== undefined) {
      errors.push(`${where}: has a # heading ("${topHeading}") — the page's title is its h1, so the document starts at ##`);
      continue;
    }
    read.push({ ...fileName, language: fileName.language, meta: frontmatter, hasBody });
  }

  const english = new Map(read.filter((entry) => entry.language === "en").map((entry) => [`${entry.kind}:${entry.path}`, entry]));
  for (const entry of read) {
    if (entry.language !== "en" && !english.has(`${entry.kind}:${entry.path}`)) {
      errors.push(`articles/${entry.file}.mdx: is a translation with no English file (${entry.kind === "folder" ? `${entry.path === "" ? "" : `${entry.path}/`}index` : entry.path}.mdx)`);
    }
  }

  const articles = new Set(read.filter((entry) => entry.kind === "article").map((entry) => entry.path));
  const folders = new Set<string>();
  for (const path of articles) {
    const parts = path.split("/").slice(0, -1);
    for (let depth = 1; depth <= parts.length; depth += 1) folders.add(parts.slice(0, depth).join("/"));
  }
  for (const entry of read) if (entry.kind === "folder" && entry.path !== "") folders.add(entry.path);

  const series = read.filter((entry) => entry.kind === "series" && entry.language === "en");
  if (series.length > 0) folders.add(SERIES_FOLDER);
  if (articles.has(SERIES_FOLDER)) errors.push(`articles/${SERIES_FOLDER}.mdx: ${SERIES_FOLDER} is the address of the Blog's series — name the article something else`);
  const seriesOf = new Map<string, string>();
  for (const { file, path, language } of read) {
    if (language === "en" && path.startsWith(`${SERIES_FOLDER}/`) && file.split("/").length > 2) {
      errors.push(`articles/${file}.mdx: a series is a file directly in ${SERIES_FOLDER}/, which holds no folders`);
    }
  }
  for (const { file, meta } of series) {
    const where = `articles/${file}.mdx`;
    for (const article of meta.articles ?? []) {
      if (article === START_PAGE_PATH) errors.push(`${where}: articles lists ${article}, the site's start page, which is not in the Blog`);
      else if (!articles.has(article)) errors.push(`${where}: articles lists ${article}, which is no article`);
      else if (seriesOf.has(article)) errors.push(`${where}: ${article} is in ${seriesOf.get(article)} already — an article is in one series`);
      else seriesOf.set(article, where);
    }
  }
  for (const path of articles) if (path !== SERIES_FOLDER && folders.has(path)) errors.push(`articles/${path}.mdx: ${path} is both an article and a folder`);
  for (const folder of [...folders].sort()) {
    if (!english.has(`folder:${folder}`)) warnings.push(`articles/${folder}/: has no index.mdx — the folder is titled by its path`);
  }

  const seriesPaths = new Set(series.map((entry) => entry.path));
  const tags = new Map<string, { tag: string; where: string }>();
  for (const { kind, path, file, meta } of read) {
    const where = `articles/${file}.mdx`;
    if (path === TAGS_FOLDER || path.startsWith(`${TAGS_FOLDER}/`)) errors.push(`${where}: ${TAGS_FOLDER} is the address of the Blog's tags — name the ${kind} something else`);
    for (const tag of meta.tags ?? []) {
      const slug = tagSlug(tag);
      const first = tags.get(slug);
      if (slug === "") errors.push(`${where}: the tag "${tag}" has no Latin letter or digit to make its address of`);
      else if (first === undefined) tags.set(slug, { tag, where });
      else if (first.tag !== tag) errors.push(`${where}: the tags "${tag}" and "${first.tag}" (${first.where}) have one address, ${TAGS_FOLDER}/${slug} — write them the same`);
    }
  }

  const redirects = new Map<string, string>();
  for (const entry of read) {
    for (const from of entry.meta.redirectFrom ?? []) {
      const where = `articles/${entry.file}.mdx`;
      if (articles.has(from) || folders.has(from) || seriesPaths.has(from) || from === TAGS_FOLDER || from.startsWith(`${TAGS_FOLDER}/`)) errors.push(`${where}: redirectFrom ${from} is a page of its own`);
      else if (redirects.has(from)) errors.push(`${where}: redirectFrom ${from} is claimed by ${redirects.get(from)} too`);
      else redirects.set(from, where);
    }
  }

  const entries = read.map((entry) => ({ ...entry, draft: english.get(`${entry.kind}:${entry.path}`)?.meta.draft === true }));
  return { entries, errors, warnings };
};

/**
 * **What a production build lists**: no draft, and no word of one — a series'
 * list loses its draft articles, and a series left with none is out too.
 */
export const publishedEntries = (entries: readonly ArticleManifestEntry[]): ArticleManifestEntry[] => {
  const drafts = new Set(entries.filter((entry) => entry.draft && entry.kind === "article").map((entry) => entry.path));
  const published = entries
    .filter((entry) => !entry.draft)
    .map((entry) =>
      entry.meta.articles === undefined ? entry : { ...entry, meta: { ...entry.meta, articles: entry.meta.articles.filter((path) => !drafts.has(path)) } },
    );
  const empty = new Set(published.filter((entry) => entry.meta.articles?.length === 0).map((entry) => entry.path));
  return published.filter((entry) => entry.kind !== "series" || !empty.has(entry.path));
};
