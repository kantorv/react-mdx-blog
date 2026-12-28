import { describe, expect, it } from "vitest";

import { supportedLanguages } from "../../languages";
import { BLOG_ARTICLES } from "./articles";
import { blogFeed, blogFeedPath } from "./blogFeed";

/* The RSS feed the static build writes, parsed as a reader parses it. */

const parse = (xml: string) => new DOMParser().parseFromString(xml, "text/xml");
const texts = (document: Document, selector: string) => [...document.querySelectorAll(selector)].map((node) => node.textContent);

describe("the Blog's feed", () => {
  it("is well-formed in every language, its links absolute and in that language", () => {
    for (const language of supportedLanguages) {
      const feed = parse(blogFeed(language, "https://example.org/app/"));
      expect(feed.querySelector("parsererror")).toBeNull();
      expect(texts(feed, "channel > language")).toEqual([language]);
      const prefix = `https://example.org/app/${language === "en" ? "" : `${language}/`}`;
      expect(feed.getElementsByTagName("atom:link")[0].getAttribute("href")).toBe(`${prefix}rss.xml`);
      for (const link of texts(feed, "item > link")) expect(link?.startsWith(`${prefix}blog/`), link ?? "").toBe(true);
    }
    expect(supportedLanguages.map(blogFeedPath)).toEqual(["/rss.xml", "/he/rss.xml"]);
  });

  it("holds every published, dated article, newest first — no draft, though this run lists one", () => {
    const feed = parse(blogFeed("en", "https://example.org/"));
    const published = BLOG_ARTICLES.filter((article) => !article.draft && article.date !== undefined);
    expect(texts(feed, "item > title").sort()).toEqual(published.map((article) => article.title.en).sort());
    const dates = texts(feed, "item > pubDate").map((date) => Date.parse(date ?? ""));
    expect(dates).toEqual([...dates].sort((a, b) => b - a));
    const guide = [...feed.querySelectorAll("item")].find((item) => item.querySelector("title")?.textContent === "The author guide")!;
    expect(guide.querySelector("pubDate")?.textContent).toBe("Sat, 28 Nov 2026 00:00:00 GMT");
    expect([...guide.querySelectorAll("category")].map((node) => node.textContent)).toEqual(["mdx", "images", "translation"]);
  });
});
