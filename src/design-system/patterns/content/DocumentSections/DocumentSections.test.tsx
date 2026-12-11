import { useRef, useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, waitFor, within } from "@testing-library/react";
import type { ReactNode } from "react";
import userEvent from "@testing-library/user-event";

import { expectNoAxeViolations } from "../../../../test/axe";
import { stubReducedMotion } from "../../../../test/reducedMotion";
import DocumentSections, { type DocumentSectionsRelated } from "./DocumentSections";

const LABELS = {
  title: "On this page",
  sections: "Sections",
  close: "Close sections",
  expand: (name: string) => `Expand ${name}`,
  collapse: (name: string) => `Collapse ${name}`,
};

const RELATED: DocumentSectionsRelated = {
  title: "Guides",
  items: [
    { id: "setup", label: "Setting up", link: { href: "#setup" } },
    { id: "guide", label: "The guide", link: { href: "#guide" }, current: true },
    { id: "faq", label: "שאלות נפוצות", link: { href: "#faq" } },
  ],
};

function Host({
  compact = false,
  onCount,
  related,
  body,
}: {
  compact?: boolean;
  onCount?: (n: number) => void;
  related?: DocumentSectionsRelated;
  body?: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(true);
  return (
    <div style={{ display: "flex" }}>
      <div ref={ref}>
        {body ?? (
          <>
            <h2>Why</h2>
            <p>…</p>
            <h3>The problem</h3>
            <p>…</p>
            <h2>How</h2>
            <p>…</p>
          </>
        )}
      </div>
      <DocumentSections
        containerRef={ref}
        documentKey="guide:en"
        open={open}
        onOpenChange={setOpen}
        onCountChange={onCount}
        compact={compact}
        labels={LABELS}
        related={related}
        testId="sections"
      />
    </div>
  );
}

describe("DocumentSections", () => {
  it("lists the document's h2s with their h3s under them, gives each heading an id and counts them", async () => {
    const onCount = vi.fn();
    render(<Host onCount={onCount} />);
    const nav = await screen.findByRole("navigation", { name: "Sections" });
    expect(within(nav).getByRole("button", { name: "Why" })).toBe(screen.getByTestId("sections-section-why"));
    expect(screen.getByTestId("sections-section-the-problem")).toHaveTextContent("The problem");
    expect(screen.getByRole("heading", { level: 2, name: "Why" })).toHaveAttribute("id", "why");
    expect(screen.getByRole("heading", { level: 2, name: "On this page" })).toBeInTheDocument();
    await waitFor(() => expect(onCount).toHaveBeenLastCalledWith(3));
  });

  it("moves focus to a heading when its row is picked and marks it the current one; folds a group by its chevron", async () => {
    const user = userEvent.setup();
    const scrolled = vi.fn();
    Element.prototype.scrollIntoView = scrolled;
    render(<Host />);
    await user.click(await screen.findByTestId("sections-section-how"));
    expect(screen.getByRole("heading", { level: 2, name: "How" })).toHaveFocus();
    expect(screen.getByTestId("sections-section-how")).toHaveAttribute("aria-current", "location");
    expect(scrolled).toHaveBeenCalledWith({ behavior: "smooth", block: "start" });
    const toggle = screen.getByRole("button", { name: "Collapse Why" });
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    await user.click(toggle);
    expect(screen.getByRole("button", { name: "Expand Why" })).toHaveAttribute("aria-expanded", "false");
    await expectNoAxeViolations(screen.getByTestId("sections"));
  });

  it("jumps rather than glides under reduced motion", async () => {
    stubReducedMotion();
    const user = userEvent.setup();
    const scrolled = vi.fn();
    Element.prototype.scrollIntoView = scrolled;
    render(<Host />);
    await user.click(await screen.findByTestId("sections-section-how"));
    expect(scrolled).toHaveBeenCalledWith({ behavior: "auto", block: "start" });
  });

  it("follows the section in view as the reader scrolls", async () => {
    let report: IntersectionObserverCallback = () => {};
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        constructor(callback: IntersectionObserverCallback) {
          report = callback;
        }
        observe() {}
        disconnect() {}
      },
    );
    render(<Host />);
    await screen.findByRole("navigation", { name: "Sections" });
    const how = screen.getByRole("heading", { level: 2, name: "How" });
    report([{ isIntersecting: true, target: how } as unknown as IntersectionObserverEntry], {} as IntersectionObserver);
    await waitFor(() => expect(screen.getByTestId("sections-section-how")).toHaveAttribute("aria-current", "location"));
    vi.unstubAllGlobals();
  });

  it("closes from its own button", async () => {
    const user = userEvent.setup();
    render(<Host />);
    await user.click(await screen.findByRole("button", { name: "Close sections" }));
    await waitFor(() => expect(screen.getByTestId("sections-root")).toBeInTheDocument());
  });

  it("compact, is a drawer over the page that closes once a section is picked", async () => {
    const user = userEvent.setup();
    render(<Host compact />);
    const drawer = await screen.findByTestId("sections");
    expect(drawer).toHaveAttribute("dir", "ltr");
    await user.click(within(drawer).getByRole("button", { name: "How" }));
    await waitFor(() => expect(screen.queryByRole("navigation", { name: "Sections" })).toBeNull());
  });

  it("shows nothing for a document with no sections", () => {
    function Empty() {
      const ref = useRef<HTMLDivElement>(null);
      return (
        <>
          <div ref={ref}>
            <p>Only words.</p>
          </div>
          <DocumentSections containerRef={ref} documentKey="x" open onOpenChange={() => {}} compact={false} labels={LABELS} testId="sections" />
        </>
      );
    }
    render(<Empty />);
    expect(screen.queryByTestId("sections")).toBeNull();
  });

  it("lists the related pages under the sections, a navigation of their own, this page marked", async () => {
    render(<Host related={RELATED} />);
    await screen.findByRole("navigation", { name: "Sections" });
    const nav = screen.getByRole("navigation", { name: "Guides" });
    expect(within(nav).getByRole("heading", { level: 2, name: "Guides" })).toBeInTheDocument();
    const links = within(nav).getAllByRole("link");
    expect(links.map((link) => link.textContent)).toEqual(["Setting up", "The guide", "שאלות נפוצות"]);
    expect(within(nav).getByRole("link", { name: "The guide" })).toHaveAttribute("aria-current", "page");
    expect(within(nav).getByRole("link", { name: "Setting up" })).not.toHaveAttribute("aria-current");
    expect(screen.getByTestId("sections-related-setup")).toHaveAttribute("href", "#setup");
    // Two blocks side by side in the panel, not one with a rule inside: the related list is not in the sections' block.
    const sectionsBlock = screen.getByTestId("sections-sections-block");
    expect(sectionsBlock).not.toContainElement(nav);
    expect(sectionsBlock.parentElement).toBe(nav.parentElement);
    await expectNoAxeViolations(screen.getByTestId("sections"));
  });

  it("with no section, shows the related pages alone, their title the panel's heading", async () => {
    render(<Host related={RELATED} body={<p>Only words.</p>} />);
    const nav = await screen.findByRole("navigation", { name: "Guides" });
    expect(screen.queryByRole("navigation", { name: "Sections" })).toBeNull();
    expect(screen.queryByRole("heading", { name: "On this page" })).toBeNull();
    expect(screen.getAllByRole("heading", { level: 2, name: "Guides" })).toHaveLength(1);
    expect(within(nav).getAllByRole("link")).toHaveLength(3);
    await expectNoAxeViolations(screen.getByTestId("sections"));
  });

  it("shows nothing with an empty related list and no section", () => {
    render(<Host related={{ title: "Guides", items: [] }} body={<p>Only words.</p>} />);
    expect(screen.queryByTestId("sections")).toBeNull();
  });

  it("compact, closes once a related page is picked", async () => {
    const user = userEvent.setup();
    render(<Host compact related={RELATED} />);
    const drawer = await screen.findByTestId("sections");
    await user.click(within(drawer).getByRole("link", { name: "Setting up" }));
    await waitFor(() => expect(screen.queryByRole("navigation", { name: "Guides" })).toBeNull());
  });

  it("needs its labels", () => {
    const ref = { current: null };
    // @ts-expect-error labels are required (the panel's and the buttons' names)
    render(<DocumentSections containerRef={ref} documentKey="x" open onOpenChange={() => {}} compact={false} testId="t" />);
  });
});
