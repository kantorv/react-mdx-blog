import { describe, expect, it } from "vitest";

import { STARTUPS } from "./data/all";
import { STARTUP_INDEX } from "./startupIndex";
import type { Startup, Text } from "./startupTypes";

/** Every `{ en, he }` text in a startup's data, with where it is. */
const textsOf = (startup: Startup): { path: string; text: Text }[] => {
  const found: { path: string; text: Text }[] = [];
  const walk = (value: unknown, path: string) => {
    if (value === null || typeof value !== "object") return;
    const record = value as Record<string, unknown>;
    if (typeof record.en === "string" && Object.keys(record).every((key) => key === "en" || key === "he")) {
      found.push({ path, text: record as Text });
      return;
    }
    for (const [key, child] of Object.entries(record)) walk(child, `${path}.${key}`);
  };
  walk(startup, startup.id);
  return found;
};

/* The startup sites' data (`data/`) against their index (`startupIndex.ts`) and what the pages expect. */
describe("the startup sites' data", () => {
  it("has a site for every startup the sidebar lists, in the same order", () => {
    expect(STARTUPS.map((startup) => startup.id)).toEqual(STARTUP_INDEX.map((entry) => entry.id));
    expect(STARTUPS.map((startup) => startup.name)).toEqual(STARTUP_INDEX.map((entry) => entry.name));
  });

  it("opens every site on its home page, and gives each page an address of its own", () => {
    for (const startup of STARTUPS) {
      expect(startup.pages[0]?.id, startup.id).toBe("");
      const ids = startup.pages.map((page) => page.id);
      expect(new Set(ids).size, startup.id).toBe(ids.length);
      expect(ids.every((id) => /^[a-z-]*$/.test(id)), startup.id).toBe(true);
      expect(startup.pages.length, startup.id).toBeGreaterThanOrEqual(2);
    }
  });

  it("gives each section an id of its own on its page, and a hero that shows a picture one", () => {
    for (const startup of STARTUPS) {
      for (const page of startup.pages) {
        const ids = page.sections.map((section) => section.id);
        expect(new Set(ids).size, `${startup.id}/${page.id}`).toBe(ids.length);
        if (["split", "stage", "editorial", "prompt"].includes(page.hero.layout)) expect(page.hero.picture, `${startup.id}/${page.id}`).toBeDefined();
      }
    }
  });

  it("writes every word in Hebrew too", () => {
    for (const startup of STARTUPS) {
      const missing = textsOf(startup).filter(({ text }) => !text.he?.trim());
      expect(missing.map(({ path }) => path)).toEqual([]);
    }
  });

  it("dates what it dates in the past, as real ISO days", () => {
    const dates = STARTUPS.flatMap((startup) =>
      startup.pages.flatMap((page) =>
        page.sections.flatMap((section) => {
          switch (section.kind) {
            case "changelog":
              return section.entries.map((entry) => entry.date);
            case "articles":
              return section.items.flatMap((item) => (item.date === undefined ? [] : [item.date]));
            case "milestones":
            case "values":
              return section.items.map((item) => item.date);
            default:
              return [];
          }
        }),
      ),
    );
    for (const date of dates) {
      expect(date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(Number.isNaN(Date.parse(date)), date).toBe(false);
    }
  });

  it("gives each site a look of its own, and together covers the layouts, the looks and the section kinds", () => {
    const looks = STARTUPS.map((startup) => JSON.stringify(startup.look));
    expect(new Set(looks).size).toBe(STARTUPS.length);
    const layouts = new Set(STARTUPS.flatMap((startup) => startup.pages.map((page) => page.hero.layout)));
    expect(layouts).toEqual(new Set(["centered", "split", "stage", "editorial", "prompt", "minimal", "page"]));
    for (const key of ["type", "backdrop", "accent", "corners", "nav", "scheme", "frame"] as const) {
      expect(new Set(STARTUPS.map((startup) => startup.look[key])).size, key).toBeGreaterThan(1);
    }
    const kinds = new Set(STARTUPS.flatMap((startup) => startup.pages.flatMap((page) => page.sections.map((section) => section.kind))));
    // Every kind the page can draw is used by at least one site.
    for (const kind of [
      "logos", "statement", "values", "agentPrompt", "bento", "features", "featureRows", "featureTabs", "stats", "quote", "quotes", "steps", "code",
      "pricing", "calculator", "compare", "faq", "cta", "changelog", "customers", "team", "story", "jobs", "security", "integrations", "articles",
      "newsletter", "regions", "beforeAfter", "prompts", "investors", "milestones",
    ]) {
      expect(kinds, kind).toContain(kind);
    }
  });
});
