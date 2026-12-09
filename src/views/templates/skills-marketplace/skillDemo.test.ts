import { describe, expect, it } from "vitest";
import { finalFrame, frameAt, lineText, scriptToJsonl } from "@conversationjs/core";

import { SKILL_ID, SKILL_INSTALL, SKILL_MD, SKILL_SESSION } from "./skillDemo";

const jsonl = scriptToJsonl(SKILL_SESSION);
const text = (lines: readonly Parameters<typeof lineText>[0][]) => lines.map(lineText);

/* The skill page's skill and the session its terminal replays (`skillDemo.ts`), through conversationjs's own player. */
describe("the skill page's demo session", () => {
  it("names the skill the same way in its SKILL.md and its install command", () => {
    expect(SKILL_MD).toMatch(new RegExp(`^---\\nname: ${SKILL_ID}\\ndescription: `));
    expect(SKILL_INSTALL).toBe(`/plugin install ${SKILL_ID}@skillyard`);
  });

  it("opens on the request being typed, before anything has run", () => {
    const frame = frameAt(jsonl, 300);
    expect(frame.committed).toHaveLength(0);
    expect("Add a dark mode switch to the settings page".startsWith(frame.input)).toBe(true);
  });

  it("ends with the skill loaded, its recipe followed, the tests passing before and after, and the time taken", () => {
    const frame = finalFrame(jsonl);
    const lines = text(frame.committed);
    expect(lines[0]).toBe("Add a dark mode switch to the settings page");
    expect(lines).toContain("Successfully loaded skill");
    expect(lines).toContain("☐ Taste first: run the settings tests");
    expect(lines.filter((line) => line.includes("Tests  12 passed (12)"))).toHaveLength(1);
    expect(lines.filter((line) => line.includes("Tests  13 passed (13)"))).toHaveLength(1);
    expect(lines).toContain("☒ Clean as I go: run the tests again");
    expect(lines.indexOf("Successfully loaded skill")).toBeLessThan(lines.findIndex((line) => line.startsWith("Updated ")));
    expect(frame.status).toMatchObject({ kind: "done" });
  });
});
