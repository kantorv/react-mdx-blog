import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { useTypedQuery } from "./useTypedQuery";

/* The address coming back late, letter by letter, as a navigation does. */
describe("a search field's words", () => {
  const setUp = (query = "") => {
    const write = vi.fn();
    const hook = renderHook(({ query: now }) => useTypedQuery(now, write), { initialProps: { query } });
    const type = (value: string) => act(() => hook.result.current[1](value));
    return { write, type, address: (now: string) => hook.rerender({ query: now }), field: () => hook.result.current[0] };
  };

  it("stay as typed while the address catches up, whichever letters it passes through", () => {
    const { write, type, address, field } = setUp();
    for (const value of ["m", "md", "mdx"]) type(value);
    expect(field()).toBe("mdx");
    expect(write.mock.calls.flat()).toEqual(["m", "md", "mdx"]);
    address("m");
    expect(field()).toBe("mdx");
    type("mdx ");
    address("mdx");
    expect(field()).toBe("mdx ");
    address("mdx ");
    expect(field()).toBe("mdx ");
  });

  it("start from the address, and follow it when something else changes it", () => {
    const { type, address, field } = setUp("images");
    expect(field()).toBe("images");
    type("image");
    address("image");
    address("");
    expect(field()).toBe("");
    address("drafts");
    expect(field()).toBe("drafts");
  });
});
