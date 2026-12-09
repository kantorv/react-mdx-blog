import { describe, expect, it } from "vitest";
import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import i18n from "../../i18n";
import { expectNoAxeViolations } from "../../test/axe";
import { renderApp } from "../../test/renderApp";

/* The sign-in template (`SignInMain.tsx`) at its route, with the whole app around it. */
describe("the sign-in template", () => {
  const card = () => screen.getByTestId("sign-in-card");

  it("is reached from the sidebar's Templates folder", async () => {
    const user = userEvent.setup();
    const { router } = renderApp("/items");
    await user.click(screen.getByRole("button", { name: "Open Templates" }));
    await user.click(screen.getByRole("link", { name: "Sign in" }));
    expect(router.state.location.pathname).toBe("/templates/sign-in");
    expect(await screen.findByRole("heading", { level: 1, name: "Sign in" })).toBeInTheDocument();
  });

  it("signs in once the fields look right: busy, then says so — and sends nothing", async () => {
    const user = userEvent.setup();
    renderApp("/templates/sign-in");
    await user.click(screen.getByRole("button", { name: "Sign in" }));
    expect(screen.getByRole("textbox", { name: /^Email/ })).toHaveFocus();
    await user.type(screen.getByRole("textbox", { name: /^Email/ }), "dana@example.org");
    await user.type(screen.getByLabelText(/^Password/), "secret1{Enter}");
    await waitFor(() => expect(screen.getByRole("textbox", { name: /^Email/ })).toBeDisabled());
    expect(await screen.findByText("Signed in as dana@example.org — this template sends nothing.")).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: /^Email/ })).toBeEnabled();
  });

  it("opens the reset dialog with the address typed so far, and says where the link would go", async () => {
    const user = userEvent.setup();
    renderApp("/templates/sign-in");
    await user.type(screen.getByRole("textbox", { name: /^Email/ }), "dana@example.org");
    await user.click(screen.getByRole("button", { name: "Forgot your password?" }));
    const dialog = await screen.findByRole("dialog", { name: "Reset your password" });
    expect(within(dialog).getByRole("textbox", { name: /^Email/ })).toHaveValue("dana@example.org");
    await user.click(within(dialog).getByRole("button", { name: "Send the link" }));
    expect(await screen.findByText("A reset link would go to dana@example.org now — this template sends nothing.")).toBeInTheDocument();
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });

  it("names the provider pressed", async () => {
    const user = userEvent.setup();
    renderApp("/templates/sign-in");
    await user.click(within(card()).getByRole("button", { name: "Sign in with Google" }));
    expect(await screen.findByText(/Google's sign-in would start here/)).toBeInTheDocument();
  });

  it("links to the sign-up template, and it back", async () => {
    const user = userEvent.setup();
    const { router } = renderApp("/templates/sign-in");
    await user.click(within(card()).getByRole("link", { name: "Sign up" }));
    expect(router.state.location.pathname).toBe("/templates/sign-up");
    await user.click(within(await screen.findByTestId("sign-up-card")).getByRole("link", { name: "Sign in" }));
    expect(router.state.location.pathname).toBe("/templates/sign-in");
  });

  it("is in Hebrew under Hebrew, the providers' names as written", async () => {
    await i18n.changeLanguage("he");
    renderApp("/templates/sign-in");
    expect(within(card()).getByRole("button", { name: "התחברות עם GitHub" })).toBeInTheDocument();
    expect(within(card()).getByRole("button", { name: "שכחת את הסיסמה?" })).toBeInTheDocument();
  });

  it("has no WCAG A / AA violations", async () => {
    renderApp("/templates/sign-in");
    await expectNoAxeViolations(card());
  });
});
