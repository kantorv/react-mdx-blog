import type { Answer } from './chatTypes';

/*
  **An answer arriving** — the timeline behind a streamed answer, pure:
  `streamAt(answer, words, ms)` says what shows `ms` after the question was
  sent. First the assistant thinks (when the answer has reasoning), then its
  steps tick off one by one, then the words come, a few at a time, each cut
  at the end of a word. The screen only draws the frame for the time that
  has passed, so a test can check any instant, a stop freezes the frame it
  was at, and a reload of the screen picks up where the clock is.
*/

/** How fast things happen, in milliseconds (and characters a second). */
export const STREAM_TIMING = {
    /** Before anything: the request on its way. */
    wait: 500,
    /** Thinking, when the answer has reasoning. */
    think: 1600,
    /** Each step, from starting to done. */
    step: 750,
    /** The words, in characters a second. */
    charsPerSecond: 260,
} as const;

export type StreamPhase = 'waiting' | 'thinking' | 'steps' | 'writing' | 'done';

export type StreamFrame = {
    phase: StreamPhase;
    /** Steps finished; the one after them is running while `phase` is `steps`. */
    stepsDone: number;
    /** How many characters of the words show. */
    chars: number;
};

/** Where the words start, after the wait, the thinking and the steps. */
const writingStart = (answer: Answer): number =>
    STREAM_TIMING.wait + (answer.thought === undefined ? 0 : STREAM_TIMING.think) + (answer.steps?.length ?? 0) * STREAM_TIMING.step;

/** How long the whole answer takes to arrive, for `words` of this length. */
export const streamDuration = (answer: Answer, words: string): number => writingStart(answer) + Math.ceil((words.length / STREAM_TIMING.charsPerSecond) * 1000);

/** The cut a few characters on: the end of the word it falls in, so no half word shows. */
const wordEnd = (words: string, at: number): number => {
    if (at >= words.length) return words.length;
    const space = words.slice(at).search(/\s/);
    return space === -1 ? words.length : at + space;
};

/** What shows `ms` after the question was sent. */
export const streamAt = (answer: Answer, words: string, ms: number): StreamFrame => {
    const steps = answer.steps?.length ?? 0;
    const thinking = answer.thought === undefined ? 0 : STREAM_TIMING.think;
    if (ms < STREAM_TIMING.wait) return { phase: 'waiting', stepsDone: 0, chars: 0 };
    if (ms < STREAM_TIMING.wait + thinking) return { phase: 'thinking', stepsDone: 0, chars: 0 };
    const intoSteps = ms - STREAM_TIMING.wait - thinking;
    if (intoSteps < steps * STREAM_TIMING.step) return { phase: 'steps', stepsDone: Math.floor(intoSteps / STREAM_TIMING.step), chars: 0 };
    const chars = Math.floor(((ms - writingStart(answer)) / 1000) * STREAM_TIMING.charsPerSecond);
    if (chars >= words.length) return { phase: 'done', stepsDone: steps, chars: words.length };
    return { phase: 'writing', stepsDone: steps, chars: wordEnd(words, chars) };
};

/** The whole answer, arrived. */
export const doneFrame = (answer: Answer, words: string): StreamFrame => ({ phase: 'done', stepsDone: answer.steps?.length ?? 0, chars: words.length });
