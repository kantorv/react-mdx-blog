import { describe, expect, it } from "vitest";
import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import i18n from "../../../i18n";
import { expectNoAxeViolations, PAGE_STRUCTURE_RULES } from "../../../test/axe";
import { stubReducedMotion } from "../../../test/reducedMotion";
import { renderApp } from "../../../test/renderApp";

const PATH = "/templates/skills-marketplace/skill";

/* The skill's own page (`SkillMain.tsx`), with its terminal replaying a session by conversationjs (`SkillDemoTerminal.tsx`). */
describe("the skill page template", () => {
  it("is a skill's own front page: its h1, in-page nav, the command to copy, its SKILL.md, one question open at a time", async () => {
    const user = userEvent.setup();
    renderApp(PATH);
    await waitFor(() => expect(document.title).toBe("Mise en place — My App"));
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Everything in its place before the first cut");
    const nav = screen.getByRole("navigation", { name: "On this page" });
    for (const [name, id] of [["The recipe", "recipe"], ["How a skill works", "how"], ["FAQ", "faq"]]) {
      expect(within(nav).getByRole("link", { name })).toHaveAttribute("href", `#${id}`);
      expect(document.getElementById(`${id}-heading`)?.closest("section")).toBeInTheDocument();
    }
    expect(screen.getByRole("textbox", { name: "Install with one command" })).toHaveValue("/plugin install mise-en-place@skillyard");
    expect(screen.getByRole("link", { name: "More skills" })).toHaveAttribute("href", "/templates/skills-marketplace/browse?kind=skill");
    expect(within(screen.getByRole("list", { name: "The recipe" })).getAllByRole("listitem")).toHaveLength(5);
    expect(screen.getByTestId("skill-file-code")).toHaveTextContent("name: mise-en-place");
    expect(screen.getByText("~/.claude/skills/mise-en-place/SKILL.md")).toHaveAttribute("dir", "ltr");

    const first = screen.getByRole("button", { name: /When does it run/ });
    const second = screen.getByRole("button", { name: /Doesn't it make Claude slower/ });
    expect(first).toHaveAttribute("aria-expanded", "true");
    await user.click(second);
    expect(second).toHaveAttribute("aria-expanded", "true");
    expect(first).toHaveAttribute("aria-expanded", "false");

    await screen.findByRole("figure", { name: "Claude Code at work with the skill" });
    await expectNoAxeViolations(document.documentElement, { enable: PAGE_STRUCTURE_RULES });
  });

  it("plays the session in a terminal that can be paused, left to right, its window named as a terminal names it", async () => {
    const user = userEvent.setup();
    renderApp(PATH);
    const terminal = await screen.findByRole("figure", { name: "Claude Code at work with the skill" });
    expect(screen.getByTestId("skill-demo-terminal")).toHaveAttribute("dir", "ltr");
    expect(terminal).toHaveTextContent("~/bistro — claude");
    const pause = await within(terminal).findByRole("button", { name: "Pause the session" });
    await user.click(pause);
    expect(within(terminal).getByRole("button", { name: "Play the session" })).toBeInTheDocument();
  });

  it("starts paused on the finished session when the reader asks for less motion, the whole session a list", async () => {
    stubReducedMotion();
    renderApp(PATH);
    const terminal = await screen.findByRole("figure", { name: "Claude Code at work with the skill" });
    expect(await within(terminal).findByRole("button", { name: "Play the session" })).toBeInTheDocument();
    const transcript = within(terminal).getByRole("list");
    expect(transcript).toHaveAttribute("lang", "en");
    const items = within(transcript).getAllByRole("listitem").map((item) => item.textContent);
    expect(items[0]).toBe("You: Add a dark mode switch to the settings page");
    expect(items).toContain("Successfully loaded skill");
    expect(items).toContain("☒ Clean as I go: run the tests again");
  });

  it("reads in Hebrew: the page's words, the skill's name and its machine text as written", async () => {
    await i18n.changeLanguage("he");
    renderApp(PATH);
    await waitFor(() => expect(document.title).toBe("Mise en place — האפליקציה שלי"));
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("כל דבר במקומו לפני החיתוך הראשון");
    expect(screen.getByRole("textbox", { name: "התקנה בפקודה אחת" })).toHaveValue("/plugin install mise-en-place@skillyard");
    const terminal = await screen.findByRole("figure", { name: "Claude Code עובד עם המיומנות" });
    expect(await within(terminal).findByRole("button", { name: "השהיית השיחה" })).toBeInTheDocument();
    await expectNoAxeViolations(document.documentElement, { enable: PAGE_STRUCTURE_RULES });
  });
});
