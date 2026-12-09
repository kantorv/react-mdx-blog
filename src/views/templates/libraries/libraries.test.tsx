import { describe, expect, it } from "vitest";
import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import i18n from "../../../i18n";
import { expectNoAxeViolations, PAGE_STRUCTURE_RULES } from "../../../test/axe";
import { renderApp } from "../../../test/renderApp";
import { LIBRARIES } from "./data";

const open = async (id: string) => {
  const rendered = renderApp(`/templates/libraries/${id}`);
  await screen.findByTestId(`library-${id}`);
  return rendered;
};

/* The library landing pages (`libraries/`): one route, ten made-up libraries, each after a real library's site. */
describe("the library pages template", () => {
  it("is reached from the sidebar's Templates folder, a sub-folder of ten libraries named as written", async () => {
    const user = userEvent.setup();
    renderApp("/");
    const nav = screen.getByRole("navigation", { name: "Main navigation" });
    await user.click(within(nav).getByRole("button", { name: "Open Templates" }));
    await user.click(within(nav).getByRole("button", { name: "Open Libraries" }));
    for (const library of LIBRARIES) {
      expect(within(nav).getByRole("link", { name: library.name })).toHaveAttribute("href", `/templates/libraries/${library.id}`);
    }
  });

  it.each(LIBRARIES.map((library) => [library.id, library] as const))("draws %s: its name in the title, one h1, its sections, and the call to install last", async (id, library) => {
    await open(id);
    await waitFor(() => expect(document.title).toBe(`${library.name} — A library's page — My App`));
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    const headings = screen.getAllByRole("heading", { level: 2 }).map((heading) => heading.textContent);
    expect(headings).toEqual(library.sections.map((section) => section.heading.en));
    for (const link of screen.getAllByRole("link", { name: "Get started" })) expect(link).toHaveAttribute("href", "#get-started");
    expect(document.getElementById("get-started")).toBeInTheDocument();
    expect(screen.getByText("A template: the library, its figures, its users and its quotes are invented.")).toBeInTheDocument();
  });

  it("installs by package manager: a tab per manager, each with its own command to copy", async () => {
    const user = userEvent.setup();
    await open("kiln");
    const hero = screen.getByTestId("hero-install");
    expect(within(hero).getByRole("textbox", { name: "Install" })).toHaveValue("npm create kiln@latest");
    await user.click(within(hero).getByRole("tab", { name: "pnpm" }));
    expect(within(hero).getByRole("textbox", { name: "Install" })).toHaveValue("pnpm create kiln");
    expect(within(hero).getByRole("tabpanel")).toHaveAccessibleName("pnpm");
    await expectNoAxeViolations(document.documentElement, { enable: PAGE_STRUCTURE_RULES });
  });

  it("says where GitHub and sponsoring would go, since a template opens neither", async () => {
    const user = userEvent.setup();
    await open("kiln");
    await user.click(screen.getAllByRole("button", { name: "Kiln on GitHub, 61.4K stars" })[0]);
    expect(await screen.findByText("A real site would open Kiln's repository on GitHub.")).toBeInTheDocument();
  });

  it("switches benchmarks by tab, each saying which way is better", async () => {
    const user = userEvent.setup();
    await open("tachyon");
    const section = screen.getByTestId("product-benchmarks");
    expect(within(section).getByRole("list", { name: "Parsing a 10 MB file" })).toBeInTheDocument();
    expect(within(section).getByText("In milliseconds: lower is better.")).toBeInTheDocument();
    await user.click(within(section).getByRole("tab", { name: "Serialising API responses" }));
    expect(within(section).getByRole("list", { name: "Serialising API responses" })).toBeInTheDocument();
    expect(within(section).getByText("In megabytes per second: higher is better.")).toBeInTheDocument();
    const table = screen.getByTestId("compare-table-table");
    expect(within(table).getByRole("rowheader", { name: "Streaming parse" })).toBeInTheDocument();
    await expectNoAxeViolations(document.documentElement, { enable: PAGE_STRUCTURE_RULES });
  });

  it("shows a real toast for each kind in Crumb's demo", async () => {
    const user = userEvent.setup();
    await open("crumb");
    const demo = await screen.findByTestId("crumb-demo");
    await user.click(within(demo).getByRole("button", { name: "Success" }));
    expect(await screen.findByText("Changes saved")).toBeInTheDocument();
    await user.click(within(demo).getByRole("button", { name: "With an action" }));
    await user.click(await screen.findByRole("button", { name: "Undo" }));
    expect(await screen.findByText("Message restored")).toBeInTheDocument();
  });

  it("drives Cachet's cache: a fresh read sends nothing, a stale one is served and refetched", async () => {
    const user = userEvent.setup();
    await open("cachet");
    const demo = await screen.findByTestId("cachet-demo");
    const counts = within(demo).getByTestId("cachet-counts");
    await user.click(within(demo).getByRole("button", { name: "Read ['todos']" }));
    expect(within(demo).getByRole("status")).toHaveTextContent("Served from the cache: no request.");
    expect(counts).toHaveTextContent("Requests sent: 0 · reads: 1");
    await user.click(within(demo).getByRole("button", { name: "Wait 20 s" }));
    await user.click(within(demo).getByRole("button", { name: "Wait 20 s" }));
    await user.click(within(demo).getByRole("button", { name: "Read ['todos']" }));
    expect(within(demo).getByRole("status")).toHaveTextContent("Served from the cache, and refetched in the background.");
    expect(counts).toHaveTextContent("Requests sent: 1 · reads: 2");
    expect(within(demo).getByText("Fetching")).toBeInTheDocument();
    await waitFor(() => expect(within(demo).getByRole("status")).toHaveTextContent("1 answer arrived."));
    await expectNoAxeViolations(document.documentElement, { enable: PAGE_STRUCTURE_RULES });
  });

  it("renders Facet's code as live, labelled controls", async () => {
    const user = userEvent.setup();
    await open("facet");
    const demo = await screen.findByTestId("facet-demo");
    expect(within(demo).getByRole("switch", { name: "Email me about replies" })).toBeChecked();
    expect(within(demo).getByRole("slider", { name: "Send a digest every" })).toHaveAttribute("aria-valuetext", "3 days");
    await user.click(within(demo).getByRole("button", { name: "Save" }));
    expect(await screen.findByText("Settings saved")).toBeInTheDocument();
  });

  it("answers an unknown library with a miss and a way to the first one", async () => {
    renderApp("/templates/libraries/nothing-here");
    expect(await screen.findByRole("heading", { level: 1, name: "Library not found" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Go to Kiln" })).toHaveAttribute("href", "/templates/libraries/kiln");
  });

  it("reads in Hebrew: the page's words, the library's name and its code as written", async () => {
    await i18n.changeLanguage("he");
    await open("tiller");
    await waitFor(() => expect(document.title).toBe("Tiller — דף של ספרייה — האפליקציה שלי"));
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("אם אתם יודעים SQL, אתם יודעים Tiller");
    expect(within(screen.getByTestId("hero-install")).getByRole("textbox", { name: "התקנה" })).toHaveValue("npm install tiller");
    expect(screen.getByRole("progressbar", { name: "בעיות שנסגרו ל-v1.0" })).toHaveAttribute("aria-valuenow", "96");
    await expectNoAxeViolations(document.documentElement, { enable: PAGE_STRUCTURE_RULES });
  });
});
