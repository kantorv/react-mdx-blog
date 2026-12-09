import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import i18n from "../../../i18n";
import { expectNoAxeViolations } from "../../../test/axe";
import { DEMO_PROVIDERS, DEMO_REFUSAL } from "./fixtures";
import SignUpForm, { type SignUpFormProps } from "./SignUpForm";

const renderForm = (props: Partial<SignUpFormProps> = {}) => {
  const onSubmit = vi.fn();
  render(<SignUpForm onSubmit={onSubmit} testId="sign-up" {...props} />);
  return { onSubmit, user: userEvent.setup() };
};

const name = () => screen.getByRole("textbox", { name: /^Full name/ });
const email = () => screen.getByRole("textbox", { name: /^Email/ });
const password = () => screen.getByLabelText(/^Password/);
const signUp = () => screen.getByRole("button", { name: "Sign up" });

describe("SignUpForm", () => {
  it("asks for a name in any script, an address and a new password whose rule it says from the start", () => {
    renderForm();
    expect(name()).toHaveAttribute("dir", "auto");
    expect(name()).toHaveAttribute("autocomplete", "name");
    expect(email()).toHaveAttribute("type", "email");
    expect(password()).toHaveAttribute("autocomplete", "new-password");
    expect(password()).toHaveAccessibleDescription("At least 6 characters.");
    expect(screen.getByRole("checkbox", { name: "I want to receive updates by email." })).not.toBeChecked();
  });

  it("lets the details go once they look right — trimmed, with the updates box", async () => {
    const { onSubmit, user } = renderForm();
    await user.type(name(), " דנה לוי ");
    await user.type(email(), "dana@example.org");
    await user.type(password(), "secret1");
    await user.click(screen.getByRole("checkbox", { name: "I want to receive updates by email." }));
    await user.click(signUp());
    expect(onSubmit).toHaveBeenCalledWith({ name: "דנה לוי", email: "dana@example.org", password: "secret1", updates: true });
  });

  it("says what is wrong under each field, focuses the first, then judges them as they are typed", async () => {
    const { onSubmit, user } = renderForm();
    await user.click(signUp());
    expect(onSubmit).not.toHaveBeenCalled();
    expect(name()).toHaveAccessibleDescription("Enter your name.");
    expect(email()).toHaveAttribute("aria-invalid", "true");
    expect(password()).toHaveAccessibleDescription("The password must be at least 6 characters long.");
    expect(name()).toHaveFocus();
    await user.type(name(), "Dana");
    await user.click(signUp());
    expect(email()).toHaveFocus();
    await user.type(email(), "dana@example.org");
    await user.click(signUp());
    expect(password()).toHaveFocus();
    await user.type(password(), "secret1");
    expect(password()).toHaveAccessibleDescription("At least 6 characters.");
  });

  it("shows the host's refusal, the providers for signing up and the way back to signing in", async () => {
    const onProvider = vi.fn();
    const { user } = renderForm({ error: DEMO_REFUSAL, providers: DEMO_PROVIDERS, onProvider, signInLink: { href: "/sign-in" } });
    expect(screen.getByRole("alert")).toHaveTextContent(DEMO_REFUSAL);
    await user.click(screen.getByRole("button", { name: "Sign up with Google" }));
    expect(onProvider).toHaveBeenCalledWith("google");
    expect(screen.getByRole("link", { name: "Sign in" })).toHaveAttribute("href", "/sign-in");
  });

  it("turns every control off while the host makes the account", () => {
    renderForm({ busy: true, providers: DEMO_PROVIDERS });
    for (const field of [name(), email(), password()]) expect(field).toBeDisabled();
    expect(screen.getByTestId("sign-up-submit")).toBeDisabled();
    expect(screen.getByRole("button", { name: "Sign up with GitHub" })).toBeDisabled();
  });

  it("words itself in Hebrew under Hebrew", async () => {
    await i18n.changeLanguage("he");
    renderForm({ signInLink: { href: "/sign-in" } });
    expect(screen.getByRole("button", { name: "הרשמה" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "התחברות" })).toBeInTheDocument();
  });

  it("has no WCAG A / AA violations — whole, and with its errors showing", async () => {
    const { user } = renderForm({ providers: DEMO_PROVIDERS, signInLink: { href: "/sign-in" }, error: DEMO_REFUSAL });
    await expectNoAxeViolations(screen.getByTestId("sign-up"));
    await user.click(signUp());
    await expectNoAxeViolations(screen.getByTestId("sign-up"));
  });
});
