import { createProcessor } from "@mdx-js/mdx";
import remarkGfm from "remark-gfm";

/**
 * **An article's text, for its search** — a body's MDX as the words a reader
 * sees, cut at its `##` and `###` headings. The build runs it in Node
 * (`plugins/blogArticles.ts`), over MDX's own parser, so what is code, a
 * component's prop or markup is told apart as the page tells it.
 */

/** A stretch of an article under one heading; the first, before any, has none. */
export type ArticleSection = { heading?: string; level?: 2 | 3; text: string };

type Node = {
  type: string;
  value?: string;
  depth?: number;
  lang?: string | null;
  alt?: string | null;
  children?: Node[];
  attributes?: { type: string; name?: string; value?: unknown }[];
};

/** What holds words in one line: its parts are joined as they are, anything else's with a space. */
const INLINE = new Set(["paragraph", "heading", "link", "strong", "emphasis", "delete", "tableCell", "mdxJsxTextElement"]);
/** The props of a component that a reader sees or hears. */
const SHOWN_PROPS = new Set(["title", "caption", "alt", "summary", "label"]);

const wordsOf = (node: Node): string => {
  // Imports and expressions are code that runs, and a diagram's source is drawn, not read.
  if (node.type === "mdxjsEsm" || node.type.endsWith("Expression") || (node.type === "code" && node.lang === "mermaid")) return "";
  if (node.type === "image") return node.alt ?? "";
  const props = (node.attributes ?? []).flatMap(({ name, value }) => (name !== undefined && SHOWN_PROPS.has(name) && typeof value === "string" ? [value] : []));
  const inside = node.children?.map(wordsOf).join(INLINE.has(node.type) ? "" : " ") ?? node.value ?? "";
  return [...props, inside].join(" ");
};

const tidy = (text: string): string => text.replace(/\s+/g, " ").trim();

const processor = createProcessor({ remarkPlugins: [remarkGfm] });

/** A body (its frontmatter taken off) as its sections, those with neither a heading nor a word left out. */
export const articleSections = (body: string): ArticleSection[] => {
  const sections: ArticleSection[] = [{ text: "" }];
  for (const node of (processor.parse(body) as Node).children ?? []) {
    if (node.type === "heading" && (node.depth === 2 || node.depth === 3)) sections.push({ heading: tidy(wordsOf(node)), level: node.depth, text: "" });
    else sections[sections.length - 1].text += ` ${wordsOf(node)}`;
  }
  return sections.map((section) => ({ ...section, text: tidy(section.text) })).filter((section) => section.heading !== undefined || section.text !== "");
};
