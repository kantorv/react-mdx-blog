import { describe, expect, it } from "vitest";

import {
  cardErrors,
  cardLastFour,
  EMPTY_ADDRESS,
  EMPTY_CARD,
  formatMoney,
  groupCardNumber,
  missingAddressFields,
  orderTotal,
  type OrderLine,
} from "./checkout";

const LINES: OrderLine[] = [
  { id: "plan", name: "Plan", price: 15 },
  { id: "support", name: "Support", price: null },
  { id: "kit", name: "Kit", price: 69.99 },
  { id: "template", name: "Template", price: 49.99 },
];

describe("orderTotal", () => {
  it("adds the lines, included ones as nothing, and the shipping — to the cent", () => {
    expect(orderTotal(LINES)).toBe(134.98);
    expect(orderTotal(LINES, 5.01)).toBe(139.99);
    expect(orderTotal([])).toBe(0);
    expect(orderTotal([{ id: "a", name: "A", price: 0.1 }, { id: "b", name: "B", price: 0.2 }])).toBe(0.3);
  });
});

describe("formatMoney", () => {
  it("writes an amount as the language does, with the currency's narrow symbol", () => {
    expect(formatMoney(69.99, "USD", "en")).toBe("$69.99");
    expect(formatMoney(1234.5, "USD", "en")).toBe("$1,234.50");
    expect(formatMoney(69.99, "USD", "he")).toMatch(/69\.99.*\$/);
  });

  it("drops a round amount's cents when asked, and only a round one's", () => {
    expect(formatMoney(15, "USD", "en", { wholeIfRound: true })).toBe("$15");
    expect(formatMoney(15.5, "USD", "en", { wholeIfRound: true })).toBe("$15.50");
    expect(formatMoney(15, "USD", "en")).toBe("$15.00");
  });
});

describe("missingAddressFields", () => {
  it("names the required fields left empty or blank, in order — never the optional ones", () => {
    expect(missingAddressFields(EMPTY_ADDRESS)).toEqual(["firstName", "lastName", "line1", "city", "postalCode", "country"]);
    const full = { firstName: "Dana", lastName: "Levi", line1: "1 Main St", line2: "", city: "Haifa", region: "", postalCode: "31000", country: "Israel" };
    expect(missingAddressFields(full)).toEqual([]);
    expect(missingAddressFields({ ...full, city: "  " })).toEqual(["city"]);
  });
});

describe("the card", () => {
  it("groups its number by four as it is typed, digits only", () => {
    expect(groupCardNumber("4242424242424242")).toBe("4242 4242 4242 4242");
    expect(groupCardNumber("4242-42a4")).toBe("4242 424");
    expect(groupCardNumber("1".repeat(25))).toBe("1111 1111 1111 1111 111");
  });

  it("shows its last four digits", () => {
    expect(cardLastFour("4242 4242 4242 1234")).toBe("1234");
    expect(cardLastFour("12")).toBe("");
  });

  it("names the fields plainly wrong", () => {
    expect(cardErrors(EMPTY_CARD)).toEqual(["number", "name", "expiry", "cvv"]);
    expect(cardErrors({ number: "4242 4242 4242 4242", name: "Dana Levi", expiry: "09/29", cvv: "123" })).toEqual([]);
    expect(cardErrors({ number: "4242", name: "D", expiry: "13/29", cvv: "12" })).toEqual(["number", "expiry", "cvv"]);
  });
});
