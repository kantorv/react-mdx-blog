import type { LocalizedText } from '../../lib/localizedText';

/*
  The checkout template's sample order — content, not chrome: each product's
  name in both languages (`localizedText`), the prices in the order's
  currency. A real checkout reads the cart from the app's client instead.
*/

export const CHECKOUT_CURRENCY = 'USD';

/** Shipping is free in the sample; a real order's comes with its address. */
export const CHECKOUT_SHIPPING = 0;

export const CHECKOUT_LINES: readonly { id: string; name: LocalizedText; detail?: LocalizedText; price: number | null }[] = [
    { id: 'plan', name: { en: 'Team plan', he: 'מסלול צוות' }, detail: { en: 'Monthly', he: 'חודשי' }, price: 15 },
    { id: 'support', name: { en: 'Priority support', he: 'תמיכה מועדפת' }, detail: { en: 'With the plan', he: 'כלולה במסלול' }, price: null },
    { id: 'kit', name: { en: 'Starter hardware kit', he: 'ערכת חומרה למתחילים' }, price: 69.99 },
    { id: 'template', name: { en: 'Landing page template', he: 'תבנית לדף נחיתה' }, price: 49.99 },
];

/** The account a bank transfer goes to: the numbers are data; their names are the catalog's (`templates.checkout.bank`). */
export const CHECKOUT_BANK = { bank: 'Mastercredit', account: '123456789', routing: '987654321' } as const;
