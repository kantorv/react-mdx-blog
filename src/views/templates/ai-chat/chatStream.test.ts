import { describe, expect, it } from "vitest";

import { doneFrame, STREAM_TIMING, streamAt, streamDuration } from "./chatStream";
import type { Answer } from "./chatTypes";

const words = "One two three four five six seven eight nine ten.";
const plain: Answer = { text: { en: words } };
const full: Answer = {
  text: { en: words },
  thought: { seconds: 4, lines: [{ en: "Weighing it." }] },
  steps: [
    { id: "a", icon: "search", label: { en: "Searched" } },
    { id: "b", icon: "doc", label: { en: "Read" } },
  ],
};

/* An answer arriving (`chatStream.ts`): what shows at any moment after the question was sent. */
describe("an answer arriving", () => {
  it("waits, then writes a plain answer a word at a time, never cutting a word, until it is all there", () => {
    expect(streamAt(plain, words, 0)).toEqual({ phase: "waiting", stepsDone: 0, chars: 0 });
    const early = streamAt(plain, words, STREAM_TIMING.wait + 40);
    expect(early.phase).toBe("writing");
    expect(words[early.chars] === " " || early.chars === words.length).toBe(true);
    expect(words.slice(0, early.chars)).toBe("One two three");
    expect(streamAt(plain, words, streamDuration(plain, words))).toEqual(doneFrame(plain, words));
  });

  it("thinks first, then ticks its steps off one by one, then writes", () => {
    const thinking = STREAM_TIMING.wait + 10;
    expect(streamAt(full, words, thinking).phase).toBe("thinking");
    const steps = STREAM_TIMING.wait + STREAM_TIMING.think;
    expect(streamAt(full, words, steps + 10)).toEqual({ phase: "steps", stepsDone: 0, chars: 0 });
    expect(streamAt(full, words, steps + STREAM_TIMING.step + 10)).toEqual({ phase: "steps", stepsDone: 1, chars: 0 });
    const writing = streamAt(full, words, steps + 2 * STREAM_TIMING.step + 100);
    expect(writing.phase).toBe("writing");
    expect(writing.stepsDone).toBe(2);
    expect(streamAt(full, words, streamDuration(full, words) + 1)).toEqual({ phase: "done", stepsDone: 2, chars: words.length });
  });
});
