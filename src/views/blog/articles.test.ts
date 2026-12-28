import { describe, expect, it } from "vitest";
import routesSource from "../../routes.tsx?raw";
import { supportedLanguages } from "../../languages";
import {
  articleDocument, articleFiles, articleRelativePath, BLOG_ARTICLES, BLOG_FOLDERS, BLOG_ROOT, blogArticleCount,
  blogArticlesInTreeOrder, blogFolderChain, blogFolderContents, blogPageOf, blogParentOf, blogPathOf,
  BLOG_SERIES, BLOG_SERIES_INDEX, BLOG_TAGS, blogSeriesOf, compareBlogArticles, folderDocument, seriesDocument, articleAddressOf, findArticleEntry, findBlogArticle, START_PAGE, withSeriesInOrder, type BlogArticleEntry,
} from "./articles";
import { START_PAGE_PATH } from "../../lib/articleFrontmatter";
import { MDX_EMBEDS, mdxComponents } from "./mdxComponents";

/* The Blog's registry, built from the shipped articles' own frontmatter. Run under Vitest, which serves like `yarn dev`: the draft is listed. */

const articlePaths = BLOG_ARTICLES.map((a) => a.path);
const folderPaths = BLOG_FOLDERS.map((f) => f.path);
const pathsIn = (folder: string) => blogFolderContents(folder).articles.map((a) => a.path);

const GUIDE = "writing-an-article/guide";
const AGENT_GUIDE = "running-the-site/agent-guide";
const DRAFT = "writing-an-article/a-draft";
const TOUR = "getting-started/the-blog-and-its-tools";
const EDITOR_GUIDE = "writing-an-article/mdx-editor";
const DIAGRAMS = "writing-an-article/diagrams";
const COMPONENTS = "writing-an-article/components";
const LANGUAGES = "running-the-site/languages";
const FIRST_STEPS = "getting-started/first-steps";

describe("the Blog's registry", () => {
  it("names each article and each folder once, with no overlap", () => {
    expect(new Set(articlePaths).size).toBe(articlePaths.length);
    expect(new Set(folderPaths).size).toBe(folderPaths.length);
    expect(articlePaths.filter((p) => folderPaths.includes(p))).toEqual([]);
  });

  it("files every article in a folder — or at the root — and nests every folder in one", () => {
    for (const path of [...articlePaths, ...folderPaths]) {
      const parent = blogParentOf(path);
      expect(parent === "" || folderPaths.includes(parent), `${path}'s folder ${parent}`).toBe(true);
    }
  });

  it("has an English document for every article", () => {
    const english = articleFiles().filter((f) => f.language === "en");
    expect(english.map((f) => f.path).sort()).toEqual([...articlePaths].sort());
    expect(english.every((f) => f.hasBody)).toBe(true);
  });

  it("has every published article and folder in every language the app ships, the draft aside", () => {
    for (const article of BLOG_ARTICLES.filter((a) => !a.draft)) {
      for (const language of supportedLanguages) {
        expect(article.title[language], `${article.path} in ${language}`).toBeTruthy();
        expect(article.summary[language], `${article.path} in ${language}`).toBeTruthy();
        expect(article.languages, article.path).toContain(language);
      }
    }
    for (const folder of [...BLOG_FOLDERS, BLOG_ROOT!]) {
      for (const language of supportedLanguages) expect(folder.title[language], `${folder.path} in ${language}`).toBeTruthy();
    }
  });

  it("reads titles, dates, tags and share images from frontmatter, in each language", () => {
    expect(BLOG_ROOT?.title).toMatchObject({ en: "All articles", he: "כל המאמרים" });
    expect(BLOG_FOLDERS.find((f) => f.path === "writing-an-article")?.title).toMatchObject({ en: "Writing", he: "כתיבה" });
    expect(BLOG_FOLDERS.find((f) => f.path === "getting-started")?.title).toMatchObject({ en: "About the site", he: "על האתר" });
    expect(BLOG_ARTICLES.find((a) => a.path === FIRST_STEPS)).toMatchObject({
      title: { en: "First steps", he: "צעדים ראשונים" },
      date: "2026-11-28",
      tags: ["publishing"],
      languages: expect.arrayContaining(["en", "he"]),
      // Relative to `articles/`; the Hebrew file has its own words for it, not its own file.
      image: { en: "getting-started/cover.png" },
      imageAlt: { en: expect.stringMatching(/^A sketch/), he: expect.stringMatching(/^סקיצה/) },
    });
  });

  it("gives every published article and series a cover of its own, described in each language", () => {
    for (const page of [...BLOG_ARTICLES.filter((a) => !a.draft), ...BLOG_SERIES]) {
      expect(page.image?.en, page.path).toMatch(/\.png$/);
      for (const language of supportedLanguages) expect(page.imageAlt?.[language], `${page.path} in ${language}`).toBeTruthy();
    }
  });

  it("lists the draft, marked, under Vitest as in yarn dev — with no translation and an old address", () => {
    expect(BLOG_ARTICLES.filter((a) => a.draft).map((a) => a.path)).toEqual([DRAFT]);
    expect(BLOG_ARTICLES.find((a) => a.path === DRAFT)).toMatchObject({ languages: ["en"], redirectFrom: ["writing-an-article/draft"] });
  });

  it("is served by one route, with no line per article", () => {
    const blogRoutes = [...routesSource.matchAll(/path:\s*"(\/blog[^"]*)"/g)].map((m) => m[1]);
    expect(blogRoutes).toEqual(["/blog/*"]);
  });
});

