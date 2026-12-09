import { describe, expect, it } from "vitest";
import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import i18n from "../../i18n";
import { expectNoAxeViolations, PAGE_STRUCTURE_RULES } from "../../test/axe";
import { renderApp } from "../../test/renderApp";

/* The two-column sign-in template (`SignInSideMain.tsx`) at its route. */
describe("the sign-in side template", () => {
  it("puts the sign-in card and what the app offers side by side, the card first", async () => {
    renderApp("/templates/sign-in-side");
    await waitFor(() => expect(document.title).toBe("Sign in — My App"));
    const card = screen.getByTestId("sign-in-card");
    const offer = screen.getByRole("region", { name: "Everything a new app needs" });
    expect(card.compareDocumentPosition(offer) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(screen.getByRole("heading", { level: 1, name: "Sign in" })).toBeInTheDocument();
    expect(within(offer).getByRole("heading", { level: 2 })).toHaveTextContent("Everything a new app needs");
    const points = within(within(offer).getByRole("list", { name: "Everything a new app needs" })).getAllByRole("listitem");
    expect(points.map((point) => point.querySelector(".MuiListItemText-primary")?.textContent)).toEqual([
      "Fast to start",
      "Built to last",
      "For every reader",
      "Yours to shape",
    ]);
  });

  it("signs in as the plain template does", async () => {
    const user = userEvent.setup();
    renderApp("/templates/sign-in-side");
    await user.type(screen.getByRole("textbox", { name: /^Email/ }), "dana@example.org");
    await user.type(screen.getByLabelText(/^Password/), "secret1{Enter}");
    expect(await screen.findByText("Signed in as dana@example.org — this template sends nothing.")).toBeInTheDocument();
  });

  it("is reached from the sidebar, under its own name", async () => {
    const user = userEvent.setup();
    const { router } = renderApp("/items");
    await user.click(screen.getByRole("button", { name: "Open Templates" }));
    await user.click(screen.getByRole("link", { name: "Sign in, two columns" }));
    expect(router.state.location.pathname).toBe("/templates/sign-in-side");
  });

  it("is in Hebrew under Hebrew", async () => {
    await i18n.changeLanguage("he");
    renderApp("/templates/sign-in-side");
    expect(screen.getByRole("region", { name: "כל מה שאפליקציה חדשה צריכה" })).toHaveTextContent("מתחילים מהר");
  });

  it("has a page's structure and no WCAG A / AA violations", async () => {
    renderApp("/templates/sign-in-side");
    await expectNoAxeViolations(document.documentElement, { enable: PAGE_STRUCTURE_RULES });
  });
});
