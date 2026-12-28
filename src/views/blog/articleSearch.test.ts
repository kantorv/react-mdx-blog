import { describe, expect, it } from "vitest";
import { searchTexts } from "virtual:blog-articles";

import { excerptOf, fold, markedParts, searchArticles, searchSeries, searchWords, sortHits, type SearchText } from "./articleSearch";
import { BLOG_ARTICLES, type BlogArticleEntry } from "./articles";

const article = (path: string, title: string, more: Partial<BlogArticleEntry> = {}): BlogArticleEntry => ({ path, title: { en: title }, summary: { en: "S" }, draft: false, languages: ["en"], ...more });
const text = (path: string, ...sections: [string | undefined, string][]): SearchText => ({
  path,
  language: "en",
  sections: sections.map(([heading, words]) => (heading === undefined ? { text: words } : { heading, level: 2, text: words })),
});
const articles = [
  article("a", "Colour and contrast", { date: "2026-01-01" }),
  article("b", "Pictures", { date: "2026-03-01", tags: ["contrast"] }),
  article("c", "Notes", { date: "2026-02-01" }),
];
const texts = [
  text("a", [undefined, "Start here."], ["Drafts", "Nothing."]),
  text("b", ["Alt text", "Words for a picture."], ["Drafts and dates", "A draft is not published."]),
  text("c", [undefined, "A low contrast is hard to read; drafts are elsewhere."]),
];
const paths = (query: string, given: readonly SearchText[] | undefined = texts) => searchArticles(articles, query, given).map((hit) => hit.article.path);

describe("the Blog's search", () => {
  it("finds in the title, then the tags, then the text", () => {
    expect(paths("contrast")).toEqual(["a", "b", "c"]);
  });

  it("wants every word, wherever each is", () => {
    expect(paths("contrast draft")).toEqual(["a", "b", "c"]);
    expect(paths("contrast picture")).toEqual(["b"]);
    expect(paths("contrast zebra")).toEqual([]);
  });

  it("searches what the registry has until the text is there", () => {
    expect(searchArticles(articles, "contrast").map((hit) => hit.article.path)).toEqual(["a", "b"]);
    expect(searchArticles(articles, "zebra")).toEqual([]);
  });

  it("names the best section, with its anchor and the words around the match", () => {
    const [hit] = searchArticles(articles, "draft published", texts);
    expect(hit.article.path).toBe("b");
    expect(hit.section).toEqual({ heading: "Drafts and dates", id: "drafts-and-dates", excerpt: "A draft is not published.", language: "en" });
    // A heading that says it all: how its section begins, not the word further on.
    const long = text("a", ["Images", `${"Put it beside. ".repeat(12)}An image.`]);
    expect(searchArticles([articles[0]], "images", [long])[0].section?.excerpt).toMatch(/^Put it beside\..{100,170} …$/);
    expect(searchArticles(articles, "low", texts)[0].section).toMatchObject({ heading: undefined, id: undefined });
  });

  it("takes case, accents and an English plural as the same word, and keeps places", () => {
    expect(searchWords("  Images CAFÉ images css ")).toEqual(["image", "cafe", "css"]);
    expect(fold("Été İ בָּ")).toHaveLength("Été İ בָּ".length);
    expect(markedParts("The Café, cafés", ["cafe"])).toEqual([
      { text: "The ", marked: false },
      { text: "Café", marked: true },
      { text: ", ", marked: false },
      { text: "café", marked: true },
      { text: "s", marked: false },
    ]);
  });

  it("cuts an excerpt between words, near the first match", () => {
    const long = `${"before ".repeat(40)}needle ${"after ".repeat(60)}`.trim();
    const excerpt = excerptOf(long, ["needle"]);
    expect(excerpt).toMatch(/^… before .*needle after .* …$/);
    expect(excerpt.length).toBeLessThan(200);
    expect(excerptOf("short", ["short"])).toBe("short");
  });

  it("sorts by date or title too", () => {
    const hits = searchArticles(articles, "");
    expect(sortHits(hits, "newest", "en").map((hit) => hit.article.path)).toEqual(["b", "c", "a"]);
    expect(sortHits(hits, "title", "en").map((hit) => hit.article.path)).toEqual(["a", "c", "b"]);
  });

  it("finds in the shipped articles what only their text says, in each language, and a series by its name", async () => {
    const { default: english } = await searchTexts.en();
    const found = searchArticles(BLOG_ARTICLES, "callout", english).map((hit) => hit.article.path);
    expect(found[0]).toBe("writing-an-article/components");
    expect(found.length).toBeGreaterThanOrEqual(3);
    const { default: hebrew } = await searchTexts.he();
    expect(hebrew.map((document) => document.path).sort()).toEqual(BLOG_ARTICLES.map((one) => one.path).sort());
    expect(hebrew.find((document) => document.path === "writing-an-article/guide")?.language).toBe("he");
    // The draft has no Hebrew body: its English text, marked so.
    expect(hebrew.find((document) => document.path === "writing-an-article/a-draft")?.language).toBe("en");
    expect(searchSeries("first article").map((series) => series.path)).toEqual(["series/your-first-article"]);
    expect(searchSeries("")).toEqual([]);
  });
});
