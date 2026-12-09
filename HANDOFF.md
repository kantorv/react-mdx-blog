# Where the work stands, and what comes next

Handoff written 2026-12-09 (the extraction is finished, checked and committed; the user then asked for this file,
`ARCHITECTURE.md` and `kanban.jsonl`). Read `CLAUDE.md` first, then `ARCHITECTURE.md`, then this file; the board is
`kanban.jsonl`. To resume: "Read HANDOFF.md and continue."

## Where we stopped

The template is done: the Blog, its MDX editor, the sidebar tree, the shell, the MUI themes, both languages, the SEO
head and static build, and the 55 design-system components they use, cut from `react-mui-app-boilerplate-2026` at
`e171dfc`. Every check passes (below). Nothing is in progress. Four follow-ups are waiting on the user's decision
(below); **don't start T01–T04 before they answer**.

## How we work (agreed with the user)

- The goal, in the user's words (2026-12-09): extract "just the mdx blog part and its editor, so we can supply it like
  documentation site template … not clone the whole application with all its design system … the blog part, the
  sidebar trees, components"; "each our project we will need some documentation site. We will reference this
  boilerplate." And: "I want it to be based on MUI, just like original app."
- Commit and push only when asked (`CLAUDE.md`, "Git"). The user asked on 2026-12-09 to initialise git and add the
  project's files: that covered the commits so far and this one. There is no remote; don't create one or push
  without being asked.
- Names stay the boilerplate's (`blog`, `/blog/*`) unless the user decides otherwise (T01): chosen in the session so
  fixes port both ways; the user has not overruled or confirmed it.

## Git state

- Branch `main`, the only branch. No remote, no stash, one worktree.
- Commits: `e58ba0a` import, `d431f7f` strip, `48abf76` design-system prune, `508bde8` docs, then the commit adding
  this file, `ARCHITECTURE.md`, `kanban.jsonl` and `scripts/design-system-usage.cjs`.
- To publish, when the user says so (T05): create the GitHub repo (name and visibility are the user's call), `git
  remote add origin <url>`, `git push -u origin main`.

## Open decisions (waiting on the user)

Offered at the end of the extraction and not answered yet:

1. Rename `blog` to `docs` (paths, route, catalog keys, rules)?
   Recommended, not yet agreed: keep `blog` in the template, so the boilerplate's fixes apply unchanged; rename in a
   project's copy only if its URLs matter.
2. A docs-only sidebar (`handle.sidebarScope: "blog"` on `/blog/*` and `/`)?
   Recommended, not yet agreed: yes for real docs sites; it is one line per route.
3. Should `/` go straight to the docs, rather than Home's card per section?
   Recommended, not yet agreed: render the Blog's root index at `/` rather than redirect, so the static page at `/`
   keeps content.
4. Add docs embeds: a callout (note / tip / warning) and an API/props table?
   Recommended, not yet agreed: a callout first, over the design system's `InlineAlert`.

## Done

- D01–D05 in `kanban.jsonl`, each with its commit and result.
- What was removed from the boilerplate and how to bring a part back: `CLAUDE.md`, "The upstream".
- How it fits together: `ARCHITECTURE.md`.
- Checks at `508bde8` (2026-12-09): `yarn test:run` 2,274 tests pass (110 files); `yarn lint` clean; `yarn build`
  OK; `yarn check:blog-build` OK; `VITE_SITE_URL=https://example.org yarn build:static` + `yarn check:static-build` OK
  (16 pages). Headless Chromium against `yarn mdx-editor`: `/`, `/blog`, an article in English and Hebrew (RTL), the
  editor's lobby and editor, `/dev/design`, Settings — correct titles and `h1`s, no console errors.

## To do, in order

1. Ask decisions 1–4 if the user hasn't answered; then T01–T04 in the order they choose (`kanban.jsonl` has each
   one's plan).
2. T05: push, when asked.
3. T06: first real use — copy the template for a project (`CLAUDE.md`, "Starting a project's docs site") and bring
   anything it lacked back here.

## Environment and gotchas

- Node 24.22.2 from `fnm`; Yarn classic 1.22.22. Never `npm install` (it writes a `package-lock.json`).
- `yarn test:run` takes about 30 s (2,274 tests). The production build warns of chunks over 500 kB (MUI and
  mermaid's diagram engines); expected.
- The blog route is lazy: a test that navigates there and reads `router.state.location` must `waitFor` it
  (`sidebarCollapse.test.tsx`).
- `node scripts/design-system-usage.cjs [why]` lists used and unused design-system components (TypeScript's own symbol
  resolution through the barrels). At this handoff: 51 used by the app, 4 only by galleries and tests, 0 unused.
- Browser checks: Playwright is not a dependency; `require` it from
  `~/projects/chess-app/chessapp-analyze-v1/node_modules/playwright` in a script under `/tmp`. The session's script
  (`/tmp/mdxblog-check/check.cjs`) and screenshots are temporary and may be gone.
- The MDX editor's preview has two `h1`s (the editor's and the article's): expected upstream behaviour, not a bug.
