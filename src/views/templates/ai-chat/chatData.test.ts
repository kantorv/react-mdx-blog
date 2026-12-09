import { describe, expect, it } from "vitest";

import { CHAT_INDEX } from "./chatIndex";
import { CHAT_ICON_NAMES } from "./chatIcons";
import type { Answer, ChatApp, Look, Text } from "./chatTypes";
import { CHAT_APPS } from "./data/all";

/** Every `{ en, he }` text in an app's data, with where it is. */
const textsOf = (app: ChatApp): { path: string; text: Text }[] => {
  const found: { path: string; text: Text }[] = [];
  const walk = (value: unknown, path: string) => {
    if (value === null || typeof value !== "object") return;
    const record = value as Record<string, unknown>;
    if (typeof record.en === "string" && Object.keys(record).every((key) => key === "en" || key === "he")) {
      found.push({ path, text: record as Text });
      return;
    }
    for (const [key, child] of Object.entries(record)) walk(child, `${path}.${key}`);
  };
  walk(app, app.id);
  return found;
};

/** Every value under a key named `icon` in an app's data. */
const iconsOf = (app: ChatApp): string[] => {
  const found: string[] = [];
  const walk = (value: unknown) => {
    if (value === null || typeof value !== "object") return;
    for (const [key, child] of Object.entries(value as Record<string, unknown>)) {
      if (key === "icon" && typeof child === "string") found.push(child);
      else walk(child);
    }
  };
  walk(app);
  return found;
};

/** Every answer an app can give: in its chats, its suggestions, its replies, its fallback and its widget. */
const answersOf = (app: ChatApp): Answer[] => [
  ...app.conversations.flatMap((conversation) => conversation.turns.flatMap((turn) => (turn.role === "assistant" ? [turn.answer] : []))),
  ...app.suggestions.map((suggestion) => suggestion.answer),
  ...app.replies.map((reply) => reply.answer),
  app.fallback,
  ...app.screens.flatMap((screen) => (screen.kind === "widget" ? screen.quickReplies.map((reply) => reply.answer) : [])),
];

const unique = (values: readonly string[]) => new Set(values).size === values.length;