describe("the Blog's tree", () => {
  it("lists a folder's contents one level down, in order", () => {
    // Folders by their `order`: About the site (10), Writing (20), Running the site (30).
    expect(blogFolderContents("").folders.map((f) => f.path)).toEqual(["getting-started", "writing-an-article", "running-the-site"]);
    expect(pathsIn("")).toEqual([]);
    expect(pathsIn("getting-started")).toEqual([FIRST_STEPS, TOUR]);
    expect(pathsIn("running-the-site")).toEqual([LANGUAGES, AGENT_GUIDE]);
    // Pinned by `order`: the guide (10), the components (11), diagrams (12), the editor (15), then the draft (20).
    expect(pathsIn("writing-an-article")).toEqual([GUIDE, COMPONENTS, DIAGRAMS, EDITOR_GUIDE, DRAFT]);
    expect(blogArticleCount("writing-an-article")).toBe(5);
    expect(blogArticlesInTreeOrder()).toEqual([...blogFolderContents("getting-started").articles, ...blogFolderContents("writing-an-article").articles, ...blogFolderContents("running-the-site").articles]);
  });

  it("puts pinned articles first, then dated newest first, then by title", () => {
    const entry = (path: string, more: Partial<BlogArticleEntry> = {}): BlogArticleEntry => ({
      path, title: { en: path }, summary: { en: "" }, draft: false, languages: ["en"], ...more,
    });
    const sorted = [
      entry("b-undated"), entry("old", { date: "2025-01-01" }), entry("pinned-2", { order: 2 }),
      entry("a-undated"), entry("new", { date: "2026-06-01" }), entry("pinned-1", { order: 1 }),
    ].sort(compareBlogArticles);
    expect(sorted.map((a) => a.path)).toEqual(["pinned-1", "pinned-2", "new", "old", "a-undated", "b-undated"]);
  });

  it("keeps a series' parts in reading order among their folder's articles, in the places their dates give them", () => {
    const entry = (path: string, more: Partial<BlogArticleEntry> = {}): BlogArticleEntry => ({ path, title: { en: path }, summary: { en: "" }, draft: false, languages: ["en"], ...more });
    const sorted = [entry("a/pinned", { order: 1 }), entry("a/three"), entry("a/single"), entry("b/four"), entry("a/one"), entry("a/two")];
    const paths = (series: string[][]) => withSeriesInOrder(sorted, series).map((article) => article.path);
    // The single article stays; the other folder's part takes no place here; a pinned part keeps its own.
    expect(paths([["a/one", "a/two", "a/three", "b/four", "a/pinned"]])).toEqual(["a/pinned", "a/one", "a/single", "b/four", "a/two", "a/three"]);
    expect(paths([])).toEqual(sorted.map((article) => article.path));
  });

  it("walks the folders above an article, for breadcrumbs", () => {
    expect(blogFolderChain(GUIDE).map((f) => f.path)).toEqual(["writing-an-article"]);
    expect(blogFolderChain("top-level")).toEqual([]);
  });

  it("falls back to the English document where a language has none", () => {
    expect(articleDocument(FIRST_STEPS, "he")?.language).toBe("he");
    expect(articleDocument(DRAFT, "he")?.language).toBe("en");
    expect(articleDocument(DRAFT, "en")?.language).toBe("en");
    expect(articleDocument("nowhere", "en")).toBeUndefined();
    // An index that is frontmatter alone has no introduction.
    expect(folderDocument("", "he")).toBeUndefined();
    expect(folderDocument("writing-an-article", "en")).toBeUndefined();
  });

  it("tells what each address under /blog/ is", () => {
    expect(blogPageOf("")).toEqual({ kind: "folder", folder: undefined });
    expect(blogPageOf("writing-an-article")).toMatchObject({ kind: "folder", folder: { path: "writing-an-article" } });
    expect(blogPageOf(GUIDE)).toMatchObject({ kind: "article", article: { path: GUIDE } });
    expect(blogPageOf("writing-an-article/draft")).toMatchObject({ kind: "redirect", to: { path: DRAFT } });
    expect(blogPageOf("nowhere")).toEqual({ kind: "missing" });
    expect(blogPathOf("/blog/getting-started/")).toBe("getting-started");
    expect(blogPathOf("/blog")).toBe("");
  });

  it("resolves a file's relative path against its folder", () => {
    expect(articleRelativePath("getting-started/first-steps", "./cover.png")).toBe("getting-started/cover.png");
    expect(articleRelativePath("a/b/c", "../d.png")).toBe("a/d.png");
    expect(articleRelativePath("index", "./x.jpg")).toBe("x.jpg");
  });
});

