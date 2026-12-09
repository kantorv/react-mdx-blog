import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes, useLocation } from "react-router";

import { SECTIONS } from "../../../design-system/components/sections";
import AppThemeWithLang from "../../../theme/AppThemeWithLang";
import DesignMain from "./DesignMain";

/*
  The gallery's dev route: the design system's Base and Patterns tiers, one
  page per component. The gallery itself is
  `design-system/gallery/DesignGallery.test.tsx`.
*/

function Where() {
  return <span data-testid="where">{useLocation().pathname}</span>;
}

const mount = (entry: string) =>
  render(
    <AppThemeWithLang>
      <MemoryRouter initialEntries={[entry]}>
        <Routes>
          <Route path="/dev/design/*" element={<DesignMain />} />
        </Routes>
        <Where />
      </MemoryRouter>
    </AppThemeWithLang>,
  );

const where = () => screen.getByTestId("where").textContent;

/** A base component's page: where `/dev/design` lands. */
const BASE_PAGE = new RegExp(`^/dev/design/${SECTIONS[0].id}/[A-Za-z]+$`);

const follows = (first: Element, second: Element) => (first.compareDocumentPosition(second) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0;

describe("the design gallery's route", () => {
  it("shows Base, then Patterns, and no Blocks tier", () => {
    mount("/dev/design");
    const base = screen.getByTestId("design-gallery-nav-base");
    const patterns = screen.getByTestId("design-gallery-nav-patterns");
    expect(follows(base, patterns)).toBe(true);
    expect(screen.queryByTestId("design-gallery-nav-blocks")).toBeNull();
  });

  it("lands /dev/design on a base component's page", () => {
    mount("/dev/design");
    expect(where()).toMatch(BASE_PAGE);
  });

  it("lands a section's own link on its first component", () => {
    mount(`/dev/design/${SECTIONS[0].id}`);
    expect(where()).toMatch(BASE_PAGE);
  });
});
