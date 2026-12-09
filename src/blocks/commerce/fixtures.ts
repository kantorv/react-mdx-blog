import type { Address, CardDetails, OrderLine } from "../../lib/checkout";

/*
  The commerce blocks' shared demo records — imported by their galleries and
  tests only, through each block's own `fixtures.ts` (`docs/design/blocks.md`).
*/

/** Four lines, one included, one named in Hebrew. Their total is 134.98. */
export const DEMO_LINES: readonly OrderLine[] = [
  { id: "plan", name: "Team plan", detail: "Monthly", price: 15 },
  { id: "support", name: "Priority support", detail: "With the plan", price: null },
  { id: "kit", name: "ערכת חומרה למתחילים", detail: "Starter hardware kit", price: 69.99 },
  { id: "template", name: "Landing page template", price: 49.99 },
];

export const DEMO_ADDRESS: Address = {
  firstName: "Dana",
  lastName: "Levi",
  line1: "12 Harbour Road",
  line2: "",
  city: "Haifa",
  region: "",
  postalCode: "3100001",
  country: "Israel",
};

export const DEMO_CARD: CardDetails = { number: "4242 4242 4242 4242", name: "Dana Levi", expiry: "09/29", cvv: "123" };

/** The account a bank transfer goes to — the host's words and numbers. */
export const DEMO_BANK = [
  { id: "bank", label: "Bank", value: "Mastercredit" },
  { id: "account", label: "Account number", value: "123456789" },
  { id: "routing", label: "Routing number", value: "987654321" },
] as const;
