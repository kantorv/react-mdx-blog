import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import i18n from "../../../i18n";
import { expectNoAxeViolations } from "../../../test/axe";
import { DEMO_EMAIL, DEMO_PROVIDERS, DEMO_REFUSAL } from "./fixtures";
import SignInForm, { type SignInFormProps } from "./SignInForm";

const renderForm = (props: Partial<SignInFormProps> = {}) => {
  const onSubmit = vi.fn();
  render(<SignInForm onSubmit={onSubmit} testId="sign-in" {...props} />);
  return { onSubmit, user: userEvent.setup() };
};

const email = () => screen.getByRole("textbox", { name: /^Email/ });
const password = () => screen.getByLabelText(/^Password/);
const signIn = () => screen.getByRole("button", { name: "Sign in" });

describe("SignInForm", () => {
  it("asks for an address and a password, both required, the browser told what each is", () => {
    renderForm();
    expect(email()).toHaveAttribute("type", "email");
    expect(email()).toHaveAttribute("autocomplete", "email");
    expect(email()).toBeRequired();
    expect(password()).toHaveAttribute("type", "password");
    expect(password()).toHaveAttribute("autocomplete", "current-password");
    expect(password()).toBeRequired();
    expect(screen.getByRole("checkbox", { name: "Remember me" })).not.toBeChecked();
  });

  it("lets the credentials go once they look right — trimmed, with the remember box", async () => {
    const { onSubmit, user } = renderForm();
    await user.type(email(), `  ${DEMO_EMAIL} `);
    await user.type(password(), "secret1");
    await user.click(screen.getByRole("checkbox", { name: "Remember me" }));
    await user.click(signIn());
    expect(onSubmit).toHaveBeenCalledWith({ email: DEMO_EMAIL, password: "secret1", remember: true });
  });

  it("submits on Enter in a field", async () => {
    const { onSubmit, user } = renderForm({ initialEmail: DEMO_EMAIL });
    await user.type(password(), "secret1{Enter}");
    expect(onSubmit).toHaveBeenCalledWith({ email: DEMO_EMAIL, password: "secret1", remember: false });
  });

  it("says what is wrong under each field, focuses the first, and judges them as they are typed from then on", async () => {
    const { onSubmit, user } = renderForm();
    expect(screen.queryByText(/valid email address/)).not.toBeInTheDocument();
    await user.click(signIn());
    expect(onSubmit).not.toHaveBeenCalled();
    expect(email()).toHaveAttribute("aria-invalid", "true");
    expect(email()).toHaveAccessibleDescription("Enter a valid email address, like name@example.org.");
    expect(password()).toHaveAccessibleDescription("The password must be at least 6 characters long.");
    expect(email()).toHaveFocus();

    await user.type(email(), DEMO_EMAIL);
    expect(email()).toHaveAttribute("aria-invalid", "false");
    await user.click(signIn());
    expect(password()).toHaveFocus();
    await user.type(password(), "secret1");
    expect(password()).toHaveAttribute("aria-invalid", "false");
  });

  it("shows the host's refusal above the fields", () => {
    renderForm({ error: DEMO_REFUSAL });
    expect(screen.getByRole("alert")).toHaveTextContent(DEMO_REFUSAL);
  });

  it("offers the forgotten-password link with what the address field holds", async () => {
    const onForgotPassword = vi.fn();
    const { user } = renderForm({ onForgotPassword, initialEmail: ` ${DEMO_EMAIL}` });
    await user.click(screen.getByRole("button", { name: "Forgot your password?" }));
    expect(onForgotPassword).toHaveBeenCalledWith(DEMO_EMAIL);
  });

  it("lists each provider under an 'or', and names the one pressed", async () => {
    const onProvider = vi.fn();
    const { user } = renderForm({ providers: DEMO_PROVIDERS, onProvider });
    expect(screen.getByText("or")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Sign in with GitHub" }));
    expect(onProvider).toHaveBeenCalledWith("github");
  });

  it("links to signing up when the host gives the way", () => {
    renderForm({ signUpLink: { href: "/sign-up" } });
    expect(screen.getByRole("link", { name: "Sign up" })).toHaveAttribute("href", "/sign-up");
  });

  it("leaves out what the host does not offer", () => {
    renderForm();
    expect(screen.queryByRole("button", { name: "Forgot your password?" })).not.toBeInTheDocument();
    expect(screen.queryByText("or")).not.toBeInTheDocument();
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });

  it("turns every control off while the host signs in, and lets nothing go", async () => {
    const { onSubmit, user } = renderForm({ busy: true, initialEmail: DEMO_EMAIL, providers: DEMO_PROVIDERS, onForgotPassword: vi.fn() });
    expect(email()).toBeDisabled();
    expect(password()).toBeDisabled();
    expect(screen.getByRole("checkbox", { name: "Remember me" })).toBeDisabled();
    expect(screen.getByTestId("sign-in-submit")).toBeDisabled();
    expect(screen.getByRole("button", { name: "Sign in with Google" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Forgot your password?" })).toBeDisabled();
    await user.type(password(), "secret1{Enter}");
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("words itself in Hebrew under Hebrew", async () => {
    await i18n.changeLanguage("he");
    renderForm({ signUpLink: { href: "/sign-up" } });
    expect(screen.getByRole("button", { name: "התחברות" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "הרשמה" })).toBeInTheDocument();
  });

  it("has no WCAG A / AA violations — whole, and with its errors showing", async () => {
    const { user } = renderForm({ providers: DEMO_PROVIDERS, onForgotPassword: vi.fn(), signUpLink: { href: "/sign-up" }, error: DEMO_REFUSAL });
    await expectNoAxeViolations(screen.getByTestId("sign-in"));
    await user.click(signIn());
    await expectNoAxeViolations(screen.getByTestId("sign-in"));
  });
});
