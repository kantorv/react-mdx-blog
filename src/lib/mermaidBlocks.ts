/**
 * **The Mermaid diagrams in a Markdown or MDX text** — every fenced block whose
 * info string is `mermaid`, with the line it starts on. One finder for
 * `yarn diagrams:check` / `yarn diagrams:render` (`scripts/mermaid.mjs`) and
 * the test that holds the shipped articles' diagrams to parsing
 * (`mermaidBlocks.test.ts`).
 *
 * Fences follow CommonMark: a run of three or more backticks (or tildes),
 * closed by a run of the same character at least as long with nothing after
 * it. A ```` ```mermaid ```` written *inside* a longer fence — an example of
 * how to write one, as the author guide shows — is that block's text, not a
 * diagram. An unclosed fence runs to the end of the text, as Markdown has it.
 *
 * Node-runnable (no imports): the script imports this file directly.
 */

export type MermaidBlock = {
  /** 1-based line of the diagram's first line of source (the line after the fence). */
  line: number;
  /** The diagram's source, without the fences. */
  source: string;
};

const FENCE = /^ {0,3}(`{3,}|~{3,})\s*([^\s`]*)?.*$/;

export const mermaidBlocks = (text: string): MermaidBlock[] => {
  const lines = text.split(/\r?\n/);
  const blocks: MermaidBlock[] = [];
  let open: { char: string; length: number; mermaid: boolean; start: number } | undefined;
  let body: string[] = [];
  lines.forEach((line, index) => {
    const fence = FENCE.exec(line);
    if (open === undefined) {
      if (fence === null) return;
      const run = fence[1];
      // A backtick fence's info string may not hold a backtick (CommonMark §4.5).
      if (run[0] === "`" && line.slice(line.indexOf(run) + run.length).includes("`")) return;
      open = { char: run[0], length: run.length, mermaid: (fence[2] ?? "").toLowerCase() === "mermaid", start: index + 2 };
      body = [];
      return;
    }
    const closing = /^ {0,3}(`{3,}|~{3,})\s*$/.exec(line);
    if (closing !== null && closing[1][0] === open.char && closing[1].length >= open.length) {
      if (open.mermaid) blocks.push({ line: open.start, source: body.join("\n") });
      open = undefined;
      return;
    }
    body.push(line);
  });
  if (open?.mermaid) blocks.push({ line: open.start, source: body.join("\n") });
  return blocks;
};

/** The diagram's `accTitle` — its name for a screen reader — or `undefined`. */
export const accTitleOf = (source: string): string | undefined => /^\s*accTitle\s*:\s*(.+)$/m.exec(source)?.[1]?.trim();

/**
 * Where mermaid's error points, in the file: its messages count lines from the
 * diagram's first ("Parse error on line 3"); this adds the block's offset.
 * `undefined` when the message names no line.
 */
export const fileLineOf = (block: MermaidBlock, message: string): number | undefined => {
  const match = /\bline (\d+)/i.exec(message);
  return match === null ? undefined : block.line + Number(match[1]) - 1;
};
