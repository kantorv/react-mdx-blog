import { describe, expect, it, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import i18n from "../../../i18n";
import { expectNoAxeViolations } from "../../../test/axe";
import { DEMO_PLANS } from "./fixtures";
import PricingCard from "./PricingCard";

const [free, pro, enterprise] = DEMO_PLANS;

describe("PricingCard", () => {
  it("is an article named by its plan: the price per month, who it is for, what it includes, the button", async () => {
    const onAction = vi.fn();
    render(<PricingCard plan={pro} actionLabel="Start now" onAction={onAction} testId="plan" />);
    const card = screen.getByRole("article", { name: "Professional" });
    expect(within(card).getByRole("heading", { level: 3, name: "Professional" })).toBeInTheDocument();
    expect(card).toHaveTextContent("$15per month");
    expect(card).toHaveTextContent("For a growing team.");
    expect(within(within(card).getByRole("list", { name: "What Professional includes" })).getAllByRole("listitem").map((item) => item.textContent)).toEqual([
      "Unlimited projects",
      "Priority support",
      "תמיכה בעברית",
    ]);
    await userEvent.setup().click(within(card).getByRole("button", { name: "Start now" }));
    expect(onAction).toHaveBeenCalled();
    await expectNoAxeViolations(card);
  });

  it("marks the recommended plan, and only it", () => {
    const { rerender } = render(<PricingCard plan={pro} actionLabel="Start now" testId="plan" />);
    expect(screen.getByText("Recommended")).toBeInTheDocument();
    rerender(<PricingCard plan={free} actionLabel="Start now" testId="plan" />);
    expect(screen.queryByText("Recommended")).toBeNull();
  });

  it("writes a free plan's price as nothing and a custom one as words, without 'per month'", () => {
    const { rerender } = render(<PricingCard plan={free} actionLabel="Start" testId="plan" />);
    expect(screen.getByRole("article")).toHaveTextContent("$0per month");
    rerender(<PricingCard plan={enterprise} actionLabel="Contact us" testId="plan" />);
    expect(screen.getByRole("article")).toHaveTextContent("Let's talk");
    expect(screen.queryByText("per month")).toBeNull();
  });

  it("makes its button a link when given one", () => {
    render(<PricingCard plan={enterprise} actionLabel="Contact us" actionLink={{ href: "#contact" }} testId="plan" />);
    expect(screen.getByRole("link", { name: "Contact us" })).toHaveAttribute("href", "#contact");
  });

  it("words itself in Hebrew under Hebrew", async () => {
    await i18n.changeLanguage("he");
    render(<PricingCard plan={pro} actionLabel="להתחיל" testId="plan" />);
    expect(screen.getByText("מומלץ")).toBeInTheDocument();
    expect(screen.getByRole("article")).toHaveTextContent("לחודש");
  });
});
