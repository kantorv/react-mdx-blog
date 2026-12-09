#!/usr/bin/env node
/**
 * **Mermaid diagrams, checked and drawn — with what is already installed.**
 *
 *   yarn diagrams:check [paths…]                 every ```mermaid block parses (and has an accTitle)
 *   yarn diagrams:render <input> [options]       a diagram to SVG or PNG
 *
 * Why this exists: `npx @mermaid-js/mermaid-cli` fetches mermaid-cli and
 * puppeteer, and puppeteer then fetches (or fails to find) a Chrome of its
 * own — the network, a version pin and a sandbox, every time. This script
 * fetches nothing:
 *
 * - **check** parses with the `mermaid` package the site itself draws with
 *   (its `node_modules` copy, so the version is the site's), in Node over
 *   jsdom — no browser.
 * - **render** lays the diagram out in a real browser (Mermaid measures text,
 *   which needs one), but drives *any* Chrome or Chromium on the machine over
 *   the DevTools protocol with Node's own WebSocket — no puppeteer or
 *   Playwright, so no browser version to match. It looks in `CHROME_PATH`,
 *   then the PATH, the usual install folders, then the Playwright and
 *   puppeteer caches.
 *
 * Both use the site's settings (`drawMermaid.ts`): strict security, no HTML
 * labels, the `default` or `dark` theme — so a file renders as a Blog page
 * draws it.
 *
 * The how-to for people is the Blog article `writing-an-article/diagrams.mdx`;
 * the rule for agents is `.claude/rules/blog.md` §9. Run `--help` for options.
 */

import { spawn } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync, accessSync, constants } from "node:fs";
import { createRequire } from "node:module";
import { homedir, platform, tmpdir } from "node:os";
import { basename, delimiter, dirname, extname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { accTitleOf, fileLineOf, mermaidBlocks } from "../src/lib/mermaidBlocks.ts";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(import.meta.url);
const SKIP_DIRS = new Set(["node_modules", ".git", "dist", "dist-ssr", "coverage", "mermaid-out"]);
const TEXT_EXTENSIONS = new Set([".md", ".mdx", ".mmd", ".mermaid"]);
const DIAGRAM_EXTENSIONS = new Set([".mmd", ".mermaid"]);

/** The site's mermaid settings (`src/design-system/patterns/content/MermaidDiagram/drawMermaid.ts`). */
const mermaidConfig = (dark) => ({ startOnLoad: false, securityLevel: "strict", htmlLabels: false, suppressErrorRendering: true, theme: dark ? "dark" : "default" });

const HELP = `Mermaid diagrams, checked and drawn with this repository's own mermaid — nothing is downloaded.

  yarn diagrams:check [paths…]
      Parse every \`\`\`mermaid block in the given files or folders (default: the whole
      repository, without node_modules and builds) and every .mmd file. Names the file and
      line of each error; warns about a diagram with no accTitle. Exit 1 on an error.
      --require-title   a diagram with no accTitle is an error, not a warning

  yarn diagrams:render <input> [options]
      <input>  a .mmd file (the whole file is one diagram), a .md/.mdx file (each of its
               diagrams), or - to read one diagram from stdin
      --out <path>      a file for one diagram, a folder for several
                        (default: mermaid-out/, which git ignores)
      --format svg|png  default: from --out's extension, else svg
      --theme light|dark                default: light
      --background <css colour>         default: white (light), #121212 (dark); "transparent" for none
      --scale <n>       PNG pixel density, default 2
      --block <n>       only the n-th diagram of a .md/.mdx file (1-based)
      CHROME_PATH=<executable>          the browser to use, when the search does not find one

Examples:
  yarn -s diagrams:check src/views/blog/articles
  yarn -s diagrams:render docs/flow.mmd --out docs/flow.svg
  printf 'flowchart LR\\n  a --> b\\n' | yarn -s diagrams:render - --out /tmp/ab.png
`;

// ─── arguments ────────────────────────────────────────────────────────────────

const parseArgs = (argv) => {
  const options = {};
  const positional = [];
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "-h" || arg === "--help") options.help = true;
    else if (arg === "--require-title") options.requireTitle = true;
    else if (arg.startsWith("--")) {
      const [key, inline] = arg.slice(2).split("=", 2);
      const value = inline ?? argv[(i += 1)];
      if (value === undefined) fail(`--${key} needs a value.`);
      options[key] = value;
    } else positional.push(arg);
  }
  return { options, positional };
};

