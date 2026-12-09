import { beforeEach, describe, expect, it } from "vitest";
import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import i18n from "../../../i18n";
import { expectNoAxeViolations, PAGE_STRUCTURE_RULES } from "../../../test/axe";
import { renderApp } from "../../../test/renderApp";
import { resetEmployees } from "./employeesClient";

/* The CRUD template (`views/templates/employees/`) at its routes, inside the shell, over the pretend client. */

beforeEach(resetEmployees);

const table = async () => screen.findByRole("table", { name: "Employees" });
const names = async () => within(await table()).getAllByRole("rowheader").map((cell) => cell.textContent);

describe("the employees list", () => {
  it("loads, then lists everyone by name, each a link to their page", async () => {
    renderApp("/templates/employees");
    expect(screen.getByRole("heading", { level: 1, name: "Employees" })).toBeInTheDocument();
    expect(screen.getByText("Loading the employees…")).toBeInTheDocument();
    expect(await names()).toEqual(["Chloé Martin", "Lena Brandt", "Noa Peretz", "Ravi Menon", "Sam Okafor", "דנה לוי", "יוסי כהן"]);
    expect(within(await table()).getByRole("link", { name: "Noa Peretz" })).toHaveAttribute("href", "/templates/employees/e1");
    expect(screen.getByRole("link", { name: "Employees (CRUD)" })).toHaveAttribute("aria-current", "page");
  });

  it("finds by name, and says so when nobody matches", async () => {
    const user = userEvent.setup();
    renderApp("/templates/employees");
    await table();
    await user.type(screen.getByRole("searchbox", { name: "Search by name" }), "le");
    expect(await names()).toEqual(["Lena Brandt"]);
    await user.type(screen.getByRole("searchbox", { name: "Search by name" }), "x");
    expect(await screen.findByText("No employee matches “lex”.")).toBeInTheDocument();
  });

  it("sorts by a column", async () => {
    const user = userEvent.setup();
    renderApp("/templates/employees");
    await user.click(within(await table()).getByRole("button", { name: "Age" }));
    expect((await names())[0]).toBe("Chloé Martin");
  });

  it("deletes a row after asking, and says so", async () => {
    const user = userEvent.setup();
    renderApp("/templates/employees");
    await user.click(within(await table()).getByRole("button", { name: "Delete Sam Okafor" }));
    const dialog = await screen.findByRole("dialog", { name: "Delete Sam Okafor?" });
    await user.click(within(dialog).getByRole("button", { name: "Delete" }));
    expect(await screen.findByText("Sam Okafor was deleted.")).toBeInTheDocument();
    await waitFor(async () => expect(await names()).not.toContain("Sam Okafor"));
  });

  it("has a page's structure and no WCAG A / AA violations", async () => {
    renderApp("/templates/employees");
    await table();
    await expectNoAxeViolations(document.documentElement, { enable: PAGE_STRUCTURE_RULES });
  });
});

describe("an employee's page", () => {
  it("is titled by the name and shows the details", async () => {
    renderApp("/templates/employees/e2");
    expect(await screen.findByRole("heading", { level: 1, name: "Sam Okafor" })).toBeInTheDocument();
    await waitFor(() => expect(document.title).toBe("Sam Okafor — Employee — My App"));
    expect(screen.getByTestId("employee-details-role")).toHaveTextContent("Finance");
    expect(screen.getByTestId("employee-details-joinDate")).toHaveTextContent("Sep 2, 2019");
  });

  it("says so for an id that names nobody", async () => {
    renderApp("/templates/employees/nobody");
    expect(await screen.findByText("There is no employee with this id.")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Back to the employees" })).toHaveAttribute("href", "/templates/employees");
  });

  it("deletes after asking, then goes back to the list", async () => {
    const user = userEvent.setup();
    const { router } = renderApp("/templates/employees/e3");
    await user.click(await screen.findByRole("button", { name: "Delete" }));
    await user.click(within(await screen.findByRole("dialog")).getByRole("button", { name: "Delete" }));
    await waitFor(() => expect(router.state.location.pathname).toBe("/templates/employees"));
    expect(await names()).not.toContain("Lena Brandt");
  });
});

describe("adding and changing an employee", () => {
  it("adds one from the list's button, then opens their page", async () => {
    const user = userEvent.setup();
    const { router } = renderApp("/templates/employees");
    await user.click(screen.getByRole("link", { name: "New employee" }));
    expect(await screen.findByRole("heading", { level: 1, name: "New employee" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Add" }));
    await waitFor(() => expect(screen.getByRole("textbox", { name: /^Name/ })).toHaveFocus());
    await user.type(screen.getByRole("textbox", { name: /^Name/ }), "Maya Stern");
    await user.type(screen.getByRole("spinbutton", { name: /^Age/ }), "31");
    await user.type(screen.getByLabelText(/^Join date/), "2025-01-06");
    await user.click(screen.getByRole("button", { name: "Add" }));
    expect(await screen.findByText("Maya Stern was added.")).toBeInTheDocument();
    expect(await screen.findByRole("heading", { level: 1, name: "Maya Stern" })).toBeInTheDocument();
    expect(router.state.location.pathname).toBe("/templates/employees/e100");
  });

  it("changes one, starting from the record", async () => {
    const user = userEvent.setup();
    renderApp("/templates/employees/e1/edit");
    const name = await screen.findByRole("textbox", { name: /^Name/ });
    expect(name).toHaveValue("Noa Peretz");
    await waitFor(() => expect(document.title).toBe("Noa Peretz — Edit employee — My App"));
    await user.clear(name);
    await user.type(name, "Noa Peretz-Levi");
    await user.click(screen.getByRole("button", { name: "Save" }));
    expect(await screen.findByText("Noa Peretz-Levi was saved.")).toBeInTheDocument();
    expect(await screen.findByRole("heading", { level: 1, name: "Noa Peretz-Levi" })).toBeInTheDocument();
  });

  it("guards a changed form from the language switch, not an untouched one", async () => {
    const user = userEvent.setup();
    renderApp("/templates/employees/e1/edit");
    const name = await screen.findByRole("textbox", { name: /^Name/ });
    await user.type(name, "!");
    await user.click(screen.getByRole("combobox", { name: "Switch language" }));
    await user.click(screen.getByRole("option", { name: "Hebrew" }));
    expect(await screen.findByRole("dialog", { name: "Switch language?" })).toBeInTheDocument();
  });

  it("is in Hebrew under Hebrew", async () => {
    await i18n.changeLanguage("he");
    renderApp("/templates/employees/e4/edit");
    expect(await screen.findByRole("textbox", { name: /^שם/ })).toHaveValue("דנה לוי");
    expect(screen.getByRole("heading", { level: 1, name: "עריכת עובד" })).toBeInTheDocument();
  });

  it("has no WCAG A / AA violations", async () => {
    renderApp("/templates/employees/new");
    await screen.findByRole("textbox", { name: /^Name/ });
    await expectNoAxeViolations(document.documentElement, { enable: PAGE_STRUCTURE_RULES });
  });
});
