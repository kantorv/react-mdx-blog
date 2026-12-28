import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { evaluate } from "@mdx-js/mdx";
import * as runtime from "react/jsx-runtime";
import remarkGfm from "remark-gfm";

import i18n from "../../i18n";
import AppThemeWithLang from "../../theme/AppThemeWithLang";
import { expectNoAxeViolations } from "../../test/axe";
import { renderApp } from "../../test/renderApp";
import BlogArticle from "./BlogArticle";
import BlogIndex from "./BlogIndex";
import BlogPage from "./BlogPage";
import { VIEW_KEY } from "./blogView";
import { blogFolderContents, type BlogSeries } from "./articles";
import { Callout, RecentArticles } from "./embeds";
import { mdxComponents, MDX_EMBEDS } from "./mdxComponents";
import { SeriesList } from "./SeriesList";
import { seriesPartsOf } from "./seriesParts";
import { SeriesPath } from "./SeriesPath";

/* The Blog's screens over its shipped articles (`articles/`): the index as a list and as cards, an article and its sections, the one route. */

vi.mock("mermaid", () => ({
  default: {
    initialize: vi.fn(),
    parse: vi.fn(async () => ({ diagramType: "flowchart-v2" })),
    render: vi.fn(async () => ({ svg: '<svg data-drawn="yes"></svg>' })),
  },
}));

const renderAt = (path: string, which: "index" | "article") =>
  render(
    <AppThemeWithLang>
      <MemoryRouter initialEntries={[path]}>{which === "index" ? <BlogIndex /> : <BlogArticle />}</MemoryRouter>
    </AppThemeWithLang>,
  );

const GUIDE = "/blog/writing-an-article/guide";
const AGENT_GUIDE = "/blog/running-the-site/agent-guide";
const DRAFT = "/blog/writing-an-article/a-draft";
const TOUR = "/blog/getting-started/the-blog-and-its-tools";
const EDITOR_GUIDE = "/blog/writing-an-article/mdx-editor";
const DIAGRAMS = "/blog/writing-an-article/diagrams";
const COMPONENTS = "/blog/writing-an-article/components";
const LANGUAGES = "/blog/running-the-site/languages";
const FIRST_STEPS = "/blog/getting-started/first-steps";

beforeEach(async () => {
  await i18n.changeLanguage("en");
});

