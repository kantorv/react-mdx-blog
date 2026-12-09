#!/usr/bin/env node
/**
 * **Which design-system components are used** — `node scripts/design-system-usage.cjs [why]`.
 *
 * Resolves every named import through the section barrels (the TypeScript compiler's own symbol resolution) from
 * the app's code (everything in `src/` outside `src/design-system/`, tests excluded), then adds, to a fixpoint, what
 * the galleries and tests of the components so reached import. Prints JSON: `viaApp` (the app uses them), `viaDevOnly`
 * (only a kept component's gallery or test does), `drop` (nothing does). With `why`, also prints on stderr who pulls
 * each dev-only one in.
 *
 * Written for the extraction from react-mui-app-boilerplate-2026 (2026-12-09: 55 kept, 76 dropped; `ARCHITECTURE.md`);
 * run it after porting components in or removing a screen, to see what became unused.
 */
const path = require("path");
const fs = require("fs");
const root = path.resolve(__dirname, "..");
const ts = require(path.join(root, "node_modules/typescript"));
const src = path.join(root, "src");
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
const all = walk(src).filter((f) => /\.(ts|tsx)$/.test(f));
const cfg = ts.parseJsonConfigFileContent(ts.readConfigFile(path.join(root, "tsconfig.test.json"), ts.sys.readFile).config, ts.sys, root);
const program = ts.createProgram(all, { ...cfg.options, noEmit: true });
const checker = program.getTypeChecker();
const DS = path.join(src, "design-system");
const unitOf = (f) => { // component folder id or null
  const rel = path.relative(DS, f).split(path.sep);
  if ((rel[0] === "components" || rel[0] === "patterns") && rel.length >= 4) return rel.slice(0, 3).join("/");
  return null;
};
const isTest = (f) => /\.test\.tsx?$/.test(f) || f.includes(`${path.sep}src${path.sep}test${path.sep}`);
const isGallery = (f) => /\.gallery\.tsx$/.test(f);
const deps = new Map();
function depsOf(file) {
  if (deps.has(file)) return deps.get(file);
  const out = new Set(); deps.set(file, out);
  const sf = program.getSourceFile(file); if (!sf) return out;
  const addSym = (sym) => {
    if (!sym) return;
    if (sym.flags & ts.SymbolFlags.Alias) sym = checker.getAliasedSymbol(sym);
    for (const d of sym.declarations ?? []) { const fn = d.getSourceFile().fileName; if (fn.startsWith(src)) out.add(path.resolve(fn)); }
  };
  const visit = (node) => {
    if ((ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) && node.moduleSpecifier) {
      const msym = checker.getSymbolAtLocation(node.moduleSpecifier);
      const mfile = msym?.declarations?.[0]?.getSourceFile().fileName;
      const clause = ts.isImportDeclaration(node) ? node.importClause : null;
      const named = ts.isImportDeclaration(node) ? clause?.namedBindings : node.exportClause;
      if (named && (ts.isNamedImports(named) || ts.isNamedExports(named))) {
        for (const el of named.elements) addSym(checker.getSymbolAtLocation(el.name));
        if (clause?.name && mfile) out.add(path.resolve(mfile));
      } else if (mfile && mfile.startsWith(src)) out.add(path.resolve(mfile));
    } else if (ts.isCallExpression(node) && node.expression.kind === ts.SyntaxKind.ImportKeyword) {
      const arg = node.arguments[0];
      if (arg && ts.isStringLiteral(arg)) {
        const r = ts.resolveModuleName(arg.text, file, cfg.options, ts.sys).resolvedModule;
        if (r && r.resolvedFileName.startsWith(src)) out.add(path.resolve(r.resolvedFileName));
      }
    }
    ts.forEachChild(node, visit);
  };
  visit(sf);
  return out;
}
const roots = all.filter((f) => !f.startsWith(DS + path.sep) && !isTest(f));
const reached = new Set();
const stack = [...roots];
const push = (f) => { if (!reached.has(f)) { reached.add(f); stack.push(f); } };
roots.forEach((r) => reached.add(r));
const keptUnits = new Set();
const drain = () => { while (stack.length) { const f = stack.pop(); const u = unitOf(f); if (u) keptUnits.add(u); for (const d of depsOf(f)) push(d); } };
drain();
const viaApp = new Set(keptUnits);
// Fixpoint: galleries and tests of kept units pull in what they use.
let changed = true;
while (changed) {
  changed = false;
  for (const f of all) {
    const u = unitOf(f);
    if (u && keptUnits.has(u) && (isGallery(f) || isTest(f)) && !reached.has(f)) { push(f); changed = true; }
  }
  drain();
}
const allUnits = new Set(all.map(unitOf).filter(Boolean));
const out = { viaApp: [...viaApp].sort(), viaDevOnly: [...keptUnits].filter((u) => !viaApp.has(u)).sort(), drop: [...allUnits].filter((u) => !keptUnits.has(u)).sort() };
console.log(JSON.stringify(out, null, 1));
// Who pulls each dev-only unit in
if (process.argv[2] === "why") {
  for (const u of out.viaDevOnly) {
    const by = [...reached].filter((f) => [...depsOf(f)].some((d) => unitOf(d) === u) && unitOf(f) !== u).map((f) => path.relative(src, f));
    console.error(u, "<=", by.join(", "));
  }
}
