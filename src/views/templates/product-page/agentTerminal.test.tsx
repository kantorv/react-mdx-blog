import { describe, expect, it } from "vitest";
import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { expectNoAxeViolations, PAGE_STRUCTURE_RULES } from "../../../test/axe";
import { stubReducedMotion } from "../../../test/reducedMotion";
import { renderApp } from "../../../test/renderApp";

/* The service page with an agent at work (`ServiceAgentMain`): the same page, its picture a replayed Claude Code session. */
describe("the service page with an agent at work", () => {
  it("is the service page, its picture a terminal that plays the session and can be paused", async () => {
    const user = userEvent.setup();
    renderApp("/templates/product-page/service-agent");
    await waitFor(() => expect(document.title).toBe("Background jobs, with an agent — My App"));
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Background jobs that never lose their place");
    expect(screen.getByRole("heading", { level: 3, name: "Every step remembered" })).toBeInTheDocument();

    const terminal = screen.getByRole("figure", { name: /A Claude Code session, replayed/ });
    expect(screen.getByTestId("agent-terminal-screen")).toHaveAttribute("aria-hidden", "true");
    expect(within(terminal).getByRole("list")).toHaveTextContent("Bash(npx stepline test import-product-images)");
    expect(within(terminal).getByRole("list")).toHaveTextContent("Churned for 54s");

    // The page is checked before the click: the button's tooltip opens on hover after a delay, in a popup on
    // `body`, outside the landmarks, and under load it could land while axe is still reading the page.
    await expectNoAxeViolations(document.documentElement, { enable: PAGE_STRUCTURE_RULES });
    await user.click(within(terminal).getByRole("button", { name: "Pause the session" }));
    expect(within(terminal).getByRole("button", { name: "Play the session" })).toBeInTheDocument();
  });

  it("starts paused on the finished session for a reader who asks for less motion", () => {
    stubReducedMotion();
    renderApp("/templates/product-page/service-agent");
    const terminal = screen.getByRole("figure", { name: /A Claude Code session, replayed/ });
    expect(within(terminal).getByRole("button", { name: "Play the session" })).toBeInTheDocument();
    expect(within(screen.getByTestId("agent-terminal-screen")).getByTestId("agent-status")).toHaveTextContent("✻ Churned for 54s");
  });
});
