import { describe, expect, it } from "vitest";

import { durationOf, finalFrame, frameAt, phasesOf, SAMPLE_SESSION, SPINNER_GLYPHS, TIMING } from "./agentSession";

const script = SAMPLE_SESSION;
/** When the phase of `kind` (the `nth` of them) starts. */
const startOf = (kind: string, nth = 0) => {
  let at = 0;
  let seen = 0;
  for (const phase of phasesOf(script)) {
    if (phase.kind === kind && seen++ === nth) return at;
    at += phase.ms;
  }
  throw new Error(`no ${kind} #${nth}`);
};

/* The Claude Code session's timeline (`agentSession.ts`): what the terminal shows at each moment. */
describe("a replayed agent session", () => {
  it("waits with an empty prompt, then types the request a character at a time", () => {
    expect(frameAt(script, 0)).toMatchObject({ lines: [], status: { kind: "idle" }, input: "" });
    const typing = startOf("type");
    expect(frameAt(script, typing + 4 * TIMING.typeChar).input).toBe("Add r");
    expect(frameAt(script, startOf("think") - 1).input).toBe(script.prompt);
  });

  it("commits the request on Enter and starts the spinner, its glyph cycling and its counter rising", () => {
    const thinking = frameAt(script, startOf("think") + 10);
    expect(thinking.lines[0]).toEqual({ kind: "user", text: script.prompt });
    expect(thinking.input).toBe("");
    expect(thinking.status).toMatchObject({ kind: "working", verb: "Combobulating", seconds: 0 });
    const glyphs = new Set([0, 1, 2, 3, 4, 5].map((n) => (frameAt(script, startOf("think") + n * TIMING.glyph) .status as { glyph: string }).glyph));
    expect([...glyphs].sort()).toEqual([...SPINNER_GLYPHS].sort());
    const later = frameAt(script, startOf("end") - 1).status;
    expect(later).toMatchObject({ kind: "working" });
    expect((later as { seconds: number }).seconds).toBeGreaterThan(40);
    expect((later as { seconds: number }).seconds).toBeLessThanOrEqual(54);
  });

  it("streams the agent's words, then shows a tool call running with a blinking bullet, then done with its result", () => {
    const streaming = frameAt(script, startOf("stream") + 5 * TIMING.streamChar);
    expect(streaming.lines.at(-1)).toEqual({ kind: "text", text: "I'll r" });

    const running = frameAt(script, startOf("run") + 10);
    expect(running.lines.at(-1)).toMatchObject({ kind: "tool", text: "src/jobs/importImages.ts", tool: { name: "Read", running: true } });
    const blinks = [0, 1].map((n) => frameAt(script, startOf("run") + n * TIMING.blink + 5).lines.at(-1)?.tool?.bulletOn);
    expect(new Set(blinks).size).toBe(2);

    const after = frameAt(script, startOf("run", 1) + 10);
    expect(after.lines).toContainEqual({ kind: "tool", text: "src/jobs/importImages.ts", tool: { name: "Read", running: false, bulletOn: true } });
    expect(after.lines).toContainEqual({ kind: "result", text: "Read 48 lines" });
  });

  it("ends with every step in the transcript and how long it churned, then plays again", () => {
    const end = frameAt(script, startOf("end") + 10);
    expect(end.status).toEqual({ kind: "done", verb: "Churned", seconds: 54 });
    expect(end.lines.filter((line) => line.kind === "tool").map((line) => line.tool?.name)).toEqual(["Read", "Update", "Write", "Bash"]);
    expect(end.lines.filter((line) => line.kind === "add")).toHaveLength(2);
    expect(end.lines.filter((line) => line.kind === "del")).toHaveLength(1);
    expect(finalFrame(script).lines).toEqual(end.lines);
    expect(frameAt(script, durationOf(script) + 100)).toEqual(frameAt(script, 100));
  });
});
