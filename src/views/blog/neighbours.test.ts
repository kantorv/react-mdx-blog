import { describe, expect, it } from "vitest";

import { neighboursOf } from "./neighbours";

describe("the items around an article", () => {
  const list = (length: number) => Array.from({ length }, (_, at) => at + 1);

  it("are all of a short list", () => {
    expect(neighboursOf(list(7), 3)).toEqual({ from: 0, items: list(7), whole: true });
  });

  it("are five of a long one, the article in the middle, never past an end", () => {
    const around = (index: number) => neighboursOf(list(24), index);
    expect(around(11)).toEqual({ from: 9, items: [10, 11, 12, 13, 14], whole: false });
    expect(around(0).items).toEqual([1, 2, 3, 4, 5]);
    expect(around(23)).toMatchObject({ from: 19, items: [20, 21, 22, 23, 24] });
  });
});
