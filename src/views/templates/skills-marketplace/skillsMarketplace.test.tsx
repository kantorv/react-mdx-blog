import { describe, expect, it } from "vitest";
import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import i18n from "../../../i18n";
import { expectNoAxeViolations, PAGE_STRUCTURE_RULES } from "../../../test/axe";
import { renderApp } from "../../../test/renderApp";

const cardNames = (list: HTMLElement) =>
  within(list)
    .getAllByRole("article")
    .map((card) => within(card).getByRole("heading", { level: 3 }).textContent?.replace("Verified publisher", "").trim());

/* The skills marketplace's pages (`skills-marketplace/`), at their routes with the whole app around them. */
describe("the skills marketplace template", () => {
  it("is reached from the sidebar's Templates folder, in a sub-folder of its own", async () => {
    const user = userEvent.setup();
    renderApp("/");
    const nav = screen.getByRole("navigation", { name: "Main navigation" });
    await user.click(within(nav).getByRole("button", { name: "Open Templates" }));
    await user.click(within(nav).getByRole("button", { name: "Skills marketplace" }));
    for (const [name, href] of [
      ["Marketplace home", "/templates/skills-marketplace"],
      ["Browse", "/templates/skills-marketplace/browse"],
      ["A listing's page", "/templates/skills-marketplace/plugins/review-crew"],
      ["A product page", "/templates/skills-marketplace/product"],
      ["A skill's page", "/templates/skills-marketplace/skill"],
    ]) {
      expect(within(nav).getByRole("link", { name })).toHaveAttribute("href", href);
    }
  });

  it("opens on a front page: its h1, its sections, the featured cards and the shelves", async () => {
    renderApp("/templates/skills-marketplace");
    await waitFor(() => expect(document.title).toBe("Skills marketplace — My App"));
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Give your agents the skills they are missing");
    expect(screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent)).toEqual([
      "Featured",
      "Browse by category",
      "Trending this week",
      "Recently added",
      "Built a skill your team can't do without?",
    ]);
    const bar = screen.getByRole("navigation", { name: "Marketplace" });
    expect(within(bar).getByRole("link", { name: "Discover" })).toHaveAttribute("aria-current", "page");
    expect(cardNames(screen.getByRole("list", { name: "Featured" }))).toEqual(["Review Crew", "Design Lens", "Locale Kit"]);
    expect(screen.getByRole("link", { name: /^Data/ })).toHaveAttribute("href", "/templates/skills-marketplace/browse?category=data");
    expect(screen.getAllByRole("link", { name: "Review Crew" })[0]).toHaveAttribute("href", "/templates/skills-marketplace/plugins/review-crew");
    await expectNoAxeViolations(document.documentElement, { enable: PAGE_STRUCTURE_RULES });
  });

  it("searches from the hero into Browse, the words in the address", async () => {
    const user = userEvent.setup();
    const { router } = renderApp("/templates/skills-marketplace");
    await user.type(screen.getByRole("searchbox", { name: "Search skills, plugins and MCP servers" }), "sql{Enter}");
    await waitFor(() => expect(router.state.location.pathname).toBe("/templates/skills-marketplace/browse"));
    expect(router.state.location.search).toBe("?q=sql");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Browse the marketplace");
    expect(screen.getByRole("heading", { level: 2, name: "1 result" })).toBeInTheDocument();
    expect(cardNames(screen.getByRole("list", { name: "Listings" }))).toEqual(["Query Scout"]);
  });

  it("filters Browse by kind and publisher, keeps the filter in the address, and clears it from an empty result", async () => {
    const user = userEvent.setup();
    const { router } = renderApp("/templates/skills-marketplace/browse?category=design");
    await waitFor(() => expect(document.title).toBe("Browse the marketplace — My App"));
    expect(screen.getByRole("heading", { level: 2, name: "2 results" })).toBeInTheDocument();
    expect(screen.getByRole("combobox", { name: "Category" })).toHaveTextContent("Design");

    await user.click(screen.getByRole("checkbox", { name: "MCP servers" }));
    expect(router.state.location.search).toBe("?category=design&kind=mcp");
    expect(screen.getByText("Nothing matches these filters.")).toBeInTheDocument();
    await user.click(within(screen.getByTestId("skills-browse-empty")).getByRole("button", { name: "Clear filters" }));
    expect(router.state.location.search).toBe("");
    expect(screen.getByRole("heading", { level: 2, name: "12 results" })).toBeInTheDocument();

    await user.click(screen.getByRole("switch", { name: "Verified publishers only" }));
    await user.click(screen.getByRole("checkbox", { name: "MCP servers" }));
    await user.click(screen.getByRole("button", { name: "Most installed" }));
    expect(router.state.location.search).toBe("?kind=mcp&verified=1&sort=installs");
    expect(cardNames(screen.getByRole("list", { name: "Listings" }))).toEqual(["Query Scout", "Incident Desk"]);
    await expectNoAxeViolations(document.documentElement, { enable: PAGE_STRUCTURE_RULES });
  });

  it("shows a listing's page: its name in the title, figures, the install command per client, and its tabs", async () => {
    const user = userEvent.setup();
    renderApp("/templates/skills-marketplace/plugins/review-crew");
    await waitFor(() => expect(document.title).toBe("Review Crew — Listing — My App"));
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Review Crew");
    expect(within(screen.getByRole("heading", { level: 1 })).getByRole("img", { name: "Verified publisher" })).toBeInTheDocument();
    const crumbs = screen.getByRole("navigation", { name: "Where this is in the marketplace" });
    expect(within(crumbs).getByRole("link", { name: "Engineering" })).toHaveAttribute("href", "/templates/skills-marketplace/browse?category=engineering");

    expect(screen.getByRole("textbox", { name: "Command for Claude Code" })).toHaveValue("/plugin install review-crew@skillyard");
    await user.click(screen.getByRole("button", { name: "Claude API" }));
    expect(screen.getByRole("textbox", { name: "Command for Claude API" })).toHaveValue("npx skillyard add review-crew");

    const tabs = screen.getByRole("tablist", { name: "About this listing" });
    await user.click(within(tabs).getByRole("tab", { name: "What's inside" }));
    expect(screen.getByRole("tabpanel")).toHaveAccessibleName("What's inside");
    expect(within(screen.getByRole("tabpanel")).getByText("/review")).toBeInTheDocument();
    await user.click(within(tabs).getByRole("tab", { name: "Reviews (3)" }));
    expect(within(screen.getByRole("tabpanel")).getAllByRole("figure")).toHaveLength(3);
    expect(within(screen.getByRole("tabpanel")).getAllByRole("img", { name: "5 stars out of 5" })).toHaveLength(2);
    await expectNoAxeViolations(document.documentElement, { enable: PAGE_STRUCTURE_RULES });
  });

  it("moves between listings from the shelf, starting each on its overview; a listing with no reviews says so", async () => {
    const user = userEvent.setup();
    renderApp("/templates/skills-marketplace/plugins/review-crew");
    await user.click(within(screen.getByRole("tablist")).getByRole("tab", { name: "Reviews (3)" }));
    await user.click(within(screen.getByRole("list", { name: "More like this" })).getByRole("link", { name: "Test Pilot" }));
    await waitFor(() => expect(document.title).toBe("Test Pilot — Listing — My App"));
    expect(screen.getByRole("tab", { name: "Overview" })).toHaveAttribute("aria-selected", "true");
    await user.click(screen.getByRole("tab", { name: "Reviews (0)" }));
    expect(screen.getByText("No reviews yet.")).toBeInTheDocument();
  });

  it("answers an unknown listing with a miss and a way back to Browse", async () => {
    renderApp("/templates/skills-marketplace/plugins/no-such-thing");
    await waitFor(() => expect(document.title).toBe("Listing — My App"));
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Listing not found");
    expect(screen.getByRole("link", { name: "Back to Browse" })).toHaveAttribute("href", "/templates/skills-marketplace/browse");
  });

  it("is a product's own front page: its h1, in-page nav, the command to copy, one question open at a time", async () => {
    const user = userEvent.setup();
    renderApp("/templates/skills-marketplace/product");
    await waitFor(() => expect(document.title).toBe("Review Crew — My App"));
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Five reviewers on every pull request");
    const nav = screen.getByRole("navigation", { name: "On this page" });
    for (const [name, id] of [["The crew", "crew"], ["How it works", "how"], ["FAQ", "faq"]]) {
      expect(within(nav).getByRole("link", { name })).toHaveAttribute("href", `#${id}`);
      expect(document.getElementById(`${id}-heading`)?.closest("section")).toBeInTheDocument();
    }
    expect(screen.getByRole("textbox", { name: "Install with one command" })).toHaveValue("/plugin install review-crew@skillyard");
    expect(screen.getByRole("link", { name: "In the marketplace" })).toHaveAttribute("href", "/templates/skills-marketplace/plugins/review-crew");
    expect(within(screen.getByRole("list", { name: "Meet the crew" })).getAllByRole("listitem")).toHaveLength(5);

    const first = screen.getByRole("button", { name: /Won't it flood my pull requests/ });
    const second = screen.getByRole("button", { name: /Does my code leave my machine/ });
    expect(first).toHaveAttribute("aria-expanded", "true");
    await user.click(second);
    expect(second).toHaveAttribute("aria-expanded", "true");
    expect(first).toHaveAttribute("aria-expanded", "false");
    await expectNoAxeViolations(document.documentElement, { enable: PAGE_STRUCTURE_RULES });
  });

  it("reads in Hebrew: the catalog's words, the listings' own text, the brands as written", async () => {
    await i18n.changeLanguage("he");
    renderApp("/templates/skills-marketplace/plugins/review-crew");
    await waitFor(() => expect(document.title).toBe("Review Crew — פריט — האפליקציה שלי"));
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Review Crew");
    expect(screen.getByText(/חמישה סוקרים קוראים כל pull request במקביל/)).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: "הפקודה עבור Claude Code" })).toHaveValue("/plugin install review-crew@skillyard");
    expect(screen.getByRole("tab", { name: "ביקורות (3)" })).toBeInTheDocument();
    await expectNoAxeViolations(document.documentElement, { enable: PAGE_STRUCTURE_RULES });
  });
});
