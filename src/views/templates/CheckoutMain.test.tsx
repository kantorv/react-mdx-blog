import { describe, expect, it } from "vitest";
import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import i18n from "../../i18n";
import { expectNoAxeViolations, PAGE_STRUCTURE_RULES } from "../../test/axe";
import { renderApp } from "../../test/renderApp";

type User = ReturnType<typeof userEvent.setup>;

const fillAddress = async (user: User) => {
  await user.type(screen.getByRole("textbox", { name: /^First name/ }), "Dana");
  await user.type(screen.getByRole("textbox", { name: /^Last name/ }), "Levi");
  await user.type(screen.getByRole("textbox", { name: /^Address/ }), "12 Harbour Road");
  await user.type(screen.getByRole("textbox", { name: /^City/ }), "Haifa");
  await user.type(screen.getByRole("textbox", { name: /^Postal code/ }), "3100001");
  await user.type(screen.getByRole("textbox", { name: /^Country/ }), "Israel");
};

const fillCard = async (user: User) => {
  await user.type(screen.getByRole("textbox", { name: /^Card number/ }), "4242424242424242");
  await user.type(screen.getByRole("textbox", { name: /^Name on card/ }), "Dana Levi");
  await user.type(screen.getByRole("textbox", { name: /^Expiry date/ }), "09/29");
  await user.type(screen.getByRole("textbox", { name: /^Security code/ }), "123");
};

const next = () => screen.getByRole("button", { name: "Next" });
const stepHeading = (name: string) => screen.getByRole("heading", { level: 2, name });

/* The checkout template (`CheckoutMain.tsx`) at its route, with the whole app around it. */
describe("the checkout template", () => {
  it("is a page in the shell with the Templates sidebar: its h1, the steps, and the order's summary beside them", async () => {
    renderApp("/templates/checkout");
    await waitFor(() => expect(document.title).toBe("Checkout — My App"));
    expect(screen.getByRole("heading", { level: 1, name: "Checkout" })).toBeInTheDocument();
    const steps = screen.getByRole("list", { name: "Checkout steps" });
    expect(within(steps).getAllByRole("listitem").map((step) => step.textContent)).toEqual(["1Shipping address", "2Payment details", "3Review your order"]);
    expect(within(steps).getAllByRole("listitem")[0]).toHaveAttribute("aria-current", "step");
    const summary = screen.getByRole("complementary", { name: "Your order" });
    expect(within(summary).getByTestId("checkout-order-total")).toHaveTextContent("$134.98");
    expect(within(summary).getByTestId("checkout-order-shipping")).toHaveTextContent("Free");
  });

  it("goes through every step: each checked first, the focus on the wrong field, then on the next step's heading", async () => {
    const user = userEvent.setup();
    renderApp("/templates/checkout");

    await user.click(next());
    expect(stepHeading("Shipping address")).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: /^First name/ })).toHaveFocus();
    expect(screen.getByRole("textbox", { name: /^City/ })).toHaveAccessibleDescription("Fill this in.");
    await fillAddress(user);
    await user.click(next());
    await waitFor(() => expect(stepHeading("Payment details")).toHaveFocus());

    await user.click(next());
    expect(screen.getByRole("textbox", { name: /^Card number/ })).toHaveFocus();
    await fillCard(user);
    await user.click(next());
    await waitFor(() => expect(stepHeading("Review your order")).toHaveFocus());

    const review = screen.getByTestId("checkout-review");
    expect(within(review).getByTestId("checkout-review-ship-to")).toHaveTextContent("Dana Levi 12 Harbour Road 3100001 Haifa Israel");
    expect(within(review).getByTestId("checkout-review-pay-with")).toHaveTextContent("Card ending in 4242 · Dana Levi");

    await user.click(screen.getByRole("button", { name: "Place order" }));
    const done = await screen.findByTestId("checkout-done");
    expect(within(done).getByRole("heading", { level: 2, name: "Thank you for your order!" })).toHaveFocus();
    expect(done).toHaveTextContent(/Your order number is #\d{6}\./);

    await user.click(screen.getByRole("button", { name: "Start a new order" }));
    expect(stepHeading("Shipping address")).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: /^First name/ })).toHaveValue("");
  });

  it("goes back a step, keeping what was typed", async () => {
    const user = userEvent.setup();
    renderApp("/templates/checkout");
    await fillAddress(user);
    await user.click(next());
    await user.click(screen.getByRole("button", { name: "Back" }));
    expect(screen.getByRole("textbox", { name: /^City/ })).toHaveValue("Haifa");
  });

  it("asks for no card when paying by bank transfer, and says so in the review", async () => {
    const user = userEvent.setup();
    renderApp("/templates/checkout");
    await fillAddress(user);
    await user.click(next());
    await user.click(screen.getByRole("radio", { name: "Bank transfer" }));
    expect(screen.getByLabelText("Bank details")).toHaveTextContent("Mastercredit");
    await user.click(next());
    expect(screen.getByTestId("checkout-review-pay-with")).toHaveTextContent("Bank transfer");
  });

  it("guards a half-filled checkout from the language switch", async () => {
    const user = userEvent.setup();
    renderApp("/templates/checkout");
    await user.type(screen.getByRole("textbox", { name: /^First name/ }), "Dana");
    await user.click(screen.getByRole("combobox", { name: "Switch language" }));
    await user.click(screen.getByRole("option", { name: "Hebrew" }));
    expect(await screen.findByRole("dialog", { name: "Switch language?" })).toBeInTheDocument();
  });

  it("is in Hebrew under Hebrew, the products' names in Hebrew", async () => {
    await i18n.changeLanguage("he");
    renderApp("/templates/checkout");
    expect(screen.getByRole("heading", { level: 1, name: "קופה" })).toBeInTheDocument();
    expect(screen.getByRole("complementary", { name: "ההזמנה שלך" })).toHaveTextContent("ערכת חומרה למתחילים");
  });

  it("has a page's structure and no WCAG A / AA violations — on each step", async () => {
    const user = userEvent.setup();
    renderApp("/templates/checkout");
    await expectNoAxeViolations(document.documentElement, { enable: PAGE_STRUCTURE_RULES });
    await fillAddress(user);
    await user.click(next());
    await expectNoAxeViolations(document.documentElement, { enable: PAGE_STRUCTURE_RULES });
    await fillCard(user);
    await user.click(next());
    await expectNoAxeViolations(document.documentElement, { enable: PAGE_STRUCTURE_RULES });
  });
});
