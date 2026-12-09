/**
 * **What a checkout knows** — an order's lines, a shipping address and a way
 * to pay — and what its forms check before letting them go. Pure, so the
 * commerce blocks (`src/blocks/commerce/`), the checkout template and their
 * tests agree. The checks catch what is plainly wrong or missing; whether a
 * card is good is the payment provider's question.
 */

/** One line of an order. `price` is per line, in the order's currency; `null` — included at no cost. */
export type OrderLine = { id: string; name: string; detail?: string; price: number | null };

/** The sum of the lines' prices (included lines count nothing), rounded to cents. */
export const orderTotal = (lines: readonly OrderLine[], shipping = 0): number =>
  Math.round((lines.reduce((sum, line) => sum + (line.price ?? 0), 0) + shipping) * 100) / 100;

/**
 * An amount in `currency` (ISO 4217) as the reader's language writes it —
 * "$69.99", "‏69.99 $". `wholeIfRound`: a round amount without its cents
 * ("$15", a price on a plan's card).
 */
export const formatMoney = (amount: number, currency: string, language: string, { wholeIfRound = false } = {}): string =>
  new Intl.NumberFormat(language, {
    style: "currency",
    currency,
    currencyDisplay: "narrowSymbol",
    ...(wholeIfRound && Number.isInteger(amount) ? { minimumFractionDigits: 0, maximumFractionDigits: 0 } : {}),
  }).format(amount);

export type Address = {
  firstName: string;
  lastName: string;
  line1: string;
  line2: string;
  city: string;
  region: string;
  postalCode: string;
  country: string;
};

export const EMPTY_ADDRESS: Address = { firstName: "", lastName: "", line1: "", line2: "", city: "", region: "", postalCode: "", country: "" };

/** Every field an address must have (the second line and the region may be left empty). */
export const REQUIRED_ADDRESS_FIELDS = ["firstName", "lastName", "line1", "city", "postalCode", "country"] as const satisfies readonly (keyof Address)[];

/** The required fields left empty, in the form's order. */
export const missingAddressFields = (address: Address): (keyof Address)[] =>
  REQUIRED_ADDRESS_FIELDS.filter((field) => address[field].trim() === "");

export type PaymentMethod = "card" | "bank";

export type CardDetails = { number: string; name: string; expiry: string; cvv: string };

export const EMPTY_CARD: CardDetails = { number: "", name: "", expiry: "", cvv: "" };

/** A card's digits, without the spaces and dashes a reader types between them. */
export const cardDigits = (number: string): string => number.replace(/[\s-]/g, "");

/** The card number grouped by four, as it is printed: "4242 4242 4242 4242". Keeps what is not a digit out. */
export const groupCardNumber = (number: string): string =>
  number
    .replace(/\D/g, "")
    .slice(0, 19)
    .replace(/(\d{4})(?=\d)/g, "$1 ");

/** The card's last four digits, for a review ("•••• 4242"); `""` with fewer than four. */
export const cardLastFour = (number: string): string => {
  const digits = cardDigits(number);
  return digits.length < 4 ? "" : digits.slice(-4);
};

/** Which of a card's fields are plainly wrong: a number of 12 to 19 digits, a name, `MM/YY`, a 3- or 4-digit code. */
export const cardErrors = (card: CardDetails): (keyof CardDetails)[] => {
  const wrong: (keyof CardDetails)[] = [];
  if (!/^\d{12,19}$/.test(cardDigits(card.number))) wrong.push("number");
  if (card.name.trim() === "") wrong.push("name");
  if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(card.expiry.trim())) wrong.push("expiry");
  if (!/^\d{3,4}$/.test(card.cvv.trim())) wrong.push("cvv");
  return wrong;
};
