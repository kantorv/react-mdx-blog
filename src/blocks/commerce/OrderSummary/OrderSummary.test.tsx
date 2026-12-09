import { describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";

import i18n from "../../../i18n";
import { expectNoAxeViolations } from "../../../test/axe";
import { DEMO_LINES } from "./fixtures";
import OrderSummary from "./OrderSummary";

describe("OrderSummary", () => {
  it("lists each line with its price or 'Included', then the total, as a description list named by its label", async () => {
    render(<OrderSummary lines={DEMO_LINES} currency="USD" testId="order" />);
    const list = screen.getByLabelText("Your order");
    expect(list.tagName).toBe("DL");
    expect(within(list).getAllByRole("term").map((term) => term.textContent)).toEqual([
      "Team planMonthly",
      "Priority supportWith the plan",
      "ערכת חומרה למתחיליםStarter hardware kit",
      "Landing page template",
      "Total",
    ]);
    expect(screen.getByTestId("order-plan")).toHaveTextContent("$15.00");
    expect(screen.getByTestId("order-support")).toHaveTextContent("Included");
    expect(screen.getByTestId("order-total")).toHaveTextContent("$134.98");
    expect(screen.getByText("ערכת חומרה למתחילים")).toHaveAttribute("dir", "auto");
    expect(screen.queryByTestId("order-shipping")).toBeNull();
    await expectNoAxeViolations(list);
  });

  it("adds the shipping — 'Free' at nothing — into the total", () => {
    const { rerender } = render(<OrderSummary lines={DEMO_LINES} currency="USD" shipping={0} testId="order" />);
    expect(screen.getByTestId("order-shipping")).toHaveTextContent("Free");
    expect(screen.getByTestId("order-total")).toHaveTextContent("$134.98");
    rerender(<OrderSummary lines={DEMO_LINES} currency="USD" shipping={5.02} testId="order" />);
    expect(screen.getByTestId("order-shipping")).toHaveTextContent("$5.02");
    expect(screen.getByTestId("order-total")).toHaveTextContent("$140.00");
  });

  it("writes amounts as the reader's language does", async () => {
    await i18n.changeLanguage("he");
    render(<OrderSummary lines={DEMO_LINES} currency="USD" testId="order" />);
    expect(screen.getByLabelText("ההזמנה שלך")).toBeInTheDocument();
    expect(screen.getByTestId("order-support")).toHaveTextContent("כלול");
    expect(screen.getByTestId("order-total").textContent).toMatch(/134\.98.*\$/);
  });
});
