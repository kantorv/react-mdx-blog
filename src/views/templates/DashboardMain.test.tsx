import { describe, expect, it } from "vitest";
import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import i18n from "../../i18n";
import { expectNoAxeViolations, PAGE_STRUCTURE_RULES } from "../../test/axe";
import { renderApp } from "../../test/renderApp";

/* The dashboard template (`DashboardMain.tsx`) at its route, inside the shell. */
describe("the dashboard template", () => {
  it("is a screen in the shell — its sidebar entry current — with its h1 and title", async () => {
    renderApp("/templates/dashboard");
    await waitFor(() => expect(document.title).toBe("Dashboard — My App"));
    expect(screen.getByRole("heading", { level: 1, name: "Dashboard" })).toBeInTheDocument();
    expect(screen.getByRole("navigation", { name: "Main navigation" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Dashboard" })).toHaveAttribute("aria-current", "page");
  });

  it("shows the three figures, each with its change and its 30 days", () => {
    renderApp("/templates/dashboard");
    expect(screen.getByTestId("dashboard-stat-users-value")).toHaveTextContent("14.2K");
    expect(screen.getByTestId("dashboard-stat-users-change")).toHaveTextContent("+25%");
    expect(screen.getByTestId("dashboard-stat-conversions-value")).toHaveTextContent("325");
    expect(screen.getByTestId("dashboard-stat-conversions-change")).toHaveTextContent("-15%");
    expect(screen.getByRole("img", { name: /Users per day, the last 30 days/ })).toBeInTheDocument();
  });

  it("lists the pages by users, sortable by any column, the paths left to right", async () => {
    const user = userEvent.setup();
    renderApp("/templates/dashboard");
    const table = screen.getByRole("table", { name: "Pages" });
    const firstColumn = () => within(table).getAllByRole("rowheader").map((cell) => cell.textContent);
    expect(firstColumn()).toEqual(["/", "/pricing", "/blog/getting-started", "/docs/install", "/about", "/sign-up", "/changelog"]);
    expect(within(table).getAllByRole("rowheader")[0]).toHaveAttribute("dir", "ltr");
    await user.click(within(table).getByRole("button", { name: "Average time" }));
    expect(firstColumn()[0]).toBe("/docs/install");
    expect(within(table).getByText("5:12")).toBeInTheDocument();
    expect(within(table).getAllByText("Offline")).toHaveLength(2);
  });

  it("names the countries in the reader's language", async () => {
    renderApp("/templates/dashboard");
    expect(screen.getByTestId("dashboard-countries")).toHaveTextContent("United States");
    expect(screen.getByTestId("dashboard-countries")).toHaveTextContent("Israel");
  });

  it("is in Hebrew under Hebrew, its countries too", async () => {
    await i18n.changeLanguage("he");
    renderApp("/templates/dashboard");
    expect(screen.getByRole("heading", { level: 1, name: "לוח בקרה" })).toBeInTheDocument();
    expect(screen.getByTestId("dashboard-countries")).toHaveTextContent("ישראל");
  });

  it("says what the insights button would do", async () => {
    const user = userEvent.setup();
    renderApp("/templates/dashboard");
    await user.click(screen.getByRole("button", { name: "Get insights" }));
    expect(await screen.findByText("Reports would open here — this template has no data behind it.")).toBeInTheDocument();
  });

  it("has a page's structure and no WCAG A / AA violations", async () => {
    renderApp("/templates/dashboard");
    await expectNoAxeViolations(document.documentElement, { enable: PAGE_STRUCTURE_RULES });
  });
});
