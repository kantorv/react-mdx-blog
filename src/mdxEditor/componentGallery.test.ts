import { describe, expect, it } from "vitest";

import { MDX_EDITOR_COMPONENTS } from "../views/blog/mdxEditorComponents";
import { compileMdx } from "./compileMdx";
import { formTagOf, GALLERY_FOLDERS, gallerySnippetOf, galleryComponents, SAMPLE_IMAGE, withFormTag } from "./componentGallery";
import { elementOf } from "./componentSettings";
import { articleImportResolver } from "./articleSources";

describe("the Components gallery's index", () => {
  it("files every component of the registry in exactly one folder, and nothing else", () => {
    const filed = GALLERY_FOLDERS.flatMap((folder) => folder.components);
    expect(filed.toSorted()).toEqual(MDX_EDITOR_COMPONENTS.map((component) => component.name).toSorted());
    expect(new Set(filed).size).toBe(filed.length);
    expect(galleryComponents()).toHaveLength(MDX_EDITOR_COMPONENTS.length);
  });

  it("opens each component on a snippet that compiles from the Blog's root — the image on a shipped picture", async () => {
    for (const component of galleryComponents()) {
      const snippet = gallerySnippetOf(component);
      expect(snippet, component.name).toContain(`<${component.name}`);
      expect(await compileMdx(snippet, articleImportResolver("")), component.name).toMatchObject({ ok: true });
    }
    expect(gallerySnippetOf(MDX_EDITOR_COMPONENTS.find((c) => c.name === "ArticleImage")!)).toContain(`./${SAMPLE_IMAGE.file}`);
  });
});

describe("the tag the form edits", () => {
  it("is a self-closing element as written, and goes back in its place", () => {
    const code = 'import photo from "./a.png";\n\n<ArticleImage src={photo} alt="A" />';
    const tag = formTagOf(code, "ArticleImage")!;
    expect(tag.code).toBe('<ArticleImage src={photo} alt="A" />');
    expect(withFormTag(code, tag, '<ArticleImage src={photo} alt="B" />')).toBe('import photo from "./a.png";\n\n<ArticleImage src={photo} alt="B" />');
  });

  it("is a wrapping element's opening tag, read as if it closed itself and written back opening", () => {
    const code = '<Callout type="tip">\n\nWords.\n\n</Callout>';
    const tag = formTagOf(code, "Callout")!;
    expect(tag.code).toBe('<Callout type="tip" />');
    expect(elementOf(tag.code)).toEqual({ component: "Callout", attributes: [{ prop: "type", value: { string: "tip" } }] });
    expect(withFormTag(code, tag, '<Callout type="warning" title="Careful" />')).toBe('<Callout type="warning" title="Careful">\n\nWords.\n\n</Callout>');
  });

  it("is the first of its name — a <Tabs>, not the <Tab>s inside", () => {
    const code = '<Tabs label="A">\n<Tab label="x">X</Tab>\n</Tabs>';
    expect(formTagOf(code, "Tabs")?.code).toBe('<Tabs label="A" />');
    expect(formTagOf(code, "Tab")?.code).toBe('<Tab label="x" />');
    expect(formTagOf("Just words.", "Tabs")).toBeUndefined();
  });
});
