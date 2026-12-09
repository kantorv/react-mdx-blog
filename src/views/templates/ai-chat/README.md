# AI chat apps — the research and the engine

Ten made-up AI chat apps on one route (`/templates/ai-chat/:appId/:screenId?/:itemId?`), each after one to three
real products, each a small working app: chats whose answers stream in and can be stopped, regenerated and
re-read in other drafts; a sidebar of chats to search, pin, rename, archive and delete; models and modes; files to
attach; a piece of work opening beside the chat; and, by app, a library, an Explore page, settings, plans, a shared
chat, an arena, a support widget, a product's front page or a desk of agents. Their lobby is `/templates/ai-chat`.

Everything is invented: the apps, their assistants and models, their people, every answer. Nothing typed leaves the
page; whatever would (signing up, paying, voting, handing a chat to a person) shows a snackbar saying what a real
app would do.

## 1. Method

- **Browsed, not fetched.** Researched on 2026-11-30 in a real Chrome (Claude in Chrome), one background agent
  writing notes to a file so the screenshots stayed out of the main conversation. Per product: the URLs visited, a
  short DOM extract (fonts, background, scheme, navigation, headings, the composer's placeholder and buttons, the
  model picker's options), screenshots at 0 / 25 / 50 / 75 / 100 % of the page (one or two for a full-height app
  screen), then an inner screen or two.
- **Signed into nothing, sent nothing.** No prompt was sent, no form submitted, no cookie banner accepted or
  rejected. Menus that open without sending (the model picker, the "+" tools menu, a mode toggle) were opened.
  Where the app itself needs an account, the research used **public shared conversations** (found in Hacker News
  comments), the product's marketing page, its docs, or a demo video.
- **Privacy.** The browser was already signed in to several products; for those only the layout was noted — no
  names, conversation titles or account data. Two small interventions: HuggingChat's welcome dialog would not
  close and was hidden in the page to see the models list; Qwen's promotional dialog was dismissed with "Not now".
- **Paraphrased.** No text was copied from the sites; the made-up apps say their own things.

## 2. The sites

