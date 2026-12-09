import { describe, expect, it } from "vitest";

import { LIBRARY_INDEX } from "../libraries/libraryIndex";
import { STARTUP_INDEX, startupPagePath } from "../startups/startupIndex";
import { templateStepOf } from "./templateNavigator";

describe("templateStepOf", () => {
  it("steps within a folder, in the sidebar's order, and stops at its ends", () => {
    const second = LIBRARY_INDEX[1];
    const step = templateStepOf(`/templates/libraries/${second.id}`);
    expect(step).toMatchObject({ previous: `/templates/libraries/${LIBRARY_INDEX[0].id}`, next: `/templates/libraries/${LIBRARY_INDEX[2].id}`, position: 2, count: LIBRARY_INDEX.length });
    expect(templateStepOf(`/templates/libraries/${LIBRARY_INDEX[0].id}`)?.previous).toBeUndefined();
    expect(templateStepOf(`/templates/libraries/${LIBRARY_INDEX[LIBRARY_INDEX.length - 1].id}`)?.next).toBeUndefined();
  });

  it("keeps the folder's own screens together, apart from its sub-folders", () => {
    expect(templateStepOf("/templates/sign-in")).toMatchObject({ next: "/templates/sign-up", position: 1, count: 7 });
    expect(templateStepOf("/templates/dashboard")).toMatchObject({ previous: "/templates/marketing", next: "/templates/employees" });
    expect(templateStepOf("/templates/employees")?.next).toBeUndefined();
  });

  it("steps from a page nested under a template, from that template", () => {
    expect(templateStepOf("/templates/employees/42/edit")).toMatchObject({ previous: "/templates/dashboard", position: 7 });
    const plate = STARTUP_INDEX.findIndex((startup) => startup.id === "plate");
    const startup = templateStepOf("/templates/startups/plate/pricing");
    expect(startup?.previous).toBe(startupPagePath(STARTUP_INDEX[plate - 1].id, ""));
    expect(startup?.next).toBe(startupPagePath(STARTUP_INDEX[plate + 1].id, ""));
    expect(templateStepOf("/templates/skills-marketplace/plugins/other")).toMatchObject({ previous: "/templates/skills-marketplace/browse", next: "/templates/skills-marketplace/product" });
  });

  it("sits before the first template on a folder's own page, and on the index", () => {
    expect(templateStepOf("/templates/libraries")).toMatchObject({ next: `/templates/libraries/${LIBRARY_INDEX[0].id}`, position: 0 });
    expect(templateStepOf("/templates/libraries")?.previous).toBeUndefined();
    expect(templateStepOf("/templates")).toMatchObject({ next: "/templates/sign-in", position: 0 });
  });

  it("is null where the address is no template's page", () => {
    expect(templateStepOf("/items")).toBeNull();
    expect(templateStepOf("/templates/nope")).toBeNull();
    expect(templateStepOf("/")).toBeNull();
  });
});