describe("the Blog's index", () => {
  it("says how much there is, then the series to start with as a path, then the topics, a row of articles each", async () => {
    const { container } = renderAt("/blog", "index");
    expect(screen.getByRole("heading", { level: 1, name: "All articles" })).toBeInTheDocument();
    expect(screen.getByText(/9 articles · How this site works/)).toBeInTheDocument();
    const path = screen.getByTestId("blog-start-series");
    expect(path).toHaveTextContent("Series · 4 parts, in order");
    expect(within(path).getAllByRole("listitem").map((part) => within(part).getByRole("link").getAttribute("href"))).toEqual([FIRST_STEPS, GUIDE, COMPONENTS, DIAGRAMS]);
    expect(within(path).getByRole("link", { name: "Start with part 1" })).toHaveAttribute("href", FIRST_STEPS);
    const cardsOf = (topic: string) => within(screen.getByTestId(`blog-topic-${topic}-articles`)).getAllByRole("link").map((card) => card.getAttribute("href"));
    expect(cardsOf("getting-started")).toEqual([FIRST_STEPS, TOUR]);
    // A row of a topic's articles, then the way to the rest — five here, with the draft.
    expect(cardsOf("writing-an-article")).toEqual([GUIDE, COMPONENTS, DIAGRAMS, EDITOR_GUIDE]);
    expect(screen.getByRole("link", { name: "All 5 articles in Writing" })).toHaveAttribute("href", "/blog/writing-an-article");
    expect(screen.getByText(/The first of each are here/)).toBeInTheDocument();
    expect(cardsOf("running-the-site")).toEqual([LANGUAGES, AGENT_GUIDE]);
    expect(screen.getByRole("link", { name: "Writing" })).toHaveAttribute("href", "/blog/writing-an-article");
    // A card names its series, and only a card in one does.
    expect(screen.getByTestId("blog-topic-writing-an-article-articles-writing-an-article/guide")).toHaveTextContent("Part 2 of 4 · Write your first article");
    expect(screen.getByTestId("blog-topic-writing-an-article-articles-writing-an-article/mdx-editor")).not.toHaveTextContent("Part");
    await expectNoAxeViolations(container);
  });

  it("searches: what it finds instead of the series and the topics, until it is cleared", async () => {
    const user = userEvent.setup();
    renderAt("/blog", "index");
    await user.type(screen.getByRole("searchbox", { name: "Search the articles" }), "diagram");
    const found = await screen.findByTestId("blog-found");
    await waitFor(() => expect(within(found).getByRole("status")).toHaveTextContent("1 article found"));
    expect(within(found).getByRole("link")).toHaveAttribute("href", DIAGRAMS);
    expect(screen.queryByTestId("blog-start-series")).toBeNull();
    await user.type(screen.getByRole("searchbox", { name: "Search the articles" }), " no such words");
    await waitFor(() => expect(within(screen.getByTestId("blog-found")).getByRole("status")).toHaveTextContent("No article matches the search"));
    await user.clear(screen.getByRole("searchbox", { name: "Search the articles" }));
    expect(await screen.findByTestId("blog-start-series")).toBeInTheDocument();
  });

  it("opens a folder: the trail back and its articles, the draft marked", () => {
    renderAt("/blog/writing-an-article?view=cards", "index");
    expect(screen.getByRole("heading", { level: 1, name: "Writing" })).toBeInTheDocument();
    expect(within(screen.getByTestId("blog-index-crumbs")).getByRole("link", { name: "All articles" })).toHaveAttribute("href", "/blog");
    const cards = within(screen.getByTestId("blog-articles")).getAllByRole("link");
    expect(cards.map((c) => c.getAttribute("href"))).toEqual([GUIDE, COMPONENTS, DIAGRAMS, EDITOR_GUIDE, DRAFT]);
    expect(screen.getByTestId(`blog-draft-${DRAFT.slice("/blog/".length)}`)).toHaveTextContent("Draft");
  });

  it("draws each article as a blog's card: its own picture (or the band), its summary, date and tags, named by its title", async () => {
    const { container } = renderAt("/blog/getting-started?view=cards", "index");
    const card = screen.getByTestId("blog-articles-getting-started/first-steps");
    expect(within(card).getByRole("link", { name: "First steps" })).toHaveAttribute("href", FIRST_STEPS);
    expect(within(card).getByRole("img", { name: /A sketch of the app's window/ }).getAttribute("src")).toMatch(/cover/);
    expect(within(card).getByRole("heading", { level: 3, name: "First steps" })).toBeInTheDocument();
    for (const words of ["The screen in one picture", "Nov 28, 2026", "start", "shell"]) expect(card).toHaveTextContent(words);
    // One folder's cards need no folder name over their titles.
    expect(within(card).queryByText("About the site")).toBeNull();
    await expectNoAxeViolations(container);
  });

  it("gives every published article a picture, and one without an `image` the tinted band", () => {
    renderAt("/blog/writing-an-article?view=cards", "index");
    for (const path of [GUIDE, COMPONENTS, DIAGRAMS, EDITOR_GUIDE]) {
      expect(within(screen.getByTestId(`blog-articles-${path.slice("/blog/".length)}`)).getByRole("img").getAttribute("alt"), path).not.toBe("");
    }
    const plain = screen.getByTestId("blog-articles-writing-an-article/a-draft");
    expect(within(plain).getByTestId("blog-articles-writing-an-article/a-draft-band")).toBeInTheDocument();
    expect(within(plain).queryByRole("img")).toBeNull();
  });

  it("links its language's RSS feed where the site's address is known, and only on the Blog's own page", async () => {
    const { unmount } = renderAt("/blog", "index");
    expect(screen.queryByTestId("blog-feed")).toBeNull();
    unmount();
    vi.stubEnv("VITE_SITE_URL", "https://example.org");
    await i18n.changeLanguage("he");
    const blog = renderAt("/blog", "index");
    expect(screen.getByRole("link", { name: "פיד RSS" })).toHaveAttribute("href", "/he/rss.xml");
    blog.unmount();
    renderAt("/blog/getting-started", "index");
    expect(screen.queryByTestId("blog-feed")).toBeNull();
    vi.unstubAllEnvs();
  });

  it("names each card's folder over its title when the cards come from several folders (RecentArticles)", () => {
    render(
      <AppThemeWithLang>
        <MemoryRouter>
          <RecentArticles count={20} />
        </MemoryRouter>
      </AppThemeWithLang>,
    );
    const grid = screen.getByTestId("blog-recent-articles");
    expect(within(grid).getByTestId("blog-recent-articles-getting-started/first-steps")).toHaveTextContent("About the site");
    expect(within(grid).getByTestId("blog-recent-articles-writing-an-article/guide")).toHaveTextContent("Writing");
  });

  it("is in Hebrew under Hebrew", async () => {
    await i18n.changeLanguage("he");
    renderAt("/blog", "index");
    expect(screen.getByRole("heading", { level: 1, name: "כל המאמרים" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "כתיבה" })).toHaveAttribute("href", "/blog/writing-an-article");
    expect(screen.getByRole("link", { name: "להתחיל בחלק 1" })).toHaveAttribute("href", FIRST_STEPS);
  });
});

describe("the Blog's list", () => {
  const table = () => screen.getByRole("table", { name: "Every folder and article" });
  const links = () => within(table()).getAllByRole("link").map((a) => a.getAttribute("href"));

  it("as a list: every folder and article under the page, folders open, each name a link", async () => {
    const { container } = renderAt("/blog?view=list", "index");
    expect(screen.queryByTestId("blog-topic-writing-an-article")).not.toBeInTheDocument();
    expect(within(table()).getByRole("button", { name: "Collapse Writing" })).toHaveAttribute("aria-expanded", "true");
    expect(within(table()).getByRole("link", { name: "Open Writing" })).toHaveAttribute("href", "/blog/writing-an-article");
    expect(links()).toEqual(expect.arrayContaining([GUIDE, FIRST_STEPS, "/blog/getting-started"]));
    await expectNoAxeViolations(container);
  });

  it("closes and opens a folder by its arrow or its row, and all of them at once", async () => {
    const user = userEvent.setup();
    renderAt("/blog?view=list", "index");
    await user.click(within(table()).getByRole("button", { name: "Collapse Writing" }));
    expect(links()).not.toContain(GUIDE);
    // a click on the folder's row, off its name's link
    await user.click(within(table()).getByRole("link", { name: "Open Writing" }).closest("tr")!.querySelectorAll("td")[2]);
    expect(links()).toContain(GUIDE);
    await user.click(screen.getByRole("button", { name: "Collapse all" }));
    expect(links()).not.toContain(GUIDE);
    await user.click(screen.getByRole("button", { name: "Expand all" }));
    expect(links()).toContain(GUIDE);
  });

  it("searches, opening the folders it finds in", async () => {
    const user = userEvent.setup();
    renderAt("/blog?view=list", "index");
    await user.click(screen.getByRole("button", { name: "Collapse all" }));
    await user.type(screen.getByRole("searchbox", { name: "Search the articles" }), "frontmatter");
    await waitFor(() => expect(links()).toContain(GUIDE));
    expect(links()).not.toContain(FIRST_STEPS);
    expect(screen.getByRole("button", { name: "Collapse all" })).toBeDisabled();
    await user.clear(screen.getByRole("searchbox", { name: "Search the articles" }));
    await user.type(screen.getByRole("searchbox", { name: "Search the articles" }), "no such words");
    expect(await within(table()).findByText("No article matches the search")).toBeInTheDocument();
  });

  it("lists only what is under a folder's page", () => {
    renderAt("/blog/getting-started?view=list", "index");
    expect([...links()].sort()).toEqual([FIRST_STEPS, TOUR]);
  });

  it("switches to the cards and remembers it", async () => {
    const user = userEvent.setup();
    const { unmount } = renderAt("/blog?view=list", "index");
    await user.click(screen.getByRole("button", { name: "Cards" }));
    expect(screen.getByTestId("blog-topic-writing-an-article")).toBeInTheDocument();
    expect(VIEW_KEY).toBe("app.blog.view");
    expect(localStorage.getItem(VIEW_KEY)).toBe("cards");
    unmount();
    renderAt("/blog", "index");
    expect(screen.getByTestId("blog-topic-writing-an-article")).toBeInTheDocument();
    expect(screen.queryByRole("table")).not.toBeInTheDocument();
  });
});

describe("a Blog article", () => {
  it("is its title as h1 and its dates, then its document — prose, tables, code, inline code and an embed", async () => {
    const { container } = renderAt(GUIDE, "article");
    expect(screen.getByRole("heading", { level: 1, name: "The author guide" })).toBeInTheDocument();
    expect(screen.getByTestId("article-dates")).toHaveTextContent("Published Nov 28, 2026");
    // Its tags, each a link to its own page.
    const tags = within(screen.getByRole("list", { name: "Tags" })).getAllByRole("link");
    expect(tags.map((tag) => [tag.textContent, tag.getAttribute("href")])).toEqual(["blog", "mdx", "guide"].map((tag) => [`#${tag}`, `/blog/tags/${tag}`]));
    expect(await screen.findByRole("heading", { level: 2, name: "2. The frontmatter" })).toBeInTheDocument();
    expect(screen.getAllByRole("table").length).toBeGreaterThanOrEqual(2);
    expect(container.querySelector("pre")).toHaveTextContent("title: My topic");
    expect(screen.getAllByText("src/views/blog/mdxComponents.tsx")[0].tagName).toBe("CODE");
    // `<NavCards folder="getting-started" />`, live.
    expect(within(screen.getByTestId("blog-nav-cards")).getByRole("link", { name: /First steps/ })).toHaveAttribute("href", FIRST_STEPS);
    await expectNoAxeViolations(container);
  });

  it("embeds an image beside it, named, with its caption", async () => {
    renderAt(GUIDE, "article");
    const picture = await screen.findByRole("img", { name: /A small sketch of the app's window/ });
    expect(picture.getAttribute("src")).toMatch(/sample-image.*\.png/);
    expect(screen.getByTestId("article-image-caption")).toHaveTextContent("An image beside the article");
  });

  it("opens with its own cover, once, and draws a mermaid fence as a diagram", async () => {
    const { container } = renderAt(FIRST_STEPS, "article");
    expect(screen.getByRole("heading", { level: 1, name: "First steps" })).toBeInTheDocument();
    expect(screen.getByTestId("article-cover")).toHaveAttribute("alt", expect.stringMatching(/^A sketch of the app's window/));
    await waitFor(() => expect(screen.getByTestId("article-diagram")).toHaveAttribute("data-state", "rendered"));
    expect(container.querySelectorAll("img[src*=cover]")).toHaveLength(1);
    expect(screen.getByRole("img", { name: "How an article becomes a page" })).toBeInTheDocument();
    // A link into the app, written from the root, goes through the router.
    expect(screen.getByRole("link", { name: "Writing an article" })).toHaveAttribute("href", GUIDE);
    await expectNoAxeViolations(container);
  });

  it("has no cover without an image of its own, though its folder has one", () => {
    renderAt(DRAFT, "article");
    expect(screen.queryByTestId("article-cover")).toBeNull();
  });

  it("ends with the articles before and after it in its folder", () => {
    renderAt(EDITOR_GUIDE, "article");
    const nav = screen.getByRole("navigation", { name: "More in Writing" });
    expect(within(nav).getByRole("link", { name: /Drawing diagrams.*Previous article/ })).toHaveAttribute("href", DIAGRAMS);
    expect(within(nav).getByRole("link", { name: /A draft.*Next article/ })).toHaveAttribute("href", DRAFT);
  });

  it("shows its sections in a drawer, h3s nested under their h2", async () => {
    Element.prototype.scrollIntoView = vi.fn();
    const user = userEvent.setup();
    renderAt(GUIDE, "article");
    const drawer = await screen.findByTestId("blog-article-sections");
    expect(await screen.findByTestId("blog-sections-toggle")).toHaveAttribute("aria-expanded", "true");
    expect(await within(drawer).findByRole("button", { name: "6. Images" })).toBeInTheDocument();
    // The heading got an anchor id, and picking the row scrolls to it.
    await user.click(within(drawer).getByRole("button", { name: "6. Images" }));
    expect(screen.getByRole("heading", { level: 2, name: "6. Images" }).id).toBe("6-images");
    expect(Element.prototype.scrollIntoView).toHaveBeenCalled();
    // The toggle closes and reopens it.
    await user.click(screen.getByTestId("blog-sections-toggle"));
    expect(screen.getByTestId("blog-sections-toggle")).toHaveAttribute("aria-expanded", "false");
    await user.click(screen.getByTestId("blog-sections-toggle"));
    expect(screen.getByTestId("blog-sections-toggle")).toHaveAttribute("aria-expanded", "true");
  });

  it("lists its folder's articles under the sections, in the sidebar's order, itself marked", async () => {
    renderAt(DRAFT, "article");
    const drawer = await screen.findByTestId("blog-article-sections");
    const nav = await within(drawer).findByRole("navigation", { name: "Writing" });
    const expected = blogFolderContents("writing-an-article").articles.map((article) => article.title.en);
    expect(within(nav).getAllByRole("link").map((link) => link.textContent)).toEqual(expected);
    expect(within(nav).getByRole("link", { name: "A draft" })).toHaveAttribute("aria-current", "page");
    expect(within(nav).getByRole("link", { name: "Drawing diagrams" })).toHaveAttribute("href", DIAGRAMS);
    expect(within(nav).getByRole("link", { name: "Drawing diagrams" })).not.toHaveAttribute("aria-current");
    await expectNoAxeViolations(drawer);
  });

  it("names the folder and its articles in Hebrew under Hebrew", async () => {
    await i18n.changeLanguage("he");
    renderAt(TOUR, "article");
    const nav = await screen.findByRole("navigation", { name: "על האתר" });
    expect(within(nav).getByRole("link", { name: "הבלוג והכלים שלו" })).toHaveAttribute("aria-current", "page");
    expect(within(nav).getByRole("link", { name: "צעדים ראשונים" })).toHaveAttribute("href", FIRST_STEPS);
  });

  it("is in Hebrew where it is written in Hebrew", async () => {
    await i18n.changeLanguage("he");
    renderAt(FIRST_STEPS, "article");
    expect(screen.getByRole("heading", { level: 1, name: "צעדים ראשונים" })).toBeInTheDocument();
    expect(await screen.findByRole("heading", { level: 2, name: "המעטפת" })).toBeInTheDocument();
    expect(screen.queryByTestId("article-fallback")).not.toBeInTheDocument();
  });

  it("shows an English-only article under Hebrew left to right, marked as English — title and body", async () => {
    await i18n.changeLanguage("he");
    renderAt(DRAFT, "article");
    const heading = screen.getByRole("heading", { level: 1, name: "A draft" });
    expect(heading.querySelector("[lang='en'][dir='ltr']")).not.toBeNull();
    expect(screen.getByTestId("article-draft")).toHaveTextContent("טיוטה");
    const english = await screen.findByText(/This page is unfinished on purpose/);
    expect(english.closest("[lang='en']")).not.toBeNull();
    expect(english.closest("[dir='ltr']")).not.toBeNull();
  });

  it("says so for an address that names no article, with no sections drawer", () => {
    renderAt("/blog/writing-an-article/nowhere", "article");
    expect(screen.getByTestId("blog-article-missing")).toHaveTextContent("There is no article at this address.");
    expect(screen.queryByTestId("blog-sections-toggle")).not.toBeInTheDocument();
  });
});

describe("a series", () => {
  const SERIES = "/blog/series/your-first-article";
  const renderPage = (path: string) =>
    render(
      <AppThemeWithLang>
        <MemoryRouter initialEntries={[path]}>
          <BlogPage />
        </MemoryRouter>
      </AppThemeWithLang>,
    );
  const hrefs = (inside: HTMLElement) => within(inside).getAllByRole("link").map((link) => link.getAttribute("href"));

  it("is on each article of it: the part under the title, the parts in the panel, the ones before and after at the end", async () => {
    const { container } = renderPage(GUIDE);
    const line = screen.getByTestId("article-series");
    expect(line).toHaveTextContent("Part 2 of 4 in the series Write your first article");
    expect(within(line).getByRole("link", { name: "Write your first article" })).toHaveAttribute("href", SERIES);
    const panel = await screen.findByRole("navigation", { name: "Series: Write your first article" });
    expect(hrefs(panel)).toEqual([FIRST_STEPS, GUIDE, COMPONENTS, DIAGRAMS]);
    expect(within(panel).getByRole("link", { name: "2. The author guide" })).toHaveAttribute("aria-current", "page");
    const onward = screen.getByRole("navigation", { name: "Continue the series" });
    expect(hrefs(onward)).toEqual([FIRST_STEPS, COMPONENTS]);
    expect(within(onward).getByRole("link", { name: /First steps.*Part 1/ })).toBeInTheDocument();
    expect(within(onward).getByRole("link", { name: /Components gallery.*Part 3/ })).toBeInTheDocument();
    await expectNoAxeViolations(container);
  });

  it("starts with no previous part and ends with no next one", () => {
    const { unmount } = renderPage(FIRST_STEPS);
    expect(hrefs(screen.getByTestId("article-nav"))).toEqual([GUIDE]);
    unmount();
    renderPage(DIAGRAMS);
    expect(hrefs(screen.getByTestId("article-nav"))).toEqual([COMPONENTS]);
  });

  it("is not on an article in none", () => {
    renderPage(DRAFT);
    expect(screen.queryByTestId("article-series")).toBeNull();
    expect(screen.queryByRole("navigation", { name: /^Series|^Continue/ })).toBeNull();
  });

  it("has a page: the trail, its cover, its introduction and its articles in order, each with its own cover", async () => {
    const { container } = renderPage(`${SERIES}?view=list`);
    expect(screen.getByRole("heading", { level: 1, name: "Write your first article" })).toBeInTheDocument();
    expect(hrefs(screen.getByTestId("blog-series-crumbs"))).toEqual(["/blog", "/blog/series"]);
    expect(await screen.findByText(/These four articles take you/)).toBeInTheDocument();
    const parts = screen.getByTestId("blog-series-parts");
    expect(parts.tagName).toBe("OL");
    expect(hrefs(parts)).toEqual([FIRST_STEPS, GUIDE, COMPONENTS, DIAGRAMS]);
    expect(within(parts).getAllByRole("img")).toHaveLength(4);
    expect(within(parts).getAllByRole("listitem").map((part) => /Part \d/.exec(part.textContent ?? "")?.[0])).toEqual(["Part 1", "Part 2", "Part 3", "Part 4"]);
    expect(screen.getByTestId("blog-series-cover")).toHaveAttribute("alt", expect.stringMatching(/^Four pages in a row/));
    await expectNoAxeViolations(container);
  });

  it("switches between the list and the cards, the choice shared with the Blog's other pages", async () => {
    const user = userEvent.setup();
    const { container, unmount } = renderPage(`${SERIES}?view=list`);
    await user.click(screen.getByRole("button", { name: "Cards" }));
    const parts = screen.getByTestId("blog-series-parts");
    expect(parts).toHaveAttribute("data-size", "comfortable");
    expect(hrefs(parts)).toEqual([FIRST_STEPS, GUIDE, COMPONENTS, DIAGRAMS]);
    expect(within(parts).getAllByRole("img")).toHaveLength(4);
    expect(within(parts).getByTestId("blog-series-parts-writing-an-article/guide")).toHaveTextContent("Part 2");
    await expectNoAxeViolations(container);
    expect(localStorage.getItem(VIEW_KEY)).toBe("cards");
    unmount();
    renderPage("/blog/series");
    expect(screen.getByTestId("blog-series-cards")).toHaveAttribute("data-size", "comfortable");
    await user.click(screen.getByRole("button", { name: "List" }));
    expect(screen.getByTestId("blog-series-cards").tagName).toBe("UL");
  });

  it("is a card on the page of them all, in Hebrew under Hebrew", async () => {
    await i18n.changeLanguage("he");
    const { container } = renderPage("/blog/series");
    expect(screen.getByRole("heading", { level: 1, name: "סדרות" })).toBeInTheDocument();
    const card = screen.getByTestId("blog-series-cards-series/your-first-article");
    expect(within(card).getByRole("link", { name: "כותבים מאמר ראשון" })).toHaveAttribute("href", SERIES);
    // Its own cover, named in the reader's language.
    expect(within(card).getByRole("img", { name: /^ארבעה עמודים/ }).getAttribute("src")).toMatch(/your-first-article.*\.png/);
    expect(card).toHaveTextContent("4 מאמרים");
    expect(within(screen.getByTestId("blog-series-cards")).getAllByRole("link").map((link) => link.getAttribute("href"))).toEqual([SERIES]);
    await expectNoAxeViolations(container);
  });
});

describe("a long series", () => {
  const long = (parts: number): BlogSeries => ({
    path: "series/long",
    title: { en: "Long" },
    summary: { en: "S" },
    articles: Array.from({ length: parts }, (_, at) => ({ path: `x/part-${at + 1}`, title: { en: `Part number ${at + 1}` }, summary: { en: "S" }, draft: false, languages: ["en"] })),
  });
  const draw = (series: BlogSeries) =>
    render(
      <AppThemeWithLang>
        <MemoryRouter>
          <SeriesPath series={series} testId="path" />
        </MemoryRouter>
      </AppThemeWithLang>,
    );
  const steps = () => within(screen.getByRole("list")).getAllByRole("link").map((link) => link.textContent);

  it("is a path of its first parts, then one step to them all; one of five is whole", async () => {
    const { container, unmount } = draw(long(24));
    expect(steps()).toEqual(["Part number 1", "Part number 2", "Part number 3", "Part number 4", "All 24 parts"]);
    expect(screen.getByRole("link", { name: "All 24 parts" })).toHaveAttribute("href", "/blog/series/long");
    expect(screen.getByText("+20")).toBeInTheDocument();
    await expectNoAxeViolations(container);
    unmount();
    draw(long(5));
    expect(steps()).toHaveLength(5);
  });

  it("lists beside an article the parts around it, numbered as they are, then the way to all", () => {
    const panel = (index: number, parts = 24) => seriesPartsOf({ series: long(parts), index, language: "en" }, "Series:", "All 24 parts").items;
    expect(panel(8).map((item) => item.id)).toEqual(["x-part-7", "x-part-8", "x-part-9", "x-part-10", "x-part-11", "all"]);
    expect(panel(8).filter((item) => "current" in item && item.current).map((item) => item.id)).toEqual(["x-part-9"]);
    expect(panel(0, 7)).toHaveLength(7);
  });

  it("is named with the others by name and length, not drawn as an article's card", async () => {
    const { container } = render(
      <AppThemeWithLang>
        <MemoryRouter>
          <SeriesList series={[long(12)]} testId="more" />
        </MemoryRouter>
      </AppThemeWithLang>,
    );
    expect(screen.getByTestId("more")).toHaveTextContent("Long12 parts, in orderS");
    expect(within(screen.getByTestId("more")).getByRole("link", { name: "Long" })).toHaveAttribute("href", "/blog/series/long");
    expect(screen.queryByRole("img")).toBeNull();
    await expectNoAxeViolations(container);
  });
});

describe("the Blog's tags", () => {
  const renderPage = (path: string) =>
    render(
      <AppThemeWithLang>
        <MemoryRouter initialEntries={[path]}>
          <BlogPage />
        </MemoryRouter>
      </AppThemeWithLang>,
    );

  it("have a page each: its articles as a list or cards, with their covers", async () => {
    const user = userEvent.setup();
    const { container } = renderPage("/blog/tags/mdx");
    expect(screen.getByRole("heading", { level: 1, name: "#mdx" })).toBeInTheDocument();
    const listed = () => screen.getByTestId("blog-tag-articles");
    expect(within(listed()).getAllByRole("link").map((link) => link.getAttribute("href"))).toEqual([COMPONENTS, EDITOR_GUIDE, GUIDE, TOUR, AGENT_GUIDE]);
    expect(within(listed()).getAllByRole("img")).toHaveLength(5);
    expect(listed()).toHaveAttribute("data-size", "comfortable");
    await user.click(screen.getByRole("button", { name: "List" }));
    expect(listed().tagName).toBe("UL");
    expect(within(screen.getByTestId("blog-tag-crumbs")).getByRole("link", { name: "Tags" })).toHaveAttribute("href", "/blog/tags");
    await expectNoAxeViolations(container);
  });

  it("are all on one page, each with its count", async () => {
    const { container } = renderPage("/blog/tags");
    const tags = within(screen.getByTestId("blog-tags"));
    expect(tags.getByRole("link", { name: "#mdx (5)" })).toHaveAttribute("href", "/blog/tags/mdx");
    expect(tags.getByRole("link", { name: "#shell (1)" })).toBeInTheDocument();
    await expectNoAxeViolations(container);
  });
});

describe("the Blog's one route, in the shell", () => {
  it("serves a folder, an article and an old address from the same splat, titling each page", async () => {
    const { router } = renderApp("/blog/writing-an-article");
    expect(await screen.findByTestId("blog-index")).toBeInTheDocument();
    await waitFor(() => expect(document.title).toBe("Writing — Blog — MDX Blog"));
    await router.navigate(GUIDE);
    expect(await screen.findByRole("heading", { level: 1, name: "The author guide" })).toBeInTheDocument();
    await waitFor(() => expect(document.title).toBe("The author guide — Blog — MDX Blog"));
    await router.navigate("/blog/writing-an-article/draft?x=1#top");
    await waitFor(() => expect(router.state.location.pathname).toBe(DRAFT));
    expect(router.state.location.search).toBe("?x=1");
  });

  it("titles the Blog's own index by the route alone, and a missing page as not found", async () => {
    const { router } = renderApp("/blog");
    await waitFor(() => expect(document.title).toBe("Blog — MDX Blog"));
    await router.navigate("/blog/nowhere");
    expect(await screen.findByTestId("blog-article-missing")).toBeInTheDocument();
  });

  it("fills the sidebar with the docs alone — the Blog's folders and articles, Development pinned below", async () => {
    const user = userEvent.setup();
    renderApp(FIRST_STEPS);
    const nav = screen.getByRole("navigation", { name: "Main navigation" });
    expect(within(nav).getByRole("link", { name: "First steps" })).toHaveAttribute("aria-current", "page");
    // Scoped to the Blog (`handle.sidebarScope`): its contents, not its own row; Development (dev-only) at the foot.
    expect(within(nav).queryByRole("link", { name: "Blog" })).toBeNull();
    expect(within(nav).getByRole("link", { name: "About the site" })).toHaveAttribute("href", "/blog/getting-started");
    expect(within(nav).getByRole("link", { name: "All articles" })).toHaveAttribute("href", "/blog");
    expect(within(nav).getByRole("button", { name: "Development" })).toHaveAttribute("aria-expanded", "false");
    expect(within(nav).getByRole("button", { name: "Close About the site" })).toHaveAttribute("aria-expanded", "true");
    await user.click(within(nav).getByRole("button", { name: "Open Writing" }));
    expect(within(nav).getByRole("link", { name: /A draft/ })).toHaveAttribute("href", DRAFT);
    expect(within(nav).getByTestId("nav-draft-/blog/writing-an-article/a-draft")).toHaveTextContent("Draft");
  });
});

describe("a callout (`<Callout>`)", () => {
  const renderCallout = (props: Parameters<typeof Callout>[0]) =>
    render(
      <AppThemeWithLang>
        <Callout {...props} />
      </AppThemeWithLang>,
    );

  it("is a note in the text, never announced: its kind's name over its words", async () => {
    renderCallout({ type: "warning", children: <p>Back up first.</p> });
    expect(screen.queryByRole("alert")).toBeNull();
    const note = screen.getByRole("note");
    expect(note).toHaveTextContent("WarningBack up first.");
    expect(note.className).toMatch(/colorWarning/);
    await expectNoAxeViolations(note);
  });

  it("takes its own heading, defaults to a note, and names its kind in Hebrew under Hebrew", async () => {
    renderCallout({ title: "Without a start page", children: "Words." });
    expect(screen.getByRole("note")).toHaveTextContent("Without a start pageWords.");
    expect(screen.getByTestId("callout-note")).toBeInTheDocument();
    await i18n.changeLanguage("he");
    renderCallout({ type: "tip", children: "מילים." });
    expect(screen.getByTestId("callout-tip")).toHaveTextContent("טיפמילים.");
  });
});

/* The docs embeds (`docEmbeds.tsx`), each from its own `MDX_EMBEDS` example compiled as the build compiles an article. */
describe("the docs embeds, from their examples", () => {
  const exampleOf = (name: string) => MDX_EMBEDS.find((embed) => embed.name === name)!.example;
  const renderMdx = async (source: string) => {
    const { default: Content } = await evaluate(source, { ...runtime, remarkPlugins: [remarkGfm] });
    const map = mdxComponents({ code: "Code", table: "Table", task: { done: "Done:", open: "To do:" }, diagram: { diagram: "Diagram", source: "Source", error: "Error" } });
    return render(
      <AppThemeWithLang>
        <MemoryRouter>
          <Content components={map} />
        </MemoryRouter>
      </AppThemeWithLang>,
    );
  };

  it("<Tabs>: a named strip of its <Tab>s, the first one shown, another on a click", async () => {
    const user = userEvent.setup();
    await renderMdx(exampleOf("Tabs"));
    const strip = screen.getByRole("tablist", { name: "Package manager" });
    expect(within(strip).getAllByRole("tab").map((tab) => tab.textContent)).toEqual(["yarn", "npm"]);
    expect(screen.getByRole("tabpanel")).toHaveTextContent("yarn add my-package");
    await user.click(within(strip).getByRole("tab", { name: "npm" }));
    expect(screen.getByRole("tabpanel")).toHaveTextContent("npm install my-package");
    expect(screen.getByRole("tabpanel")).toHaveAccessibleName("npm");
    await expectNoAxeViolations(screen.getByTestId("article-tabs"));
  });

  it("<Tabs> names its strip \"Tabs\" without a label, in Hebrew under Hebrew; a lone <Tab> is a labelled block", async () => {
    const first = await renderMdx('<Tabs><Tab label="a">A</Tab></Tabs>');
    expect(screen.getByRole("tablist", { name: "Tabs" })).toBeInTheDocument();
    first.unmount();
    await i18n.changeLanguage("he");
    await renderMdx('<Tabs><Tab label="א">א</Tab></Tabs>');
    expect(screen.getByRole("tablist", { name: "לשוניות" })).toBeInTheDocument();
    await renderMdx(exampleOf("Tab"));
    expect(screen.getByTestId("article-tab")).toHaveTextContent("yarnWhat this tab says.");
  });

  it("<Steps>: its numbered list, each item a step", async () => {
    await renderMdx(exampleOf("Steps"));
    const steps = screen.getByTestId("article-steps");
    const items = within(steps).getAllByRole("listitem");
    expect(items).toHaveLength(2);
    expect(items[0]).toHaveTextContent("Install the tools");
    expect(within(items[1]).getByText("yarn dev")).toBeInTheDocument();
    await expectNoAxeViolations(steps);
  });

  it("<Details>: closed, its summary a line that opens it, Markdown inside", async () => {
    const user = userEvent.setup();
    await renderMdx(exampleOf("Details"));
    const details = screen.getByTestId("article-details");
    expect(details).not.toHaveAttribute("open");
    await user.click(screen.getByText("Why does it fail offline?"));
    expect(details).toHaveAttribute("open");
    expect(details).toHaveTextContent("The answer, for the readers who want it.");
    await expectNoAxeViolations(details);
    await renderMdx('<Details summary="Open" open>Words</Details>');
    expect(screen.getAllByTestId("article-details")[1]).toHaveAttribute("open");
  });

  it("<Kbd>: keys in the text, left to right", async () => {
    await renderMdx(exampleOf("Kbd"));
    const keys = document.querySelectorAll("kbd");
    expect([...keys].map((key) => key.textContent)).toEqual(["Ctrl", "K"]);
    expect(keys[0]).toHaveAttribute("dir", "ltr");
  });

  it("<FileTree>: its fence as nested lists, folders and files, notes beside them, left to right", async () => {
    await renderMdx(exampleOf("FileTree"));
    const tree = screen.getByTestId("article-file-tree");
    expect(tree).toHaveAttribute("dir", "ltr");
    const [top] = within(tree).getAllByRole("list");
    const rows = within(top).getAllByRole("listitem", { hidden: false });
    expect(rows.map((row) => row.firstElementChild?.textContent)).toEqual(["src/", "views/", "blog/the Blog", "main.tsxthe entry", "package.json"]);
    expect(within(tree).queryByRole("code")).toBeNull();
    await expectNoAxeViolations(tree);
  });

  it("<FileTree> with no fence draws nothing", async () => {
    await renderMdx("<FileTree>Just words.</FileTree>");
    expect(screen.queryByTestId("article-file-tree")).toBeNull();
  });
});
