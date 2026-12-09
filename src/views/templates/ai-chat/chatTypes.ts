import type { LocalizedText } from '../../../lib/localizedText';

/*
  A made-up AI chat app as data: its look, its assistant, its models, the
  conversations already in its history, the answers it gives, and its
  screens. `ChatAppMain` draws any of them; each app (`data/<id>.ts`) picks
  the look and the screens it needs. Words a reader reads are
  `LocalizedText` (English and Hebrew), and an answer's words are Markdown
  in each language; code, model names, file names and company names are
  machine text or names, shown as written in every language.
*/

export type Text = LocalizedText;

/**
 * **The app's look** — what makes one chat app look unlike the next, all of
 * it from the app's theme (colours by palette and series slot, never a
 * literal):
 * - `scheme`: `auto` follows the reader's light / dark; `dark` keeps the
 *   whole app dark (the theme's own dark scheme on its subtree).
 * - `type`: the face of its headings and its greeting — the theme's sans, a
 *   serif (the literary assistants) or the monospace (the developer tools).
 * - `slot`: the accent, a series colour (3:1 on every surface: decoration
 *   and large text only, never body text).
 * - `corners`: square-ish, soft or round bubbles, cards and composer.
 * - `nav`: the app's navigation — a sidebar listing the chats (`list`), a
 *   rail of icons with the chats in a drawer (`rail`), or a bar across the
 *   top with the chats in a drawer (`top`).
 * - `navTone`: the sidebar on the page's colour, or on the sunken one.
 * - `turns`: how a conversation is set — the reader's turns in a bubble at
 *   the end side and the answers bare (`plain`); both in bubbles, from each
 *   side (`bubbles`); each turn a row with its avatar and name (`rows`);
 *   each question a heading over its answer (`question`, the answer
 *   engines).
 * - `composer`: the box to type in — a pill, a roomy box with its tools in a
 *   row under the words, or a bar across the foot.
 * - `empty`: a new chat — the greeting and the composer in the middle of the
 *   screen (`center`); the greeting high and suggestion cards over the
 *   composer at the foot (`cards`); a big greeting with a name (`hello`).
 * - `send`: the send button in the theme's primary, in ink (the text
 *   colour) or in the accent.
 * - `backdrop`: behind a new chat — nothing, a glow of the accent, graph
 *   paper, dots, or a wash.
 * - `density`: tight rows and type, or room to breathe.
 * - `avatar`: the assistant's mark beside each answer.
 */
export type Look = {
    scheme: 'auto' | 'dark';
    type: 'sans' | 'serif' | 'mono';
    slot: number;
    corners: 'sharp' | 'soft' | 'round';
    nav: 'list' | 'rail' | 'top';
    navTone: 'plain' | 'sunken';
    turns: 'plain' | 'bubbles' | 'rows' | 'question';
    composer: 'pill' | 'box' | 'bar';
    empty: 'center' | 'cards' | 'hello';
    send: 'primary' | 'ink' | 'accent';
    backdrop: 'plain' | 'glow' | 'grid' | 'dots' | 'wash';
    density: 'compact' | 'roomy';
    avatar: boolean;
};

/** A page an answer read, cited by its number (`[1]`) in the answer's words. */
export type Source = { id: string; title: Text; site: string; snippet?: Text };

/**
 * **A step the assistant took** while answering — a search, a file read, a
 * tool called — folded under the answer, each with what it did and, open,
 * what came back.
 */
export type ToolStep = {
    id: string;
    /** An icon's name (`chatIcons.ts`): search, doc, code, sheet… */
    icon: string;
    label: Text;
    /** The query, the file, the call, as written. */
    detail?: string;
    /** What it gave back, in words. */
    result?: Text;
};

/**
 * **A piece of work the answer made** that opens beside the conversation:
 * code (`body` as written) or a document (`body` Markdown in each
 * language).
 */
export type Artifact =
    | { id: string; kind: 'code'; title: Text; language: string; file: string; body: string }
    | { id: string; kind: 'document'; title: Text; file: string; body: Text };

/**
 * **An answer**: its words (Markdown in each language; `#` is a heading
 * under the turn's), and what came with them — the reasoning folded as
 * "Thought for 12 s", the steps taken, the sources cited, a piece of work
 * to open beside, questions to follow up with. `drafts` are other versions
 * the regenerate button moves through ("2 / 3").
 */
export type Answer = {
    text: Text;
    /** The reasoning, folded: how long it took and what it weighed, line by line. */
    thought?: { seconds: number; lines: readonly Text[] };
    steps?: readonly ToolStep[];
    sources?: readonly Source[];
    artifact?: Artifact;
    followUps?: readonly Text[];
    drafts?: readonly Text[];
};

