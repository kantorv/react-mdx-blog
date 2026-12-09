import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { expectNoAxeViolations } from "../../../test/axe";
import { DEMO_EMAIL } from "./fixtures";
import ResetPasswordDialog, { type ResetPasswordDialogProps } from "./ResetPasswordDialog";

const props = (overrides: Partial<ResetPasswordDialogProps> = {}): ResetPasswordDialogProps => ({
  open: true,
  onClose: vi.fn(),
  onSubmit: vi.fn(),
  testId: "reset",
  ...overrides,
});

const field = () => screen.getByRole("textbox", { name: /^Email/ });
const send = () => screen.getByRole("button", { name: "Send the link" });

describe("ResetPasswordDialog", () => {
  it("is a dialog named by its title that says what it will do", () => {
    render(<ResetPasswordDialog {...props()} />);
    expect(screen.getByRole("dialog", { name: "Reset your password" })).toHaveTextContent(/send you a link to reset your password/);
    expect(field()).toHaveAttribute("type", "email");
  });

  it("keeps the button off until the field holds an address, then sends it trimmed — by the button or Enter", async () => {
    const onSubmit = vi.fn();
    const user = userEvent.setup();
    render(<ResetPasswordDialog {...props({ onSubmit })} />);
    expect(send()).toBeDisabled();
    await user.type(field(), "dana@");
    expect(send()).toBeDisabled();
    await user.type(field(), "example.org ");
    expect(send()).toBeEnabled();
    await user.click(send());
    expect(onSubmit).toHaveBeenLastCalledWith(DEMO_EMAIL);
    await user.type(field(), "{Enter}");
    expect(onSubmit).toHaveBeenCalledTimes(2);
  });

  it("opens with the host's address, afresh each time it opens", async () => {
    const user = userEvent.setup();
    const { rerender } = render(<ResetPasswordDialog {...props({ initialEmail: DEMO_EMAIL })} />);
    expect(field()).toHaveValue(DEMO_EMAIL);
    await user.clear(field());
    await user.type(field(), "typed@example.org");
    rerender(<ResetPasswordDialog {...props({ open: false, initialEmail: "other@example.org" })} />);
    rerender(<ResetPasswordDialog {...props({ initialEmail: "other@example.org" })} />);
    expect(await screen.findByDisplayValue("other@example.org")).toBe(field());
  });

  it("closes from Cancel", async () => {
    const onClose = vi.fn();
    render(<ResetPasswordDialog {...props({ onClose })} />);
    await userEvent.setup().click(screen.getByRole("button", { name: "Cancel" }));
    expect(onClose).toHaveBeenCalled();
  });

  it("turns both buttons and the field off while the host sends", () => {
    render(<ResetPasswordDialog {...props({ busy: true, initialEmail: DEMO_EMAIL })} />);
    expect(field()).toBeDisabled();
    expect(screen.getByTestId("reset-submit")).toBeDisabled();
    expect(screen.getByRole("button", { name: "Cancel" })).toBeDisabled();
  });

  it("has no WCAG A / AA violations", async () => {
    render(<ResetPasswordDialog {...props({ initialEmail: DEMO_EMAIL })} />);
    await expectNoAxeViolations(screen.getByRole("dialog"));
  });
});
