import { describe, expect, it } from "vitest";
import { supportedLanguages } from "../languages";

import {
  articleFileName, joinFrontmatter, keysFor, parseFrontmatterYaml, readArticleFiles, splitFrontmatter,
  topLevelHeadingLine, publishedEntries, tagSlug, validateFrontmatter, FRONTMATTER_KEYS, TRANSLATION_KEYS,
} from "./articleFrontmatter";
import { localizedText, localizedTextOf } from "./localizedText";

/* The Blog's frontmatter schema, pure: the file's text, its name, each key's rule, and the files held to each other. */

const issuesOf = (data: unknown, kind: "article" | "folder" | "series" = "article", language = "en") =>
  validateFrontmatter(data, { kind, language }).issues.map((issue) => issue.message);

describe("a file's text", () => {
  it("splits into its YAML and its body, and joins back into the same file", () => {
    const file = "---\ntitle: A\nsummary: B\n---\n\n## Body\n";
    const { yaml, body } = splitFrontmatter(file);
    expect(yaml).toBe("title: A\nsummary: B\n");
    expect(body).toBe("## Body\n");
    expect(joinFrontmatter(yaml, body)).toBe(file);
    expect(splitFrontmatter("No block")).toEqual({ yaml: undefined, body: "No block" });
    expect(joinFrontmatter("title: A", "")).toBe("---\ntitle: A\n---\n");
  });

  it("parses YAML, or says on which line it does not", () => {
    expect(parseFrontmatterYaml("title: A\ntags: [a, b]\n")).toEqual({ ok: true, data: { title: "A", tags: ["a", "b"] } });
    const bad = parseFrontmatterYaml("title: A\nsummary: [unclosed\n");
    expect(bad.ok).toBe(false);
  });

  it("finds a # heading outside fenced code only", () => {
    expect(topLevelHeadingLine("## Fine\n\n### Fine too\n")).toBeUndefined();
    expect(topLevelHeadingLine("Words\n\n# Title\n")).toBe("# Title");
    expect(topLevelHeadingLine("```sh\n# a comment\n```\n")).toBeUndefined();
    expect(topLevelHeadingLine("````mdx\n```js\n```\n# still code\n````\n")).toBeUndefined();
    expect(topLevelHeadingLine("#hashtag is no heading\n")).toBeUndefined();
  });
});

describe("a file's name", () => {
  it("is an article or a folder, in a language", () => {
    expect(articleFileName("getting-started/first-steps.mdx")).toEqual({ file: "getting-started/first-steps", path: "getting-started/first-steps", language: "en", kind: "article" });
    expect(articleFileName("getting-started/first-steps.he.mdx")).toMatchObject({ path: "getting-started/first-steps", language: "he", kind: "article" });
    expect(articleFileName("getting-started/index.mdx")).toMatchObject({ path: "getting-started", kind: "folder" });
    expect(articleFileName("series/basics.he.mdx")).toMatchObject({ path: "series/basics", language: "he", kind: "series" });
    expect(articleFileName("series/index.mdx")).toMatchObject({ path: "series", kind: "folder" });
    // Only at the root: a folder further down may be called so.
    expect(articleFileName("guides/series/one.mdx")).toMatchObject({ kind: "article" });
    expect(articleFileName("index.he.mdx")).toMatchObject({ path: "", language: "he", kind: "folder" });
  });
});

