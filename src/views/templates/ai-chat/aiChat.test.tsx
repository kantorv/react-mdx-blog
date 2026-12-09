import { beforeEach, describe, expect, it } from "vitest";
import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import i18n from "../../../i18n";
import { expectNoAxeViolations, PAGE_STRUCTURE_RULES } from "../../../test/axe";
import { stubReducedMotion } from "../../../test/reducedMotion";
import { renderApp } from "../../../test/renderApp";
import { stubNarrowViewport } from "../../../test/viewport";
import { resetChatStore } from "./chatStore";
import type { ChatApp, Conversation, Screen } from "./chatTypes";
import { CHAT_APPS } from "./data/all";

const BASE = "/templates/ai-chat";
const appOf = (id: string) => CHAT_APPS.find((app) => app.id === id)!;
const appWith = (kind: Screen["kind"]) => CHAT_APPS.find((app) => app.screens.some((entry) => entry.kind === kind))!;
const screenOf = <K extends Screen["kind"]>(app: ChatApp, kind: K) => app.screens.find((entry) => entry.kind === kind) as Extract<Screen, { kind: K }>;
const pathOf = (app: ChatApp, screenId = "") => (screenId === "" ? `${BASE}/${app.id}` : `${BASE}/${app.id}/${screenId}`);
const chatPath = (app: ChatApp) => pathOf(app, screenOf(app, "chat").id);

const open = async (path: string, app: ChatApp) => {
  const rendered = renderApp(path);
  await screen.findByTestId(`ai-chat-${app.id}`);
  return rendered;
};

/** The `h2`s a conversation's turns carry: each question in an answer engine, else who said it. */
const turnHeadings = (app: ChatApp, conversation: Conversation) =>
  conversation.turns.map((turn) =>
    turn.role === "user" ? (app.look.turns === "question" ? turn.text.en : "You said") : app.look.turns === "question" ? "Answer" : `${app.assistant} said`,
  );

/** The `h2`s a screen shows when it opens, from its data. */
const headingsOf = (app: ChatApp, entry: Screen): string[] => {
  switch (entry.kind) {
    case "chat":
      return [];
    case "library":
      return entry.items.map((item) => item.title.en);
    case "explore":
      return [...(entry.featured.length > 0 ? ["Featured"] : []), "All of them"];
    case "settings":
      return entry.tabs[0].groups.map((group) => group.title.en);
    case "pricing":
      return ["Plans", ...(entry.faq.length > 0 ? ["Questions"] : [])];
    case "shared":
      return turnHeadings(app, app.conversations.find((conversation) => conversation.id === entry.conversation)!);
    case "arena":
      return ["Battle 1", "Leaderboard"];
    case "widget":
      return ["Popular topics"];
    case "landing":
      return entry.sections.map((section) => section.heading.en);
    case "desk":
      return entry.panes.map((pane) => pane.name.en);
  }
};

const screens = CHAT_APPS.flatMap((app) => app.screens.map((entry) => [`${app.id}/${entry.id || "(first)"} (${entry.kind})`, app, entry] as const));
const chats = CHAT_APPS.map((app) => [`${app.id}/c/${app.conversations[0].id}`, app, app.conversations[0]] as const);

/** A dialog's closing transition done: the page behind it is back in the accessibility tree. */
const dialogGone = () => waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());

beforeEach(() => resetChatStore());

