import { describe, expect, it } from "vitest";

import { blogPageMeta } from "./blogPageMeta";

/* A Blog page's metadata, from its path and the registry alone — what the screens title the page with, and what a later `<meta>` or prerender step reads. */

describe("blogPageMeta", () => {
  it("describes an article: its title, description, share image, dates, tags and languages", () => {
    expect(blogPageMeta("getting-started/first-steps", "en")).toEqual({
      kind: "article",
      path: "getting-started/first-steps",
      title: "First steps",
      description: "A first look at the app's shell, and the way from an MDX file to a page of the Blog.",
      image: "getting-started/cover.png",
      imageAlt: expect.stringMatching(/^A sketch of the app's window/),
      published: "2026-11-28",
      modified: "2026-11-28",
      tags: ["start", "shell"],
      languages: expect.arrayContaining(["en", "he"]),
    });
  });

  it("is in the page's language: the Hebrew words, the English file where there is no Hebrew one", () => {
    expect(blogPageMeta("getting-started/first-steps", "he")).toMatchObject({
      title: "צעדים ראשונים",
      description: "מבט ראשון על המעטפת של האפליקציה, והדרך מקובץ MDX לעמוד בבלוג.",
      image: "getting-started/cover.png",
      imageAlt: expect.stringMatching(/^סקיצה/),
    });
    expect(blogPageMeta("writing-an-article/a-draft", "he")).toMatchObject({ title: "A draft", languages: ["en"] });
  });

  it("falls back to the summary for a description, and to the folder's image for its own", () => {
    const draft = blogPageMeta("writing-an-article/a-draft", "en");
    expect(draft.description).toBe("What a draft looks like — here in yarn dev, marked; nowhere in the built app.");
    expect(draft.image).toBe("writing-an-article/folder-cover.png");
  });

  it("describes a folder by its name and summary, and the Blog's own index by its description alone", () => {
    expect(blogPageMeta("writing-an-article", "he")).toEqual({
      kind: "folder", path: "writing-an-article", title: "כתיבת מאמר", description: "איך כותבים מאמר, לאנשים ולסוכני קוד.",
      image: "writing-an-article/folder-cover.png", imageAlt: expect.stringMatching(/עיפרון/), languages: expect.arrayContaining(["en", "he"]),
    });
    const root = blogPageMeta("", "en");
    expect(root).toMatchObject({ kind: "folder", path: "", languages: expect.arrayContaining(["en", "he"]) });
    expect(root.title).toBeUndefined();
    expect(root.description).toMatch(/^The Blog of this app/);
  });

  it("describes a series, and the page listing them", () => {
    expect(blogPageMeta("series/your-first-article", "he")).toEqual({
      kind: "series", path: "series/your-first-article", title: "המאמר הראשון שלכם",
      description: "ממבט ראשון על האתר ועד מאמר משלכם, עם הרכיבים והתרשימים שלו.",
      image: "series/your-first-article.png", imageAlt: expect.stringMatching(/^ארבעה עמודים/), languages: expect.arrayContaining(["en", "he"]),
    });
    expect(blogPageMeta("series", "en")).toMatchObject({ kind: "series", path: "series", title: "Series", description: "Articles meant to be read in order, one after the other." });
  });

  it("describes a tag's page, and the page of them all, in the reader's language", () => {
    expect(blogPageMeta("tags/mdx", "en")).toMatchObject({ kind: "tag", path: "tags/mdx", title: "#mdx", description: "Every article tagged mdx.", languages: ["en", "he"] });
    expect(blogPageMeta("tags", "he")).toMatchObject({ kind: "tag", path: "tags", title: "תגיות", description: "כל הנושאים שהמאמרים מסומנים בהם." });
  });

  it("gives an old address its article's canonical path, and nothing for a missing one", () => {
    expect(blogPageMeta("writing-an-article/draft", "en")).toEqual({ kind: "redirect", path: "writing-an-article/a-draft", title: "A draft", languages: ["en"] });
    expect(blogPageMeta("nowhere", "en")).toEqual({ kind: "missing", path: "nowhere", languages: [] });
  });
});
