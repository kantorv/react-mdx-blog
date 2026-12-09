import { describe, expect, it } from "vitest";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";

import AppThemeWithLang from "../../theme/AppThemeWithLang";
import { expectNoAxeViolations } from "../../test/axe";
import { renderApp } from "../../test/renderApp";
import { stubNarrowViewport } from "../../test/viewport";
import SideBar from "./Sidebar";
import { SIDEBAR_STORAGE_KEY } from "./sidebarState";

const container = () => screen.getByTestId("layout-sidebar-container");
const isCollapsed = () => container().hasAttribute("data-collapsed");
const nav = () => screen.getByRole("navigation", { name: "Main navigation" });

describe("the collapsed sidebar", () => {
  const renderRail = (path: string) =>
    render(
      <AppThemeWithLang>
        <MemoryRouter initialEntries={[path]}>
          <SideBar collapsed />
        </MemoryRouter>
      </AppThemeWithLang>,
    );

  it("is a rail of the top level's icons, each named", async () => {
    renderRail("/");
    expect(within(nav()).getByRole("button", { name: "Blog" })).toHaveAttribute("aria-haspopup", "menu");
    expect(within(nav()).getByRole("button", { name: "Development" })).toHaveAttribute("aria-haspopup", "menu");
    // No words on the rail: the names are the controls' accessible names.
    expect(nav()).toHaveTextContent("");
    // Rendered on its own (the drawer's way), the sidebar has no collapse control.
    expect(screen.queryByTestId("layout-nav-toggle")).toBeNull();
    await expectNoAxeViolations(nav());
  });

  it("opens the Blog as a menu that starts with its own page, then every article by its folders", async () => {
    renderRail("/blog/getting-started");
    const blog = within(nav()).getByRole("button", { name: "Blog" });
    expect(blog).toHaveClass("Mui-selected");
    await userEvent.click(blog);
    const menu = screen.getByTestId("layout-sidebar-rail-menu-blog");
    const items = within(menu).getAllByRole("menuitem");
    expect(items[0]).toHaveAccessibleName("Blog");
    expect(items[0]).toHaveAttribute("href", "/blog");
    expect(within(menu).getByRole("menuitem", { name: "Getting started / First steps" })).toHaveAttribute("href", "/blog/getting-started/first-steps");
  });

  it("marks the folder holding the current screen, and that screen in its menu", async () => {
    renderRail("/dev/design");
    const folder = within(nav()).getByRole("button", { name: "Development" });
    expect(folder).toHaveClass("Mui-selected");
    expect(within(nav()).getByRole("button", { name: "Blog" })).not.toHaveClass("Mui-selected");
    await userEvent.click(folder);
    const menu = screen.getByTestId("layout-sidebar-rail-menu-development");
    expect(within(menu).getByRole("menuitem", { name: "Design system" })).toHaveAttribute("aria-current", "page");
  });
});

describe("collapsing the sidebar", () => {
  it("is the sidebar's last row: a rail, and back", async () => {
    renderApp("/settings/appearance");
    expect(isCollapsed()).toBe(false);
    const toggle = screen.getByRole("button", { name: "Collapse navigation" });
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    await userEvent.click(toggle);
    expect(isCollapsed()).toBe(true);
    // On the rail the Blog is a menu button, not its row's link.
    expect(within(nav()).queryByRole("link", { name: "Blog" })).toBeNull();
    await userEvent.click(screen.getByRole("button", { name: "Expand navigation" }));
    expect(isCollapsed()).toBe(false);
    expect(within(nav()).getByRole("link", { name: "Blog" })).toBeInTheDocument();
  });

  it("is remembered for the next visit", async () => {
    const first = renderApp("/settings/appearance");
    await userEvent.click(screen.getByRole("button", { name: "Collapse navigation" }));
    expect(localStorage.getItem(SIDEBAR_STORAGE_KEY)).toBe("collapsed");
    first.unmount();
    renderApp("/blog");
    expect(isCollapsed()).toBe(true);
  });

  it("navigates from the rail's folder menu and stays collapsed", async () => {
    localStorage.setItem(SIDEBAR_STORAGE_KEY, "collapsed");
    const { router } = renderApp("/settings/appearance");
    await userEvent.click(within(nav()).getByRole("button", { name: "Blog" }));
    await userEvent.click(screen.getByRole("menuitem", { name: "Getting started / First steps" }));
    // The Blog's route is lazy: the navigation lands once its screen has loaded.
    await waitFor(() => expect(router.state.location.pathname).toBe("/blog/getting-started/first-steps"));
    expect(isCollapsed()).toBe(true);
  });

  it("has no toggle under the breakpoint, where the sidebar is a drawer, whole", async () => {
    localStorage.setItem(SIDEBAR_STORAGE_KEY, "collapsed");
    stubNarrowViewport();
    renderApp("/settings/appearance");
    expect(screen.queryByTestId("layout-nav-toggle")).toBeNull();
    await userEvent.click(screen.getByRole("button", { name: "Open navigation" }));
    expect(within(screen.getByTestId("layout-nav-drawer")).getByRole("link", { name: "Blog" })).toBeInTheDocument();
  });
});

const findExpand = () => screen.findByRole("button", { name: "Expand navigation" });

describe("settings", () => {
  it("is an icon in the header, not a sidebar entry", async () => {
    const { router } = renderApp("/blog");
    expect(within(nav()).queryByText("Settings")).toBeNull();
    await userEvent.click(within(screen.getByRole("banner")).getByRole("link", { name: "Settings" }));
    expect(await screen.findByRole("heading", { level: 1, name: "Settings" })).toBeInTheDocument();
    expect(router.state.location.pathname).toBe("/settings/appearance");
  });
});

describe("a screen that asks for the collapsed sidebar", () => {
  it("opens with the rail, whatever the reader's choice, and does not change that choice", async () => {
    const { router } = renderApp("/dev/design");
    expect(await findExpand()).toBeInTheDocument();
    expect(isCollapsed()).toBe(true);
    expect(localStorage.getItem(SIDEBAR_STORAGE_KEY)).toBeNull();
    // Leaving it gives the sidebar back as the reader likes it.
    await router.navigate("/settings/appearance");
    expect(await screen.findByRole("button", { name: "Collapse navigation" })).toBeInTheDocument();
    expect(isCollapsed()).toBe(false);
  });

  it("can be widened there, until the reader leaves it", async () => {
    const { router } = renderApp("/settings/appearance");
    await router.navigate("/dev/design");
    await userEvent.click(await findExpand());
    expect(isCollapsed()).toBe(false);
    expect(localStorage.getItem(SIDEBAR_STORAGE_KEY)).toBeNull();
    await router.navigate("/settings/appearance");
    expect(await screen.findByRole("heading", { level: 1, name: "Settings" })).toBeInTheDocument();
    await router.navigate("/dev/design");
    expect(await findExpand()).toBeInTheDocument();
    expect(isCollapsed()).toBe(true);
  });
});
