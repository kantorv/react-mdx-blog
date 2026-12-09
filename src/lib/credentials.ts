/**
 * **What a sign-in or sign-up form checks before it sends anything** — pure,
 * so the blocks that ask for credentials (`src/blocks/auth/`) and their tests
 * judge them alike. The server has the last word (an address that exists, a
 * password that matches); these only catch what is plainly wrong.
 */

/** The shortest password a form accepts. */
export const PASSWORD_MIN_LENGTH = 6;

/**
 * Looks like an email address: something, `@`, something with a dot in it,
 * no spaces. Deliberately loose — the address's own server is the judge.
 */
export const isEmailAddress = (value: string): boolean => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

/** Long enough to be a password (`PASSWORD_MIN_LENGTH`). */
export const isLongEnoughPassword = (value: string): boolean => value.length >= PASSWORD_MIN_LENGTH;