function fail(message) {
  console.error(`mermaid: ${message}`);
  process.exit(2);
}

// ─── files ────────────────────────────────────────────────────────────────────

const walk = (path, found) => {
  const stat = statSync(path);
  if (stat.isFile()) {
    if (TEXT_EXTENSIONS.has(extname(path))) found.push(path);
    return found;
  }
  for (const entry of readdirSync(path, { withFileTypes: true })) {
    if (entry.isDirectory() && (SKIP_DIRS.has(entry.name) || entry.name.startsWith(".") && entry.name !== ".claude")) continue;
    if (entry.isDirectory() || entry.isFile()) walk(join(path, entry.name), found);
  }
  return found;
};

/** The diagrams in a file: a .mmd is one diagram, a Markdown file its fenced blocks. */
const diagramsIn = (path, text) =>
  DIAGRAM_EXTENSIONS.has(extname(path)) ? (text.trim() === "" ? [] : [{ line: 1, source: text }]) : mermaidBlocks(text);

/** Mermaid counts lines from the diagram's first; say so beside the file's line. */
const ofTheDiagram = (message) => message.replace(/\bon line (\d+)/i, "on line $1 of the diagram");

const shown = (path) => relative(process.cwd(), path) || path;

// ─── check: parse in Node ─────────────────────────────────────────────────────

const loadMermaidForParsing = async () => {
  const { JSDOM } = require("jsdom");
  const dom = new JSDOM("<!doctype html><html><body></body></html>", { pretendToBeVisual: true });
  for (const key of ["window", "document", "navigator", "Element", "HTMLElement", "SVGElement", "DOMParser", "XMLSerializer", "MutationObserver"]) {
    Object.defineProperty(globalThis, key, { value: key === "window" ? dom.window : dom.window[key], configurable: true, writable: true });
  }
  const { default: mermaid } = await import("mermaid");
  mermaid.initialize(mermaidConfig(false));
  return mermaid;
};

const check = async (paths, { requireTitle }) => {
  const roots = paths.length === 0 ? [ROOT] : paths.map((path) => resolve(path));
  for (const root of roots) if (!existsSync(root)) fail(`${root}: no such file or folder.`);
  const files = roots.flatMap((root) => walk(root, []));
  const mermaid = await loadMermaidForParsing();
  let diagrams = 0;
  let errors = 0;
  let untitled = 0;
  for (const file of files) {
    for (const block of diagramsIn(file, readFileSync(file, "utf8"))) {
      diagrams += 1;
      try {
        await mermaid.parse(block.source);
      } catch (error) {
        errors += 1;
        const message = String(error?.message ?? error);
        console.error(`${shown(file)}:${fileLineOf(block, message) ?? block.line}: ${ofTheDiagram(message.split("\n")[0])}`);
        const detail = message.split("\n").slice(1).join("\n").trim();
        if (detail !== "") console.error(detail.replace(/^/gm, "    "));
        continue;
      }
      if (accTitleOf(block.source) === undefined) {
        untitled += 1;
        const say = requireTitle ? console.error : console.warn;
        say(`${shown(file)}:${block.line}: ${requireTitle ? "error" : "warning"}: no accTitle — the diagram's name for a screen reader`);
      }
    }
  }
  const titleErrors = requireTitle ? untitled : 0;
  console.log(
    `mermaid ${require("mermaid/package.json").version}: ${diagrams} diagram(s) in ${files.length} file(s); ${errors} that do not parse; ${untitled} without an accTitle.`,
  );
  process.exit(errors + titleErrors > 0 ? 1 : 0);
};

// ─── render: a browser over the DevTools protocol ─────────────────────────────

