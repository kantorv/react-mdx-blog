import type { SessionScript } from '@conversationjs/core';
import { MARKETPLACE_ID } from './marketplaceData';

/**
 * The skill page's skill (`SkillMain.tsx`): a made-up one, **Mise en place**,
 * named for a kitchen's habit of laying out every ingredient before the stove
 * goes on. Its `SKILL.md`, its install command, and the session its terminal
 * replays, all machine text, shown as written in every language.
 */
export const SKILL_ID = 'mise-en-place';

export const SKILL_INSTALL = `/plugin install ${SKILL_ID}@${MARKETPLACE_ID}`;

/** Where a skill copied by hand goes: Claude Code reads every `SKILL.md` in this folder. */
export const SKILL_PATH = `~/.claude/skills/${SKILL_ID}/SKILL.md`;

/** The whole skill: its frontmatter (what Claude reads to decide when to use it) and the recipe it follows. */
export const SKILL_MD = `---
name: ${SKILL_ID}
description: Before changing code, read everything the change touches,
  write the steps as a todo list, and run the tests once. Use for any
  change to an existing codebase.
---

# Mise en place

Everything in its place before the first cut.

1. Read the recipe: the request, then every file it touches.
2. Lay out the station: the steps as a todo list, smallest first.
3. Taste first: run the tests before changing anything.
   If they fail, stop and say so.
4. Cook: one step at a time, ticking each off.
5. Clean as you go: run the tests again, and leave
   nothing behind that the change didn't need.`;

/** The terminal's title bar, as a terminal names its window. */
export const SESSION_TITLE = '~/bistro — claude';

const FILE = '/work/bistro/src/settings/AppearanceSection.tsx';

/** The skill's five steps as Claude's todo list: those before `done` ticked off, `now` the one under way. */
const todos = (done: number, now: number) => ({
    todos: [
        'Taste first: run the settings tests',
        'Add the switch under Appearance',
        'Save the choice with the theme',
        'Write a test for the switch',
        'Clean as I go: run the tests again',
    ].map((content, index) => ({
        content,
        activeForm: content,
        status: index < done ? 'completed' : index === now ? 'in_progress' : 'pending',
    })),
});

/**
 * **The session the terminal replays**, written as steps and turned into the
 * records Claude Code logs (`scriptToJsonl`), so it plays as a real log
 * would: an ordinary request, the skill loading by itself, then the recipe —
 * read, lay out, taste, cook, clean. Change it here; `skillDemo.test.ts`
 * checks what it ends on.
 */
export const SKILL_SESSION: SessionScript = {
    cwd: '/work/bistro',
    turns: [
        {
            prompt: 'Add a dark mode switch to the settings page',
            tokens: 2600,
            steps: [
                { tool: 'Skill', input: { skill: SKILL_ID }, result: `Launching skill: ${SKILL_ID}`, took: 0.5 },
                { say: "Mise en place first: I'll read everything this touches before I change a line." },
                { tool: 'Read', input: { file_path: FILE }, lines: 84, took: 0.6 },
                {
                    tool: 'Grep',
                    input: { pattern: 'colorScheme', path: '/work/bistro/src' },
                    detail: { mode: 'files_with_matches', numFiles: 3, filenames: [] },
                    result: 'Found 3 files',
                    took: 0.8,
                },
                { tool: 'TodoWrite', input: todos(0, 0), result: 'Todos have been modified successfully.' },
                {
                    tool: 'Bash',
                    input: { command: 'yarn test --run src/settings', description: 'Run the settings tests' },
                    result: ' ✓ src/settings (12 tests) 412ms\n   Tests  12 passed (12)',
                    took: 4,
                },
                { say: 'The station is clean: 12 tests pass before I start. Now the change.' },
                {
                    tool: 'Edit',
                    input: {
                        file_path: FILE,
                        old_string: '      <LanguagePicker />',
                        new_string:
                            '      <LanguagePicker />\n      <SwitchField\n        label={t("settings.darkMode")}\n        checked={mode === "dark"}\n        onChange={(on) => setMode(on ? "dark" : "light")}\n      />',
                    },
                    line: 41,
                    took: 1,
                },
                {
                    tool: 'Write',
                    input: {
                        file_path: '/work/bistro/src/settings/darkMode.test.tsx',
                        content:
                            'it("turns the page dark", async () => {\n  await user.click(screen.getByRole("switch", { name: "Dark mode" }));\n  expect(document.documentElement).toHaveAttribute("data-mode", "dark");\n});',
                    },
                    took: 0.8,
                },
                { tool: 'TodoWrite', input: todos(4, 4), result: 'Todos have been modified successfully.' },
                {
                    tool: 'Bash',
                    input: { command: 'yarn test --run src/settings', description: 'Run the settings tests again' },
                    result: ' ✓ src/settings (13 tests) 431ms\n   Tests  13 passed (13)',
                    took: 4,
                },
                { tool: 'TodoWrite', input: todos(5, -1), result: 'Todos have been modified successfully.' },
                {
                    say: 'Done, and the station is clean:\n- A **Dark mode** switch under Appearance, saved with the theme\n- One new test; all 13 pass\n- Nothing else touched',
                },
            ],
        },
    ],
};
