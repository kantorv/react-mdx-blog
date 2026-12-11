import { IMAGE_COMPONENT, MDX_EDITOR_COMPONENTS, type EditorComponent } from "../views/blog/mdxEditorComponents";
import { tagsIn } from "./componentSettings";

/**
 * **The Components gallery's index** — every component an article can embed
 * (the app's registry, `views/blog/mdxEditorComponents.ts`), in folders by
 * what it is for, each opening on its own snippet. Ported from the chess
 * app's gallery (`mdxEditor/client/componentGallery.ts` there) without
 * anything chess: no PGN or Library sources — a snippet is all a component
 * here reads. `componentGallery.test.ts` holds the folders to the registry:
 * every component in exactly one, none unknown.
 */

export type GalleryFolder = { id: string; title: string; components: readonly string[] };

/** The folders, in the tree's order. A new embed goes in one, or the test says which is missing. */
export const GALLERY_FOLDERS: readonly GalleryFolder[] = [
  { id: "text", title: "Text and asides", components: ["Callout", "Details", "Kbd"] },
  { id: "structure", title: "Structure", components: ["Steps", "Tabs", "Tab", "EmbedRow"] },
  { id: "code-and-files", title: "Code and files", components: ["FileTree"] },
  { id: "images", title: "Images", components: [IMAGE_COMPONENT] },
  { id: "pages", title: "The Blog's pages", components: ["NavCards", "RecentArticles"] },
];

/** One folder's components, as the registry describes them, in the folder's order. */
export const folderEntries = (folder: GalleryFolder): EditorComponent[] =>
  folder.components
    .map((name) => MDX_EDITOR_COMPONENTS.find((component) => component.name === name))
    .filter((component): component is EditorComponent => component !== undefined);

/** Every component, in the tree's order. */
export const galleryComponents = (): EditorComponent[] => GALLERY_FOLDERS.flatMap(folderEntries);

/** The image the image component opens on — beside the Blog's articles — and what it shows. */
export const SAMPLE_IMAGE = { file: "writing-an-article/sample-image.png", alt: "A sample picture for an article" } as const;

/**
 * The code a component opens on: its registry snippet — the image's with
 * its `import`, from the Blog's root (`src/views/blog/articles/`), since the
 * Images dialog that writes the real one is the editor's.
 */
export const gallerySnippetOf = (component: EditorComponent): string =>
  component.name === IMAGE_COMPONENT
    ? `import photo from "./${SAMPLE_IMAGE.file}";\n\n<${IMAGE_COMPONENT} src={photo} alt="${SAMPLE_IMAGE.alt}" caption="A caption under it" />`
    : component.snippet();

/** Where an import line reads from in the gallery — copied into an article, it reads from the article's own folder. */
export const importNote = (file: string) =>
  `The import line reads ${file} from the Blog's root, src/views/blog/articles/. In an article, write the path from the article's own folder (../ for each folder up), or put a copy of the file beside it.`;

/**
 * **The tag the form edits** — the component's first in the code: a
 * self-closing one as it is, a wrapping one's opening tag written as if it
 * closed itself (what the form reads), with where it sits.
 */
export const formTagOf = (code: string, name: string): { start: number; end: number; code: string; selfClosing: boolean } | undefined => {
  const [tag] = tagsIn(code, name);
  if (tag === undefined) return undefined;
  return tag.selfClosing ? tag : { ...tag, code: `${tag.code.slice(0, -1).trimEnd()} />` };
};

/** The code with the form's tag written back in its place — a wrapping element's opening tag kept opening. */
export const withFormTag = (code: string, tag: { start: number; end: number; selfClosing: boolean }, written: string): string => {
  const replacement = tag.selfClosing ? written : written.replace(/\s*\/>$/, ">");
  return `${code.slice(0, tag.start)}${replacement}${code.slice(tag.end)}`;
};