const isExecutable = (path) => {
  try {
    accessSync(path, constants.X_OK);
    return statSync(path).isFile();
  } catch {
    return false;
  }
};

/** The newest version folder first (`chromium-1248` before `chromium-1200`). */
const newestFirst = (names) => [...names].sort((a, b) => b.localeCompare(a, undefined, { numeric: true }));

const cacheCandidates = (folder, prefixes, tails) => {
  if (!existsSync(folder)) return [];
  const versions = newestFirst(readdirSync(folder).filter((name) => prefixes.some((prefix) => name.startsWith(prefix))));
  return versions.flatMap((version) => tails.map((tail) => join(folder, version, tail)));
};

/** Every place a Chrome or Chromium may be, in the order they are tried. */
const browserCandidates = () => {
  const home = homedir();
  const onPath = (process.env.PATH ?? "")
    .split(delimiter)
    .flatMap((dir) => ["google-chrome", "google-chrome-stable", "chromium", "chromium-browser", "chrome", "chrome.exe", "msedge"].map((name) => join(dir, name)));
  const playwright = join(home, platform() === "darwin" ? "Library/Caches/ms-playwright" : ".cache/ms-playwright");
  const puppeteer = join(home, ".cache/puppeteer");
  return [
    process.env.CHROME_PATH,
    process.env.PUPPETEER_EXECUTABLE_PATH,
    ...onPath,
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Chromium.app/Contents/MacOS/Chromium",
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
    ...cacheCandidates(playwright, ["chromium-"], ["chrome-linux64/chrome", "chrome-linux/chrome", "chrome-mac/Chromium.app/Contents/MacOS/Chromium", "chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing", "chrome-win/chrome.exe"]),
    ...cacheCandidates(playwright, ["chromium_headless_shell-"], ["chrome-headless-shell-linux64/chrome-headless-shell", "chrome-linux/headless_shell"]),
    ...cacheCandidates(join(puppeteer, "chrome"), ["linux-", "mac", "win"], ["chrome-linux64/chrome", "chrome-mac-x64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing", "chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing", "chrome-win64/chrome.exe"]),
    ...cacheCandidates(join(puppeteer, "chrome-headless-shell"), ["linux-", "mac", "win"], ["chrome-headless-shell-linux64/chrome-headless-shell"]),
  ].filter((path) => typeof path === "string" && path !== "");
};

const findBrowser = () => {
  const tried = browserCandidates();
  const found = tried.find(isExecutable);
  if (found === undefined) {
    fail(
      "no Chrome or Chromium found. Install Google Chrome, or point CHROME_PATH at any Chrome, Chromium or Edge executable.\nLooked in:\n  " +
        [...new Set(tried)].slice(0, 30).join("\n  "),
    );
  }
  return found;
};

