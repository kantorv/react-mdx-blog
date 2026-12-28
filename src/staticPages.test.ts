import { describe, expect, it } from "vitest";
import { matchRoutes } from "react-router";

import { appRoutes } from "./routes";
import { STATIC_PAGE_SOURCES, staticPagePaths } from "./staticPages";
import { blogRedirects, blogStaticPaths } from "./views/blog/blogStaticPages";

/* The one list of pages a static build writes (`yarn build:static`, `.claude/rules/static-pages.md`). */

describe("staticPagePaths", () => {
  it("lists the front page and every published Blog page, each once", () => {
    const paths = staticPagePaths();
    expect(paths[0]).toBe("/");
    expect(paths).toEqual(expect.arrayContaining(["/blog", "/blog/getting-started", "/blog/series", "/blog/series/your-first-article", "/blog/tags", "/blog/tags/mdx", "/blog/getting-started/first-steps", "/blog/writing-an-article/guide"]));
    expect(new Set(paths).size).toBe(paths.length);
    expect(STATIC_PAGE_SOURCES.length).toBeGreaterThanOrEqual(2);
  });

  it("leaves a draft out, even where the manifest lists it (dev, tests)", () => {
    expect(blogStaticPaths()).not.toContain("/blog/writing-an-article/a-draft");
    // The moved articles' old addresses; the draft's is not among them.
    expect(blogRedirects().map(({ from }) => from).sort()).toEqual(["/blog/getting-started/languages", "/blog/writing-an-article/agent-guide", "/blog/writing-an-article/the-blog-and-its-tools"]);
  });

  it("names only pages a route answers — never the not-found screen — unprefixed and with no trailing slash", () => {
    for (const path of staticPagePaths()) {
      expect(path, path).toMatch(/^\/(?:[a-z0-9-]+(?:\/[a-z0-9-]+)*)?$/);
      const matches = matchRoutes(appRoutes, path) ?? [];
      expect(matches.at(-1)?.route.path, path).not.toBe("*");
    }
  });
});
