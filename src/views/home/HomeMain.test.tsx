import { describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";

import AppThemeWithLang from "../../theme/AppThemeWithLang";
import HomeMain from "./HomeMain";

/*
  Home's cards — what `/` shows when there is no start page
  (`articles/start.mdx`, `routes.tsx`). Rendered directly: with the shipped
  start page the route never reaches it.
*/
describe("the home screen's cards", () => {
  it("links a card to each section's first screen", () => {
    render(
      <AppThemeWithLang>
        <MemoryRouter>
          <HomeMain />
        </MemoryRouter>
      </AppThemeWithLang>,
    );
    const cards = screen.getByRole("list");
    // The Blog's folder is a page of its own: its card goes there.
    expect(within(cards).getByRole("link", { name: "Blog" })).toHaveAttribute("href", "/blog");
    // A folder pinned to the sidebar's foot is the app's own tools, not a section (Development, dev-only); nor is Settings.
    expect(within(cards).queryByRole("link", { name: "Development" })).toBeNull();
    expect(within(cards).queryByRole("link", { name: "Settings" })).toBeNull();
  });
});
