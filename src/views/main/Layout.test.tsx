import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { act, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import i18n from "../../i18n";
import { expectNoAxeViolations, PAGE_STRUCTURE_RULES } from "../../test/axe";
import { renderApp } from "../../test/renderApp";
import { stubNarrowViewport } from "../../test/viewport";
import { SHELL_FOOTER_HEIGHT_VAR } from "../../design-system/components/toolbars";
import { FOOTER_HEIGHT_PX } from "./Footer";
import { SHELL_OPTIONS } from "./shellOptions";

describe("the shell", () => {
  it("renders the header, the sidebar and one main — and no footer, which the boilerplate leaves off", () => {
    renderApp("/settings/appearance");
    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("navigation", { name: "Main navigation" })).toBeInTheDocument();
    expect(screen.getAllByRole("main")).toHaveLength(1);
    expect(screen.getByRole("link", { name: "MDX Blog" })).toHaveAttribute("href", "/");
    expect(SHELL_OPTIONS.footer).toBe(false);
    expect(screen.queryByRole("contentinfo")).toBeNull();
    expect(getComputedStyle(screen.getByTestId("layout-root")).getPropertyValue(SHELL_FOOTER_HEIGHT_VAR)).toBe("");
  });

  describe("with the footer turned on (SHELL_OPTIONS.footer)", () => {
    beforeEach(() => {
      SHELL_OPTIONS.footer = true;
    });
    afterEach(() => {
      SHELL_OPTIONS.footer = false;
    });

    it("shows the footer with the app's version, and publishes its height", () => {
      renderApp("/settings/appearance");
      expect(screen.getByRole("contentinfo")).toBeInTheDocument();
      expect(screen.getByTestId("layout-footer-version")).toHaveTextContent(/^v\d+\.\d+\.\d+$/);
      expect(getComputedStyle(screen.getByTestId("layout-root")).getPropertyValue(SHELL_FOOTER_HEIGHT_VAR)).toBe(`${FOOTER_HEIGHT_PX}px`);
    });
  });

  it("titles the page from the route, and names main by it", async () => {
    renderApp("/no/such/page");
    await waitFor(() => expect(document.title).toBe("Page not found — MDX Blog"));
    expect(screen.getByRole("main", { name: "Page not found" })).toBeInTheDocument();
  });

  it("adds the record a screen reports: a Settings tab", async () => {
    renderApp("/settings/appearance");
    await waitFor(() => expect(document.title).toBe("Appearance — Settings — MDX Blog"));
  });

  it("has exactly one h1: the screen's own when it renders one", () => {
    renderApp("/settings/appearance");
    const headings = screen.getAllByRole("heading", { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent("Settings");
    expect(screen.queryByTestId("layout-page-heading")).toBeNull();
  });

  it("titles the page in Hebrew under Hebrew", async () => {
    await i18n.changeLanguage("he");
    renderApp("/settings/appearance");
    await waitFor(() => expect(document.title).toBe("מראה — הגדרות — MDX Blog"));
  });

  it("answers an unknown address with the not-found page, inside the shell", async () => {
    renderApp("/no/such/page");
    expect(screen.getByRole("heading", { level: 1, name: "Page not found" })).toBeInTheDocument();
    expect(screen.getByRole("navigation", { name: "Main navigation" })).toBeInTheDocument();
    await waitFor(() => expect(document.title).toBe("Page not found — MDX Blog"));
  });

  it("moves the focus to the new page's heading after a navigation", async () => {
    const user = userEvent.setup();
    renderApp("/settings/appearance");
    await user.click(screen.getByRole("link", { name: "Blog" }));
    await waitFor(() => expect(screen.getByRole("heading", { level: 1, name: "All articles" })).toHaveFocus());
  });

  it("sends the skip link's focus to main", async () => {
    const user = userEvent.setup();
    renderApp("/settings/appearance");
    await user.click(screen.getByRole("link", { name: "Skip to main content" }));
    expect(screen.getByRole("main")).toHaveFocus();
  });

  it("toggles the colour scheme from the header", async () => {
    const user = userEvent.setup();
    renderApp("/");
    const toggle = await screen.findByRole("button", { name: "Toggle light and dark mode" });
    await user.click(toggle);
    await waitFor(() => expect(document.documentElement).toHaveAttribute("data-mui-color-scheme", "dark"));
    await user.click(toggle);
    await waitFor(() => expect(document.documentElement).toHaveAttribute("data-mui-color-scheme", "light"));
  });

  it("links to the site's source repository at the header's end, in a new tab", () => {
    renderApp("/settings/appearance");
    const link = within(screen.getByRole("banner")).getByRole("link", { name: "Source code on GitHub (opens in a new tab)" });
    expect(link).toHaveAttribute("href", SHELL_OPTIONS.repositoryUrl);
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("shows the site's version beside the brand, a link to the repository's releases", () => {
    renderApp("/settings/appearance");
    const link = within(screen.getByRole("banner")).getByRole("link", { name: /^Release notes \(opens in a new tab\), version v\d+\.\d+\.\d+$/ });
    expect(link).toHaveTextContent(new RegExp(`v${__APP_VERSION__.replaceAll(".", "\\.")}$`));
    expect(link).toHaveAttribute("href", `${SHELL_OPTIONS.repositoryUrl}/releases`);
    expect(link).toHaveAttribute("target", "_blank");
    expect(screen.getByRole("link", { name: "MDX Blog" })).toHaveAttribute("href", "/");
  });

  it("leaves the repository link out when SHELL_OPTIONS names none, and shows the version as text", () => {
    const saved = SHELL_OPTIONS.repositoryUrl;
    SHELL_OPTIONS.repositoryUrl = undefined;
    try {
      renderApp("/settings/appearance");
      expect(screen.queryByTestId("layout-repository-link")).toBeNull();
      // The version stays, as text.
      expect(screen.getByTestId("layout-version").tagName).toBe("SPAN");
      expect(screen.getByTestId("layout-version")).toHaveTextContent(`v${__APP_VERSION__}`);
    } finally {
      SHELL_OPTIONS.repositoryUrl = saved;
    }
  });

  it("names the repository link in Hebrew under /he", async () => {
    await i18n.changeLanguage("he");
    renderApp("/settings/appearance");
    expect(await screen.findByRole("link", { name: "קוד המקור ב-GitHub (נפתח בלשונית חדשה)" })).toBeInTheDocument();
  });

  it("has a page's structure and no WCAG A / AA violations", async () => {
    renderApp("/settings/appearance");
    await expectNoAxeViolations(document.documentElement, { enable: PAGE_STRUCTURE_RULES });
  });
});

describe("under the breakpoint", () => {
  it("puts the sidebar in a drawer the header opens, and closes it on a navigation", async () => {
    stubNarrowViewport();
    const user = userEvent.setup();
    const { router } = renderApp("/settings/appearance");
    expect(screen.queryByRole("navigation", { name: "Main navigation" })).toBeNull();

    await user.click(screen.getByRole("button", { name: "Open navigation" }));
    const drawer = await screen.findByRole("dialog", { name: "Main navigation" });
    await user.click(within(drawer).getByRole("link", { name: "Blog" }));

    expect(router.state.location.pathname).toBe("/blog");
    await waitFor(() => expect(screen.queryByRole("dialog", { name: "Main navigation" })).toBeNull());
  });

  it("keeps the brand name as the home link's accessible name", () => {
    stubNarrowViewport();
    renderApp("/");
    expect(screen.getByRole("link", { name: "MDX Blog" })).toBeInTheDocument();
  });

  it("leaves the version out, with the name", () => {
    stubNarrowViewport();
    renderApp("/");
    expect(screen.queryByTestId("layout-version")).toBeNull();
  });
});

describe("the home page", () => {
  it("is the start page (`articles/start.mdx`) as an article: its own h1 and sections, the docs alone in the sidebar", async () => {
    renderApp("/");
    expect(await screen.findByRole("heading", { level: 1, name: "Welcome" })).toBeInTheDocument();
    await waitFor(() => expect(document.title).toBe("Welcome — MDX Blog"));
    expect(screen.getByRole("main")).toHaveAccessibleName("Welcome");
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    // No trail above it: it is the root.
    expect(screen.queryByRole("navigation", { name: "Where this is in the Blog" })).toBeNull();
    expect(await screen.findByRole("heading", { level: 2, name: "Where to begin" })).toBeInTheDocument();
    const nav = screen.getByRole("navigation", { name: "Main navigation" });
    expect(within(nav).getByRole("link", { name: "About the site" })).toHaveAttribute("href", "/blog/getting-started");
    expect(within(nav).queryByRole("link", { name: "Blog" })).toBeNull();
    // Alone at the root, it has no folder's articles under its sections.
    expect(screen.queryByTestId("blog-article-sections-related")).toBeNull();
  });

  it("is in Hebrew under Hebrew", async () => {
    await i18n.changeLanguage("he");
    renderApp("/");
    expect(await screen.findByRole("heading", { level: 1, name: "ברוכים הבאים" })).toBeInTheDocument();
  });

  it("has a page's structure and no WCAG A / AA violations", async () => {
    renderApp("/");
    await screen.findByRole("heading", { level: 1, name: "Welcome" });
    await expectNoAxeViolations(document.documentElement, { enable: PAGE_STRUCTURE_RULES });
  });

  it("is reached from the not-found page", async () => {
    const user = userEvent.setup();
    const { router } = renderApp("/nope");
    await act(() => user.click(screen.getByRole("link", { name: "Go to the home page" })));
    expect(router.state.location.pathname).toBe("/");
  });
});
