import { describe, expect, it } from "vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import FolderRoundedIcon from "@mui/icons-material/FolderRounded";
import { Link, MemoryRouter } from "react-router";

import i18n from "../../i18n";
import AppThemeWithLang from "../../theme/AppThemeWithLang";
import { expectNoAxeViolations } from "../../test/axe";
import SideBar from "./Sidebar";
import { scopedNavTree, type NavTreeNode } from "./navTree";

const renderAt = (path: string, tree?: NavTreeNode[], extra?: React.ReactNode, expandAll = false) =>
  render(
    <AppThemeWithLang>
      <MemoryRouter initialEntries={[path]}>
        <SideBar tree={tree} expandAll={expandAll} />
        {extra}
      </MemoryRouter>
    </AppThemeWithLang>,
  );

const nav = () => screen.getByRole("navigation", { name: "Main navigation" });
const folder = (name: string) => within(nav()).getByRole("button", { name });
const link = (name: string) => within(nav()).queryByRole("link", { name });

describe("the shipped sidebar", () => {
  it("shows the top level: the Blog (a page of its own) and the Development folder", () => {
    renderAt("/");
    expect(link("Blog")).toHaveAttribute("href", "/blog");
    expect(folder("Open Blog")).toHaveAttribute("aria-expanded", "false");
    expect(folder("Development")).toHaveAttribute("aria-expanded", "false");
    expect(link("Design system")).toBeNull();
  });

  it("opens the chain to the route's screen and marks it the current page", () => {
    renderAt("/dev/design");
    expect(folder("Development")).toHaveAttribute("aria-expanded", "true");
    expect(link("Design system")).toHaveAttribute("aria-current", "page");
    expect(folder("Open Blog")).toHaveAttribute("aria-expanded", "false");
  });

  it("opens one folder at a time, and a second click shuts it", async () => {
    const user = userEvent.setup();
    renderAt("/");
    await user.click(folder("Open Blog"));
    expect(folder("Close Blog")).toHaveAttribute("aria-expanded", "true");
    await user.click(folder("Development"));
    expect(folder("Development")).toHaveAttribute("aria-expanded", "true");
    expect(folder("Open Blog")).toHaveAttribute("aria-expanded", "false");
    await user.click(folder("Development"));
    expect(folder("Development")).toHaveAttribute("aria-expanded", "false");
  });

  it("follows a navigation to a screen under another folder", async () => {
    const user = userEvent.setup();
    renderAt("/blog/getting-started/first-steps", undefined, <Link to="/dev/design">go to the gallery</Link>);
    expect(folder("Close Blog")).toHaveAttribute("aria-expanded", "true");
    await user.click(screen.getByRole("link", { name: "go to the gallery" }));
    expect(folder("Development")).toHaveAttribute("aria-expanded", "true");
    expect(folder("Open Blog")).toHaveAttribute("aria-expanded", "false");
  });

  it("has no WCAG A / AA violations, folders open", async () => {
    renderAt("/blog/getting-started/first-steps");
    await expectNoAxeViolations(nav());
  });
});

describe("the Blog in the sidebar", () => {
  it("is a folder that is a page of its own: its name a link, its chevron a toggle named with it", async () => {
    const user = userEvent.setup();
    renderAt("/blog");
    expect(link("Blog")).toHaveAttribute("aria-current", "page");
    // Being on its page opens it: its sub-folders show, each a page of its own too.
    expect(folder("Close Blog")).toHaveAttribute("aria-expanded", "true");
    expect(link("About the site")).toHaveAttribute("href", "/blog/getting-started");
    expect(link("First steps")).toBeNull();
    await user.click(folder("Open About the site"));
    expect(link("First steps")).toHaveAttribute("href", "/blog/getting-started/first-steps");
    await user.click(folder("Close Blog"));
    expect(folder("Open Blog")).toHaveAttribute("aria-expanded", "false");
    expect(link("Blog")).toHaveAttribute("aria-current", "page");
  });

  it("opens the chain at the address a static host serves, ending in a slash", () => {
    renderAt("/blog/getting-started/first-steps/");
    expect(folder("Close About the site")).toHaveAttribute("aria-expanded", "true");
    expect(link("First steps")).toHaveAttribute("aria-current", "page");
  });

  it("opens the chain to an article, and marks a draft", () => {
    renderAt("/blog/writing-an-article/a-draft");
    expect(link("A draft Draft")).toHaveAttribute("aria-current", "page");
    expect(screen.getByTestId("nav-draft-/blog/writing-an-article/a-draft")).toHaveTextContent("Draft");
  });

  it("names folders and articles in Hebrew under Hebrew, and marks an English-only title as English", async () => {
    await i18n.changeLanguage("he");
    renderAt("/blog/writing-an-article/a-draft");
    const nav = () => screen.getByRole("navigation", { name: "ניווט ראשי" });
    expect(within(nav()).getByRole("link", { name: "בלוג" })).toHaveAttribute("href", "/blog");
    expect(within(nav()).getByRole("link", { name: "כתיבה" })).toHaveAttribute("href", "/blog/writing-an-article");
    expect(within(nav()).getByRole("link", { name: "המדריך לכותבים" })).toBeInTheDocument();
    const draft = within(nav()).getByRole("link", { name: /A draft/ });
    expect(within(draft).getByText("A draft")).toHaveAttribute("lang", "en");
    expect(within(draft).getByText("A draft")).toHaveAttribute("dir", "ltr");
    await expectNoAxeViolations(nav());
  });
});

