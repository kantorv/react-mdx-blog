import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, useLocation } from "react-router";

import i18n from "../../i18n";
import AppThemeWithLang from "../../theme/AppThemeWithLang";
import { expectNoAxeViolations } from "../../test/axe";
import { renderApp } from "../../test/renderApp";
import { ArticleSearch } from "./ArticleSearch";

/* The search of a page (its panel and what it finds) and the one over any page, on the shipped articles. */

vi.mock("mermaid", () => ({
  default: { initialize: vi.fn(), parse: vi.fn(async () => ({ diagramType: "flowchart-v2" })), render: vi.fn(async () => ({ svg: "<svg></svg>" })) },
}));

const GUIDE = "/blog/writing-an-article/guide";
const COMPONENTS = "/blog/writing-an-article/components";
const Where = () => <span data-testid="where">{useLocation().search}</span>;

const draw = (address = "/blog", root = "") =>
  render(
    <AppThemeWithLang>
      <MemoryRouter initialEntries={[address]}>
        <ArticleSearch root={root}>
          <p>The page itself</p>
        </ArticleSearch>
        <Where />
      </MemoryRouter>
    </AppThemeWithLang>,
  );
const field = () => screen.getByRole("searchbox", { name: "Search the articles" });
const tag = (name: RegExp) => screen.getByRole("button", { name });
const found = () => within(screen.getByTestId("blog-found-articles")).getAllByRole("heading", { level: 3 }).map((title) => title.textContent);

beforeEach(async () => {
  await i18n.changeLanguage("en");
});

describe("a page's search", () => {
  it("leaves the page as it is until something narrows it", async () => {
    const { container } = draw();
    expect(screen.getByText("The page itself")).toBeInTheDocument();
    expect(screen.queryByTestId("blog-found")).toBeNull();
    await expectNoAxeViolations(container);
  });

  it("finds what only the text says, names the section and marks the words", async () => {
    const user = userEvent.setup();
    const { container } = draw();
    await user.type(field(), "callouts");
    await waitFor(() => expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent(/^[3-9] articles found$/));
    expect(screen.queryByText("The page itself")).toBeNull();
    const first = screen.getByTestId("blog-found-writing-an-article/components");
    expect(within(first).getByRole("link", { name: "Components gallery" })).toHaveAttribute("href", COMPONENTS);
    expect(within(first).getByRole("link", { name: "Callout" })).toHaveAttribute("href", `${COMPONENTS}#callout`);
    expect(within(first).getAllByText("Callout", { selector: "mark" }).length).toBeGreaterThan(0);
    expect(screen.getByTestId("where")).toHaveTextContent("?q=callouts");
    await expectNoAxeViolations(container);
  });

  it("narrows by tags, one after another, each saying how many it would leave — and clears it all", async () => {
    const user = userEvent.setup();
    draw();
    await user.click(tag(/^mdx \(4\)/));
    expect(tag(/^mdx/)).toHaveAttribute("aria-pressed", "true");
    expect(found()).toHaveLength(4);
    await user.click(tag(/^translation \(2\)/));
    expect(found()!.sort()).toEqual(["The author guide", "Writing articles: a playbook for coding agents"]);
    // A tag none of them has is no longer offered.
    expect(screen.queryByRole("button", { name: /^publishing/ })).toBeNull();
    expect(screen.getByTestId("where")).toHaveTextContent("?tag=mdx&tag=translation");
    await user.click(screen.getByRole("button", { name: "Clear all" }));
    expect(screen.getByText("The page itself")).toBeInTheDocument();
    expect(screen.getByTestId("where")).toBeEmptyDOMElement();
  });

  it("is read off its address: words, tags, a topic and the order", async () => {
    const user = userEvent.setup();
    draw("/blog?tag=mdx&topic=writing-an-article&sort=title");
    expect(found()).toEqual(["Components gallery", "The author guide", "Using the MDX editor"]);
    await user.click(screen.getByRole("combobox", { name: /Sort by/ }));
    await user.click(await screen.findByRole("option", { name: "Newest" }));
    expect(found()).toEqual(["Components gallery", "Using the MDX editor", "The author guide"]);
    await user.click(screen.getByRole("combobox", { name: /Topic/ }));
    await user.click(await screen.findByRole("option", { name: "Any topic" }));
    expect(found()).toHaveLength(4);
  });

  it("says so when nothing matches, and searches a folder's own articles on its page", async () => {
    const { unmount } = draw("/blog?q=zebra");
    expect(screen.getByRole("status")).toHaveTextContent("No article matches the search");
    unmount();
    draw("/blog/running-the-site?tag=translation", "running-the-site");
    expect(found()).toHaveLength(2);
    expect(screen.queryByRole("combobox", { name: /Topic/ })).toBeNull();
  });
});

describe("the search from any page", () => {
  const input = () => screen.findByRole("combobox", { name: "Search the articles" });

  it("opens by Ctrl+K, moves by the arrows and opens an article at its section", async () => {
    Element.prototype.scrollIntoView = vi.fn();
    const user = userEvent.setup();
    const { router } = renderApp("/settings/appearance");
    await user.keyboard("{Control>}k{/Control}");
    await user.type(await input(), "old addresses");
    const dialog = screen.getByRole("dialog", { name: "Search" });
    await waitFor(() => expect(within(dialog).getAllByRole("option")[0]).toHaveTextContent("The author guide"));
    const options = within(dialog).getAllByRole("option");
    expect(options[0]).toHaveAttribute("aria-selected", "true");
    expect(await input()).toHaveAttribute("aria-activedescendant", options[0].id);
    await expectNoAxeViolations(dialog);
    await user.keyboard("{ArrowDown}");
    expect(options[1]).toHaveAttribute("aria-selected", "true");
    await user.keyboard("{ArrowUp}{Enter}");
    await waitFor(() => expect(router.state.location).toMatchObject({ pathname: GUIDE, hash: "#8-drafts-and-old-addresses" }));
    const heading = await screen.findByRole("heading", { level: 2, name: "8. Drafts and old addresses" });
    await waitFor(() => expect(heading).toHaveFocus());
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });

  it("opens from the header, finds a series by its name, and leads to all the results", async () => {
    const user = userEvent.setup();
    const { router } = renderApp("/settings/appearance");
    await user.click(screen.getByTestId("layout-search"));
    await user.type(await input(), "first article");
    const dialog = screen.getByRole("dialog", { name: "Search" });
    const series = await within(dialog).findByRole("group", { name: "Series" });
    expect(within(series).getByRole("option")).toHaveAttribute("href", "/blog/series/your-first-article");
    await user.click(within(dialog).getByTestId("site-search-all"));
    await waitFor(() => expect(router.state.location).toMatchObject({ pathname: "/blog", search: "?q=first+article" }));
  });
});