/** A browser and one page in it, over its DevTools WebSocket (Node's global `WebSocket`). */
const openBrowser = async () => {
  if (typeof WebSocket !== "function") fail(`this needs Node 22 or later (a global WebSocket); this is ${process.version}.`);
  const executable = findBrowser();
  const profile = mkdtempSync(join(tmpdir(), "mermaid-chrome-"));
  const args = ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "--no-first-run", "--no-default-browser-check", "--disable-gpu", "--disable-extensions", "--hide-scrollbars", "--mute-audio"];
  if (typeof process.getuid === "function" && process.getuid() === 0) args.push("--no-sandbox"); // Chrome refuses root otherwise (a container)
  const child = spawn(executable, [...args, "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
  let stderr = "";
  const endpoint = await new Promise((resolveEndpoint, reject) => {
    const timer = setTimeout(() => reject(new Error(`${executable} did not start within 30 s.\n${stderr.slice(-2000)}`)), 30_000);
    child.stderr.on("data", (chunk) => {
      stderr += chunk;
      const match = /DevTools listening on (ws:\/\/\S+)/.exec(stderr);
      if (match !== null) {
        clearTimeout(timer);
        resolveEndpoint(match[1]);
      }
    });
    child.on("error", (error) => {
      clearTimeout(timer);
      reject(error);
    });
    child.on("exit", (code) => {
      clearTimeout(timer);
      reject(new Error(`${executable} exited (${code}) before it was ready.\n${stderr.slice(-2000)}`));
    });
  });

  const socket = new WebSocket(endpoint);
  await new Promise((ready, reject) => {
    socket.addEventListener("open", ready, { once: true });
    socket.addEventListener("error", () => reject(new Error(`could not reach ${endpoint}`)), { once: true });
  });
  let nextId = 0;
  const pending = new Map();
  socket.addEventListener("message", (event) => {
    const message = JSON.parse(String(event.data));
    const waiting = pending.get(message.id);
    if (waiting === undefined) return;
    pending.delete(message.id);
    if (message.error !== undefined) waiting.reject(new Error(`${waiting.method}: ${message.error.message}`));
    else waiting.resolve(message.result);
  });
  const send = (method, params = {}, sessionId) =>
    new Promise((resolveResult, reject) => {
      nextId += 1;
      pending.set(nextId, { resolve: resolveResult, reject, method });
      socket.send(JSON.stringify({ id: nextId, method, params, ...(sessionId !== undefined && { sessionId }) }));
    });

  const { targetId } = await send("Target.createTarget", { url: "about:blank" });
  const { sessionId } = await send("Target.attachToTarget", { targetId, flatten: true });
  const page = (method, params) => send(method, params, sessionId);
  const evaluate = async (expression) => {
    const { result, exceptionDetails } = await page("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
    if (exceptionDetails !== undefined) throw new Error(exceptionDetails.exception?.description ?? exceptionDetails.text);
    return result.value;
  };

  const close = async () => {
    try {
      await Promise.race([send("Browser.close"), new Promise((done) => setTimeout(done, 2000))]);
    } catch {
      // already going
    }
    socket.close();
    child.kill();
    await new Promise((done) => setTimeout(done, 200));
    rmSync(profile, { recursive: true, force: true });
  };
  return { executable, page, evaluate, close };
};

const DRAW = (source, dark, background) => `(async () => {
  const config = ${JSON.stringify(mermaidConfig(dark))};
  mermaid.initialize(config);
  const source = ${JSON.stringify(source)};
  try {
    await mermaid.parse(source);
  } catch (error) {
    return { error: String(error && error.message || error) };
  }
  const { svg } = await mermaid.render("diagram-" + Math.random().toString(36).slice(2), source);
  document.body.innerHTML = '<div id="frame" style="display:inline-block;padding:16px;background:${background}">' + svg + "</div>";
  const element = document.querySelector("#frame svg");
  // Mermaid sizes the SVG to its container (width 100%, a max-width): a file of its own gets its natural size.
  const viewBox = element.viewBox && element.viewBox.baseVal;
  if (viewBox && viewBox.width > 0) {
    element.setAttribute("width", String(Math.ceil(viewBox.width)));
    element.setAttribute("height", String(Math.ceil(viewBox.height)));
    element.style.maxWidth = "";
  }
  ${background === "transparent" ? "" : `element.style.backgroundColor = ${JSON.stringify(background)};`}
  const box = document.querySelector("#frame").getBoundingClientRect();
  return { svg: element.outerHTML, width: Math.ceil(box.width), height: Math.ceil(box.height) };
})()`;

const render = async (input, options) => {
  if (input === undefined) fail("render needs an input: a .mmd, .md or .mdx file, or - for stdin. --help shows the options.");
  const theme = options.theme ?? "light";
  if (theme !== "light" && theme !== "dark") fail(`--theme is light or dark, not ${theme}.`);
  const dark = theme === "dark";
  const background = options.background ?? (dark ? "#121212" : "white");
  const scale = Number(options.scale ?? 2);
  if (!(scale > 0 && scale <= 8)) fail(`--scale is a number from 1 to 8, not ${options.scale}.`);

  const fromStdin = input === "-";
  const text = fromStdin ? readFileSync(0, "utf8") : readFileSync(resolve(input), "utf8");
  const name = fromStdin ? "diagram" : basename(input, extname(input));
  let diagrams = fromStdin ? [{ line: 1, source: text }] : diagramsIn(input, text).map((block, index) => ({ ...block, index: index + 1 }));
  if (fromStdin) diagrams = [{ ...diagrams[0], index: 1 }];
  if (options.block !== undefined) {
    const wanted = Number(options.block);
    diagrams = diagrams.filter((diagram) => diagram.index === wanted);
    if (diagrams.length === 0) fail(`${input} has no diagram ${options.block}.`);
  }
  if (diagrams.length === 0) fail(`${input} has no mermaid diagram.`);

  const outExtension = options.out !== undefined ? extname(options.out).slice(1).toLowerCase() : "";
  const format = (options.format ?? (outExtension === "png" || outExtension === "svg" ? outExtension : "svg")).toLowerCase();
  if (format !== "svg" && format !== "png") fail(`--format is svg or png, not ${format}.`);
  const single = diagrams.length === 1;
  const outFile = (diagram) => {
    if (options.out !== undefined && single && outExtension !== "") return resolve(options.out);
    const folder = resolve(options.out ?? join(ROOT, "mermaid-out"));
    const suffix = single && options.block === undefined && DIAGRAM_EXTENSIONS.has(extname(input)) ? "" : `-${diagram.index}`;
    return join(folder, `${name}${suffix}.${format}`);
  };

  const mermaidBundle = readFileSync(require.resolve("mermaid/dist/mermaid.min.js"), "utf8");
  const browser = await openBrowser();
  let failed = 0;
  try {
    await browser.page("Emulation.setDeviceMetricsOverride", { width: 4000, height: 3000, deviceScaleFactor: 1, mobile: false });
    await browser.evaluate(mermaidBundle);
    await browser.evaluate(`document.body.style.margin = "0"; document.body.style.background = ${JSON.stringify(background === "transparent" ? "transparent" : background)}; true`);
    for (const diagram of diagrams) {
      const where = fromStdin ? "stdin" : `${shown(input)}:${diagram.line}`;
      const drawn = await browser.evaluate(DRAW(diagram.source, dark, background));
      if (drawn.error !== undefined) {
        failed += 1;
        const line = fromStdin ? undefined : fileLineOf(diagram, drawn.error);
        console.error(`${fromStdin ? "stdin" : `${shown(input)}:${line ?? diagram.line}`}: ${ofTheDiagram(drawn.error.split("\n")[0])}`);
        const detail = drawn.error.split("\n").slice(1).join("\n").trim();
        if (detail !== "") console.error(detail.replace(/^/gm, "    "));
        continue;
      }
      const target = outFile(diagram);
      mkdirSync(dirname(target), { recursive: true });
      if (format === "svg") {
        writeFileSync(target, `<?xml version="1.0" encoding="UTF-8"?>\n${drawn.svg}\n`);
      } else {
        await browser.page("Emulation.setDeviceMetricsOverride", { width: drawn.width, height: drawn.height, deviceScaleFactor: 1, mobile: false });
        if (background === "transparent") await browser.page("Emulation.setDefaultBackgroundColorOverride", { color: { r: 0, g: 0, b: 0, a: 0 } });
        const { data } = await browser.page("Page.captureScreenshot", { format: "png", clip: { x: 0, y: 0, width: drawn.width, height: drawn.height, scale }, captureBeyondViewport: true });
        writeFileSync(target, Buffer.from(data, "base64"));
      }
      console.log(`${where} → ${shown(target)}`);
    }
  } finally {
    await browser.close();
  }
  process.exit(failed > 0 ? 1 : 0);
};

// ─── main ─────────────────────────────────────────────────────────────────────

const [command, ...rest] = process.argv.slice(2);
const { options, positional } = parseArgs(rest);
if (command === undefined || command === "help" || options.help || command === "-h" || command === "--help") {
  console.log(HELP);
  process.exit(0);
}
if (command === "check") await check(positional, options);
else if (command === "render") await render(positional[0], options);
else if (command === "which-browser") console.log(findBrowser());
else fail(`unknown command ${command} — check, render or which-browser. --help shows them.`);
