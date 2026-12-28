# Where the work stands, and what comes next

Handoff written 2026-12-09 (the four decisions built and committed in `41b0673`; then T07 decided — Markdown tables —
and the start page's tab title changed, T08).
Read `CLAUDE.md` first, then `ARCHITECTURE.md`, then this file; the board is `kanban.jsonl`. To resume: "Read
HANDOFF.md and continue."

## Where we stopped

The template is done and the user's four decisions of 2026-12-09 are in: the `blog` names stay; `/` is a start page
written as an MDX article (`src/views/blog/articles/start.mdx` + `start.he.mdx`), laid out like an article page;
the sidebar on `/` and `/blog/*` holds the docs alone, Development pinned at its foot; and a `Callout` embed (note /
tip / warning / danger). Since then: the API/props table stays a plain Markdown table (T07, the user: "markdown tables
are fine" — nothing built), and `/`'s tab reads the start article's title, "Welcome — MDX Blog" (T08); the Git workflow rule is in `CLAUDE.md`
(T09); the Blog has a screenshot guide to the MDX editor, `writing-an-article/mdx-editor.mdx` (T10); and Mermaid has one way
in: `yarn diagrams:check` / `yarn diagrams:render` (`scripts/mermaid.mjs`, no downloads) with the article
`writing-an-article/diagrams.mdx` (T12); and adding a language is a guided, compile-checked path with the article
`running-the-site/languages.mdx` (T13). On 2026-12-10/11: the repository is on GitHub (T05; a fake Stripe-shaped
placeholder key in a gallery demo was blocked by push protection, now `demo_key_…`, T15, also in the boilerplate on its
unpushed branch `feature/placeholder-api-key`); and GitHub Actions (T16): CI on pull requests, *Cut release* /
*Release* with a `development` branch, each release deployed to GitHub Pages (`.claude/rules/releases.md`). The first
release, **v0.1.0**, went through end to end on 2026-12-11 (PR #1; tag, GitHub Release, version commit, back-merge,
deploy) and is live at https://kantorv.github.io/react-mdx-blog/. It showed that the release pull request got no CI
(opened by `GITHUB_TOKEN`); fixed in T17, which ships with the next release.

## How we work (agreed with the user)

- The goal, in the user's words (2026-12-09): extract "just the mdx blog part and its editor, so we can supply it like
  documentation site template … not clone the whole application with all its design system … the blog part, the
  sidebar trees, components"; "each our project we will need some documentation site. We will reference this
  boilerplate." And: "I want it to be based on MUI, just like original app."
- Decisions, 2026-12-09: "1. keep blog 2. ok [docs-only sidebar] 3. yes, i want some startpage.mdx article like this
  [a screenshot of the First steps article page] 4. ok [the callout first]".
- Git workflow (`CLAUDE.md`, "Git workflow", the user 2026-12-09: "After each logical change, make commit. Each new
  feature starts with issue key from kanban.jsonl and create a branch like feature/issue key-slug"): a kanban key per
  piece of work, a `feature/<KEY>-<slug>` branch, a commit per logical change (message starting with the key), merged
  `--no-ff` into `development` when done (since T16, 2026-12-11: `main` changes only by a release,
  `.claude/rules/releases.md`). Push only when asked.

## Git state

- Branches `development` (features merge here) and `main` (releases only); feature branches are merged and deleted
  when done. Remote `origin` = `git@github.com:kantorv/react-mdx-blog.git` (T05, pushed by the user 2026-12-10).
- Commits: `e58ba0a` import, `d431f7f` strip, `48abf76` design-system prune, `508bde8` docs, `52975cf` handoff files,
  then the commit with the start page, the scoped sidebar, the callout and this file.
- Releases and the GitHub Pages deploy: Actions → *Cut release*, then merge its pull request (`releases.md` §3; the
  repository settings it needs, §4).

## Open decisions (waiting on the user)

None. (Settled: T07 — API/props tables are Markdown tables; a checked `PropsTable` embed only if a project's docs come
to need typed columns, built as `blog.md` §4 lists.)

## Done

- Series (T30, 2026-12-28): `articles/series/<name>.mdx` lists its articles in order; one series per article (the user).
  `blog.md` §1 and §3; how to write one, the author guide's "Series". Left out, for when a site asks: a part's
  "Part N" on its card, and series in the Blog list's search.
- D01–D06 and T01–T04, T07–T10, T12, T13 in `kanban.jsonl`, each with its result.
- Languages (T13): every place a language needs something is a `Record<AppLanguage, …>` (catalogs in `i18n.ts`,
  `language` names in `en.ts`, `MUI_LOCALES` in `AppThemeWithLang.tsx`, `OG_LOCALES`), so adding one to
  `languages.ts` makes `yarn build` list the rest. Proven by adding Arabic in a throwaway worktree. The how-to:
  `running-the-site/languages.mdx`; the agents' version: `theming-and-languages.md` §5. Removing one is T14.
- Diagrams (T12): `scripts/mermaid.mjs` (check in Node over jsdom; render through any local Chrome over the DevTools
  protocol — `node scripts/mermaid.mjs which-browser` says which), `src/lib/mermaidBlocks.ts` (+ test: every diagram
  in the repo parses and has an `accTitle`), `blog.md` §9, the article `writing-an-article/diagrams.mdx`. Never
  `npx @mermaid-js/mermaid-cli`. Other projects can copy the two files (they need `mermaid` and `jsdom`).
- The editor guide (T10): `writing-an-article/mdx-editor.mdx` + `.he.mdx`, its screenshots `mdx-editor-*.png` beside it.
  To retake them: `yarn mdx-editor --port 5311`, then the Playwright script `/tmp/mdxguide/shots.cjs` (temporary; it
  opens the lobby, the editor on the article, an unclosed tag, Metadata, Components → The latest articles as cards,
  Images → the second image, Save as; run with `LANG=en_US.UTF-8` so the date field reads month/day), copy into the
  folder and `pngquant --quality=80-95 --ext .png --force`. The shots show the files "not in git yet": they were taken
  before the commit.
- The tab title (T08): `startRouteMeta` returns the article's `title`; `shellPage.tsx` drops the screen's name at `/`
  when the page has its own ("Welcome — MDX Blog"; Home's cards keep "Home — MDX Blog"). `Layout.test.tsx` "the home page"
  checks the title and the `main` landmark's name (and now awaits the lazy body's `h2`).
- The start page: `views/blog/StartMain.tsx`, the shared `ArticlePage.tsx`, `START_PAGE` / `findArticleEntry` /
  `articleAddressOf` in `articles.ts`, `START_PAGE_PATH` in `src/lib/articleFrontmatter.ts`, `startRouteMeta` /
  `startRoutePreload` in `blogRouteMeta.ts`, the index route in `src/routes.tsx` (Home's cards only without the file).
  `.claude/rules/blog.md` §1 and §3.
- The docs-only sidebar: `scopedNavTree` (`navTree.ts`), Development `pinToBottom` (`navFolders.ts`), the new
  `handle.sidebarOpenAll` (`routeHandle.ts`), `shell-and-navigation.md` §2 and §4.
- The callout: `Callout` in `views/blog/embeds.tsx`; `InlineAlert`'s new `role` prop (`"note"`: never announced) with
  its test, gallery demo and doc (`docs/design/sections/feedback.md`) — a change worth sending back to the boilerplate.
- Checks (2026-12-09, after the last code change): `yarn lint` exit 0; `yarn test:run` exit 0, 2,281 tests in 111
  files; `yarn build` exit 0; `yarn check:blog-build` OK (at T08: 8 of 10 published bodies measured — two have no phrase to look for — each in its own chunk);
  `VITE_SITE_URL=https://example.org yarn build:static` + `yarn check:static-build` OK (16 pages; `dist/index.html`
  holds the start article's `h1` and description). Headless Chromium against `yarn mdx-editor`: `/` and `/he` (the
  start page, two callouts as `role="note"`, no `alert`), `/blog/start` → `/`, an article with the scoped sidebar,
  Settings with the whole tree, the editor's lobby linking `start.mdx` to `/` — no console errors.

## To do, in order

1. T14: one-language sites — removing Hebrew is not guided yet (`theming-and-languages.md` §5 lists what breaks).
2. T11: the MDX editor lists a tag inside inline code as a component — fix in `contentElements.ts`, here and upstream.
3. The next release carries T17's workflow change: watch that its back-merge into `development` goes through
   (`releases.md` §5 if it does not).
4. T06: first real use — copy the template for a project (`CLAUDE.md`, "Starting a project's docs site"), replace
   the start page and the samples, and bring anything it lacked back here.
5. Optionally send generic changes upstream to `~/projects/react-mui-app-boilerplate-2026`: `InlineAlert`'s `role`,
  `sidebarScope` taking any folder id with pinned folders kept, `sidebarOpenAll`, the compile-checked language
  `Record`s and the Blog list's date columns no longer forced LTR (T13).

## Environment and gotchas

- Node 24.22.2 from `fnm`; Yarn classic 1.22.22. Never `npm install` (it writes a `package-lock.json`).
- `yarn test:run` takes about 30 s. The production build warns of chunks over 500 kB (MUI and mermaid's diagram
  engines); expected.
- The Blog route and the start page are lazy: a test that navigates there and reads `router.state.location` must
  `waitFor` it (`sidebarCollapse.test.tsx`).
- Emotion warns that `:first-child` is unsafe in a server render; `Callout` uses `& > *` and `:last-child` instead.
- The pinned Development folder renders outside the main `nav` list (the sidebar's foot): a DOM query for the sidebar's
  links misses it unless it looks there.
- `node scripts/design-system-usage.cjs [why]` lists used and unused design-system components; at the last run, none
  unused.
- Browser checks: Playwright is not a dependency; `require` it from
  `~/projects/chess-app/chessapp-analyze-v1/node_modules/playwright` in a script under `/tmp`
  (`/tmp/mdxblog-check/check2.cjs` this session; temporary, may be gone).
- The MDX editor's preview has two `h1`s (the editor's and the article's): expected upstream behaviour, not a bug.
