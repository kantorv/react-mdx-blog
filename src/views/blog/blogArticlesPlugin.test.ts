import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import { blogArticles } from "../../../plugins/blogArticles";

/* The build's Blog plugin: `virtual:blog-articles` from a folder of article files. */

let dir: string;
const made: string[] = [];
const write = (files: Record<string, string>) => {
  dir = mkdtempSync(join(tmpdir(), "blog-articles-"));
  made.push(dir);
  for (const [name, text] of Object.entries(files)) {
    mkdirSync(join(dir, name, ".."), { recursive: true });
    writeFileSync(join(dir, name), text);
  }
};
afterEach(() => {
  for (const each of made.splice(0)) rmSync(each, { recursive: true, force: true });
});

const manifestCode = (
  command: "build" | "serve",
  context = { warn: vi.fn(), error: vi.fn((message: string) => { throw new Error(message); }) },
) => {
  const plugin = blogArticles({ dir: join(dir, "articles") });
  (plugin.configResolved as (config: unknown) => void)({ root: dir, command });
  const id = (plugin.resolveId as (id: string) => string | undefined)("virtual:blog-articles");
  expect(id).toBe("\0virtual:blog-articles");
  return (plugin.load as unknown as (this: typeof context, id: string) => string).call(context, id!);
};

const ARTICLES = {
  "articles/news/index.mdx": "---\ntitle: News\n---\n",
  "articles/news/out.mdx": "---\ntitle: Out now\nsummary: S\n---\n\n## Out\n\nPublished words.\n",
  "articles/news/out.he.mdx": "---\ntitle: יצא\nsummary: ס\n---\n",
  "articles/news/soon.mdx": "---\ntitle: Coming soon\nsummary: S\ndraft: true\n---\n\n## Soon\n\nSecret words.\n",
  "articles/news/soon.he.mdx": "---\ntitle: בקרוב\nsummary: ס\n---\n\nמילים סודיות.\n",
};

const searchCode = (command: "build" | "serve", language: string) => {
  const plugin = blogArticles({ dir: join(dir, "articles") });
  (plugin.configResolved as (config: unknown) => void)({ root: dir, command });
  const id = (plugin.resolveId as (id: string) => string | undefined)(`virtual:blog-search/${language}`);
  return (plugin.load as unknown as (id: string) => string)(id!);
};

describe("the Blog's manifest plugin", () => {
  it("gives the search each language's text, lazily — English where there is no body, and no draft in a build", () => {
    write(ARTICLES);
    expect(manifestCode("build")).toContain('he: () => import("virtual:blog-search/he")');
    expect(searchCode("serve", "en")).toContain("Secret words.");
    expect(searchCode("serve", "he")).toContain("מילים סודיות");
    const built = searchCode("build", "he");
    expect(built).toBe('export default [{"path":"news/out","language":"en","sections":[{"heading":"Out","level":2,"text":"Published words."}]}];\n');
    expect(searchCode("build", "en")).not.toContain("soon");
  });

  it("lists every file's metadata, and a lazy import for each body only", () => {
    write(ARTICLES);
    const code = manifestCode("serve");
    expect(code).toContain('import("/articles/news/out.mdx")');
    expect(code).toMatch(/file: "news\/out\.he".*load: undefined/);
    expect(code).toMatch(/file: "news\/soon".*draft: true/);
  });

  it("leaves every draft out of a production build", () => {
    write(ARTICLES);
    const code = manifestCode("build");
    expect(code).toContain("Out now");
    expect(code).not.toContain("soon");
    expect(code).not.toContain("Coming soon");
  });

  it("leaves a draft out of its series' list too", () => {
    write({ ...ARTICLES, "articles/series/news.mdx": "---\ntitle: The news\nsummary: S\narticles: [news/soon, news/out]\n---\n" });
    expect(manifestCode("serve")).toContain('"articles":["news/soon","news/out"]');
    const code = manifestCode("build");
    expect(code).toContain('"articles":["news/out"]');
    expect(code).not.toContain("soon");
  });

  it("fails the build naming the file, and warns of a folder with no index", () => {
    write({
      ...ARTICLES,
      "articles/news/bad.mdx": "---\nsummary: S\nslug: x\n---\n\nWords.\n",
      "articles/other/alone.mdx": "---\ntitle: Alone\nsummary: S\n---\n\nWords.\n",
    });
    const context = { warn: vi.fn(), error: vi.fn((message: string) => { throw new Error(message); }) };
    expect(() => manifestCode("build", context)).toThrow(/articles\/news\/bad\.mdx: unknown key "slug"/);
    expect(context.warn).toHaveBeenCalledWith("articles/other/: has no index.mdx — the folder is titled by its path");
  });

  it("fails on a translation carrying a structural key, and on one with no English file", () => {
    write({
      "articles/news/out.mdx": "---\ntitle: Out\nsummary: S\n---\n\nWords.\n",
      "articles/news/out.he.mdx": "---\ntitle: יצא\nsummary: ס\ndate: 2026-01-01\n---\n",
      "articles/news/gone.he.mdx": "---\ntitle: אין\nsummary: ס\n---\n",
    });
    expect(() => manifestCode("build")).toThrow(/articles\/news\/out\.he\.mdx/);
    expect(() => manifestCode("build")).toThrow(/articles\/news\/gone\.he\.mdx: is a translation with no English file/);
  });

  it("fails on a # heading in a body, but not on one in fenced code", () => {
    write({
      "articles/news/index.mdx": "---\ntitle: News\n---\n",
      "articles/news/fenced.mdx": "---\ntitle: F\nsummary: S\n---\n\nWords.\n\n```sh\n# a comment\n```\n",
      "articles/news/titled.mdx": "---\ntitle: T\nsummary: S\n---\n\n# Titled again\n\nWords.\n",
    });
    expect(() => manifestCode("build")).toThrow(/articles\/news\/titled\.mdx: has a # heading \("# Titled again"\)/);
    expect(() => manifestCode("build")).not.toThrow(/fenced/);
  });

  it("fails on a share image that is not beside the article, and takes one that is", () => {
    write({
      ...ARTICLES,
      "articles/news/cover.png": "not really a picture",
      "articles/news/out.mdx": "---\ntitle: Out now\nsummary: S\nimage: ./cover.png\nimageAlt: A cover\n---\n\nWords.\n",
    });
    expect(manifestCode("build")).toContain('"image":"./cover.png"');
    write({ ...ARTICLES, "articles/news/out.mdx": "---\ntitle: Out now\nsummary: S\nimage: ./gone.png\nimageAlt: A cover\n---\n\nWords.\n" });
    expect(() => manifestCode("build")).toThrow("articles/news/out.mdx: image ./gone.png is not there");
  });
});
