import { afterEach, describe, expect, it, vi } from "vitest";

import { answerFor, chatActions, chatStateOf, draftText, isArriving, resetChatStore, titleFrom } from "./chatStore";
import { halden } from "./data/halden";

const current = () => chatStateOf(halden);

afterEach(() => resetChatStore());

/* What the reader does to an app while the tab is open (`chatStore.ts`). */
describe("an app's chats in memory", () => {
  it("starts from the app's data: its chats, its first model, its settings and memories", () => {
    const state = current();
    expect(state.conversations.map((conversation) => conversation.id)).toEqual(halden.conversations.map((conversation) => conversation.id));
    expect(state.model).toBe("everyday");
    expect(state.settings.followups).toBe(true);
    expect(state.memories.remembered).toEqual(["m1", "m2", "m3"]);
  });

  it("answers a suggestion with its own answer, a message by its words in either language, else the fallback", () => {
    expect(answerFor(halden, "Plan three relaxed days in Lisbon for a first visit")).toBe(halden.suggestions[0].answer);
    expect(answerFor(halden, "my SOURDOUGH is flat")).toBe(halden.replies[1].answer);
    expect(answerFor(halden, "יש לי שאלה על מחמצת")).toBe(halden.replies[1].answer);
    expect(answerFor(halden, "something else entirely")).toBe(halden.fallback);
  });

  it("starts a chat titled by its first words, its answer on its way; stops it where it is; then hears it arrived", () => {
    vi.spyOn(Date, "now").mockReturnValue(1_000);
    const actions = chatActions(halden);
    const id = actions.start("What should I cook tonight with leeks and rice", halden.fallback);
    expect(id).toBe("new-1");
    let chat = current().conversations[0];
    expect(chat.title.en).toBe("What should I cook tonight with…");
    expect(chat.turns.map((turn) => turn.role)).toEqual(["user", "assistant"]);
    expect(isArriving(chat.turns[1])).toBe(true);
    vi.spyOn(Date, "now").mockReturnValue(2_500);
    actions.stop(id, chat.turns[1].id);
    chat = current().conversations[0];
    expect(chat.turns[1]).toMatchObject({ stoppedAfter: 1_500 });
    expect(isArriving(chat.turns[1])).toBe(false);
    actions.finish(id, chat.turns[1].id);
    expect(current().conversations[0].turns[1]).toMatchObject({ startedAt: undefined, stoppedAfter: undefined });
  });

  it("moves through an answer's drafts, and regenerates into the next one", () => {
    const actions = chatActions(halden);
    const turn = halden.conversations.find((conversation) => conversation.id === "decline")!.turns[1];
    actions.regenerate("decline", turn.id);
    let live = current().conversations.find((conversation) => conversation.id === "decline")!.turns[1];
    expect(live.role === "assistant" && live.draft).toBe(1);
    expect(live.role === "assistant" && draftText(live.answer, live.draft).en).toMatch(/^A shorter one/);
    actions.showDraft("decline", turn.id, 2);
    live = current().conversations.find((conversation) => conversation.id === "decline")!.turns[1];
    expect(live.role === "assistant" && live.draft).toBe(2);
  });

  it("rewrites a message: what followed it goes and a new answer comes", () => {
    chatActions(halden).edit("lisbon", "lisbon-u1", "Two days in Porto instead", halden.fallback);
    const chat = current().conversations.find((conversation) => conversation.id === "lisbon")!;
    expect(chat.turns).toHaveLength(2);
    expect(chat.turns[0].role === "user" && chat.turns[0].text.en).toBe("Two days in Porto instead");
    expect(isArriving(chat.turns[1])).toBe(true);
  });

  it("pins, renames, archives and restores, deletes one chat or all of them", () => {
    const actions = chatActions(halden);
    actions.pin("science");
    actions.rename("science", "Raisins that dance");
    let chat = current().conversations.find((conversation) => conversation.id === "science")!;
    expect(chat).toMatchObject({ pinned: true, title: { en: "Raisins that dance" } });
    actions.archive("science");
    expect(current().conversations.find((conversation) => conversation.id === "science")).toMatchObject({ archived: true, pinned: false });
    actions.restoreArchived();
    expect(current().conversations.find((conversation) => conversation.id === "science")?.archived).toBe(false);
    actions.remove("science");
    expect(current().conversations.some((conversation) => conversation.id === "science")).toBe(false);
    actions.removeAll();
    expect(current().conversations).toEqual([]);
  });

  it("keeps the model, the modes, a setting and what it forgets", () => {
    const actions = chatActions(halden);
    actions.setModel("deep");
    actions.toggleMode("search");
    actions.setSetting("followups", false);
    actions.forget("remembered", "m2");
    const state = current();
    expect(state).toMatchObject({ model: "deep", modes: ["search"], settings: { followups: false }, memories: { remembered: ["m1", "m3"] } });
  });

  it("titles a chat by its first six words", () => {
    expect(titleFrom("  short one ")).toBe("short one");
    expect(titleFrom("one two three four five six seven")).toBe("one two three four five six…");
  });
});