/** A file sent with a message: its name and size as written. */
export type Attachment = { name: string; kind: 'pdf' | 'image' | 'sheet' | 'code' | 'doc'; size: string };

export type Turn =
    | { role: 'user'; id: string; text: Text; files?: readonly Attachment[] }
    | { role: 'assistant'; id: string; answer: Answer; model?: string };

/** When a chat was last touched: the sidebar groups them so. */
export type When = 'today' | 'yesterday' | 'week' | 'month';

export type Conversation = {
    id: string;
    title: Text;
    when: When;
    pinned?: boolean;
    /** The project or space it belongs to: a library item's id. */
    project?: string;
    turns: readonly Turn[];
};

export type Model = {
    id: string;
    name: string;
    /** What it is good for, a line under its name in the picker. */
    note: Text;
    /** A short tag beside it: "New", "Pro". */
    badge?: Text;
};

/** A switch in the composer: search the web, think longer, deep research, a canvas. */
export type Mode = { id: string; icon: string; label: Text };

/** A starting point under a new chat's greeting: picking one asks its prompt, and the answer is its own. */
export type Suggestion = { id: string; icon?: string; label: Text; prompt: Text; answer: Answer };

/** What a typed message is answered with: the first whose words it holds, else the app's `fallback`. */
export type Reply = { keywords: readonly string[]; answer: Answer };

/** A custom assistant, a character, an agent: what an Explore screen lists. */
export type Agent = {
    id: string;
    name: Text;
    icon: string;
    by: string;
    description: Text;
    /** The category filter's id. */
    category: string;
    /** A figure as written, left to right ("4.9 GB", "$ claude"), or words in both languages ("1.2M chats"). */
    stat?: string | Text;
    /** What a new chat with it opens with. */
    greeting: Text;
    starters?: readonly Text[];
};

/** A project, a space, a saved file, a prompt: what a Library screen lists. */
export type LibraryItem = {
    id: string;
    title: Text;
    icon: string;
    /** The filter's id. */
    filter: string;
    text: Text;
    /** "12 chats · 4 files", "Edited Tuesday". */
    meta: Text;
};

export type Plan = {
    id: string;
    name: Text;
    /** A month's price in dollars, billed monthly; `0` free, `null` — talk to sales. */
    monthly: number | null;
    /** A month's price billed yearly; absent, the same as monthly. */
    yearly?: number | null;
    description: Text;
    features: readonly Text[];
    recommended?: boolean;
    action: Text;
};

/** One setting on a settings tab. */
export type Setting =
    | { kind: 'switch'; id: string; label: Text; help?: Text; on: boolean }
    | { kind: 'select'; id: string; label: Text; help?: Text; options: readonly { id: string; label: Text }[]; value: string }
    | { kind: 'text'; id: string; label: Text; help?: Text; value: Text; multiline?: boolean }
    /** Things the assistant remembers, each to forget. */
    | { kind: 'memory'; id: string; label: Text; items: readonly { id: string; text: Text }[] }
    /** The archived chats: how many, and a button that brings them back. */
    | { kind: 'archived'; id: string; label: Text }
    /** A button that does something heavy, asked first: delete every chat. */
    | { kind: 'danger'; id: string; label: Text; help: Text; action: Text };

export type SettingsTab = { id: string; label: Text; groups: readonly { id: string; title: Text; description?: Text; settings: readonly Setting[] }[] };

/** A head-to-head: one prompt, two anonymous answers to vote between, then the names. */
export type Battle = { id: string; prompt: Text; a: { model: string; text: Text }; b: { model: string; text: Text } };

/** A row of a leaderboard. */
export type Standing = { model: string; org: string; score: number; votes: number; licence: 'open' | 'closed' };

/** A line in an agent's pane: its words, a tool it called, a check that passed, a diff's count, the reader's message. */
export type PaneLine = { kind: 'text' | 'tool' | 'ok' | 'diff' | 'user'; text: Text };

/**
 * **An agent at work in a pane** of a desk (after AgentVera): the CLI it
 * runs, its state, its branch and its tokens, what it has said so far, what
 * it says next when written to, and a permission it may be waiting on.
 */
export type Pane = {
    id: string;
    name: Text;
    /** The CLI it runs, as typed: `claude`, `codex`, `gemini`. */
    cli: string;
    icon: string;
    /** Its colour, a series slot. */
    slot: number;
    status: 'working' | 'idle' | 'done' | 'waiting';
    branch: string;
    tokens: string;
    lines: readonly PaneLine[];
    /** What it answers the next message with, line by line. */
    reply: readonly PaneLine[];
    /** It waits on the reader to allow a step. */
    permission?: Text;
};

