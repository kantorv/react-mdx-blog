import { readdirSync, readFileSync } from "node:fs";
import { extname, join, relative, resolve } from "node:path";
import mermaid from "mermaid";

import { accTitleOf, fileLineOf, mermaidBlocks } from "./mermaidBlocks";

const ROOT = resolve(__dirname, "../..");

describe("mermaidBlocks", () => {
  it("finds each mermaid fence, with the line its source starts on", () => {
    const text = ["# A page", "", "```mermaid", "flowchart LR", "  a --> b", "```", "", "~~~ mermaid", "pie", '  "x": 1', "~~~"].join("\n");
    expect(mermaidBlocks(text)).toEqual([
      { line: 4, source: "flowchart LR\n  a --> b" },
      { line: 9, source: 'pie\n  "x": 1' },
    ]);
  });

  it("skips other languages, and a mermaid fence shown inside a longer one", () => {
    const text = ["```ts", "const a = 1;", "```", "", "````mdx", "```mermaid", "flowchart LR", "```", "````", "", "```mermaid", "flowchart TB", "```"].join("\n");
    expect(mermaidBlocks(text)).toEqual([{ line: 12, source: "flowchart TB" }]);
  });

  it("closes only on the same character, at least as long, with nothing after it", () => {
    const text = ["````mermaid", "flowchart LR", "```", "~~~~", "```` x", "  a --> b", "````"].join("\n");
    expect(mermaidBlocks(text)).toEqual([{ line: 2, source: "flowchart LR\n```\n~~~~\n```` x\n  a --> b" }]);
  });

  it("runs an unclosed fence to the end, as Markdown does", () => {
    expect(mermaidBlocks("```mermaid\nflowchart LR\n  a --> b")).toEqual([{ line: 2, source: "flowchart LR\n  a --> b" }]);
  });

  it("reads the accTitle, and puts mermaid's line in the file", () => {
    expect(accTitleOf("flowchart LR\n  accTitle: How a file becomes a page\n  a --> b")).toBe("How a file becomes a page");
    expect(accTitleOf("flowchart LR\n  a --> b")).toBeUndefined();
    expect(fileLineOf({ line: 12, source: "" }, "Parse error on line 3:\n...")).toBe(14);
    expect(fileLineOf({ line: 12, source: "" }, "No diagram type detected")).toBeUndefined();
  });
});

/** The repository's Markdown and MDX, without dependencies and builds — what `yarn diagrams:check` reads. */
const markdownFiles = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    if (entry.isDirectory()) {
      if (["node_modules", "dist", "dist-ssr", "coverage", "mermaid-out"].includes(entry.name) || (entry.name.startsWith(".") && entry.name !== ".claude")) return [];
      return markdownFiles(join(dir, entry.name));
    }
    return [".md", ".mdx", ".mmd"].includes(extname(entry.name)) ? [join(dir, entry.name)] : [];
  });

describe("the repository's diagrams", () => {
  const diagrams = markdownFiles(ROOT).flatMap((file) =>
    mermaidBlocks(readFileSync(file, "utf8")).map((block) => ({ where: `${relative(ROOT, file)}:${block.line}`, ...block })),
  );

  it("are found — the articles and ARCHITECTURE.md have some", () => {
    expect(diagrams.some((d) => d.where.startsWith("src/views/blog/articles/"))).toBe(true);
    expect(diagrams.some((d) => d.where.startsWith("ARCHITECTURE.md"))).toBe(true);
  });

  it.each(diagrams.map((d) => [d.where, d] as const))("%s parses with the site's mermaid and has an accTitle", async (_where, diagram) => {
    mermaid.initialize({ startOnLoad: false, securityLevel: "strict", htmlLabels: false });
    await expect(mermaid.parse(diagram.source)).resolves.toBeTruthy();
    expect(accTitleOf(diagram.source)).toBeTruthy();
  });
});
