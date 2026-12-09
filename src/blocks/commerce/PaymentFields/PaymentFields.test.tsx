import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { expectNoAxeViolations } from "../../../test/axe";
import { EMPTY_CARD, type CardDetails, type PaymentMethod } from "../../../lib/checkout";
import { DEMO_BANK, DEMO_CARD } from "./fixtures";
import PaymentFields from "./PaymentFields";

const Live = ({ method: initialMethod = "card", card: initialCard = EMPTY_CARD, showErrors = false }: { method?: PaymentMethod; card?: CardDetails; showErrors?: boolean }) => {
  const [method, setMethod] = useState(initialMethod);
  const [card, setCard] = useState(initialCard);
  const [remember, setRemember] = useState(false);
  return (
    <PaymentFields
      method={method}
      onMethodChange={setMethod}
      card={card}
      onCardChange={setCard}
      remember={remember}
      onRememberChange={setRemember}
      bankDetails={DEMO_BANK}
      showErrors={showErrors}
      testId="payment"
    />
  );
};

describe("PaymentFields", () => {
  it("asks for a card by default, each field with its cc- token and left to right", () => {
    render(<Live />);
    expect(screen.getByRole("radiogroup", { name: "Payment method" })).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: "Card" })).toBeChecked();
    const tokens: [RegExp, string, string][] = [
      [/^Card number/, "cc-number", "ltr"],
      [/^Name on card/, "cc-name", "auto"],
      [/^Expiry date/, "cc-exp", "ltr"],
      [/^Security code/, "cc-csc", "ltr"],
    ];
    for (const [name, token, dir] of tokens) {
      const input = screen.getByRole("textbox", { name });
      expect(input).toHaveAttribute("autocomplete", token);
      expect(input).toHaveAttribute("dir", dir);
      expect(input).toBeRequired();
    }
    expect(screen.getByRole("checkbox", { name: "Remember this card for next time" })).not.toBeChecked();
  });

  it("groups the card number by four as it is typed, and keeps the code to four digits", async () => {
    const user = userEvent.setup();
    render(<Live />);
    await user.type(screen.getByRole("textbox", { name: /^Card number/ }), "4242424242424242");
    expect(screen.getByRole("textbox", { name: /^Card number/ })).toHaveValue("4242 4242 4242 4242");
    await user.type(screen.getByRole("textbox", { name: /^Security code/ }), "12a345");
    expect(screen.getByRole("textbox", { name: /^Security code/ })).toHaveValue("1234");
  });

  it("says why each card field is wrong, only when asked", async () => {
    render(<Live card={{ ...DEMO_CARD, expiry: "13/29" }} showErrors />);
    expect(screen.getByRole("textbox", { name: /^Expiry date/ })).toHaveAccessibleDescription("Enter the expiry date as MM/YY.");
    expect(screen.getByRole("textbox", { name: /^Card number/ })).toHaveAttribute("aria-invalid", "false");
    await expectNoAxeViolations(screen.getByTestId("payment"));
  });

  it("shows the account to pay for a bank transfer, its numbers left to right", async () => {
    const user = userEvent.setup();
    render(<Live />);
    await user.click(screen.getByRole("radio", { name: "Bank transfer" }));
    expect(screen.queryByRole("textbox", { name: /^Card number/ })).toBeNull();
    expect(screen.getByText(/Pay by bank transfer to this account/)).toBeInTheDocument();
    expect(screen.getByLabelText("Bank details")).toHaveTextContent("Mastercredit");
    expect(screen.getByTestId("payment-bank-account")).toHaveAttribute("dir", "ltr");
    await expectNoAxeViolations(screen.getByTestId("payment"));
  });

  it("turns everything off when disabled", () => {
    render(
      <PaymentFields
        method="card"
        onMethodChange={vi.fn()}
        card={DEMO_CARD}
        onCardChange={vi.fn()}
        remember={false}
        onRememberChange={vi.fn()}
        bankDetails={DEMO_BANK}
        disabled
        testId="payment"
      />,
    );
    expect(screen.getByRole("radio", { name: "Bank transfer" })).toBeDisabled();
    expect(screen.getByRole("textbox", { name: /^Card number/ })).toBeDisabled();
  });
});