/** A section of a product's front page (`landing`). */
export type LandingSection =
    | { kind: 'features'; id: string; heading: Text; items: readonly { id: string; icon: string; title: Text; text: Text }[] }
    | { kind: 'steps'; id: string; heading: Text; items: readonly { id: string; title: Text; text: Text }[] }
    | { kind: 'stats'; id: string; heading: Text; items: readonly { id: string; value: string; label: Text }[] }
    | { kind: 'beforeAfter'; id: string; heading: Text; items: readonly { id: string; before: Text; after: Text }[]; beforeLabel: Text; afterLabel: Text }
    | { kind: 'quotes'; id: string; heading: Text; items: readonly { id: string; quote: Text; name: string; role: Text }[] }
    | { kind: 'faq'; id: string; heading: Text; items: readonly { id: string; q: Text; a: Text }[] }
    | { kind: 'cta'; id: string; heading: Text; text: Text };

type ScreenBase = {
    /** Its address under the app (`''` its first screen). */
    id: string;
    /** Its name in the app's navigation. */
    nav: Text;
    icon: string;
};

/**
 * **A screen of the app**:
 * - `chat`: a new chat, and each conversation at `c/<id>` — every app has
 *   one;
 * - `library`: projects, spaces, files or prompts as cards, filtered;
 * - `explore`: custom assistants or characters to start a chat with;
 * - `settings`: tabs of settings, memory and data controls;
 * - `pricing`: the plans, by the month or the year, and questions;
 * - `shared`: a conversation as a public page, read-only;
 * - `arena`: two anonymous answers to vote between, and a leaderboard;
 * - `widget`: the assistant as a support bubble on a company's help page;
 * - `landing`: the product's front page, its prompt box starting a chat;
 * - `desk`: agents side by side, a pane each (after AgentVera).
 *
 * `shared`, `widget` and `landing` are pages of their own, outside the
 * app's window; the rest sit in it, under its navigation.
 */
export type Screen =
    | (ScreenBase & { kind: 'chat' })
    | (ScreenBase & {
          kind: 'library';
          title: Text;
          intro?: Text;
          filters: readonly { id: string; label: Text }[];
          items: readonly LibraryItem[];
          /** The button that adds one ("New project") and what a new one is called. */
          action: Text;
          newItem: Text;
      })
    | (ScreenBase & { kind: 'explore'; title: Text; intro?: Text; categories: readonly { id: string; label: Text }[]; featured: readonly string[]; agents: readonly Agent[] })
    | (ScreenBase & { kind: 'settings'; title: Text; tabs: readonly SettingsTab[] })
    | (ScreenBase & { kind: 'pricing'; title: Text; intro?: Text; plans: readonly Plan[]; faq: readonly { id: string; q: Text; a: Text }[] })
    | (ScreenBase & { kind: 'shared'; conversation: string; views: string; date: string })
    | (ScreenBase & { kind: 'arena'; title: Text; intro?: Text; battles: readonly Battle[]; leaderboard: readonly Standing[] })
    | (ScreenBase & {
          kind: 'widget';
          /** The company's help page the bubble sits on: its name, headline, words and topics. */
          host: { name: string; title: Text; text: Text; topics: readonly { id: string; icon: string; title: Text; text: Text }[] };
          welcome: Text;
          quickReplies: readonly Suggestion[];
      })
    | (ScreenBase & { kind: 'landing'; eyebrow?: Text; title: Text; accent?: Text; text: Text; sections: readonly LandingSection[] })
    | (ScreenBase & { kind: 'desk'; title: Text; project: string; branch: string; panes: readonly Pane[]; usage: readonly { id: string; label: Text; value: number }[] });

export type ScreenKind = Screen['kind'];

/** A made-up AI chat app. `id` is its address (`/templates/ai-chat/<id>`). */
export type ChatApp = {
    id: string;
    name: string;
    /** What it is, in a few words: the lobby's line. */
    kind: Text;
    /** The real products it follows, the first the closest (`README.md` says what each gave). */
    follows: readonly string[];
    look: Look;
    /** The assistant's own name, where it differs from the app's ("Vera"): "Vera said". */
    assistant: string;
    /** A new chat's greeting — its `h1`. */
    greeting: Text;
    /** A line under it. */
    subline?: Text;
    placeholder: Text;
    /** The line under the composer: "can make mistakes". */
    disclaimer: Text;
    models: readonly Model[];
    modes: readonly Mode[];
    suggestions: readonly Suggestion[];
    conversations: readonly Conversation[];
    replies: readonly Reply[];
    fallback: Answer;
    /** The reader, as the app knows them: the account row at the sidebar's foot. */
    user: { name: string; plan: Text };
    /** Its first screen is its home (`''`); one of them is its chat. */
    screens: readonly Screen[];
};
