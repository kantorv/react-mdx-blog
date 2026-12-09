import { describe, expect, it } from "vitest";
import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import i18n from "../../../i18n";
import { expectNoAxeViolations, PAGE_STRUCTURE_RULES } from "../../../test/axe";
import { renderApp } from "../../../test/renderApp";
import { STARTUPS } from "./data/all";

const open = async (path: string, id: string) => {
  const rendered = renderApp(path);
  await screen.findByTestId(`startup-${id}`);
  return rendered;
};

const pages = STARTUPS.flatMap((startup) => startup.pages.map((page) => [`${startup.id}/${page.id || "home"}`, startup, page] as const));

/* The startup sites (`startups/`): one route, ten made-up startups' mini-sites, each after real ones. */
describe("the startup sites template", () => {
  it("is reached from the sidebar's Templates folder, a sub-folder of ten startups named as written", async () => {
    const user = userEvent.setup();
    renderApp("/");
    const nav = screen.getByRole("navigation", { name: "Main navigation" });
    await user.click(within(nav).getByRole("button", { name: "Open Templates" }));
    await user.click(within(nav).getByRole("button", { name: "Open Startups" }));
    // The folder is a page of its own: its name links to the gallery.
    expect(within(nav).getByRole("link", { name: "Startups" })).toHaveAttribute("href", "/templates/startups");
    for (const startup of STARTUPS) {
      expect(within(nav).getByRole("link", { name: startup.name })).toHaveAttribute("href", `/templates/startups/${startup.id}`);
    }
  });

  it("shows every startup in its gallery: a card each, named by a link to its site, with what it is, what it follows and its pages", async () => {
    renderApp("/templates/startups");
    // The gallery itself, not the shell's hidden heading of the same name while the route loads.
    await screen.findByTestId("startups-gallery");
    expect(screen.getAllByRole("heading", { level: 1, name: "Startup sites" })).toHaveLength(1);
    await waitFor(() => expect(document.title).toBe("Startup sites — My App"));
    const cards = screen.getAllByRole("article");
    expect(cards).toHaveLength(STARTUPS.length);
    for (const startup of STARTUPS) {
      const card = screen.getByRole("article", { name: startup.name });
      expect(within(card).getByRole("heading", { level: 2, name: startup.name })).toBeInTheDocument();
      expect(within(card).getByRole("link", { name: startup.name })).toHaveAttribute("href", `/templates/startups/${startup.id}`);
      expect(card).toHaveTextContent(startup.kind.en);
      const pages = within(card).getByRole("navigation", { name: `${startup.name}'s pages` });
      for (const page of startup.pages) {
        expect(within(pages).getByRole("link", { name: page.nav.en })).toHaveAttribute("href", page.id === "" ? `/templates/startups/${startup.id}` : `/templates/startups/${startup.id}/${page.id}`);
      }
    }
    expect(screen.getByRole("article", { name: "Tracewell" })).toHaveTextContent("After Linear, Vercel, and Neon");
    await expectNoAxeViolations(document.documentElement, { enable: PAGE_STRUCTURE_RULES });
  });

  it("opens a site from its card, and the trail above it brings the reader back to that card", async () => {
    const user = userEvent.setup();
    const { router } = renderApp("/templates/startups");
    const card = await screen.findByRole("article", { name: "Plate" });
    await user.click(within(card).getByRole("link", { name: "Gallery" }));
    expect(await screen.findByRole("heading", { level: 1, name: /Forty-eight diagrams/ })).toBeInTheDocument();
    expect(router.state.location.pathname).toBe("/templates/startups/plate/gallery");
    const trail = screen.getByRole("navigation", { name: "Templates trail" });
    expect(within(trail).getByRole("link", { name: "Templates" })).toHaveAttribute("href", "/templates");
    await user.click(within(trail).getByRole("link", { name: "Startups" }));
    await screen.findByTestId("startups-gallery");
    await waitFor(() => expect(within(screen.getByRole("article", { name: "Plate" })).getByRole("link", { name: "Plate" })).toHaveFocus());
  });

  it("returns to the card the reader opened on the history's Back too", async () => {
    const user = userEvent.setup();
    const { router } = renderApp("/templates/startups");
    const card = await screen.findByRole("article", { name: "Kindling" });
    await user.click(within(card).getByRole("link", { name: "Kindling" }));
    await screen.findByTestId("startup-kindling");
    await router.navigate(-1);
    await screen.findByTestId("startups-gallery");
    await waitFor(() => expect(within(screen.getByRole("article", { name: "Kindling" })).getByRole("link", { name: "Kindling" })).toHaveFocus());
  });

  it.each(pages)("draws %s: its title, one h1, its sections' h2s in order, its bar and its footer", async (_label, startup, page) => {
    await open(page.id === "" ? `/templates/startups/${startup.id}` : `/templates/startups/${startup.id}/${page.id}`, startup.id);
    const detail = page.id === "" ? startup.name : `${page.nav.en} · ${startup.name}`;
    await waitFor(() => expect(document.title).toBe(`${detail} — A startup's site — My App`));
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    const headings = screen.getAllByRole("heading", { level: 2 }).map((heading) => heading.textContent);
    // A statement's h2 runs on into its dimmed half.
    expect(headings).toEqual(page.sections.map((section) => (section.kind === "statement" ? `${section.heading.en} ${section.dim.en}` : section.heading.en)));
    const bar = screen.getByRole("navigation", { name: `${startup.name}'s pages` });
    for (const other of startup.pages.filter((entry) => entry.id !== "")) {
      expect(within(bar).getByRole("link", { name: other.nav.en })).toHaveAttribute("href", `/templates/startups/${startup.id}/${other.id}`);
    }
    expect(screen.getByText("A template: the company, its product, its figures, its customers and their quotes are invented.")).toBeInTheDocument();
  });

  it("moves between a site's pages: the address, the title, the current page marked and the focus on the new heading", async () => {
    const user = userEvent.setup();
    await open("/templates/startups/tracewell", "tracewell");
    const bar = screen.getByRole("navigation", { name: "Tracewell's pages" });
    await user.click(within(bar).getByRole("link", { name: "Pricing" }));
    const heading = await screen.findByRole("heading", { level: 1, name: "Start free. Pay for what you keep." });
    await waitFor(() => expect(document.title).toBe("Pricing · Tracewell — A startup's site — My App"));
    expect(within(bar).getByRole("link", { name: "Pricing" })).toHaveAttribute("aria-current", "page");
    expect(heading).toHaveFocus();
    await user.click(screen.getByTestId("startup-home"));
    expect(await screen.findByRole("heading", { level: 1, name: "Find the slow span before your users do." })).toHaveFocus();
  });

  it("says where its calls would go, since a template opens none", async () => {
    const user = userEvent.setup();
    await open("/templates/startups/tracewell", "tracewell");
    await user.click(within(screen.getByTestId("startup-hero")).getByRole("button", { name: "Start tracing" }));
    expect(await screen.findByText("A real site would take you to Tracewell's sign-up: “Start tracing”.")).toBeInTheDocument();
    await expectNoAxeViolations(document.documentElement, { enable: PAGE_STRUCTURE_RULES });
  });

  it("prices by the month or the year, and estimates a bill from the reader's own use", async () => {
    const user = userEvent.setup();
    await open("/templates/startups/tracewell/pricing", "tracewell");
    const team = screen.getByTestId("plan-team");
    expect(team).toHaveTextContent("$39");
    await user.click(screen.getByRole("button", { name: "Yearly" }));
    expect(team).toHaveTextContent("$32");
    const total = screen.getByTestId("estimate-total");
    // $39 + 60M spans over the plan ($12) + 15 extra days ($12).
    expect(total).toHaveTextContent("$63");
    const slider = screen.getByRole("slider", { name: "Spans a month" });
    slider.focus();
    await user.keyboard("{ArrowRight}");
    expect(total).toHaveTextContent("$65");
    expect(within(screen.getByTestId("compare-table-table")).getByRole("rowheader", { name: "Agent traces" })).toBeInTheDocument();
    await expectNoAxeViolations(document.documentElement, { enable: PAGE_STRUCTURE_RULES });
  });

  it("checks a newsletter address before saying it would be kept", async () => {
    const user = userEvent.setup();
    await open("/templates/startups/tracewell/changelog", "tracewell");
    const form = screen.getByTestId("subscribe-form");
    await user.type(within(form).getByRole("textbox", { name: "Work email" }), "not-an-address");
    await user.click(within(form).getByRole("button", { name: "Subscribe" }));
    expect(within(form).getByText("Enter an address like name@example.com.")).toBeInTheDocument();
    await user.clear(within(form).getByRole("textbox", { name: "Work email" }));
    await user.type(within(form).getByRole("textbox", { name: "Work email" }), "ada@example.com");
    await user.click(within(form).getByRole("button", { name: "Subscribe" }));
    expect(await screen.findByText("Nothing was sent: a real site would add the address to Tracewell's list.")).toBeInTheDocument();
  });

  it("answers an unknown startup with a miss and a way to the gallery", async () => {
    renderApp("/templates/startups/nothing-here");
    expect(await screen.findByRole("heading", { level: 1, name: "Startup not found" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Go to Startups" })).toHaveAttribute("href", "/templates/startups");
  });

  it("answers an unknown page of a known startup with a way to its home", async () => {
    renderApp("/templates/startups/plate/nothing-here");
    expect(await screen.findByRole("heading", { level: 1, name: "Page not found" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Go to Plate" })).toHaveAttribute("href", "/templates/startups/plate");
  });

  it("reads in Hebrew: the site's words, its name and its machine text as written", async () => {
    await i18n.changeLanguage("he");
    await open("/templates/startups/tracewell", "tracewell");
    await waitFor(() => expect(document.title).toBe("Tracewell — אתר של סטארטאפ — האפליקציה שלי"));
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("מוצאים את הקטע האיטי לפני שהמשתמשים מוצאים.");
    expect(screen.getByRole("navigation", { name: "הדפים של Tracewell" })).toBeInTheDocument();
    expect(screen.getByText("POST /api/checkout")).toBeInTheDocument();
    await expectNoAxeViolations(document.documentElement, { enable: PAGE_STRUCTURE_RULES });
  });
});
