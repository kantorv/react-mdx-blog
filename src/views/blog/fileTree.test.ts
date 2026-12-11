import { describe, expect, it } from "vitest";

import { parseFileTree } from "./fileTree";

describe("parseFileTree", () => {
  it("nests entries by indentation, folders by a trailing slash or children, notes after the name", () => {
    const tree = parseFileTree(`
src/
  views/
    blog/        the Blog's screens
  main.tsx       the entry
package.json
`);
    expect(tree).toEqual([
      {
        name: "src/",
        folder: true,
        more: false,
        note: undefined,
        children: [
          {
            name: "views/",
            folder: true,
            more: false,
            note: undefined,
            children: [{ name: "blog/", folder: true, more: false, note: "the Blog's screens", children: [] }],
          },
          { name: "main.tsx", folder: false, more: false, note: "the entry", children: [] },
        ],
      },
      { name: "package.json", folder: false, more: false, note: undefined, children: [] },
    ]);
  });

  it("makes an entry with children a folder, adding its slash; takes any consistent indentation and skips blank lines", () => {
    const [docs] = parseFileTree("docs\n    a.md\n\n    b.md\n");
    expect(docs.name).toBe("docs/");
    expect(docs.folder).toBe(true);
    expect(docs.children.map((child) => child.name)).toEqual(["a.md", "b.md"]);
  });

  it("reads ... and … as \"and more\", never a folder", () => {
    const [src] = parseFileTree("src/\n  a.ts\n  ...\n");
    expect(src.children[1]).toMatchObject({ name: "...", more: true, folder: false });
    expect(parseFileTree("…")[0].more).toBe(true);
  });

  it("closes a folder when the indentation goes back", () => {
    const tree = parseFileTree("a/\n  b/\n    c.ts\n  d.ts\ne.ts");
    expect(tree.map((entry) => entry.name)).toEqual(["a/", "e.ts"]);
    expect(tree[0].children.map((entry) => entry.name)).toEqual(["b/", "d.ts"]);
    expect(tree[0].children[0].children.map((entry) => entry.name)).toEqual(["c.ts"]);
  });

  it("gives nothing for nothing", () => {
    expect(parseFileTree("")).toEqual([]);
    expect(parseFileTree("\n  \n")).toEqual([]);
  });
});
