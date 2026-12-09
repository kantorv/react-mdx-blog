import { describe, expect, it } from "vitest";
import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import i18n from "../../i18n";
import { expectNoAxeViolations, PAGE_STRUCTURE_RULES } from "../../test/axe";
import { renderApp } from "../../test/renderApp";

/* The marketing template (`MarketingMain.tsx`) at its route, with the whole app around it. */
describe("the marketing template", () => {
  it("is a landing page: its h1 in the hero, then a section per h2, each linked from the page's own nav", async () => {
    renderApp("/templates/marketing");
    await waitFor(() => expect(document.title).toBe("Marketing page — My App"));
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Build your next app in days, not months");
    expect(screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent)).toEqual([
      "Features",
      "Highlights",
      "Testimonials",
      "Pricing",
      "Frequently asked questions",
    ]);
    const nav = screen.getByRole("navigation", { name: "On this page" });
    for (const [name, id] of [["Features", "features"], ["Pricing", "pricing"], ["FAQ", "faq"]]) {
      expect(within(nav).getByRole("link", { name })).toHaveAttribute("href", `#${id}`);
      expect(document.getElementById(id)).toHaveAccessibleName(id === "faq" ? "Frequently asked questions" : name);
    }
    // The page's own links, not the Templates sidebar's rows of the same name.
    const main = screen.getByRole("main");
    expect(within(main).getByRole("link", { name: "Sign in" })).toHaveAttribute("href", "/templates/sign-in");
    expect(within(main).getByRole("link", { name: "Sign up" })).toHaveAttribute("href", "/templates/sign-up");
  });

  it("checks the hero's address, then says what a real page would do", async () => {
    const user = userEvent.setup();
    renderApp("/templates/marketing");
    const start = within(screen.getByRole("main")).getAllByRole("button", { name: "Start now" })[0];
    await user.click(start);
    expect(screen.getByRole("textbox", { name: "Email" })).toHaveAccessibleDescription("Enter a valid email address, like name@example.org.");
    await user.type(screen.getByRole("textbox", { name: "Email" }), "dana@example.org");
    await user.click(start);
    expect(await screen.findByText("dana@example.org would be signed up now — this template sends nothing.")).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: "Email" })).toHaveValue("");
  });

  it("offers three plans, the professional one recommended, each button saying what it would do", async () => {
    const user = userEvent.setup();
    renderApp("/templates/marketing");
    const pricing = screen.getByRole("region", { name: "Pricing" });
    expect(within(pricing).getAllByRole("article").map((plan) => within(plan).getByRole("heading", { level: 3 }).textContent)).toEqual([
      "Free",
      "Professional",
      "Enterprise",
    ]);
    expect(within(screen.getByRole("article", { name: "Professional" })).getByText("Recommended")).toBeInTheDocument();
    expect(screen.getByRole("article", { name: "Enterprise" })).toHaveTextContent("Let's talk");
    await user.click(within(screen.getByRole("article", { name: "Professional" })).getByRole("button", { name: "Start now" }));
    expect(await screen.findByText("The Professional plan would start here — this template sends nothing.")).toBeInTheDocument();
  });

  it("quotes each testimonial as a figure, the person's name as written", () => {
    renderApp("/templates/marketing");
    const quote = screen.getByTestId("marketing-testimonial-founder");
    expect(quote.tagName).toBe("FIGURE");
    expect(within(quote).getByText(/The tests caught our mistakes/).closest("blockquote")).not.toBeNull();
    expect(within(quote).getByText("Sam Okafor")).toHaveAttribute("dir", "auto");
  });

  it("opens one answer at a time", async () => {
    const user = userEvent.setup();
    renderApp("/templates/marketing");
    const first = screen.getByRole("button", { name: "Can I use it for a commercial product?" });
    const second = screen.getByRole("button", { name: "Do I have to keep Hebrew?" });
    await user.click(first);
    expect(first).toHaveAttribute("aria-expanded", "true");
    await user.click(second);
    expect(second).toHaveAttribute("aria-expanded", "true");
    expect(first).toHaveAttribute("aria-expanded", "false");
  });

  it("is in Hebrew under Hebrew", async () => {
    await i18n.changeLanguage("he");
    renderApp("/templates/marketing");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("בימים, לא בחודשים");
    expect(screen.getByRole("article", { name: "מקצועי" })).toHaveTextContent("מומלץ");
  });

  it("has a page's structure and no WCAG A / AA violations", async () => {
    renderApp("/templates/marketing");
    await expectNoAxeViolations(document.documentElement, { enable: PAGE_STRUCTURE_RULES });
  });
});
