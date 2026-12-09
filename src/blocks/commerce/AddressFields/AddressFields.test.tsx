import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { expectNoAxeViolations } from "../../../test/axe";
import { EMPTY_ADDRESS, type Address } from "../../../lib/checkout";
import AddressFields from "./AddressFields";
import { DEMO_ADDRESS } from "./fixtures";

const Live = ({ initial, showErrors, onChange }: { initial: Address; showErrors?: boolean; onChange?: (a: Address) => void }) => {
  const [address, setAddress] = useState(initial);
  return (
    <AddressFields
      value={address}
      onChange={(next) => {
        setAddress(next);
        onChange?.(next);
      }}
      showErrors={showErrors}
      testId="address"
    />
  );
};

describe("AddressFields", () => {
  it("asks for each part of the address with its autofill token, the optional ones not required", () => {
    render(<Live initial={EMPTY_ADDRESS} />);
    const expected: [RegExp, string, boolean][] = [
      [/^First name/, "given-name", true],
      [/^Last name/, "family-name", true],
      [/^Address/, "address-line1", true],
      [/^Apartment/, "address-line2", false],
      [/^City/, "address-level2", true],
      [/^State or region/, "address-level1", false],
      [/^Postal code/, "postal-code", true],
      [/^Country/, "country-name", true],
    ];
    for (const [name, token, required] of expected) {
      const input = screen.getByRole("textbox", { name });
      expect(input).toHaveAttribute("autocomplete", token);
      expect(input).toHaveAttribute("dir", "auto");
      if (required) expect(input).toBeRequired();
      else expect(input).not.toBeRequired();
    }
  });

  it("hands every change up whole", async () => {
    const onChange = vi.fn();
    render(<Live initial={EMPTY_ADDRESS} onChange={onChange} />);
    await userEvent.setup().type(screen.getByRole("textbox", { name: /^City/ }), "חיפה");
    expect(onChange).toHaveBeenLastCalledWith({ ...EMPTY_ADDRESS, city: "חיפה" });
  });

  it("marks the empty required fields only when asked, and lets each go as it is filled", async () => {
    const { rerender } = render(<AddressFields value={EMPTY_ADDRESS} onChange={vi.fn()} testId="address" />);
    expect(screen.getByRole("textbox", { name: /^City/ })).toHaveAttribute("aria-invalid", "false");
    rerender(<AddressFields value={{ ...EMPTY_ADDRESS, firstName: "Dana" }} onChange={vi.fn()} showErrors testId="address" />);
    expect(screen.getByRole("textbox", { name: /^First name/ })).toHaveAttribute("aria-invalid", "false");
    expect(screen.getByRole("textbox", { name: /^City/ })).toHaveAccessibleDescription("Fill this in.");
    expect(screen.getByRole("textbox", { name: /^Apartment/ })).toHaveAttribute("aria-invalid", "false");
    await expectNoAxeViolations(screen.getByTestId("address"));
  });

  it("shows a filled address as written", () => {
    render(<AddressFields value={DEMO_ADDRESS} onChange={vi.fn()} disabled testId="address" />);
    expect(screen.getByRole("textbox", { name: /^Address/ })).toHaveValue("12 Harbour Road");
    expect(screen.getByRole("textbox", { name: /^Country/ })).toBeDisabled();
  });
});