/* The AI chat apps' data (`data/`) against their index (`chatIndex.ts`) and what the screens expect. */
describe("the AI chat apps' data", () => {
  it("has an app for every entry the sidebar lists, in the same order, ten of them", () => {
    expect(CHAT_APPS.map((app) => app.id)).toEqual(CHAT_INDEX.map((entry) => entry.id));
    expect(CHAT_APPS.map((app) => app.name)).toEqual(CHAT_INDEX.map((entry) => entry.name));
    expect(CHAT_APPS).toHaveLength(10);
  });

  it("gives every app one chat, a first screen at its root, and an address of its own to each screen", () => {
    for (const app of CHAT_APPS) {
      expect(app.screens[0]?.id, app.id).toBe("");
      const ids = app.screens.map((screen) => screen.id);
      expect(unique(ids), app.id).toBe(true);
      expect(ids.every((id) => /^[a-z-]*$/.test(id) && id !== "c"), app.id).toBe(true);
      expect(app.screens.filter((screen) => screen.kind === "chat"), app.id).toHaveLength(1);
      expect(app.screens.length, app.id).toBeGreaterThanOrEqual(3);
    }
  });

  it("holds chats that open with the reader and are answered, with ids of their own, in every group of the history", () => {
    for (const app of CHAT_APPS) {
      expect(unique(app.conversations.map((conversation) => conversation.id)), app.id).toBe(true);
      expect(new Set(app.conversations.map((conversation) => conversation.when)), app.id).toEqual(new Set(["today", "yesterday", "week", "month"]));
      for (const conversation of app.conversations) {
        const where = `${app.id}/${conversation.id}`;
        expect(conversation.turns[0]?.role, where).toBe("user");
        expect(conversation.turns.some((turn) => turn.role === "assistant"), where).toBe(true);
        expect(unique(conversation.turns.map((turn) => turn.id)), where).toBe(true);
        for (const turn of conversation.turns) {
          if (turn.role === "assistant" && turn.model !== undefined) expect(app.models.map((model) => model.id), where).toContain(turn.model);
        }
      }
    }
  });

  it("points only at things that exist: shared chats, projects, featured assistants, filters and categories", () => {
    for (const app of CHAT_APPS) {
      const items = app.screens.flatMap((screen) => (screen.kind === "library" ? screen.items.map((item) => item.id) : []));
      for (const conversation of app.conversations) {
        if (conversation.project !== undefined) expect(items, `${app.id}/${conversation.id}`).toContain(conversation.project);
      }
      for (const screen of app.screens) {
        if (screen.kind === "shared") expect(app.conversations.map((conversation) => conversation.id), app.id).toContain(screen.conversation);
        if (screen.kind === "library") {
          for (const item of screen.items) expect(screen.filters.map((filter) => filter.id), `${app.id}/${item.id}`).toContain(item.filter);
        }
        if (screen.kind === "explore") {
          expect(unique(screen.agents.map((agent) => agent.id)), app.id).toBe(true);
          for (const id of screen.featured) expect(screen.agents.map((agent) => agent.id), app.id).toContain(id);
          for (const agent of screen.agents) expect(screen.categories.map((category) => category.id), `${app.id}/${agent.id}`).toContain(agent.category);
        }
      }
      expect(unique(app.models.map((model) => model.id)), app.id).toBe(true);
      expect(unique(app.suggestions.map((suggestion) => suggestion.id)), app.id).toBe(true);
    }
  });

  it("cites only the sources an answer has", () => {
    for (const app of CHAT_APPS) {
      for (const answer of answersOf(app)) {
        for (const words of [answer.text, ...(answer.drafts ?? [])]) {
          for (const language of ["en", "he"] as const) {
            const cited = [...(words[language] ?? "").matchAll(/\[(\d+)\](?!\()/g)].map((match) => Number(match[1]));
            for (const number of cited) expect(number, `${app.id}: [${number}] in “${words.en.slice(0, 40)}…”`).toBeLessThanOrEqual(answer.sources?.length ?? 0);
          }
        }
      }
    }
  });

  it("writes every word in Hebrew too", () => {
    for (const app of CHAT_APPS) {
      const missing = textsOf(app).filter(({ text }) => !text.he?.trim());
      expect(missing.map(({ path }) => path)).toEqual([]);
    }
  });

  it("names only icons the engine has, and dates in the past as real days", () => {
    for (const app of CHAT_APPS) {
      for (const icon of iconsOf(app)) expect(CHAT_ICON_NAMES, `${app.id}: ${icon}`).toContain(icon);
      for (const screen of app.screens) {
        if (screen.kind === "shared") {
          expect(screen.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
          expect(Date.parse(screen.date)).toBeLessThan(Date.parse("2026-12-01"));
        }
      }
    }
  });

  it("gives each app a look of its own, and together uses every screen kind, look, setting and front-page section", () => {
    expect(new Set(CHAT_APPS.map((app) => JSON.stringify(app.look))).size).toBe(CHAT_APPS.length);
    const values: Partial<Record<keyof Look, readonly string[]>> = {
      scheme: ["auto", "dark"],
      type: ["sans", "serif", "mono"],
      corners: ["sharp", "soft", "round"],
      nav: ["list", "rail", "top"],
      navTone: ["plain", "sunken"],
      turns: ["plain", "bubbles", "rows", "question"],
      composer: ["pill", "box", "bar"],
      empty: ["center", "cards", "hello"],
      send: ["primary", "ink", "accent"],
      density: ["compact", "roomy"],
      backdrop: ["plain", "glow", "grid", "dots", "wash"],
    };
    for (const [key, expected] of Object.entries(values)) {
      expect(new Set(CHAT_APPS.map((app) => String(app.look[key as keyof Look]))), key).toEqual(new Set(expected));
    }
    const kinds = new Set(CHAT_APPS.flatMap((app) => app.screens.map((screen) => screen.kind)));
    expect(kinds).toEqual(new Set(["chat", "library", "explore", "settings", "pricing", "shared", "arena", "widget", "landing", "desk"]));
    const settings = new Set(
      CHAT_APPS.flatMap((app) => app.screens.flatMap((screen) => (screen.kind === "settings" ? screen.tabs.flatMap((tab) => tab.groups.flatMap((group) => group.settings.map((setting) => setting.kind))) : []))),
    );
    expect(settings).toEqual(new Set(["switch", "select", "text", "memory", "archived", "danger"]));
    const sections = new Set(CHAT_APPS.flatMap((app) => app.screens.flatMap((screen) => (screen.kind === "landing" ? screen.sections.map((section) => section.kind) : []))));
    expect(sections).toEqual(new Set(["features", "steps", "stats", "beforeAfter", "quotes", "faq", "cta"]));
    const answers = CHAT_APPS.flatMap(answersOf);
    // Between them the answers show every part an answer can have.
    expect(answers.some((answer) => answer.thought !== undefined)).toBe(true);
    expect(answers.some((answer) => (answer.steps?.length ?? 0) > 0)).toBe(true);
    expect(answers.some((answer) => (answer.sources?.length ?? 0) > 0)).toBe(true);
    expect(answers.some((answer) => (answer.drafts?.length ?? 0) > 0)).toBe(true);
    expect(answers.some((answer) => answer.artifact?.kind === "code")).toBe(true);
    expect(answers.some((answer) => answer.artifact?.kind === "document")).toBe(true);
  });
});
