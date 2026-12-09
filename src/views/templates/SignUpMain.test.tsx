import { describe, expect, it } from "vitest";
import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import i18n from "../../i18n";
import { expectNoAxeViolations } from "../../test/axe";
import { renderApp } from "../../test/renderApp";

/* The sign-up template (`SignUpMain.tsx`) at its route, with the whole app around it. */
describe("the sign-up template", () => {
  const card = () => screen.getByTestId("sign-up-card");

  it("is in the shell with the Templates sidebar, its own h1 and title, in the Templates folder", async () => {
    renderApp("/templates/sign-up");
    expect(screen.getByRole("heading", { level: 1, name: "Sign up" })).toBeInTheDocument();
    await waitFor(() => expect(document.title).toBe("Sign up — My App"));
    const nav = screen.getByRole("navigation", { name: "Main navigation" });
    expect(within(nav).getByRole("link", { name: "Sign up" })).toHaveAttribute("aria-current", "page");
  });

  it("makes the account once the fields look right: busy, then says so — and sends nothing", async () => {
    const user = userEvent.setup();
    renderApp("/templates/sign-up");
    await user.type(screen.getByRole("textbox", { name: /^Full name/ }), "Dana Levi");
    await user.type(screen.getByRole("textbox", { name: /^Email/ }), "dana@example.org");
    await user.type(screen.getByLabelText(/^Password/), "secret1");
    await user.click(screen.getByRole("button", { name: "Sign up" }));
    await waitFor(() => expect(screen.getByRole("textbox", { name: /^Email/ })).toBeDisabled());
    expect(await screen.findByText("An account for dana@example.org would be made now — this template sends nothing.")).toBeInTheDocument();
  });

  it("names the provider pressed", async () => {
    const user = userEvent.setup();
    renderApp("/templates/sign-up");
    await user.click(within(card()).getByRole("button", { name: "Sign up with GitHub" }));
    expect(await screen.findByText(/GitHub's sign-in would start here/)).toBeInTheDocument();
  });

  it("is in Hebrew under Hebrew", async () => {
    await i18n.changeLanguage("he");
    renderApp("/templates/sign-up");
    expect(screen.getByRole("heading", { level: 1, name: "הרשמה" })).toBeInTheDocument();
    expect(within(card()).getByRole("link", { name: "התחברות" })).toBeInTheDocument();
  });

  it("has no WCAG A / AA violations", async () => {
    renderApp("/templates/sign-up");
    await expectNoAxeViolations(card());
  });
});