describe("the schema", () => {
  it("takes a whole article, and gives it back typed", () => {
    const data = {
      title: "T", summary: "S", description: "D", order: 1, date: "2026-11-28", updated: "2026-11-29", tags: ["a"],
      draft: false, image: "./cover.png", imageAlt: "A cover", redirectFrom: ["old/path"],
    };
    expect(validateFrontmatter(data, { kind: "article", language: "en" })).toEqual({ frontmatter: data, issues: [] });
  });

  it("requires a title, and an article's summary", () => {
    expect(issuesOf(undefined)).toEqual(["has no frontmatter — a --- block at its top holding at least its title"]);
    expect(issuesOf({ summary: "S" })).toEqual(["title is required"]);
    expect(issuesOf({ title: "T" })).toEqual(["summary is required"]);
    expect(issuesOf({ title: "T" }, "folder")).toEqual([]);
  });

  it("refuses unknown keys, bad values and a broken image pair", () => {
    expect(issuesOf({ title: "T", summary: "S", slug: "x" })).toEqual(['unknown key "slug"']);
    expect(issuesOf({ title: "T", summary: "S", date: "2026-02-30" })).toEqual(["date must be a date, YYYY-MM-DD"]);
    expect(issuesOf({ title: "T", summary: "S", order: "first" })).toEqual(["order must be a number"]);
    expect(issuesOf({ title: "T", summary: "S", tags: "a" })).toEqual(["tags must be a list of words"]);
    expect(issuesOf({ title: "T", summary: "S", draft: "yes" })).toEqual(["draft must be true or false"]);
    expect(issuesOf({ title: "T", summary: "S", image: "/abs.png", imageAlt: "x" })[0]).toMatch(/^image must be a PNG or JPEG/);
    expect(issuesOf({ title: "T", summary: "S", image: "./a.gif", imageAlt: "x" })[0]).toMatch(/^image must be a PNG or JPEG/);
    expect(issuesOf({ title: "T", summary: "S", image: "./a.png" })).toEqual(["imageAlt is required with an image — what the image shows"]);
    expect(issuesOf({ title: "T", summary: "S", redirectFrom: ["/lead/slash"] })[0]).toMatch(/^redirectFrom must be a list of Blog paths/);
  });

  it("keeps the structural keys in the English file, and the folder's keys to a folder", () => {
    expect(issuesOf({ title: "T", summary: "S", date: "2026-01-01" }, "article", "he")[0]).toMatch(/^"date" belongs to the English file/);
    expect(issuesOf({ title: "T", summary: "S", imageAlt: "Words" }, "article", "he")).toEqual([]);
    expect(issuesOf({ title: "T", tags: ["a"] }, "folder")[0]).toMatch(/^"tags" is not a folder's/);
    expect(keysFor("article", "en")).toEqual(FRONTMATTER_KEYS.filter((key) => key !== "articles"));
    expect(keysFor("article", "he")).toEqual(TRANSLATION_KEYS);
    expect(keysFor("folder", "he")).not.toContain("order");
  });

  it("takes a series: its words, its order and its articles, each once — a list no other file has", () => {
    const series = { title: "T", summary: "S", articles: ["guides/one", "two"] };
    expect(issuesOf(series, "series")).toEqual([]);
    expect(issuesOf({ ...series, order: 1, image: "./c.png", imageAlt: "C" }, "series")).toEqual([]);
    expect(issuesOf({ title: "T", articles: ["a"] }, "series")).toEqual(["summary is required"]);
    for (const articles of [undefined, [], "guides/one", ["/guides/one"]]) {
      expect(issuesOf({ title: "T", summary: "S", articles }, "series")[0]).toMatch(/^articles must list the series' articles in order/);
    }
    expect(issuesOf({ ...series, articles: ["a", "b", "a"] }, "series")).toEqual(["articles lists a twice"]);
    expect(issuesOf({ ...series, tags: ["x"] }, "series")[0]).toMatch(/^"tags" is not a series'/);
    expect(issuesOf(series, "article")[0]).toMatch(/^"articles" is not an article's/);
    expect(issuesOf({ title: "T", summary: "S" }, "series", "he")).toEqual([]);
    expect(issuesOf(series, "series", "he")[0]).toMatch(/^"articles" belongs to the English file/);
  });
});

describe("the files held to each other", () => {
  const file = (name: string, text: string) => ({ name, text });

  it("reads the Blog, a draft's translation marked a draft too", () => {
    const { entries, errors, warnings } = readArticleFiles([
      file("news/index.mdx", "---\ntitle: News\n---\n"),
      file("news/soon.mdx", "---\ntitle: Soon\nsummary: S\ndraft: true\n---\n\nWords.\n"),
      file("news/soon.he.mdx", "---\ntitle: בקרוב\nsummary: ס\n---\n"),
    ]);
    expect(errors).toEqual([]);
    expect(warnings).toEqual([]);
    expect(entries.map((e) => [e.file, e.hasBody, e.draft])).toEqual([
      ["news/index", false, false],
      ["news/soon.he", false, true],
      ["news/soon", true, true],
    ]);
  });

  it("names each file that fails, and warns of a folder with no index", () => {
    const { errors, warnings } = readArticleFiles([
      file("a.mdx", "---\ntitle: A\nsummary: S\n---\n"),
      file("b.fr.mdx", "---\ntitle: B\nsummary: S\n---\n\nMots.\n"),
      file("c.he.mdx", "---\ntitle: C\nsummary: S\n---\n"),
      file("d.mdx", "---\ntitle: [\n---\n\nWords.\n"),
      file("e/f.mdx", "---\ntitle: F\nsummary: S\nredirectFrom: [a]\n---\n\nWords.\n"),
      file("g.mdx", "---\ntitle: G\nsummary: S\n---\n\n# G\n"),
    ]);
    expect(errors).toEqual([
      "articles/a.mdx: has no body — the English file is the article's document, which every language falls back to",
      `articles/b.fr.mdx: "fr" is not a language the app ships (${supportedLanguages.join(", ")})`,
      expect.stringMatching(/^articles\/d\.mdx: its frontmatter does not parse \(line \d+\)/),
      'articles/g.mdx: has a # heading ("# G") — the page\'s title is its h1, so the document starts at ##',
      "articles/c.he.mdx: is a translation with no English file (c.mdx)",
    ]);
    expect(warnings).toEqual(["articles/e/: has no index.mdx — the folder is titled by its path"]);
  });

  it("refuses a path that is both an article and a folder, and an old address that is a page or claimed twice", () => {
    const { errors } = readArticleFiles([
      file("x.mdx", "---\ntitle: X\nsummary: S\n---\n\nWords.\n"),
      file("x/index.mdx", "---\ntitle: X folder\n---\n"),
      file("x/y.mdx", "---\ntitle: Y\nsummary: S\nredirectFrom: [x, old]\n---\n\nWords.\n"),
      file("z.mdx", "---\ntitle: Z\nsummary: S\nredirectFrom: [old]\n---\n\nWords.\n"),
    ]);
    expect(errors).toEqual([
      "articles/x.mdx: x is both an article and a folder",
      "articles/x/y.mdx: redirectFrom x is a page of its own",
      "articles/z.mdx: redirectFrom old is claimed by articles/x/y.mdx too",
    ]);
  });
});

describe("series", () => {
  const article = (path: string, more = "") => ({ name: `${path}.mdx`, text: `---\ntitle: ${path}\nsummary: S\n${more}---\n\nWords.\n` });
  const series = (name: string, articles: string[]) => ({ name: `series/${name}.mdx`, text: `---\ntitle: ${name}\nsummary: S\narticles: [${articles.join(", ")}]\n---\n` });
  const index = { name: "series/index.mdx", text: "---\ntitle: Series\n---\n" };

  it("may leave out its body, and span folders", () => {
    const { entries, errors, warnings } = readArticleFiles([article("a"), article("b"), index, series("basics", ["b", "a"])]);
    expect(errors).toEqual([]);
    expect(warnings).toEqual([]);
    expect(entries.find((entry) => entry.kind === "series")).toMatchObject({ path: "series/basics", hasBody: false, meta: { articles: ["b", "a"] } });
    expect(readArticleFiles([article("a"), series("basics", ["a"])]).warnings).toEqual(["articles/series/: has no index.mdx — the folder is titled by its path"]);
  });

  it("refuses an article that is not there, one in two series, the start page, a folder in series/ and an article at its address", () => {
    const { errors } = readArticleFiles([
      article("a"), article("b", "redirectFrom: [series/one]\n"), article("start"), article("series"), index,
      series("one", ["a", "gone", "start"]), series("two", ["b", "a"]), series("deep/three", ["b"]),
    ]);
    expect(errors.sort()).toEqual([
      "articles/b.mdx: redirectFrom series/one is a page of its own",
      "articles/series.mdx: series is the address of the Blog's series — name the article something else",
      "articles/series/deep/three.mdx: a series is a file directly in series/, which holds no folders",
      "articles/series/one.mdx: articles lists gone, which is no article",
      "articles/series/one.mdx: articles lists start, the site's start page, which is not in the Blog",
      "articles/series/two.mdx: a is in articles/series/one.mdx already — an article is in one series",
      "articles/series/two.mdx: b is in articles/series/deep/three.mdx already — an article is in one series",
    ].sort());
  });

  it("is published without its drafts, and not at all when they are all it has", () => {
    const { entries } = readArticleFiles([
      article("a"), article("soon", "draft: true\n"), article("later", "draft: true\n"), index,
      series("mixed", ["soon", "a"]), series("waiting", ["later"]),
      { name: "series/waiting.he.mdx", text: "---\ntitle: ממתינה\nsummary: ס\n---\n" },
    ]);
    const published = publishedEntries(entries);
    expect(published.map((entry) => entry.file)).toEqual(["a", "series/index", "series/mixed"]);
    expect(published.find((entry) => entry.kind === "series")?.meta.articles).toEqual(["a"]);
  });
});

describe("tags", () => {
  const article = (path: string, tags: string) => ({ name: `${path}.mdx`, text: `---\ntitle: T\nsummary: S\ntags: [${tags}]\n---\n\nWords.\n` });

  it("have an address each, from their Latin letters and digits", () => {
    expect(["mdx", "Search engines", "Café", "  a--b ", "עברית"].map(tagSlug)).toEqual(["mdx", "search-engines", "cafe", "a-b", ""]);
  });

  it("are written one way, and leave their addresses to the tags' pages", () => {
    const { errors } = readArticleFiles([
      article("a", "MDX, guide"), article("b", "mdx, guide"), article("c", "עברית"), article("tags", "x"),
      { name: "d.mdx", text: "---\ntitle: T\nsummary: S\nredirectFrom: [tags/old]\n---\n\nWords.\n" },
    ]);
    expect(errors).toEqual([
      'articles/b.mdx: the tags "mdx" and "MDX" (articles/a.mdx) have one address, tags/mdx — write them the same',
      'articles/c.mdx: the tag "עברית" has no Latin letter or digit to make its address of',
      "articles/tags.mdx: tags is the address of the Blog's tags — name the article something else",
      "articles/d.mdx: redirectFrom tags/old is a page of its own",
    ]);
  });
});

describe("a localized text", () => {
  it("is the language's, else English — and says which", () => {
    expect(localizedText({ en: "Blog", he: "בלוג" }, "he")).toBe("בלוג");
    expect(localizedText({ en: "Blog" }, "he")).toBe("Blog");
    expect(localizedTextOf({ en: "Blog" }, "he")).toEqual({ text: "Blog", language: "en" });
    expect(localizedTextOf({ en: "Blog", he: "בלוג" }, "he")).toEqual({ text: "בלוג", language: "he" });
  });
});
