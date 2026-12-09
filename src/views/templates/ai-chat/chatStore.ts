import { useSyncExternalStore } from 'react';
import type { Answer, Attachment, ChatApp, Conversation, Setting, Text, When } from './chatTypes';

/*
  **What the reader did to an app** while the tab is open — new chats, sent
  messages, answers arriving or stopped, drafts, votes, pins, names,
  archived and deleted chats, the model and modes picked, settings. Kept
  per app in memory, outside the screens, so moving between an app's
  screens (and a language switch, which remounts them) keeps it; a reload
  starts again from the app's data. A real app keeps this on its server and
  reads it through its client (`screens.md` §5).
*/

/** A turn as it lives here: the data's, or the reader's own. */
export type LiveTurn =
    | { role: 'user'; id: string; text: Text; files?: readonly Attachment[]; mine?: boolean }
    | {
          role: 'assistant';
          id: string;
          answer: Answer;
          model?: string;
          /** Which draft shows: 0 the answer's own words, then its `drafts`. */
          draft: number;
          /** When it began arriving (`Date.now()`); absent, it has arrived. */
          startedAt?: number;
          /** It was stopped this many milliseconds in: frozen there. */
          stoppedAfter?: number;
          vote?: 'up' | 'down';
      };

export type LiveConversation = {
    id: string;
    title: Text;
    when: When;
    pinned: boolean;
    archived: boolean;
    project?: string;
    turns: readonly LiveTurn[];
};

export type AppState = {
    conversations: readonly LiveConversation[];
    model: string;
    modes: readonly string[];
    /** Each setting's value, by its id. */
    settings: Readonly<Record<string, boolean | string>>;
    /** Each memory list's remembered items still kept, by the setting's id. */
    memories: Readonly<Record<string, readonly string[]>>;
    /** How many chats the reader started: the next one's id. */
    started: number;
};

const states = new Map<string, AppState>();
const listeners = new Set<() => void>();

const settingsOf = (app: ChatApp): readonly Setting[] =>
    app.screens.flatMap((screen) => (screen.kind === 'settings' ? screen.tabs.flatMap((tab) => tab.groups.flatMap((group) => group.settings)) : []));

const fromData = (conversation: Conversation): LiveConversation => ({
    id: conversation.id,
    title: conversation.title,
    when: conversation.when,
    pinned: conversation.pinned === true,
    archived: false,
    project: conversation.project,
    turns: conversation.turns.map((turn): LiveTurn => (turn.role === 'user' ? turn : { ...turn, draft: 0 })),
});

const initial = (app: ChatApp): AppState => {
    const settings: Record<string, boolean | string> = {};
    const memories: Record<string, readonly string[]> = {};
    for (const setting of settingsOf(app)) {
        if (setting.kind === 'switch') settings[setting.id] = setting.on;
        if (setting.kind === 'select') settings[setting.id] = setting.value;
        if (setting.kind === 'memory') memories[setting.id] = setting.items.map((item) => item.id);
    }
    return { conversations: app.conversations.map(fromData), model: app.models[0]?.id ?? '', modes: [], settings, memories, started: 0 };
};

const stateOf = (app: ChatApp): AppState => {
    let state = states.get(app.id);
    if (state === undefined) {
        state = initial(app);
        states.set(app.id, state);
    }
    return state;
};

const update = (app: ChatApp, change: (state: AppState) => AppState) => {
    states.set(app.id, change(stateOf(app)));
    for (const listener of listeners) listener();
};

const subscribe = (listener: () => void) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
};

/** The app's state now, outside React (a test's look). */
export const chatStateOf = (app: ChatApp): AppState => stateOf(app);

/** The app's state, kept fresh. */
export const useChatState = (app: ChatApp): AppState =>
    useSyncExternalStore(
        subscribe,
        () => stateOf(app),
        () => stateOf(app),
    );

/** Every app back to its data — between tests. */
export const resetChatStore = () => {
    states.clear();
    for (const listener of listeners) listener();
};

const same = (text: string) => ({ en: text, he: text });

/** Words the reader typed, as text in every language (they are the reader's, not the app's). */
export const typed = (text: string): Text => same(text);

const conversationsWith = (state: AppState, id: string, change: (conversation: LiveConversation) => LiveConversation | null): readonly LiveConversation[] =>
    state.conversations.flatMap((conversation) => {
        if (conversation.id !== id) return [conversation];
        const changed = change(conversation);
        return changed === null ? [] : [changed];
    });

const asking = (state: AppState, answer: Answer, id: string): LiveTurn => ({ role: 'assistant', id, answer, model: state.model, draft: 0, startedAt: Date.now() });

/** A short title from the first message: its first words. */
export const titleFrom = (prompt: string): string => {
    const words = prompt.trim().split(/\s+/);
    const title = words.slice(0, 6).join(' ');
    return words.length > 6 ? `${title}…` : title;
};

