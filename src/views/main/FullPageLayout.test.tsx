import { describe, expect, it } from "vitest";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createMemoryRouter, Link, RouterProvider } from "react-router";

import i18n from "../../i18n";
import AppThemeWithLang from "../../theme/AppThemeWithLang";
import { expectNoAxeViolations, PAGE_STRUCTURE_RULES } from "../../test/axe";
import { stubNarrowViewport } from "../../test/viewport";
import { useTranslation } from "react-i18next";

import ScreenHeader from "../shared/ScreenHeader";
import { FullPageLayout } from "./FullPageLayout";

/*
  The layout with no sidebar (`FullPageLayout.tsx`), rendered directly with a
  stand-in screen under it (its own `h1`, as a real one has): no shipped route
  uses it today, it stays for an app's own standalone pages (a landing page).
*/
function StandaloneScreen() {
  const { t } = useTranslation();
  return <ScreenHeader title={t("pages.settings")} />;
}

const renderFullPage = (path = "/standalone") => {
  const router = createMemoryRouter(
    [
      {
        element: <FullPageLayout />,
        children: [
          { path: "/", element: <Link to="/standalone">Go to the page</Link>, handle: { title: "pages.home" } },
          { path: "/standalone", element: <StandaloneScreen />, handle: { title: "pages.settings" } },
        ],
      },
    ],
    { initialEntries: [path] },
  );
  render(
    <AppThemeWithLang>
      <RouterProvider router={router} />
    </AppThemeWithLang>,
  );
  return router;
};

describe("a page with no sidebar", () => {
  it("has a header with the brand, the language, light / dark and the source link — and no sidebar, no Settings", () => {
    renderFullPage();
    const header = screen.getByRole("banner");
    expect(within(header).getByRole("link", { name: "MDX Blog" })).toHaveAttribute("href", "/");
    expect(within(header).getByRole("button", { name: "Toggle light and dark mode" })).toBeInTheDocument();
    expect(within(header).getByRole("combobox", { name: "Switch language" })).toBeInTheDocument();
    expect(within(header).getByRole("link", { name: "Source code on GitHub (opens in a new tab)" })).toHaveAttribute("target", "_blank");
    expect(screen.queryByRole("navigation", { name: "Main navigation" })).toBeNull();
    expect(screen.queryByRole("link", { name: "Settings" })).toBeNull();
    expect(screen.queryByTestId("layout-sidebar-container")).toBeNull();
  });

  it("titles the page from the route, names main by it, and has the screen's one h1", async () => {
    renderFullPage();
    await waitFor(() => expect(document.title).toBe("Settings — MDX Blog"));
    expect(screen.getByRole("main", { name: "Settings" })).toBeInTheDocument();
    expect(screen.getAllByRole("heading", { level: 1 }).map((h) => h.textContent)).toEqual(["Settings"]);
    expect(screen.queryByTestId("layout-page-heading")).toBeNull();
  });

  it("titles the page in Hebrew under Hebrew, right to left", async () => {
    await i18n.changeLanguage("he");
    renderFullPage();
    await waitFor(() => expect(document.title).toBe("הגדרות — MDX Blog"));
    expect(document.documentElement).toHaveAttribute("dir", "rtl");
    expect(screen.getByRole("heading", { level: 1, name: "הגדרות" })).toBeInTheDocument();
  });

  it("moves the focus to the page's heading when a link brings the reader to it, and back", async () => {
    const user = userEvent.setup();
    renderFullPage("/");
    await user.click(screen.getByRole("link", { name: "Go to the page" }));
    await waitFor(() => expect(screen.getByRole("heading", { level: 1, name: "Settings" })).toHaveFocus());
    await user.click(screen.getByRole("link", { name: "MDX Blog" }));
    await waitFor(() => expect(screen.getByRole("heading", { level: 1, name: "Home" })).toHaveFocus());
  });

  it("leaves the focus alone on the first load", async () => {
    renderFullPage();
    await new Promise((resolve) => setTimeout(resolve, 10));
    expect(document.body).toHaveFocus();
  });

  it("sends the skip link's focus to main", async () => {
    const user = userEvent.setup();
    renderFullPage();
    await user.click(screen.getByRole("link", { name: "Skip to main content" }));
    expect(screen.getByRole("main")).toHaveFocus();
  });

  it("keeps the brand name as the home link's name under the breakpoint", () => {
    stubNarrowViewport();
    renderFullPage();
    expect(screen.getByRole("link", { name: "MDX Blog" })).toBeInTheDocument();
  });

  it("has a page's structure and no WCAG A / AA violations", async () => {
    renderFullPage();
    await expectNoAxeViolations(document.documentElement, { enable: PAGE_STRUCTURE_RULES });
  });
});