/* The AI chat apps (`ai-chat/`): one route, ten made-up apps, each after real ones. */
describe("the AI chat apps template", () => {
  it("is reached from the sidebar's Templates folder, a sub-folder of ten apps named as written", async () => {
    const user = userEvent.setup();
    renderApp("/");
    const nav = screen.getByRole("navigation", { name: "Main navigation" });
    await user.click(within(nav).getByRole("button", { name: "Open Templates" }));
    await user.click(within(nav).getByRole("button", { name: "Open AI chat apps" }));
    expect(within(nav).getByRole("link", { name: "AI chat apps" })).toHaveAttribute("href", BASE);
    for (const app of CHAT_APPS) expect(within(nav).getByRole("link", { name: app.name })).toHaveAttribute("href", pathOf(app));
  });

  it("shows every app in its lobby: a card each, named by a link, with what it is, what it follows and its screens", async () => {
    renderApp(BASE);
    await screen.findByTestId("ai-chat-lobby");
    expect(screen.getAllByRole("heading", { level: 1, name: "AI chat apps" })).toHaveLength(1);
    await waitFor(() => expect(document.title).toBe("AI chat apps — My App"));
    expect(screen.getAllByRole("article")).toHaveLength(CHAT_APPS.length);
    for (const app of CHAT_APPS) {
      const card = screen.getByRole("article", { name: app.name });
      expect(within(card).getByRole("link", { name: app.name })).toHaveAttribute("href", pathOf(app));
      expect(card).toHaveTextContent(app.kind.en);
      expect(card).toHaveTextContent(`After ${new Intl.ListFormat("en", { type: "conjunction" }).format(app.follows)}`);
      const links = within(card).getByRole("navigation", { name: `${app.name}'s screens` });
      for (const entry of app.screens) expect(within(links).getByRole("link", { name: entry.nav.en })).toHaveAttribute("href", pathOf(app, entry.id));
      expect(within(links).getByRole("link", { name: "A conversation" })).toHaveAttribute("href", `${BASE}/${app.id}/c/${app.conversations[0].id}`);
    }
    await expectNoAxeViolations(document.documentElement, { enable: PAGE_STRUCTURE_RULES });
  });

  it("opens an app from its card, and the trail brings the reader back to that card", async () => {
    const user = userEvent.setup();
    const app = CHAT_APPS[3];
    const { router } = renderApp(BASE);
    await user.click(within(await screen.findByRole("article", { name: app.name })).getByRole("link", { name: app.name }));
    await screen.findByTestId(`ai-chat-${app.id}`);
    expect(router.state.location.pathname).toBe(pathOf(app));
    await user.click(within(screen.getByRole("navigation", { name: "Templates trail" })).getByRole("link", { name: "AI chat apps" }));
    await screen.findByTestId("ai-chat-lobby");
    await waitFor(() => expect(within(screen.getByRole("article", { name: app.name })).getByRole("link", { name: app.name })).toHaveFocus());
  });

  it("returns to the card the reader opened on the history's Back too", async () => {
    const user = userEvent.setup();
    const app = CHAT_APPS[7];
    const { router } = renderApp(BASE);
    await user.click(within(await screen.findByRole("article", { name: app.name })).getByRole("link", { name: app.name }));
    await screen.findByTestId(`ai-chat-${app.id}`);
    await router.navigate(-1);
    await screen.findByTestId("ai-chat-lobby");
    await waitFor(() => expect(within(screen.getByRole("article", { name: app.name })).getByRole("link", { name: app.name })).toHaveFocus());
  });

  it.each(screens)("draws %s: its title, one h1 and its h2s in order", async (_label, app, entry) => {
    await open(pathOf(app, entry.id), app);
    const detail = entry.id === "" ? app.name : `${entry.nav.en} · ${app.name}`;
    await waitFor(() => expect(document.title).toBe(`${detail} — An AI chat app — My App`));
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.queryAllByRole("heading", { level: 2 }).map((heading) => heading.textContent)).toEqual(headingsOf(app, entry));
  });

  it.each(chats)("draws the conversation %s: its name as the h1 and title, a heading per turn", async (_label, app, conversation) => {
    await open(`${BASE}/${app.id}/c/${conversation.id}`, app);
    await waitFor(() => expect(document.title).toBe(`${conversation.title.en} · ${app.name} — An AI chat app — My App`));
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(conversation.title.en);
    expect(screen.getAllByRole("heading", { level: 2 }).map((heading) => heading.textContent)).toEqual(turnHeadings(app, conversation));
    // A sidebar of chats marks the one open; a rail or a top bar keeps the chats in a drawer.
    if (app.look.nav === "list") expect(within(screen.getByRole("navigation", { name: "Chats" })).getByRole("link", { name: conversation.title.en })).toHaveAttribute("aria-current", "page");
  });

  it("starts a chat from a suggestion: the address, the answer, the focus left in the composer and a polite word when it has come", async () => {
    stubReducedMotion();
    const user = userEvent.setup();
    const app = appOf("halden");
    const { router } = await open(chatPath(app), app);
    expect(screen.getByRole("heading", { level: 1, name: app.greeting.en })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: app.suggestions[0].label.en }));
    await waitFor(() => expect(router.state.location.pathname).toBe(`${BASE}/halden/c/new-1`));
    expect(await screen.findByRole("heading", { level: 1, name: /Plan three relaxed days/ })).toBeInTheDocument();
    expect(await screen.findByText(/one part of the city a day/)).toBeInTheDocument();
    await waitFor(() => expect(screen.getByRole("textbox", { name: "Message Halden" })).toHaveFocus());
    await waitFor(() => expect(screen.getByTestId("chat-status")).toHaveTextContent("Halden has answered."));
    // The new chat leads the sidebar, under Today.
    expect(within(screen.getByRole("list", { name: "Today" })).getAllByRole("link")[0]).toHaveTextContent("Plan three relaxed days");
  });

  it("streams an answer that the reader can stop, its send button Stop meanwhile", async () => {
    const user = userEvent.setup();
    const app = appOf("halden");
    await open(`${BASE}/halden/c/science`, app);
    await user.type(screen.getByRole("textbox", { name: "Message Halden" }), "Something unrelated{Enter}");
    const stop = await screen.findByRole("button", { name: "Stop answering" });
    expect(screen.getByTestId("chat-status")).toHaveTextContent("Halden is answering…");
    await user.click(stop);
    expect(await screen.findByText("Stopped.", { selector: "p" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Send" })).toBeDisabled();
  });

  it("rewrites a message, moves between an answer's drafts, votes and copies", async () => {
    stubReducedMotion();
    const user = userEvent.setup();
    const app = appOf("halden");
    await open(`${BASE}/halden/c/decline`, app);
    const answer = screen.getByTestId("turn-decline-a1");
    expect(within(answer).getByTestId("turn-decline-a1-draft")).toHaveTextContent("1 / 3");
    await user.click(within(answer).getByRole("button", { name: "Next draft" }));
    expect(screen.getByTestId("turn-decline-a1-draft")).toHaveTextContent("2 / 3");
    expect(screen.getByTestId("turn-decline-a1-words")).toHaveTextContent(/A shorter one/);
    await user.click(screen.getByRole("button", { name: "Good answer" }));
    expect(screen.getByRole("button", { name: "Good answer" })).toHaveAttribute("aria-pressed", "true");
    expect(await screen.findByText("Thanks: a real app would send your vote to Halden.")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Copy the answer" }));
    expect(await screen.findByText("Copied to the clipboard.")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Edit the message" }));
    const editing = screen.getByTestId("turn-decline-u1");
    const field = within(editing).getByRole("textbox", { name: "Your message" });
    await user.clear(field);
    await user.type(field, "Decline it in Hebrew instead");
    await user.click(within(editing).getByRole("button", { name: "Send" }));
    expect(await screen.findByText("Decline it in Hebrew instead")).toBeInTheDocument();
  });

  it("picks a model and switches a mode, and attaches a file before sending", async () => {
    const user = userEvent.setup();
    const app = appOf("halden");
    await open(chatPath(app), app);
    await user.click(screen.getByRole("button", { name: "Model: Halden 5" }));
    await user.click(screen.getByRole("menuitem", { name: /Halden 5 Deep/ }));
    expect(screen.getByRole("button", { name: "Model: Halden 5 Deep" })).toBeInTheDocument();
    const search = screen.getByRole("button", { name: "Search" });
    await user.click(search);
    expect(search).toHaveAttribute("aria-pressed", "true");
    await user.upload(screen.getByTestId("composer-files"), new File(["hello"], "notes.txt", { type: "text/plain" }));
    const files = screen.getByRole("list", { name: "Attached files" });
    expect(files).toHaveTextContent("notes.txt");
    await user.click(within(files).getByRole("button", { name: "Remove notes.txt" }));
    expect(screen.queryByRole("list", { name: "Attached files" })).not.toBeInTheDocument();
  });

  it("opens a piece of work beside the chat, and shares a chat by its link", async () => {
    const user = userEvent.setup();
    const app = appOf("halden");
    await open(`${BASE}/halden/c/budget`, app);
    await user.click(screen.getByTestId("artifact-card-budget-py"));
    const panel = screen.getByRole("region", { name: "Budget by category" });
    expect(within(panel).getByText("budget.py")).toBeInTheDocument();
    expect(screen.getByTestId("artifact-code")).toHaveTextContent("def category_of");
    await user.click(within(panel).getByRole("button", { name: "Close the panel" }));
    expect(screen.queryByTestId("artifact-panel")).not.toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Share the chat" }));
    const dialog = screen.getByRole("dialog", { name: "Share “Sorting the bank statement”" });
    expect(within(dialog).getByRole("textbox", { name: "Link" })).toHaveValue(`${window.location.origin}${BASE}/halden/shared`);
    await user.click(within(dialog).getByRole("link", { name: "Open the shared page" }));
    expect(await screen.findByTestId("shared-page")).toBeInTheDocument();
  });

  it("keeps the chats in the sidebar: search, rename, pin, archive and bring back, delete after asking", async () => {
    const user = userEvent.setup();
    const app = appOf("halden");
    await open(chatPath(app), app);
    const list = () => screen.getByRole("navigation", { name: "Chats" });
    await user.type(screen.getByRole("searchbox", { name: "Search chats" }), "sour");
    expect(within(list()).getAllByRole("link")).toHaveLength(1);
    await user.clear(screen.getByRole("searchbox", { name: "Search chats" }));
    await user.click(screen.getByRole("button", { name: "More for “Kitchen science for Itai”" }));
    await user.click(screen.getByRole("menuitem", { name: "Rename" }));
    const rename = screen.getByRole("dialog", { name: "Rename the chat" });
    await user.clear(within(rename).getByRole("textbox", { name: "Chat name" }));
    await user.type(within(rename).getByRole("textbox", { name: "Chat name" }), "Dancing raisins");
    await user.click(within(rename).getByRole("button", { name: "Save" }));
    await dialogGone();
    expect(within(list()).getByRole("link", { name: "Dancing raisins" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "More for “Dancing raisins”" }));
    await user.click(screen.getByRole("menuitem", { name: "Pin" }));
    expect(within(screen.getByRole("list", { name: "Pinned" })).getByRole("link", { name: "Dancing raisins" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "More for “Dense sourdough”" }));
    await user.click(screen.getByRole("menuitem", { name: "Archive" }));
    expect(within(list()).queryByRole("link", { name: "Dense sourdough" })).not.toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "More for “Dancing raisins”" }));
    await user.click(screen.getByRole("menuitem", { name: "Delete" }));
    await user.click(within(screen.getByRole("dialog", { name: "Delete the chat?" })).getByRole("button", { name: "Delete" }));
    await dialogGone();
    expect(within(list()).queryByRole("link", { name: "Dancing raisins" })).not.toBeInTheDocument();
    expect(await screen.findByText("“Dancing raisins” deleted.")).toBeInTheDocument();
    // Settings bring the archived chat back (the app's own, in main — not the shell header's).
    await user.click(within(screen.getByRole("main")).getByRole("link", { name: "Settings" }));
    await user.click(await screen.findByRole("tab", { name: "Data" }));
    expect(screen.getByTestId("setting-archived")).toHaveTextContent("Archived chats: 1");
    await user.click(screen.getByRole("button", { name: "Restore them all" }));
    expect(within(list()).getByRole("link", { name: "Dense sourdough" })).toBeInTheDocument();
  });

  it("acts on settings at once: a switch, a memory forgotten, every chat deleted after asking", async () => {
    const user = userEvent.setup();
    const app = appOf("halden");
    await open(pathOf(app, "settings"), app);
    const followUps = screen.getByRole("switch", { name: "Suggest what to ask next" });
    await user.click(followUps);
    expect(followUps).not.toBeChecked();
    await user.click(screen.getByRole("tab", { name: "Personalisation" }));
    await user.click(screen.getByRole("button", { name: "Forget “Bakes sourdough at weekends.”" }));
    expect(screen.queryByText("Bakes sourdough at weekends.")).not.toBeInTheDocument();
    await user.click(screen.getByRole("tab", { name: "Data" }));
    await user.click(screen.getByTestId("setting-delete-all"));
    await user.click(within(screen.getByRole("dialog")).getByRole("button", { name: "Delete all chats" }));
    expect(await screen.findByText("No chats yet.")).toBeInTheDocument();
  });

  it("filters and searches a library, and adds to it by a dialog", async () => {
    const user = userEvent.setup();
    const app = appOf("halden");
    await open(pathOf(app, "projects"), app);
    await user.click(screen.getByRole("button", { name: "Work" }));
    expect(screen.getAllByRole("article").map((card) => card.getAttribute("aria-labelledby"))).toEqual(["library-job-title", "library-thesis-title"]);
    await user.type(screen.getByRole("searchbox", { name: "Search Projects" }), "nothing like this");
    expect(screen.getByText("Nothing matches.")).toBeInTheDocument();
    await user.clear(screen.getByRole("searchbox", { name: "Search Projects" }));
    await user.click(screen.getByRole("button", { name: "New project" }));
    await user.type(screen.getByRole("textbox", { name: "Name" }), "Wedding");
    await user.click(screen.getByRole("button", { name: "Create" }));
    expect(await screen.findByRole("heading", { level: 2, name: "Wedding" })).toBeInTheDocument();
  });

  it("finds an assistant by category or words, and starts a chat that greets as it", async () => {
    const user = userEvent.setup();
    const app = appOf("halden");
    const { router } = await open(pathOf(app, "assistants"), app);
    await user.click(screen.getByRole("button", { name: "Learning" }));
    expect(screen.getByRole("heading", { level: 2, name: "Learning" })).toBeInTheDocument();
    expect(screen.getAllByRole("article")).toHaveLength(2);
    await user.click(screen.getByRole("button", { name: "All" }));
    await user.type(screen.getByRole("searchbox", { name: "Search by name or what it does" }), "fridge");
    await user.click(screen.getByRole("link", { name: "Weeknight Cook" }));
    await waitFor(() => expect(router.state.location.search).toBe("?with=meal"));
    expect(await screen.findByRole("heading", { level: 1, name: "Weeknight Cook" })).toHaveFocus();
    expect(screen.getByText("Tell me what’s in the fridge.")).toBeInTheDocument();
  });

  it("prices by the month or the year, and says what a plan's button would do", async () => {
    const user = userEvent.setup();
    const app = appOf("halden");
    await open(pathOf(app, "plans"), app);
    const plus = screen.getByTestId("plan-plus");
    expect(plus).toHaveTextContent("$20");
    await user.click(screen.getByRole("button", { name: "Yearly" }));
    expect(plus).toHaveTextContent("$16");
    await user.click(within(plus).getByRole("button", { name: "Upgrade to Plus" }));
    expect(await screen.findByText("A real app would start Halden's Plus plan.")).toBeInTheDocument();
  });

  it("names the models in a battle only after the vote, then moves on; filters the leaderboard by licence", async () => {
    const user = userEvent.setup();
    const app = appWith("arena");
    const arena = screenOf(app, "arena");
    await open(pathOf(app, arena.id), app);
    expect(screen.queryByTestId("arena-name-a")).not.toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "A is better" }));
    expect(screen.getByTestId("arena-name-a")).toHaveTextContent(arena.battles[0].a.model);
    expect(screen.getByTestId("arena-result")).toHaveTextContent(`Model A was ${arena.battles[0].a.model}`);
    await user.click(screen.getByRole("button", { name: "Next battle" }));
    expect(screen.getByRole("heading", { level: 2, name: "Battle 2" })).toBeInTheDocument();
    expect(screen.getByTestId("arena-prompt")).toHaveTextContent(arena.battles[1].prompt.en);
    await user.click(screen.getByRole("button", { name: "Open" }));
    const table = screen.getByTestId("arena-table");
    expect(within(table).getAllByRole("rowheader")).toHaveLength(arena.leaderboard.filter((row) => row.licence === "open").length);
  });

  it("runs a desk of agents: writing to one sets it working, a permission is answered, a filter by state", async () => {
    stubReducedMotion();
    const user = userEvent.setup();
    const app = appWith("desk");
    const desk = screenOf(app, "desk");
    await open(pathOf(app, desk.id), app);
    const pane = desk.panes.find((entry) => entry.status !== "working" && entry.status !== "waiting")!;
    const card = screen.getByRole("region", { name: pane.name.en });
    await user.type(within(card).getByRole("textbox", { name: `Write to ${pane.name.en}` }), "Run the tests{Enter}");
    await waitFor(() => expect(card).toHaveTextContent(pane.reply.at(-1)!.text.en));
    expect(card).toHaveAttribute("data-status", "done");
    const waiting = desk.panes.find((entry) => entry.status === "waiting" && entry.permission !== undefined)!;
    const asked = screen.getByRole("region", { name: waiting.name.en });
    await user.click(within(asked).getByRole("button", { name: "Allow once" }));
    expect(await screen.findByText(`${waiting.name.en} carries on, this once.`)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Done" }));
    for (const region of screen.getAllByRole("region").filter((entry) => entry.hasAttribute("data-status"))) expect(region).toHaveAttribute("data-status", "done");
  });

  it("opens the support bubble on a help page: a quick reply answered, whether it helped, a person", async () => {
    stubReducedMotion();
    const user = userEvent.setup();
    const app = appWith("widget");
    const widget = screenOf(app, "widget");
    await open(pathOf(app, widget.id), app);
    await user.type(screen.getByRole("searchbox", { name: "Search the help centre" }), widget.host.topics[0].title.en);
    expect(screen.getByRole("heading", { level: 3, name: widget.host.topics[0].title.en })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: `Ask ${app.assistant}` }));
    const panel = screen.getByRole("region", { name: app.assistant });
    expect(panel).toHaveTextContent(widget.welcome.en);
    await user.click(within(panel).getByRole("button", { name: widget.quickReplies[0].label.en }));
    expect(await within(panel).findByRole("heading", { level: 2, name: `${app.assistant} said` })).toBeInTheDocument();
    await user.click(within(panel).getByRole("button", { name: "Yes" }));
    expect(within(panel).getByText("Glad it helped.")).toBeInTheDocument();
    await user.click(within(panel).getByRole("button", { name: "Talk to a person" }));
    expect(await screen.findByText(`A real app would hand the chat to ${widget.host.name}'s support team.`)).toBeInTheDocument();
    await user.click(within(panel).getByRole("button", { name: "Close the chat" }));
    expect(screen.queryByRole("region", { name: app.assistant })).not.toBeInTheDocument();
  });

  it("starts a chat in the app from a front page's prompt box", async () => {
    const user = userEvent.setup();
    const app = appWith("landing");
    const landing = screenOf(app, "landing");
    const { router } = await open(pathOf(app, landing.id), app);
    await user.type(screen.getByRole("textbox", { name: `Message ${app.assistant}` }), "Where do I start?{Enter}");
    await waitFor(() => expect(router.state.location.pathname).toBe(`${BASE}/${app.id}/c/new-1`));
    expect(await screen.findByRole("heading", { level: 1, name: "Where do I start?" })).toBeInTheDocument();
  });

  it("opens the drawer of chats under the breakpoint", async () => {
    stubNarrowViewport();
    const user = userEvent.setup();
    const app = appOf("halden");
    await open(chatPath(app), app);
    expect(screen.queryByRole("navigation", { name: "Chats" })).not.toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Open the chats" }));
    const drawer = screen.getByRole("dialog", { name: "Halden's navigation" });
    await user.click(within(drawer).getByRole("link", { name: "Dense sourdough" }));
    expect(await screen.findByRole("heading", { level: 1, name: "Dense sourdough" })).toBeInTheDocument();
    await waitFor(() => expect(screen.queryByRole("dialog", { name: "Halden's navigation" })).not.toBeInTheDocument());
  });

  it("answers an unknown app, screen or chat with a miss and a way back", async () => {
    renderApp(`${BASE}/nothing-here`);
    expect(await screen.findByRole("heading", { level: 1, name: "App not found" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Go to AI chat apps" })).toHaveAttribute("href", BASE);
  });

  it("answers an unknown screen of a known app with a way to its first screen", async () => {
    renderApp(`${BASE}/halden/nothing-here`);
    expect(await screen.findByRole("heading", { level: 1, name: "Screen not found" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Go to Halden" })).toHaveAttribute("href", `${BASE}/halden`);
  });

  it("answers a chat that isn't there with a way to a new one", async () => {
    const app = appOf("halden");
    await open(`${BASE}/halden/c/gone`, app);
    expect(screen.getByRole("heading", { level: 1, name: "Chat not found" })).toBeInTheDocument();
    expect(within(screen.getByTestId("chat-missing")).getByRole("link", { name: "New chat" })).toHaveAttribute("href", `${BASE}/halden`);
  });

  it("reads in Hebrew: the app's words, its names and its machine text as written", async () => {
    await i18n.changeLanguage("he");
    const app = appOf("halden");
    await open(`${BASE}/halden/c/budget`, app);
    await waitFor(() => expect(document.title).toBe("מיון הדף מהבנק · Halden — אפליקציית צ'אט AI — האפליקציה שלי"));
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("מיון הדף מהבנק");
    expect(screen.getAllByRole("heading", { level: 2 }).map((heading) => heading.textContent)).toEqual(["כתבת", "התשובה של Halden"]);
    expect(screen.getByText("october.csv", { selector: "bdi" })).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: "הודעה אל Halden" })).toBeInTheDocument();
    await expectNoAxeViolations(document.documentElement, { enable: PAGE_STRUCTURE_RULES });
  });

  it.each([
    ["a new chat", "halden", ""],
    ["a conversation with sources", "halden", "c/sourdough"],
    ["settings", "halden", "settings"],
    ["a library", "halden", "projects"],
  ])("passes axe on %s", async (_label, id, rest) => {
    stubReducedMotion();
    const app = appOf(id);
    await open(rest === "" ? pathOf(app) : `${BASE}/${id}/${rest}`, app);
    await expectNoAxeViolations(document.documentElement, { enable: PAGE_STRUCTURE_RULES });
  });

  it.each(["arena", "desk", "widget", "landing", "shared", "explore", "pricing"] as const)("passes axe on a %s screen", async (kind) => {
    stubReducedMotion();
    const app = appWith(kind);
    await open(pathOf(app, screenOf(app, kind).id), app);
    await expectNoAxeViolations(document.documentElement, { enable: PAGE_STRUCTURE_RULES });
  });
});