export const chatActions = (app: ChatApp) => ({
    /** A new chat from its first message; its id. */
    start: (prompt: string, answer: Answer, files?: readonly Attachment[], project?: string): string => {
        const state = stateOf(app);
        const id = `new-${state.started + 1}`;
        const conversation: LiveConversation = {
            id,
            title: typed(titleFrom(prompt)),
            when: 'today',
            pinned: false,
            archived: false,
            project,
            turns: [
                { role: 'user', id: `${id}-u1`, text: typed(prompt), files, mine: true },
                asking(state, answer, `${id}-a1`),
            ],
        };
        update(app, (current) => ({ ...current, started: current.started + 1, conversations: [conversation, ...current.conversations] }));
        return id;
    },
    /** A message sent in a chat, and its answer on its way. */
    send: (id: string, prompt: string, answer: Answer, files?: readonly Attachment[]) =>
        update(app, (state) => ({
            ...state,
            conversations: conversationsWith(state, id, (conversation) => {
                const n = conversation.turns.length + 1;
                return {
                    ...conversation,
                    when: 'today',
                    turns: [...conversation.turns, { role: 'user', id: `${id}-u${n}`, text: typed(prompt), files, mine: true }, asking(state, answer, `${id}-a${n + 1}`)],
                };
            }),
        })),
    /** The answer arriving stops where it is now. */
    stop: (id: string, turnId: string) =>
        updateTurn(app, id, turnId, (turn) => (turn.startedAt === undefined || turn.stoppedAfter !== undefined ? turn : { ...turn, stoppedAfter: Date.now() - turn.startedAt })),
    /** The answer has arrived. */
    finish: (id: string, turnId: string) => updateTurn(app, id, turnId, (turn) => ({ ...turn, startedAt: undefined, stoppedAfter: undefined })),
    /** Another draft of the answer, arriving anew. */
    regenerate: (id: string, turnId: string) =>
        updateTurn(app, id, turnId, (turn) => ({ ...turn, draft: (turn.draft + 1) % (1 + (turn.answer.drafts?.length ?? 0)), startedAt: Date.now(), stoppedAfter: undefined, vote: undefined })),
    /** Show another draft, as it was. */
    showDraft: (id: string, turnId: string, draft: number) => updateTurn(app, id, turnId, (turn) => ({ ...turn, draft })),
    vote: (id: string, turnId: string, vote: 'up' | 'down') => updateTurn(app, id, turnId, (turn) => ({ ...turn, vote: turn.vote === vote ? undefined : vote })),
    /** A message rewritten: what followed it goes, and a new answer comes. */
    edit: (id: string, turnId: string, prompt: string, answer: Answer) =>
        update(app, (state) => ({
            ...state,
            conversations: conversationsWith(state, id, (conversation) => {
                const at = conversation.turns.findIndex((turn) => turn.id === turnId);
                if (at === -1) return conversation;
                const turn = conversation.turns[at];
                if (turn.role !== 'user') return conversation;
                return {
                    ...conversation,
                    turns: [...conversation.turns.slice(0, at), { ...turn, text: typed(prompt), mine: true }, asking(state, answer, `${turnId}-e${Date.now()}`)],
                };
            }),
        })),
    rename: (id: string, title: string) => update(app, (state) => ({ ...state, conversations: conversationsWith(state, id, (conversation) => ({ ...conversation, title: typed(title) })) })),
    pin: (id: string) => update(app, (state) => ({ ...state, conversations: conversationsWith(state, id, (conversation) => ({ ...conversation, pinned: !conversation.pinned })) })),
    archive: (id: string) => update(app, (state) => ({ ...state, conversations: conversationsWith(state, id, (conversation) => ({ ...conversation, archived: true, pinned: false })) })),
    restoreArchived: () => update(app, (state) => ({ ...state, conversations: state.conversations.map((conversation) => ({ ...conversation, archived: false })) })),
    remove: (id: string) => update(app, (state) => ({ ...state, conversations: conversationsWith(state, id, () => null) })),
    removeAll: () => update(app, (state) => ({ ...state, conversations: [] })),
    setModel: (model: string) => update(app, (state) => ({ ...state, model })),
    toggleMode: (mode: string) => update(app, (state) => ({ ...state, modes: state.modes.includes(mode) ? state.modes.filter((entry) => entry !== mode) : [...state.modes, mode] })),
    setSetting: (setting: string, value: boolean | string) => update(app, (state) => ({ ...state, settings: { ...state.settings, [setting]: value } })),
    forget: (setting: string, item: string) =>
        update(app, (state) => ({ ...state, memories: { ...state.memories, [setting]: (state.memories[setting] ?? []).filter((entry) => entry !== item) } })),
});

const updateTurn = (app: ChatApp, id: string, turnId: string, change: (turn: Extract<LiveTurn, { role: 'assistant' }>) => LiveTurn) =>
    update(app, (state) => ({
        ...state,
        conversations: conversationsWith(state, id, (conversation) => ({
            ...conversation,
            turns: conversation.turns.map((turn) => (turn.id === turnId && turn.role === 'assistant' ? change(turn) : turn)),
        })),
    }));

const fold = (text: string) => text.toLocaleLowerCase();

/**
 * **The answer to a message** — a suggestion's own when it is one, else the
 * first reply whose words the message holds (in either language), else the
 * app's fallback. A real app sends the message to its model instead.
 */
export const answerFor = (app: ChatApp, prompt: string, extra: readonly { prompt: Text; answer: Answer }[] = []): Answer => {
    const asked = fold(prompt.trim());
    const suggested = [...extra, ...app.suggestions].find((suggestion) => fold(suggestion.prompt.en) === asked || fold(suggestion.prompt.he ?? '') === asked);
    if (suggested !== undefined) return suggested.answer;
    const reply = app.replies.find((entry) => entry.keywords.some((keyword) => asked.includes(fold(keyword))));
    return reply?.answer ?? app.fallback;
};

/** The words of the draft that shows. */
export const draftText = (answer: Answer, draft: number): Text => (draft === 0 ? answer.text : (answer.drafts?.[draft - 1] ?? answer.text));

/** Whether an answer is still arriving: begun, not stopped. */
export const isArriving = (turn: LiveTurn): boolean => turn.role === 'assistant' && turn.startedAt !== undefined && turn.stoppedAfter === undefined;
