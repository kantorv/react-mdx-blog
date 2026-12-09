import { describe, expect, it } from "vitest";

import { countByCategory, filterListings, installCommand, LISTINGS, listingById, NO_FILTER } from "./marketplaceData";

const ids = (filter: Partial<typeof NO_FILTER>, language: "en" | "he" = "en") =>
  filterListings(LISTINGS, { ...NO_FILTER, ...filter }, language).map((listing) => listing.id);

/* The skills marketplace's sample catalog and its filter (`marketplaceData.ts`). */
describe("the skills marketplace's catalog", () => {
  it("gives every listing a unique id, a summary and description in both languages, and a client it runs in", () => {
    expect(new Set(LISTINGS.map((listing) => listing.id)).size).toBe(LISTINGS.length);
    for (const listing of LISTINGS) {
      expect(listing.summary.he, listing.id).toBeTruthy();
      expect(listing.description.he, listing.id).toBeTruthy();
      expect(listing.worksWith.length, listing.id).toBeGreaterThan(0);
    }
  });

  it("keeps everything with no filter, the trending first", () => {
    const all = ids({});
    expect(all).toHaveLength(LISTINGS.length);
    expect(all.slice(0, 2)).toEqual(["design-lens", "review-crew"]);
  });

  it("matches every word of the query against the name, publisher, tags and summary, in either language", () => {
    expect(ids({ query: "SQL" })).toEqual(["query-scout"]);
    expect(ids({ query: "northwind review" })).toEqual(["review-crew"]);
    expect(ids({ query: "מחסן" }, "he")).toEqual(["query-scout"]);
    expect(ids({ query: "warehouse" }, "he")).toEqual(["query-scout"]);
    expect(ids({ query: "nothing-like-this" })).toEqual([]);
  });

  it("narrows by kind, category, client and verified publisher, and sorts", () => {
    expect(ids({ kinds: ["mcp"] }).sort()).toEqual(["incident-desk", "query-scout"]);
    expect(ids({ category: "data" }).sort()).toEqual(["query-scout", "sheet-wrangler"]);
    expect(ids({ kinds: ["mcp"], category: "design" })).toEqual([]);
    expect(ids({ clients: ["api"], verifiedOnly: true }).sort()).toEqual(["brand-voice", "query-scout", "review-crew", "test-pilot"]);
    expect(ids({ sort: "installs" })[0]).toBe("review-crew");
    expect(ids({ sort: "newest" })[0]).toBe("access-check");
  });

  it("counts each shelf, and writes the install command per client and kind", () => {
    expect(countByCategory(LISTINGS)).toEqual({ engineering: 3, writing: 3, data: 2, design: 2, marketing: 1, operations: 1 });
    const crew = listingById("review-crew")!;
    expect(installCommand(crew, "code")).toBe("/plugin install review-crew@skillyard");
    expect(installCommand(crew, "api")).toBe("npx skillyard add review-crew");
    expect(installCommand(listingById("query-scout")!, "code")).toBe("claude mcp add query-scout -- npx -y @skillyard/query-scout");
  });
});
