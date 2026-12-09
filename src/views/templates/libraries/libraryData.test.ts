import { describe, expect, it } from "vitest";

import { LIBRARIES } from "./data";
import { LIBRARY_INDEX } from "./libraryIndex";
import type { Library, Text } from "./libraryTypes";

/** Every `{ en, he }` text in a library's data, with where it is. */
const textsOf = (library: Library): { path: string; text: Text }[] => {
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
  walk(library, library.id);
  return found;
};

/* The libraries' data (`data/`) against their index (`libraryIndex.ts`) and the page's expectations. */
describe("the library pages' data", () => {
  it("has a page for every library the sidebar lists, in the same order", () => {
    expect(LIBRARIES.map((library) => library.id)).toEqual(LIBRARY_INDEX.map((entry) => entry.id));
    expect(LIBRARIES.map((library) => library.name)).toEqual(LIBRARY_INDEX.map((entry) => entry.name));
  });

  it("ends every page with its call to install, the anchor the bar's “Get started” points at", () => {
    for (const library of LIBRARIES) {
      const last = library.sections.at(-1);
      expect(last?.kind, library.id).toBe("cta");
      expect(last?.id, library.id).toBe("get-started");
      expect(library.sections.filter((section) => section.kind === "cta"), library.id).toHaveLength(1);
    }
  });

  it("gives each section an id of its own, and a split hero a picture", () => {
    for (const library of LIBRARIES) {
      const ids = library.sections.map((section) => section.id);
      expect(new Set(ids).size, library.id).toBe(ids.length);
      if (library.hero.layout === "split") expect(library.hero.picture, library.id).toBeDefined();
    }
  });

  it("writes every word in Hebrew too", () => {
    for (const library of LIBRARIES) {
      const missing = textsOf(library).filter(({ text }) => !text.he?.trim());
      expect(missing.map(({ path }) => path)).toEqual([]);
    }
  });

  it("puts the library first in each benchmark, and gives every contender a positive result", () => {
    for (const library of LIBRARIES) {
      const benches = [
        ...library.sections.flatMap((section) => (section.kind === "benchmark" ? section.benches : [])),
        ...(library.hero.picture?.kind === "bench" ? [library.hero.picture.bench] : []),
      ];
      for (const bench of benches) {
        expect(bench.rows[0].name.toLowerCase(), `${library.id}/${bench.id}`).toBe(library.id);
        expect(bench.rows.every((row) => row.value > 0), `${library.id}/${bench.id}`).toBe(true);
      }
    }
  });

  it("covers the hero layouts and the section kinds the page can draw", () => {
    expect(new Set(LIBRARIES.map((library) => library.hero.layout))).toEqual(new Set(["centered", "split", "docs"]));
    const kinds = new Set(LIBRARIES.flatMap((library) => library.sections.map((section) => section.kind)));
    for (const kind of ["features", "featureCode", "logos", "stats", "benchmark", "compare", "table", "steps", "quotes", "sponsors", "faq", "releases", "sizes", "requirements", "ecosystem", "agents", "tools", "roadmap", "demo", "cta"]) {
      expect(kinds, kind).toContain(kind);
    }
  });
});
