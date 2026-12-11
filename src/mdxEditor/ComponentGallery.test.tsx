import { describe, expect, it, vi } from "vitest";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";

import { expectNoAxeViolations } from "../test/axe";
import AppThemeWithLang from "../theme/AppThemeWithLang";
import ComponentGalleryMain from "./ComponentGalleryMain";
import { galleryComponents } from "./componentGallery";

vi.mock("mermaid", () => ({
  default: { initialize: vi.fn(), parse: vi.fn(async () => ({})), render: vi.fn(async () => ({ svg: "<svg></svg>" })) },
}));

const mount = () =>
  render(
    <AppThemeWithLang>
      <MemoryRouter>
        <ComponentGalleryMain />
      </MemoryRouter>
    </AppThemeWithLang>,
  );

const code = () => screen.getByRole("textbox", { name: "The code" }) as HTMLTextAreaElement;
const preview = () => screen.getByRole("region", { name: "Preview" });

describe("the Components gallery", () => {
  it("is a page of its own: its h1, a tree of every component by folder, the first one open on its example", async () => {
    mount();
    expect(screen.getByRole("heading", { level: 1, name: "Components gallery" })).toBeInTheDocument();
    expect(screen.getByText(`${galleryComponents().length} components`)).toBeInTheDocument();
    const tree = screen.getByRole("tree", { name: "Components" });
    for (const folder of ["Text and asides", "Structure", "Code and files", "Images", "The Blog's pages"]) {
      expect(within(tree).getByRole("treeitem", { name: new RegExp(folder) })).toBeInTheDocument();
    }
    expect(screen.getByRole("heading", { level: 2, name: "<Callout> — A note, tip or warning" })).toBeInTheDocument();
    expect(code().value).toBe('<Callout type="tip">\n\nWhat the reader should know.\n\n</Callout>');
    expect(await within(preview()).findByRole("note")).toHaveTextContent("TipWhat the reader should know.");
    expect(screen.getByRole("combobox", { name: "Kind" })).toHaveTextContent("A tip");
    await expectNoAxeViolations(screen.getByTestId("mdx-component-gallery"));
  });

  it("sets a wrapping component's props by form, its content kept, and the preview follows", async () => {
    const user = userEvent.setup();
    mount();
    await within(preview()).findByRole("note");
    await user.click(screen.getByRole("combobox", { name: "Kind" }));
    await user.click(await screen.findByRole("option", { name: "A warning" }));
    expect(code().value).toBe('<Callout type="warning">\n\nWhat the reader should know.\n\n</Callout>');
    await waitFor(() => expect(within(preview()).getByRole("note")).toHaveTextContent(/^Warning/));
    // Back to the example undoes it.
    await user.click(screen.getByRole("button", { name: "Back to the example" }));
    expect(code().value).toContain('type="tip"');
  });

  it("opens another component on its own example, and the code typed in is what the preview shows", async () => {
    const user = userEvent.setup();
    mount();
    await user.click(screen.getByRole("treeitem", { name: /A tree of files and folders/ }));
    expect(screen.getByRole("heading", { level: 2, name: "<FileTree> — A tree of files and folders" })).toBeInTheDocument();
    expect(await within(preview()).findByTestId("article-file-tree")).toHaveTextContent("main.tsxthe entry");
    await user.clear(code());
    await user.type(code(), "Press <Kbd>Esc</Kbd>.");
    await waitFor(() => expect(within(preview()).getByText("Esc").tagName).toBe("KBD"));
  });

  it("opens the image on a picture beside the Blog's articles, its import line explained", async () => {
    const user = userEvent.setup();
    mount();
    await user.click(screen.getByRole("treeitem", { name: /An image beside the article/ }));
    expect(code().value).toMatch(/^import photo from "\.\/writing-an-article\/sample-image\.png";/);
    expect(screen.getByTestId("mdx-component-gallery-note")).toHaveTextContent("from the Blog's root");
    expect(await within(preview()).findByRole("img", { name: "A sample picture for an article" })).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: "Alt text" })).toHaveValue("A sample picture for an article");
  });

  it("copies the code, and says so", async () => {
    const user = userEvent.setup();
    mount();
    const writeText = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue();
    await user.click(screen.getByRole("button", { name: "Copy the code" }));
    expect(writeText).toHaveBeenCalledWith(code().value);
    expect(screen.getByTestId("mdx-component-gallery-copied")).toHaveTextContent("Copied");
  });
});
