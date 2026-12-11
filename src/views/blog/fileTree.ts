/**
 * **A file tree, from its text** — what `<FileTree>` draws (`docEmbeds.tsx`):
 * one entry a line, nested by indentation (any consistent amount), a name and
 * after it, past a space, an optional note.
 *
 * ```text
 * src/
 *   views/
 *     blog/        the Blog's screens
 *   main.tsx       the entry
 * package.json
 * ```
 *
 * An entry is a folder when its name ends in `/` or lines under it are
 * indented deeper; the `/` is kept, or added, so a folder reads as one. A
 * name with `...` (or `…`) alone stands for "and more". Blank lines are
 * skipped. Pure, for the tests.
 */
export type FileTreeEntry = {
  name: string;
  note?: string;
  folder: boolean;
  /** `...` or `…`: "and more", drawn as such. */
  more: boolean;
  children: FileTreeEntry[];
};

export const parseFileTree = (text: string): FileTreeEntry[] => {
  const lines = text
    .split("\n")
    .map((line) => line.replace(/\s+$/, ""))
    .filter((line) => line.trim() !== "")
    .map((line) => {
      const indent = line.length - line.trimStart().length;
      const [name, ...rest] = line.trim().split(/\s+/);
      const note = rest.join(" ");
      return { indent, name, note: note === "" ? undefined : note };
    });
  const root: FileTreeEntry[] = [];
  // The open folders, each with the indentation its children sit at (deeper than its own).
  const stack: { indent: number; entries: FileTreeEntry[] }[] = [{ indent: -1, entries: root }];
  lines.forEach((line, index) => {
    while (stack.length > 1 && line.indent <= stack[stack.length - 1].indent) stack.pop();
    const next = lines[index + 1];
    const hasChildren = next !== undefined && next.indent > line.indent;
    const more = line.name === "..." || line.name === "…";
    const folder = !more && (line.name.endsWith("/") || hasChildren);
    const entry: FileTreeEntry = {
      name: folder && !line.name.endsWith("/") ? `${line.name}/` : line.name,
      note: line.note,
      folder,
      more,
      children: [],
    };
    stack[stack.length - 1].entries.push(entry);
    if (hasChildren) stack.push({ indent: line.indent, entries: entry.children });
  });
  return root;
};
