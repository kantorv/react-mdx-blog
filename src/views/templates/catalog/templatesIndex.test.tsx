import { describe, expect, it } from "vitest";
import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { matchRoutes } from "react-router";

import i18n from "../../../i18n";
import { appRoutes } from "../../../routes";
import { expectNoAxeViolations, PAGE_STRUCTURE_RULES } from "../../../test/axe";
import { renderApp } from "../../../test/renderApp";
import { SIDEBAR_STORAGE_KEY } from "../../main/sidebarState";
import { LIBRARIES } from "../libraries/data";
import { PRODUCT_PAGES } from "../product-page/productPagesIndex";
import { TEMPLATE_CATALOG, templateTrail } from "./templateCatalog";

const trailOf = () => screen.getByRole("navigation", { name: "Templates trail" });

/* The Templates index (`/templates`), the sections' lobbies, and the trail above every template page. */
describe("the templates' index and lobbies", () => {
  it("is the Templates folder's own page: a card per section, each linked to its lobby or its page, with its pages", async () => {
    const user = userEvent.setup();
    renderApp("/");
    const nav = screen.getByRole("navigation", { name: "Main navigation" });
    await user.click(within(nav).getByRole("link", { name: "Templates" }));
    await screen.findByTestId("templates-index");
    await waitFor(() => expect(document.title).toBe("Templates — My App"));
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getAllByRole("article")).toHaveLength(TEMPLATE_CATALOG.length);
    const auth = screen.getByRole("article", { name: "Sign-in pages" });
    expect(within(auth).getByRole("link", { name: "Sign-in pages" })).toHaveAttribute("href", "/templates/sign-in");
    expect(within(auth).getByRole("navigation", { name: "Sign-in pages: its pages" })).toBeInTheDocument();
    expect(within(auth).getByRole("link", { name: "Sign in, two columns" })).toHaveAttribute("href", "/templates/sign-in-side");
    expect(auth).toHaveTextContent("3 pages");
    const startups = screen.getByRole("article", { name: "Startups" });
    expect(within(startups).getByRole("link", { name: "Startups" })).toHaveAttribute("href", "/templates/startups");
    expect(startups).toHaveTextContent("10 examples");
    expect(screen.getByRole("article", { name: "Dashboard" })).toHaveTextContent("In the app");
    // No trail on the index itself.
    expect(screen.queryByRole("navigation", { name: "Templates trail" })).toBeNull();
    await expectNoAxeViolations(document.documentElement, { enable: PAGE_STRUCTURE_RULES });
  });

  it("has the shell's sidebar, wide, with only the Templates folder's contents and every folder open", async () => {
    localStorage.setItem(SIDEBAR_STORAGE_KEY, "collapsed");
    renderApp("/templates");
    await screen.findByTestId("templates-index");
    expect(screen.getByTestId("layout-sidebar-container")).not.toHaveAttribute("data-collapsed");
    const nav = screen.getByRole("navigation", { name: "Main navigation" });
    // Only the Templates folder's contents: no other top-level sections, and no Templates row itself.
    expect(within(nav).queryByRole("link", { name: "Items" })).toBeNull();
    expect(within(nav).queryByRole("link", { name: "Blog" })).toBeNull();
    expect(within(nav).queryByRole("link", { name: "Templates" })).toBeNull();
    // Its screens and sub-folders, all open: a sub-folder's screen is visible without a click.
    expect(within(nav).getByRole("link", { name: "Sign in" })).toHaveAttribute("href", "/templates/sign-in");
    expect(within(nav).getByRole("button", { name: "Skills marketplace" })).toHaveAttribute("aria-expanded", "true");
    expect(within(nav).getByRole("button", { name: "Close Product pages" })).toHaveAttribute("aria-expanded", "true");
    expect(within(nav).getByRole("button", { name: "Close Libraries" })).toHaveAttribute("aria-expanded", "true");
    expect(within(nav).getByRole("link", { name: "Browse" })).toHaveAttribute("href", "/templates/skills-marketplace/browse");
    expect(within(nav).getByRole("link", { name: "A utility: repo scanner" })).toHaveAttribute("href", "/templates/product-page/scanner");
    await expectNoAxeViolations(document.documentElement, { enable: PAGE_STRUCTURE_RULES });
    // Still expandable: the reader can narrow it to the rail there, and folders toggle on their own.
    const user = userEvent.setup();
    await user.click(within(nav).getByRole("button", { name: "Skills marketplace" }));
    expect(within(nav).getByRole("button", { name: "Skills marketplace" })).toHaveAttribute("aria-expanded", "false");
    expect(within(nav).getByRole("button", { name: "Close Libraries" })).toHaveAttribute("aria-expanded", "true");
    await user.click(screen.getByRole("button", { name: "Collapse navigation" }));
    expect(screen.getByTestId("layout-sidebar-container")).toHaveAttribute("data-collapsed");
  });

  it("keeps that sidebar on a template's own page, marking it current, beside the trail", async () => {
    renderApp("/templates/sign-in");
    await screen.findByTestId("sign-in-card");
    const nav = screen.getByRole("navigation", { name: "Main navigation" });
    expect(screen.getByTestId("layout-sidebar-container")).not.toHaveAttribute("data-collapsed");
    expect(within(nav).queryByRole("link", { name: "Items" })).toBeNull();
    expect(within(nav).getByRole("link", { name: "Sign in" })).toHaveAttribute("aria-current", "page");
    expect(within(nav).getByRole("button", { name: "Close Libraries" })).toHaveAttribute("aria-expanded", "true");
    expect(within(trailOf()).getByRole("link", { name: "Templates" })).toHaveAttribute("href", "/templates");
  });

  it("points every card and every page link at a route of its own", () => {
    const targets = TEMPLATE_CATALOG.flatMap((entry) => [entry.to, ...(entry.pages ?? []).map((page) => page.to)]);
    for (const to of targets) {
      const matches = matchRoutes(appRoutes, to) ?? [];
      expect(matches[matches.length - 1]?.route.path, to).not.toBe("*");
    }
  });

  it("draws the trail: the index above every template, and a section's lobby above its examples", () => {
    expect(templateTrail("/templates")).toEqual([]);
    expect(templateTrail("/templates/sign-in").map((crumb) => crumb.to)).toEqual(["/templates"]);
    expect(templateTrail("/templates/startups").map((crumb) => crumb.to)).toEqual(["/templates"]);
    expect(templateTrail("/templates/startups/plate/gallery").map((crumb) => crumb.to)).toEqual(["/templates", "/templates/startups"]);
    expect(templateTrail("/templates/libraries/kiln").map((crumb) => crumb.to)).toEqual(["/templates", "/templates/libraries"]);
    expect(templateTrail("/templates/product-page/guide").map((crumb) => crumb.to)).toEqual(["/templates", "/templates/product-page"]);
    expect(templateTrail("/templates/skills-marketplace/browse").map((crumb) => crumb.to)).toEqual(["/templates"]);
    expect(templateTrail("/items")).toEqual([]);
  });

  it("shows the libraries' lobby: a card per library with what it is, what it follows and its figures", async () => {
    renderApp("/templates/libraries");
    await screen.findByTestId("libraries-lobby");
    expect(screen.getByRole("heading", { level: 1, name: "Libraries" })).toBeInTheDocument();
    expect(screen.getAllByRole("article")).toHaveLength(LIBRARIES.length);
    for (const library of LIBRARIES) {
      const card = screen.getByRole("article", { name: library.name });
      expect(within(card).getByRole("link", { name: library.name })).toHaveAttribute("href", `/templates/libraries/${library.id}`);
      expect(card).toHaveTextContent(library.kind.en);
    }
    expect(screen.getByRole("article", { name: "Facet" })).toHaveTextContent("After Tailwind, Radix, and shadcn/ui");
    expect(within(trailOf()).getByRole("link", { name: "Templates" })).toHaveAttribute("href", "/templates");
    await expectNoAxeViolations(document.documentElement, { enable: PAGE_STRUCTURE_RULES });
  });

  it("shows the product pages' lobby: a card per product's site", async () => {
    renderApp("/templates/product-page");
    await screen.findByTestId("product-pages-lobby");
    expect(screen.getByRole("heading", { level: 1, name: "Product pages" })).toBeInTheDocument();
    expect(screen.getAllByRole("article")).toHaveLength(PRODUCT_PAGES.length);
    expect(within(screen.getByRole("article", { name: "A learning product" })).getByRole("link", { name: "A learning product" })).toHaveAttribute("href", "/templates/product-page/guide");
    await expectNoAxeViolations(document.documentElement, { enable: PAGE_STRUCTURE_RULES });
  });

  it("brings the reader back through the trail: to the lobby's card they opened, then to the index's", async () => {
    const user = userEvent.setup();
    renderApp("/templates");
    await screen.findByTestId("templates-index");
    await user.click(within(screen.getByRole("article", { name: "Libraries" })).getByRole("link", { name: "Libraries" }));
    await screen.findByTestId("libraries-lobby");
    await user.click(within(screen.getByRole("article", { name: "Tiller" })).getByRole("link", { name: "Tiller" }));
    await screen.findByTestId("library-tiller");
    expect(within(trailOf()).getAllByRole("link").map((link) => link.textContent)).toEqual(["Templates", "Libraries"]);
    await user.click(within(trailOf()).getByRole("link", { name: "Libraries" }));
    await screen.findByTestId("libraries-lobby");
    await waitFor(() => expect(within(screen.getByRole("article", { name: "Tiller" })).getByRole("link", { name: "Tiller" })).toHaveFocus());
    await user.click(within(trailOf()).getByRole("link", { name: "Templates" }));
    await screen.findByTestId("templates-index");
    await waitFor(() => expect(within(screen.getByRole("article", { name: "Libraries" })).getByRole("link", { name: "Libraries" })).toHaveFocus());
  });

  it("reads in Hebrew", async () => {
    await i18n.changeLanguage("he");
    renderApp("/templates");
    await screen.findByTestId("templates-index");
    expect(screen.getByRole("heading", { level: 1, name: "תבניות" })).toBeInTheDocument();
    expect(screen.getByRole("article", { name: "דפי כניסה" })).toHaveTextContent("3 דפים");
    await expectNoAxeViolations(document.documentElement, { enable: PAGE_STRUCTURE_RULES });
  });
});
