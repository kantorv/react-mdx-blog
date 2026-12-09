import { describe, expect, it } from "vitest";

import { isEmailAddress, isLongEnoughPassword, PASSWORD_MIN_LENGTH } from "./credentials";

describe("isEmailAddress", () => {
  it.each(["a@b.co", "first.last@example.org", "  padded@example.org  ", "דנה@example.co.il"])("takes %j", (value) => {
    expect(isEmailAddress(value)).toBe(true);
  });

  it.each(["", "plain", "@example.org", "name@", "name@example", "two words@example.org", "a@b@c.org"])("refuses %j", (value) => {
    expect(isEmailAddress(value)).toBe(false);
  });
});

describe("isLongEnoughPassword", () => {
  it("takes PASSWORD_MIN_LENGTH characters and more, not fewer", () => {
    expect(isLongEnoughPassword("x".repeat(PASSWORD_MIN_LENGTH))).toBe(true);
    expect(isLongEnoughPassword("x".repeat(PASSWORD_MIN_LENGTH - 1))).toBe(false);
    expect(isLongEnoughPassword("")).toBe(false);
  });
});