describe("the Blog's series", () => {
  it("lists each series' articles in its own order, across folders, in every language the app ships", () => {
    expect(BLOG_SERIES.map((series) => series.path)).toEqual(["series/your-first-article"]);
    const [series] = BLOG_SERIES;
    expect(series.articles.map((article) => article.path)).toEqual([FIRST_STEPS, GUIDE, COMPONENTS, DIAGRAMS]);
    for (const { title, summary } of [series, BLOG_SERIES_INDEX!]) {
      for (const language of supportedLanguages) expect(title[language] && summary?.[language], language).toBeTruthy();
    }
    expect(seriesDocument(series.path, "he")?.language).toBe("he");
  });

  it("knows an article's series and its part, and leaves the folders as they are", () => {
    expect(blogSeriesOf(GUIDE)).toEqual({ series: BLOG_SERIES[0], index: 1 });
    expect(blogSeriesOf(AGENT_GUIDE)).toBeUndefined();
    expect(blogSeriesOf(DRAFT)).toBeUndefined();
    expect(folderPaths).not.toContain("series");
    expect(articlePaths.filter((path) => path.startsWith("series/"))).toEqual([]);
  });

  it("has a page for each and one for them all", () => {
    expect(blogPageOf("series")).toEqual({ kind: "series-index", folder: BLOG_SERIES_INDEX });
    expect(blogPageOf("series/your-first-article")).toEqual({ kind: "series", series: BLOG_SERIES[0] });
    expect(blogPageOf("series/nowhere")).toEqual({ kind: "missing" });
  });
});

describe("the Blog's tags", () => {
  it("lists every tag once, by name, each with its articles newest first", () => {
    const names = BLOG_TAGS.map((tag) => tag.name);
    expect(names).toEqual([...new Set(BLOG_ARTICLES.flatMap((a) => a.tags ?? []))].sort((a, b) => a.localeCompare(b)));
    const mdx = BLOG_TAGS.find((tag) => tag.name === "mdx")!;
    expect(mdx.path).toBe("tags/mdx");
    expect(mdx.articles.map((a) => a.path)).toEqual([COMPONENTS, EDITOR_GUIDE, GUIDE, AGENT_GUIDE]);
    // A tag that is on one article alone leads nowhere new.
    for (const tag of BLOG_TAGS) expect(tag.articles.length, tag.name).toBeGreaterThan(1);
  });

  it("has a page for each and one for them all", () => {
    expect(blogPageOf("tags")).toEqual({ kind: "tags-index" });
    expect(blogPageOf("tags/mdx")).toMatchObject({ kind: "tag", tag: { name: "mdx" } });
    expect(blogPageOf("tags/nowhere")).toEqual({ kind: "missing" });
  });
});

describe("what an article may embed", () => {
  it("is one list, each named, described and shown by example, every one of them in the map", () => {
    const map = mdxComponents({ code: "Code", table: "Table", task: { done: "Done", open: "Open" }, diagram: { diagram: "D", source: "S", error: "E" } });
    expect(MDX_EMBEDS.map((e) => e.name)).toEqual(["ArticleImage", "EmbedRow", "Callout", "NavCards", "RecentArticles", "Tabs", "Tab", "Steps", "Details", "Kbd", "FileTree"]);
    for (const embed of MDX_EMBEDS) {
      expect(map[embed.name], embed.name).toBe(embed.component);
      expect(embed.description, embed.name).not.toBe("");
      expect(embed.example, embed.name).toContain(`<${embed.name}`);
    }
    // Markdown is the design system's: headings, code, tables.
    for (const tag of ["h2", "h3", "p", "a", "pre", "code", "table", "ul", "ol", "li"]) expect(map[tag], tag).toBeDefined();
  });
});

describe("the start page", () => {
  it("is articles/start.mdx, in both languages — and none of the Blog's", () => {
    expect(START_PAGE).toMatchObject({ path: START_PAGE_PATH, title: { en: "Welcome", he: "ברוכים הבאים" }, languages: expect.arrayContaining(["en", "he"]) });
    expect(BLOG_ARTICLES.some((article) => article.path === START_PAGE_PATH)).toBe(false);
    expect(findBlogArticle(START_PAGE_PATH)).toBeUndefined();
    expect(findArticleEntry(START_PAGE_PATH)).toBe(START_PAGE);
    expect(blogPageOf(START_PAGE_PATH)).toEqual({ kind: "missing" });
    expect(articleAddressOf(START_PAGE_PATH)).toBe("/");
    expect(articleAddressOf("getting-started/first-steps")).toBe("/blog/getting-started/first-steps");
  });
});