describe("the docs' sidebar", () => {
  const scoped = (path: string) => renderAt(path, scopedNavTree("blog"));

  it("keeps the kinds apart: all articles first, then the topics and the series, each a list under its name", async () => {
    scoped("/blog");
    expect(link("All articles")).toHaveAttribute("aria-current", "page");
    const topics = within(nav()).getByRole("list", { name: "Topics" });
    expect(within(topics).getAllByRole("link").map((row) => row.textContent)).toEqual(["About the site", "Writing", "Running the site"]);
    const series = within(nav()).getByRole("list", { name: "Series" });
    expect(within(series).getAllByRole("link").map((row) => row.textContent)).toEqual(["Write your first article4 parts, in order"]);
    expect(within(nav()).queryByRole("link", { name: "Tags" })).toBeNull();
    await expectNoAxeViolations(nav());
  });

  it("marks the series while one of its parts is read — the article alone is the current page", () => {
    scoped("/blog/writing-an-article/guide");
    const series = () => within(within(nav()).getByRole("list", { name: "Series" })).getByRole("link");
    expect(within(series()).getByText("Write your first article")).toHaveStyle({ fontWeight: 700 });
    expect(series()).not.toHaveAttribute("aria-current");
    expect(link("The author guide")).toHaveAttribute("aria-current", "page");
    cleanup();
    scoped("/blog/writing-an-article/mdx-editor");
    expect(within(series()).getByText("Write your first article")).toHaveStyle({ fontWeight: 500 });
  });
});

describe("a deeper tree", () => {
  const icon = FolderRoundedIcon;
  const tree: NavTreeNode[] = [
    {
      kind: "folder",
      id: "top",
      labelKey: "nav.folders.blog",
      icon,
      children: [
        {
          kind: "folder",
          id: "inner",
          labelKey: "nav.folders.development",
          icon,
          children: [{ kind: "screen", id: "/deep", labelKey: "nav.designSystem", icon, to: "/deep" }],
        },
      ],
    },
  ];

  it("opens every folder above a nested screen, and nests each level's rows as a list in its item", () => {
    renderAt("/deep", tree);
    expect(folder("Blog")).toHaveAttribute("aria-expanded", "true");
    expect(folder("Development")).toHaveAttribute("aria-expanded", "true");
    const row = link("Design system")!;
    expect(row).toHaveAttribute("aria-current", "page");
    // ul > li > ul > li > ul > li > a
    expect(row.closest("li")?.parentElement?.closest("li")?.parentElement?.closest("li")).not.toBeNull();
  });

  it("closes a folder's descendants with it", async () => {
    const user = userEvent.setup();
    renderAt("/deep", tree);
    await user.click(folder("Blog"));
    expect(folder("Blog")).toHaveAttribute("aria-expanded", "false");
    await user.click(folder("Blog"));
    expect(folder("Development")).toHaveAttribute("aria-expanded", "false");
  });

  it("with expandAll, opens every folder and toggles each on its own", async () => {
    const user = userEvent.setup();
    renderAt("/nowhere", tree, undefined, true);
    expect(folder("Blog")).toHaveAttribute("aria-expanded", "true");
    expect(folder("Development")).toHaveAttribute("aria-expanded", "true");
    expect(link("Design system")).toHaveAttribute("href", "/deep");
    await user.click(folder("Development"));
    expect(folder("Development")).toHaveAttribute("aria-expanded", "false");
    expect(folder("Blog")).toHaveAttribute("aria-expanded", "true");
  });
});
