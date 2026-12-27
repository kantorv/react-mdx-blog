/**
 * **Files an article imports beside it** — today its images: the line the
 * MDX editor adds when an image goes into the article's folder,
 * `import hallPhoto from "./hall-photo.png"`, the name made from the file's,
 * so `<ArticleImage src={hallPhoto} … />` shows it; and what the editor
 * reads back from the content (the images it imports, how often a name is
 * used).
 */

/** A file the article imports beside it, by the name it binds and the file's path from the article. */
export type ArticleAsset = { name: string; file: string };

const IMPORT_LINE = /^\s*import\s+([A-Za-z_$][\w$]*)\s+from\s+["']([^"']+)["']/;

/** A name an article can bind: a JavaScript identifier. */
export const IDENTIFIER = /^[A-Za-z_$][\w$]*$/;

/** Every name the body binds at its top level — its imports and exports — which a new import may not take. */
export const namesIn = (body: string): Set<string> =>
  new Set([...body.matchAll(/^\s*(?:import\s+([A-Za-z_$][\w$]*)\s+from|export\s+(?:const|let|var|function)\s+([A-Za-z_$][\w$]*))/gm)].map((match) => match[1] ?? match[2]));

/**
 * A file's import name: its stem in camelCase — `hall-photo.png` →
 * `hallPhoto`, `2026-cover.jpg` → `image2026Cover` (a name may not start
 * with a digit) — numbered on when `taken` has it.
 */
export const importNameOf = (file: string, taken: ReadonlySet<string>): string => {
  const words = file
    .replace(/\.[A-Za-z0-9]+$/, "")
    .split(/[^A-Za-z0-9]+/)
    .filter(Boolean);
  const camel = words.map((word, index) => (index === 0 ? word.charAt(0).toLowerCase() + word.slice(1) : word.charAt(0).toUpperCase() + word.slice(1))).join("");
  const base = camel === "" ? "image" : /^[0-9]/.test(camel) ? `image${camel.charAt(0).toUpperCase()}${camel.slice(1)}` : camel;
  let name = base;
  for (let count = 2; taken.has(name); count += 1) name = `${base}${count}`;
  return name;
};

/**
 * The body with every fenced code block (```` ``` ```` or `~~~`) blanked, line for line: what is inside one is text an
 * article shows — an import there is an example, and MDX doesn't run it.
 */
const outsideFences = (body: string): string => {
  let fence: string | undefined;
  return body
    .split("\n")
    .map((line) => {
      const marker = /^[ \t]*(`{3,}|~{3,})/.exec(line)?.[1];
      if (fence === undefined) {
        if (marker === undefined) return line;
        fence = marker;
        return "";
      }
      if (marker !== undefined && marker[0] === fence[0] && marker.length >= fence.length && line.trim() === marker) fence = undefined;
      return "";
    })
    .join("\n");
};

/**
 * Every image the article imports, once each — what deleting it may take too, and what an `<ArticleImage src={…}>`
 * names. Imports inside fenced code are examples, not imports.
 */
export const articleAssetsOf = (body: string): ArticleAsset[] => {
  const assets: ArticleAsset[] = [];
  for (const match of outsideFences(body).matchAll(/^[ \t]*import\s+([A-Za-z_$][\w$]*)\s+from\s+["']([^"'\n]+\.(?:png|jpe?g|webp|gif))["']/gim)) {
    const [, name, file] = match;
    if (!assets.some((asset) => asset.name === name && asset.file === file)) assets.push({ name, file });
  }
  return assets;
};

/** The number of lines the body starts with that are imports. */
const leadingImports = (lines: readonly string[]): number => {
  let leading = 0;
  while (leading < lines.length && IMPORT_LINE.test(lines[leading])) leading += 1;
  return leading;
};

/**
 * The body importing an image beside the article — `import <name> from
 * "./<file>"`, after the imports it starts with, or at its top — unless it
 * imports that file already.
 */
export const withImageImport = (body: string, name: string, file: string): string => {
  if (articleAssetsOf(body).some((asset) => asset.file === `./${file}`)) return body;
  const line = `import ${name} from "./${file}"`;
  const lines = body.split("\n");
  const leading = leadingImports(lines);
  if (leading > 0) return [...lines.slice(0, leading), line, ...lines.slice(leading)].join("\n");
  return body.trim() === "" ? `${line}\n` : `${line}\n\n${body}`;
};

/** A name as a regular expression's text — `$` taken literally. */
const literal = (name: string) => name.replace(/\$/g, "\\$");

/**
 * How many times the content uses a name, its own definition aside — the
 * components reading an image. An import line is no use of anything, so a
 * file's path (`"./photo.png"`) is never counted.
 */
export const usesOf = (body: string, name: string): number => {
  const rest = body.replace(/^[ \t]*import\s[^\n]*$/gm, "");
  const found = (rest.match(new RegExp(`(?<![\\w$])${literal(name)}(?![\\w$])`, "g")) ?? []).length;
  // Its own `export const` — a definition, not a use.
  return Math.max(0, found - (new RegExp(`^[ \\t]*export\\s+(?:const|let|var|function)\\s+${literal(name)}(?![\\w$])`, "m").test(rest) ? 1 : 0));
};
