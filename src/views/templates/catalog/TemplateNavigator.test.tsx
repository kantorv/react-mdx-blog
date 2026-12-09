import { describe, expect, it } from "vitest";
import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import i18n from "../../../i18n";
import { expectNoAxeViolations } from "../../../test/axe";
import { renderApp } from "../../../test/renderApp";
import { LIBRARY_INDEX } from "../libraries/libraryIndex";

const navigator = () => screen.getByRole("navigation", { name: "Template navigator" });
const previous = () => within(navigator()).getByRole("link", { name: "Previous template" });
const next = () => within(navigator()).getByRole("link", { name: "Next template" });

/* The floating previous/next navigator at the foot of every Templates page (`TemplateNavigator.tsx`). */
describe("the template navigator", () => {
  it("floats at the page's foot: links to the folder's neighbours, the current template in the sidebar marked", async () => {
    renderApp(`/templates/libraries/${LIBRARY_INDEX[0].id}`);
    await screen.findByTestId(`library-${LIBRARY_INDEX[0].id}`);
    expect(navigator()).toHaveAttribute("data-testid", "template-navigator");
    expect(next()).toHaveAttribute("href", `/templates/libraries/${LIBRARY_INDEX[1].id}`);
    // The first in the folder has no Previous: a disabled button, not a link.
    expect(within(navigator()).queryByRole("link", { name: "Previous template" })).toBeNull();
    expect(within(navigator()).getByRole("button", { name: "Previous template" })).toBeDisabled();
    await expectNoAxeViolations(navigator());
  });

  it("goes to the next and the previous template on a click", async () => {
    const user = userEvent.setup();
    const { router } = renderApp(`/templates/libraries/${LIBRARY_INDEX[0].id}`);
    await screen.findByTestId(`library-${LIBRARY_INDEX[0].id}`);
    await user.click(next());
    await screen.findByTestId(`library-${LIBRARY_INDEX[1].id}`);
    expect(router.state.location.pathname).toBe(`/templates/libraries/${LIBRARY_INDEX[1].id}`);
    await user.click(previous());
    await screen.findByTestId(`library-${LIBRARY_INDEX[0].id}`);
    expect(router.state.location.pathname).toBe(`/templates/libraries/${LIBRARY_INDEX[0].id}`);
  });

  it("goes with the arrow keys too, but leaves them to a field being typed in", async () => {
    const user = userEvent.setup();
    const { router } = renderApp("/templates/sign-in");
    await screen.findByTestId("sign-in-card");
    await user.keyboard("{ArrowRight}");
    await screen.findByTestId("sign-up-card");
    expect(router.state.location.pathname).toBe("/templates/sign-up");
    await user.keyboard("{ArrowLeft}");
    await screen.findByTestId("sign-in-card");
    // Typing owns the arrows: in the e-mail field they move the caret, not the page.
    await user.click(screen.getByRole("textbox", { name: /^Email/ }));
    await user.keyboard("dana@example.org{ArrowLeft}");
    expect(router.state.location.pathname).toBe("/templates/sign-in");
  });

  it("is on the Templates index too, and nowhere off the templates", async () => {
    const { unmount } = renderApp("/templates");
    await screen.findByTestId("templates-index");
    expect(next()).toHaveAttribute("href", "/templates/sign-in");
    unmount();
    renderApp("/items");
    expect(screen.queryByTestId("template-navigator")).toBeNull();
  });

  it("names its arrows in Hebrew under Hebrew, pointing the other way", async () => {
    await i18n.changeLanguage("he");
    renderApp("/templates/checkout");
    await screen.findByRole("heading", { level: 1, name: "קופה" });
    const nav = screen.getByRole("navigation", { name: "ניווט בין תבניות" });
    expect(within(nav).getByRole("link", { name: "התבנית הבאה" })).toHaveAttribute("href", "/templates/marketing");
    await waitFor(() => expect(document.documentElement).toHaveAttribute("dir", "rtl"));
  });
});
