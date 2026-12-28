import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter, Link as RouterLink } from "react-router";

import { expectNoAxeViolations } from "../../../../test/axe";
import MediaCard from "./MediaCard";

describe("MediaCard", () => {
  it("is one link named by its title alone, with the picture, the small line, the description, the meta and the tags", async () => {
    const { container } = render(
      <MemoryRouter>
        <MediaCard
          title="Spring in the hall"
          description="The hall's new season, in pictures."
          eyebrow="News"
          image={{ src: "/hall.png", alt: "The hall in spring" }}
          note="Part 1 of 4 · The season"
          meta="Dec 5, 2026"
          tags={<span>photos</span>}
          link={{ component: RouterLink, to: "/news/spring" }}
          testId="probe"
        />
      </MemoryRouter>,
    );
    const link = screen.getByRole("link", { name: "Spring in the hall" });
    expect(link).toHaveAttribute("href", "/news/spring");
    expect(within(link).getByRole("img", { name: "The hall in spring" })).toHaveAttribute("src", "/hall.png");
    expect(within(link).getByRole("heading", { level: 3, name: "Spring in the hall" })).toBeInTheDocument();
    for (const words of ["News", "The hall's new season, in pictures.", "Part 1 of 4 · The season", "Dec 5, 2026", "photos"]) expect(link).toHaveTextContent(words);
    expect(screen.queryByTestId("probe-band")).toBeNull();
    await expectNoAxeViolations(container);
  });

  it("shows a tinted band with its icon, hidden from readers, where there is no picture", () => {
    render(<MediaCard title="Notes" icon={<svg data-testid="probe-icon" />} link={{ href: "#notes" }} testId="probe" />);
    expect(screen.getByTestId("probe-band")).toHaveAttribute("aria-hidden", "true");
    expect(within(screen.getByTestId("probe-band")).getByTestId("probe-icon")).toBeInTheDocument();
    expect(screen.queryByRole("img")).toBeNull();
  });

  it("is a button when given a click, its title at the level asked for", () => {
    const onClick = vi.fn();
    render(<MediaCard title="Archive" onClick={onClick} titleComponent="h2" testId="probe" />);
    fireEvent.click(screen.getByRole("button", { name: "Archive" }));
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("heading", { level: 2, name: "Archive" })).toBeInTheDocument();
  });

  it("is the same card as a row: one link named by its title, its picture or its band kept", () => {
    const { rerender } = render(<MediaCard layout="row" title="Spring" eyebrow="Part 1" image={{ src: "/hall.png", alt: "The hall" }} link={{ href: "#spring" }} testId="probe" />);
    const link = screen.getByRole("link", { name: "Spring" });
    expect(within(link).getByRole("img", { name: "The hall" })).toBeInTheDocument();
    expect(link).toHaveTextContent("Part 1");
    expect(link).toHaveStyle({ flexDirection: "row" });
    rerender(<MediaCard layout="row" title="Spring" icon={<svg />} link={{ href: "#spring" }} testId="probe" />);
    expect(screen.getByTestId("probe-band")).toBeInTheDocument();
  });

  it("has no foot without meta or tags", () => {
    render(<MediaCard title="Bare" link={{ href: "#bare" }} testId="probe" />);
    expect(screen.getByTestId("probe-open").textContent).toBe("Bare");
  });
});
