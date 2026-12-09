import { describe, expect, it } from "vitest";
import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import i18n from "../../../i18n";
import { expectNoAxeViolations, PAGE_STRUCTURE_RULES } from "../../../test/axe";
import { renderApp } from "../../../test/renderApp";

const h2s = () => screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent);

/* The product pages (`product-page/`): three products' websites, each a split hero and its sections. */
describe("the product page templates", () => {
  it("are reached from the sidebar's Templates folder, in a sub-folder of their own", async () => {
    const user = userEvent.setup();
    renderApp("/");
    const nav = screen.getByRole("navigation", { name: "Main navigation" });
    await user.click(within(nav).getByRole("button", { name: "Open Templates" }));
    await user.click(within(nav).getByRole("button", { name: "Open Product pages" }));
    for (const [name, href] of [
      ["A utility: repo scanner", "/templates/product-page/scanner"],
      ["A microservice", "/templates/product-page/service"],
      ["A microservice, an agent at work", "/templates/product-page/service-agent"],
      ["A learning product", "/templates/product-page/guide"],
    ]) {
      expect(within(nav).getByRole("link", { name })).toHaveAttribute("href", href);
    }
  });

  it("shows a utility: the split hero with its form, the figures, a report, the checks and the latest scans", async () => {
    renderApp("/templates/product-page/scanner");
    await waitFor(() => expect(document.title).toBe("Repository scanner — My App"));
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Scan before you clone");
    expect(h2s()).toEqual(["A report, explained", "What it looks for", "Latest scans"]);
    const nav = screen.getByRole("navigation", { name: "On this page" });
    expect(within(nav).getByRole("link", { name: "What it checks" })).toHaveAttribute("href", "#checks");
    expect(screen.getByRole("img", { name: "Risk score 15 of 100" })).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: "Or from a terminal" })).toHaveValue("npx cloneguard github.com/owner/repo");
    expect(within(screen.getByRole("list", { name: "Latest scans" })).getAllByRole("listitem")).toHaveLength(6);
    await expectNoAxeViolations(document.documentElement, { enable: PAGE_STRUCTURE_RULES });
  });

  it("checks the address, then pretends to scan: busy, the report names the repository, the focus on it", async () => {
    const user = userEvent.setup();
    renderApp("/templates/product-page/scanner");
    const field = screen.getByRole("textbox", { name: "Repository address" });
    await user.type(field, "not a repo");
    await user.click(screen.getByRole("button", { name: "Scan" }));
    expect(field).toHaveAccessibleDescription("Enter a repository address, like github.com/user/repo.");

    await user.clear(field);
    await user.type(field, "https://github.com/acme/widgets");
    await user.click(screen.getByRole("button", { name: "Scan" }));
    expect(screen.getByRole("button", { name: "Scanning…" })).toBeDisabled();
    expect(await screen.findByText("acme/widgets would be scanned now — this template sends nothing. Its report is below.")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 3, name: "acme/widgets" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "A report, explained" })).toHaveFocus();
    expect(field).toHaveValue("");
  });

  it("shows a microservice: its code with each step's state, the command to try it, features in the same split", async () => {
    const user = userEvent.setup();
    renderApp("/templates/product-page/service");
    await waitFor(() => expect(document.title).toBe("Background jobs — My App"));
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Background jobs that never lose their place");
    const code = screen.getByRole("figure", { name: "An example function, with each step's state" });
    expect(within(code).getByText("Completed")).toBeInTheDocument();
    expect(within(code).getByText("Retrying 2/4")).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: "Try it locally" })).toHaveValue("npx stepline dev");
    expect(screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent)).toEqual([
      "Every step remembered",
      "Retries without the glue code",
      "See every run",
      "1.Install it",
      "2.Write a function",
      "3.Run it locally",
    ]);
    await user.click(screen.getByTestId("service-start"));
    expect(await screen.findByText("A real page would open the sign-up now — this template sends nothing.")).toBeInTheDocument();
    await expectNoAxeViolations(document.documentElement, { enable: PAGE_STRUCTURE_RULES });
  });

  it("shows a learning product: the figures, the product in a window, a library filtered by topic and search", async () => {
    const user = userEvent.setup();
    renderApp("/templates/product-page/guide");
    await waitFor(() => expect(document.title).toBe("Design library — My App"));
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Learn how great software is designed and built.");
    expect(screen.getByRole("img", { name: /A system diagram/ })).toBeInTheDocument();
    expect(within(screen.getByRole("main")).getByRole("link", { name: "Sign in" })).toHaveAttribute("href", "/templates/sign-in");
    expect(screen.getByText("8 patterns")).toBeInTheDocument();

    const topics = screen.getByRole("group", { name: "Topics" });
    await user.click(within(topics).getByRole("button", { name: "Resilience" }));
    expect(within(topics).getByRole("button", { name: "Resilience" })).toHaveAttribute("aria-pressed", "true");
    expect(within(topics).getByRole("button", { name: "All" })).toHaveAttribute("aria-pressed", "false");
    const library = screen.getByRole("list", { name: "The library" });
    expect(within(library).getAllByRole("heading", { level: 3 }).map((h) => h.textContent)).toEqual(["Bulkhead", "Circuit breaker"]);

    await user.type(screen.getByRole("searchbox", { name: "Search patterns" }), "cache");
    expect(screen.getByText("No pattern matches.")).toBeInTheDocument();
    await user.click(within(topics).getByRole("button", { name: "All" }));
    await user.click(screen.getByRole("button", { name: "Cache-aside" }));
    expect(await screen.findByText("A real page would open “Cache-aside” now.")).toBeInTheDocument();
    await expectNoAxeViolations(document.documentElement, { enable: PAGE_STRUCTURE_RULES });
  });

  it("reads in Hebrew: the catalog's words, the library's own text, the brand as written", async () => {
    await i18n.changeLanguage("he");
    renderApp("/templates/product-page/guide");
    await waitFor(() => expect(document.title).toBe("ספריית תכנון — האפליקציה שלי"));
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("לומדים איך תוכנה מצוינת מתוכננת ונבנית.");
    expect(screen.getByText("Patternbook")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "מחיצות" })).toBeInTheDocument();
    expect(screen.getByText("8 תבניות")).toBeInTheDocument();
    await expectNoAxeViolations(document.documentElement, { enable: PAGE_STRUCTURE_RULES });
  });
});