| # | Product | URLs | What its app or page has | What the template took |
| --- | --- | --- | --- | --- |
| 1 | **AgentVera** (the user's own site) | agentvera.dev/en/ · /why-agentvera/ · /features/ · /agents/ · /pricing/ · /blog/ · /blog/agents-md/ | Not a chat site: a desktop control room for coding agents. Near-black blue page, a periwinkle accent with dark text on buttons, huge tight grotesque headlines; a live demo of the app — a grid of terminal panes, one agent each (Claude Code, Codex, Gemini CLI…), a status dot per agent ("Working", "Waiting for you"), branch and token chips, a permission prompt (allow once / always / reject), a mini-composer per pane, a status bar of usage meters, a toast when an account switches; "Today / With AgentVera" before-and-after cards; Free / Pro / Team pricing with a monthly / yearly switch | **Paneboard**, all of it: the dark look and accent, the desk of panes (`desk` screen), the permission prompt, the meters, the front page's sections (stats, steps, before and after, quotes, questions), the pricing |
| 2 | **ChatGPT** | chatgpt.com · /gpts · /plugins · a public shared chat | Near-white and airy; a light centred greeting over a single-line pill composer; "+" as the hub of tools; a Think toggle; user turns as tinted pills at the end edge, answers without a bubble; "Worked for 25 s" folded above the answer; inline citation chips; follow-ups "If you want, I can…"; GPTs being retired for **Plugins and Skills** | **Halden**: the greeting and the bubble-less answers, "Thought for N s", follow-ups; the Explore screen's featured row and categories |
| 3 | **Claude** | claude.ai/new · a public shared chat · claude.com/product/overview | A sans interface with **serif answers**; a time-of-day greeting; a roomy two-row composer with the model and its effort *under* it; artifacts in a panel at the end side and as a library; grey user bubbles; quiet tool lines ("Searched the web"); citation pills; cream and terracotta marketing | **Halden**: serif answers, the roomy composer with the model picker in it, the warm accent, projects, the piece-of-work panel; **Forge** and **Quill & Margin**: code and documents beside the chat |
| 4 | **Gemini** | gemini.google.com/app · two public shares | A very light 36 px greeting; a soft blue glow behind the empty state; a pill composer with an "Auto" mode chip; modes named by task ("Everyday help", "Deeper analysis"); Notebooks; a shared page with "Created with Gemini · Published…" and a floating "Go to Gemini" pill | The glow backdrop; modes named by task (Halden's model notes); the shared page's metadata line and its way back into the app |
| 5 | **Perplexity** | perplexity.ai · a public thread · /discover | Serif answers; Answer / Links / Images tabs; a favicon stack "55 sources" and a sources rail; ↳ follow-up rows; a Search / Computer switch in the composer; a magazine-like Discover page with weather and market widgets; "Teammates", persistent agents | **Quarry**: each question a heading over its answer, sources as numbered cards, ↳ follow-ups, Discover as a library of stories; **Fieldnote**: the sources counter |
| 6 | **Mistral Le Chat → Mistral Vibe** | chat.mistral.ai (behind a terms dialog, not accepted) · mistral.ai/products/vibe | An ivory ruled page, a pixel-art orange mark, a greeting by time of day, a Think toggle; agent steps as "app — what it did" lines | Steps as a list of tool and outcome lines (all apps' `steps`) |
| 7 | **Microsoft Copilot** | copilot.microsoft.com → copilot.com · two shares (one stopped at a terms page) | A warm beige frame around an **inset white canvas**; a thin icon rail; response modes ("Smart") instead of model names; a serif-italic marketing voice | **Halden**'s sunken sidebar around the canvas; the rail of icons (Quarry, Forge, Paneboard) |
| 8 | **Grok** | grok.com · two public shares | Monochrome; "Thought for 14 s"; a favicon stack with a source count; a "Continue conversation" pill on shares; the sidebar now a list of **bots** | The shared page's "continue this chat" call; folded reasoning |
| 9 | **DeepSeek** | chat.deepseek.com (sign-in page) · a public share · deepseek.com/en | Small, dense type and a blue accent; the **whole chain of thought** expandable in grey; DeepThink and Search toggle pills; code blocks with Copy and Download; a home page that is a prompt box | The reasoning as expandable lines; Download on a piece of code; the front page whose prompt box starts a chat (Paneboard's `landing`) |
| 10 | **Meta AI** | meta.ai | The home page is both the chat and its marketing; answers as rich cards (maps, places, products, figures); "Show thinking" | Helpdesk Pal's short, card-like support answers; the front page with a prompt box |
| 11 | **Poe** | poe.com (login) · /explore · a bot's page · /leaderboard | Every model or custom bot a "bot" with an @handle and a profile card; a category-chip Explore list; a usage-share leaderboard | Explore's category chips and "By …" lines; **Duel**'s models page and leaderboard |
| 12 | **HuggingChat** | huggingface.co/chat · /chat/models | `org/model` names with capability icons and an "Active" mark; an automatic router ("Omni"); MCP servers in the sidebar and as a composer chip; suggestion chips in a row; the composer at the foot from the start | **Hearth**: `org/model:tag` names, the models page, tools and MCP servers as a library |
| 13 | **Open WebUI** | openwebui.com · docs.openwebui.com · its README's demo video (made-up data) | Dark and dense; everything in the sidebar (models as assistants, notes, channels, folders); the model's tag as the empty state's title; tool calls folded into one line; a side panel with Files / Browser / Terminal tabs | **Hearth**'s dark, dense look and admin settings; **Forge**'s code panel |
| 14 | **LibreChat** | librechat.ai (its hero is a mock of the app; a cookie dialog left open) | Every provider in one interface; an icon rail of areas; an agent builder form (model, instructions, tools, skills); Geist type | **Hearth**'s connections and models; the rail |
| 15 | **Vercel AI chatbot template** | vercel.com/templates/next.js/chatbot · chatbot.ai-sdk.dev/demo (guest, nothing sent) | The canonical neutral shadcn chat: "What can I help with?", a **2 × 2 grid of starters** over the composer, a model chip with a searchable picker and capability icons, tool results as components, a document / code panel | **Forge**: the starter cards over the composer (`empty: 'cards'`), the code panel |
| 16 | **Kimi** | kimi.com · /inspiration | An agent super-app: agent-mode chips around the composer (Slides, Docs, Deep Research…), a Task Center, a gallery of outputs, thinking effort and context length in the picker | **Fieldnote**'s task centre; modes as chips under the words |
| 17 | **Qwen Chat** | chat.qwen.ai · a public share (skeletons only) | The model picker in the top bar with a **compare-models toggle**; an inset canvas; a library strip of outputs | **Duel**'s side-by-side answers; the model picker in the top bar for the pill-composer apps |
| 18 | **T3 Chat** | t3.chat | The whole app tinted plum; category pills and a plain list of example questions; a composer docked to the foot with model, effort and search chips; a model picker with a provider rail, favourites and cost marks | The composer as a bar across the foot (Quill & Margin's `composer: 'bar'`) |
| 19 | **Arena (ex-LMArena)** | lmarena.ai → arena.ai · /leaderboard | Editorial serif on warm paper with an italic word on a highlighter block; Chat vs Agent modes; anonymous side-by-side battles with a vote (A, B, tie, both bad) and the names revealed after; leaderboards with medals, a Pareto chart and a live counter | **Duel**: the battle and its vote, the reveal, the leaderboard (`arena` screen), the serif and highlighter-like accent |
| 20 | **Character.ai** | character.ai (a sign-up wall) · blog.character.ai | Persona first: a cinematic illustration, a parenthesised lowercase mark; in the app (from general knowledge, not observed today) a character grid, the character's greeting first, bubbles with avatars on both sides, ‹ 2 / 5 › swipes to re-roll a reply, a create-a-character form | **Kindred**: bubbles both sides with the mark, characters to start a chat with (each greets first), drafts as swipes |
| 21 | **Pi** | pi.ai → pi.ai/talk/… | Warm cream, forest green, a serif voice; the assistant speaks first and asks your name; very few controls | **Kindred**'s warmth and its memories and persona settings |
| 22 | **You.com** | you.com | Now an API company; an interactive demo of search / extract / answer / research with source rows; a "copy onboarding prompt" for agents | Quarry's source cards (domain, title) |
| 23 | **Phind** | phind.com — 404, the site is gone | Not covered | — |
| 24 | **Fin by Intercom** (added for the support widget) | fin.ai | A messenger panel in a corner over a product page: a brand-tinted header, bubbles on both sides, attachments, knowledge sources, "the team can also help" | **Helpdesk Pal**: the help page, the launcher, the panel, quick replies, "Did this help?", "Talk to a person" (`widget` screen) |

## 3. What an AI chat app has in 2026

**The shell.** A sidebar of 220–260 px, flush, or a rail of icons: the name and a search; a short list of places
(new chat, search, library or artifacts, projects, plugins, scheduled tasks, explore); projects, pinned chats and
recent ones (flat or by date: today, the last seven days, a month); the account with its plan and an upgrade
button at the foot. The header is nearly empty: the chat's name or the model picker at the start, Share and a
temporary-chat switch at the end. Several products sit the conversation on an inset canvas over a tinted frame.

**The composer** is the centre of gravity: a single-line pill or a two-row box with its tools under the words — a
"+" for files, tools and connectors; mode chips (Think, Search, Research, Computer, Auto); the model; voice; a
round send button that becomes a square Stop while an answer arrives. A line under it says the assistant can be
wrong.

**A new chat** is a greeting around 40 % of the height — light or serif, often by the time of day and with the
reader's name — the composer under it (moving to the foot after the first message), and starting points: rows, a
2 × 2 grid, chips, or a shelf of recent work.

**The conversation.** The reader's turns in a tinted bubble at the end edge; answers without a bubble across the
column, in Markdown (headings, bold lead-ins, lists, tables, code with Copy). Serif answers are a recognisable
choice. Reasoning folds into a muted line ("Thought for 14 s"); tool use is a quiet step line or a list of steps;
citations are small chips or a stack of favicons with a count; under each answer: copy, try again, the two votes,
‹ 2 / 3 › between drafts; Edit on the reader's turn; follow-up questions as ↳ rows. Companion and support apps put
both sides in bubbles.

**Beside it**: artifacts, canvases, documents and code open at the end side, or as tabs like a browser's.
**Around it**: projects; custom assistants (GPTs giving way to plugins and skills, bots, gems, teammates); a
public, read-only share page with a way back in; settings for personalisation, memory and data.

**What is new in 2026, as seen:** GPTs retired for plugins and skills; agents as the unit (teammates, bots, a task
centre, Chat vs Agent, Search vs Computer, scheduled tasks); effort as a control beside the model; modes named by
task rather than model; artifacts as a library; coding and agent workspaces merging into chat (Mistral Vibe, Open
WebUI's terminal, AgentVera's panes); MCP everywhere; visual shifts (Claude's white app with serif answers, Copilot's
beige frame, Arena's serif and highlighter); renames (LMArena → Arena, Le Chat → Mistral Vibe); and pages written for
coding agents as readers.

## 4. The ten apps

| App | What it is | Follows | Look | Screens |
| --- | --- | --- | --- | --- |
| **Halden** | A calm general assistant: chats, projects, shared assistants | ChatGPT, Claude, Microsoft Copilot | Light, serif answers, warm accent, sunken sidebar of chats, roomy composer with the model in it, centred greeting | Chat · Projects · Assistants · Settings · Plans · a shared chat |
| **Quarry** | An answer engine: every reply sourced | Perplexity, You.com | Light, serif, each question a heading over its answer, sources as numbered cards, a rail of icons | Ask · Discover · Collections · a shared thread |
| **Forge** | A coding assistant with code beside the chat | Vercel AI chatbot, Claude artifacts, Open WebUI | Dark, mono, square corners, graph paper, turns as rows with avatars, starter cards over the composer | Chat · Projects · Models · Usage and keys · Pricing |
| **Quill & Margin** | A document writer, the chat beside the page | ChatGPT canvas, Claude artifacts | Serif throughout, a bar across the top, the composer docked to the foot, a big greeting | Write · Documents · Templates · a shared document |
| **Kindred** | A companion and character chat | Character.ai, Pi | Rounded, a wash of colour, bubbles with avatars on both sides, drafts as swipes | Chat · Characters · Memories · Plans |
| **Duel** | A multi-model arena | Arena, Poe, Qwen | Serif on graph paper, a sunken sidebar | Battle and leaderboard · Direct chat · Models |
| **Fieldnote** | A research agent with visible steps and a report | ChatGPT and Gemini deep research, Perplexity, Kimi | Light, dense, dots, rows with avatars; long step lists, many sources, a report beside the chat | New task · Tasks · Sources · Settings |
| **Helpdesk Pal** | A support assistant on a company's help page | Fin by Intercom, Meta AI | A help centre with a launcher; a brand-tinted panel with bubbles on both sides | Help page and bubble · Conversations · Articles · Settings |
| **Hearth** | A self-hosted open-source chat | Open WebUI, HuggingChat, LibreChat | Dark, dense, `org/model:tag` names, a pill composer | Chat · Models · Tools · Admin |
| **Paneboard** | A control room running several coding agents at once | AgentVera, Open WebUI, Kimi | Near-black, a glow, the accent on buttons, a rail of icons, a grid of terminal panes | Front page · Workspace · Assistant · Agents · Pricing |

Each app's data file (`data/<id>.ts`) says at its top what it follows.

## 5. The engine

| File | What it is |
| --- | --- |
| `chatTypes.ts` | The data model: an app's `Look` (scheme, face, accent slot, corners, navigation, turns, composer, empty state, send button, backdrop, density, avatar), its models, modes, starting points, conversations, replies and screens. Words are `{ en, he }`; an answer's words are Markdown in each language |
| `chatIndex.ts` | The ten ids, names and marks — the only part in the entry chunk (the sidebar reads it) |
| `data/<id>.ts`, `data/load.ts`, `data/all.ts` | One file per app, each its own chunk, brought by the route's `loader` (`loadChatApp`, `loadAllChatApps` for the lobby); `all.ts` for the tests |
| `chatStore.ts` | What the reader did, per app, in memory while the tab is open: new chats, messages, answers arriving or stopped, drafts, votes, pins, names, archived and deleted chats, the model, modes, settings, memories forgotten. `answerFor` picks an answer: a starting point's own, else the first reply whose words the message holds (in either language), else the fallback |
| `chatStream.ts` | An answer arriving, as a pure timeline: waiting, thinking, each step, then the words a few at a time cut at word ends. A stop freezes the frame; reduced motion shows it all at once |
| `ChatAppMain.tsx` | The route's screen: the app and screen from the address, the page title, the focus moved to the new `h1` (or the composer, after a new chat starts), misses |
| `ChatFrame.tsx` | The app's window: a sidebar of chats (`list`), a rail with the chats in a drawer (`rail`) or a bar across the top (`top`); a drawer under the shell's breakpoint; the chats' search, pin, rename, archive, delete; the account |
| `ChatScreen.tsx`, `ChatTurns.tsx`, `ChatComposer.tsx` | A new chat and a conversation: the turns (reasoning, steps, words, sources, a piece of work, follow-ups, actions, drafts), the composer (files, modes, the model picker, Stop), the panel beside, sharing, a polite status |
| `ChatScreens.tsx`, `ChatWorkspaces.tsx`, `ChatPages.tsx` | The other screens: library, Explore, settings, pricing; arena and desk; the pages of their own — shared chat, help page with its widget, front page |
| `ChatPreview.tsx`, `AiChatLobbyMain.tsx` | The lobby's miniatures and the lobby, in the shared `catalog/TemplateLobby` |

Everything is built from the design system (`IconAction`, `AnchoredMenu`, `FormDialog`, `ConfirmDialog`, `BaseDialog`,
`NavDrawer`, `SearchField`, `TextInputField`, `SwitchField`, `SelectField`, `SegmentedToggle`, `SettingsSection`,
`PanelTabs`, `CopyField`, `ExpandableRow`, `EmptyState`, `MissState`, `CodeBlock`, `MarkdownText`, `LocalDataTable`,
`PricingCard`, `useSnackbar`). The look is all the theme's: the dark scheme on a subtree (`data-mui-color-scheme`),
series colours for the accent (faded with `color-mix`, never `theme.alpha`), no colour literal.

**Accessibility.** One `h1` per screen (the greeting, the chat's name, the screen's title) and an `h2` per turn
("You said", "Halden said"; in an answer engine the question itself). The words arriving are not announced one by
one: a polite status says when an answer starts, ends or is stopped. Reduced motion shows answers whole. The
reader's words are `dir="auto"`; code, file names and model names are left to right.

### Adding an app

1. Write `data/<id>.ts` (`export const <id>: ChatApp`), after `data/halden.ts`: a look no other app has, models,
   starting points with their answers, chats in every group of the history, replies and a fallback, screens.
2. Add it to `chatIndex.ts` (id, name, a distinct icon), `data/load.ts` and `data/all.ts`, in the same order.
3. `yarn test:run`: `chatData.test.ts` checks the data against the index, the ids, the Hebrew, the icons, the
   citations, and that the apps together still use every look, screen kind, setting and front-page section;
   `aiChat.test.tsx` draws every screen of every app.

A new kind of screen is a member of `Screen` in `chatTypes.ts`, its component, a branch in `ChatAppMain`'s
`screenBody`, and its headings in `aiChat.test.tsx`'s `headingsOf`.

## 6. What the template leaves out

- **A model.** Answers are scripted: a starting point's, a reply chosen by keywords, or the fallback. A real app
  sends the message to its server and streams the reply; keep `chatStore`'s shape and replace `answerFor` and the
  timeline with the stream.
- **Persistence.** What the reader does lives in memory until the tab reloads.
- **Voice**, image and video generation, the code interpreter, connectors and MCP calls (shown as steps, never run),
  temporary chats, scheduled tasks.
- **Branching** a conversation from an edited message: an edit replaces what followed it, as most apps now do.
- **Rich answer cards** (maps, places, products, weather) — answers are Markdown.
- Screens the research saw but the engine does not draw: a kanban of agent tasks and a flow canvas (AgentVera), an
  agent builder form (LibreChat), a model's own page and a Pareto chart (Arena), a magazine layout with widgets
  (Perplexity's Discover is a library of cards here), a document editor with inline suggestions (the document opens
  read-only beside the chat).
