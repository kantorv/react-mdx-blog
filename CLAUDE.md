# react-mdx-blog

A template for a project's **documentation site**, on Vite + React 19 + TypeScript, **MUI 9**, react-router 8 and
i18next. Each project that needs docs starts its own site from a copy of this repository: the articles are MDX files
in folders, the sidebar is a tree read off those files, and a dev-only MDX editor writes them.

## Start here

| File | What | Keep it |
| --- | --- | --- |
| [`HANDOFF.md`](HANDOFF.md) | Where the work stands, the decisions waiting on the user, what comes next | Rewritten to the current truth at the end of a session (not appended to) |
| [`ARCHITECTURE.md`](ARCHITECTURE.md) | How the parts fit: file → manifest → registry → route and sidebar, the editor, the static build | Updated when a part's shape changes |
| [`kanban.jsonl`](kanban.jsonl) | The board: one JSON object per line — `id` (`D…` done work, `T…` tasks), `title`, `status` (`done` / `doing` / `next` / `todo`), and as known `added`, `done`, `commit` (older lines; newer ones are found by their key in `git log`), `decided` (the user's decision, or "not yet"), `plan`, `result` | A line added or updated with each piece of work, in the same commit |

To resume a session: "Read HANDOFF.md and continue."

## The upstream

This is the Blog of **`react-mui-app-boilerplate-2026`** (`~/projects/react-mui-app-boilerplate-2026` on the author's
machine, `git@github.com:kantorv/react-mui-app-boilerplate-2026.git`), extracted at its commit `e171dfc` (2026-12-09):
the Blog, its MDX editor, the shell, the themes, the languages, the SEO head and static build, and the part of the
design system they use. Removed: the templates, the example screens (`views/items/`), the Blocks tier
(`src/blocks/`), the optional legal pages (and the Blog's `app-pages/` folder they lived in), the theme editor, the
About screen, the vendored conversationjs, and 76 of the design system's 131 components (with their docs).

- **Names are kept on purpose** — `views/blog/`, `/blog/*`, `BLOG_*`, the `blog.*` catalog keys, `blog.md` — so a fix
  made in either repository applies to the other with the same paths. Port Blog, editor, shell or design-system fixes
  from the boilerplate (`git -C ~/projects/react-mui-app-boilerplate-2026 log e171dfc..`), and send generic fixes made
  here back to it.
- **A component left out** (an `EmptyState`, a `KeyValueList`, a chart): copy its folder from the boilerplate's
  `src/design-system/…`, its `export *` line, its doc heading from `docs/design/sections/…`, and anything its gallery
  or test imports (`.claude/rules/design-system.md` §5). `yarn test:run` lists what is missing.
- **A part left out** (the theme editor, the legal pages, the Blocks tier): its rule file in the boilerplate's
  `.claude/rules/` says what it is made of.

Differences from the boilerplate beyond removal (decided with the user 2026-12-09; the names stay `blog`):
- **`/` is the start page** — `articles/start.mdx` drawn as an article (`StartMain.tsx`, `blog.md` §1); Home's cards
  only without that file.
- **A docs-only sidebar** — `/` and `/blog/*` carry `handle.sidebarScope: "blog"`: *All articles*, then the topics (the
  Blog's folders and their articles) and the series, each kind under its own heading (T35),
  with *Development* pinned at the foot (`pinToBottom`). The scope takes any folder id and no longer opens every
  folder (`sidebarOpenAll` does that) (`shell-and-navigation.md` §2).
- **A `Callout` embed** — note / tip / warning / danger (`blog.md` §4), on `InlineAlert`'s new `role="note"`.

What ships:
- **The start page** at `/`: `views/blog/articles/start.mdx` (+ `start.he.mdx`), an article with its sections, the
  docs' sidebar beside it.
- **The Blog** (`views/blog/`, [`blog.md`](.claude/rules/blog.md)): articles as MDX files in `views/blog/articles/`,
  in folders, English and Hebrew; frontmatter checked at build (a bad file fails it, named), metadata eager and each
  body its own chunk, drafts in `yarn dev` only (`yarn check:blog-build` proves it on `dist/`). One route, `/blog/*`;
  the sidebar's Blog folder, its index pages (a list or cards) and each article's page (sections drawer, mermaid,
  images) are read off the files. A **series** (`articles/series/<name>.mdx`) lists articles in reading order, whatever
  their folders: `/blog/series`, and part N of M on each article. Articles, folders and series have covers (`image`); every page that lists shows cards or a list; `/blog` opens
  with the first series as a numbered path, then every article once under its topic; each
  tag has a page (`/blog/tags`); an article ends with the previous and next; a search of every article's text, on `/blog` and from
  any page (Ctrl+K); the static build writes an RSS feed.
- **The MDX editor** (dev-only — [`mdx-editor.md`](.claude/rules/mdx-editor.md)): `yarn mdx-editor` adds
  *Development → Articles (MDX editor)*: the articles on disk as a tree, an article's MDX beside its live preview
  (scroll sync, line/column errors, frontmatter as a form), components and images inserted by form, Save / Save as /
  Delete through the dev server itself (`plugins/mdxEditorStorage.ts`, `/__mdx-editor/`, loopback and same-origin
  only). Never in plain `yarn dev` or a build. Its **Components gallery** is in plain `yarn dev` too (*Development →
  Components gallery*, `/dev/components`): every embed on its example, with its form, code to copy and preview.
- **Shell:** a header (brand and the site's version; at its end language, light/dark, settings, a GitHub link), a sidebar of folders that follows the route
  (a drawer on narrow windows; collapsible to a rail of icons, by its last row or by a screen that asks:
  `handle.sidebar`), the body, and a footer that is off (`SHELL_OPTIONS.footer` in `src/views/main/shellOptions.ts`);
  page titles, one `h1`, focus on navigation, a skip link. Beside it, a **layout with no sidebar**
  (`views/main/FullPageLayout.tsx`) for a landing page — no shipped route uses it. Home's cards (only without a start
  page), Settings → Appearance and a not-found page.
- **Languages:** English and Hebrew, the language in the URL (`/he/...`), right-to-left mirroring.
- **Themes:** default, high contrast and console, each light and dark, picked in Settings → Appearance and checked for
  WCAG AA contrast by a test. A new one is `yarn theme:bootstrap <id>` (its file, registry entry and both catalog
  names).
- **Design system** (`src/design-system/`, [`docs/design/README.md`](docs/design/README.md)): 51 base components in 12
  sections (dialogs, tables, forms, autocompletes, feedback, toolbars, navigation, tabs, menus, lists, cards, content)
  and 5 patterns in 3 (`DataTable`; `TreeView`; `MarkdownText`, `MermaidDiagram`, `DocumentSections`), each with its
  tests, gallery demos and doc. The **gallery** (`/dev/design`, dev-only, the sidebar's *Development* folder) shows
  every variation under any theme, scheme and direction.
- **SEO head and static pages** ([`static-pages.md`](.claude/rules/static-pages.md)): every page renders its
  description, Open Graph / Twitter tags and share image (`views/main/DocumentHead.tsx`; the Blog's from its
  frontmatter), plus canonical, `hreflang` and absolute image URLs when `VITE_SITE_URL` is set. `yarn build:static`
  also writes each page of `src/staticPages.ts` (home and every Blog page) in both languages as static HTML, with
  `sitemap.xml` / `robots.txt` and GitHub Pages / Azure SWA bits (`DEPLOY_TARGET`, `BASE_PATH`); the app replaces that
  HTML when it loads. A docs site is meant to be built this way.

## Starting a project's docs site from this template

1. Copy the files (not `.git`): `git archive HEAD | tar -x -C <new-folder>`, or clone and drop `.git`. Then `yarn`.
2. Rename: `name` in `package.json`; `app.brandText` and `app.description` in **both** `src/locales/en.ts` and
   `he.ts`; `<title>` in `index.html`; the favicon in `public/`; the logo icon in `views/main/BrandLink.tsx`
   (`AutoStoriesRounded`); the repository the header's GitHub icon links to (`repositoryUrl` in
   `src/views/main/shellOptions.ts`, `undefined` for none); the share image `src/assets/share/default.png` (1200 × 630) and `app.shareImageAlt`. Tests
   name the brand (`"MDX Blog"`): update them with it. The badges at the top of `README.md` name this repository
   (`kantorv/react-mdx-blog`) and its Pages address: point them at the new one.
3. Rename the `localStorage` keys so two sites on one origin don't share preferences: `LANGUAGE_STORAGE_KEY`
   (`app.language`, `src/i18n.ts`), `THEME_STORAGE_KEY` (`app.theme`, `src/theme/themeChoice.ts`),
   `SIDEBAR_STORAGE_KEY` (`app.sidebar`, `src/views/main/sidebarState.ts`) and the Blog's `VIEW_KEY`
   (`app.blog.view`, `src/views/blog/blogView.ts`).
4. Write the docs: replace the start page (`start.mdx`, `start.he.mdx`) and the sample articles in
   `src/views/blog/articles/` (`getting-started/`, `running-the-site/`, the root `index.mdx` and its Hebrew file, the sample
   series in `series/`) with the project's own —
   by hand or in `yarn mdx-editor`. Keep
   `writing-an-article/` (the guides and the draft fixture the dist check needs) or move it, and update the tests that
   name the sample articles and the start page (`blog.md` §7, `Layout.test.tsx` "the home page"). An embed the docs
   need (an API table) is a component in `views/blog/embeds.tsx`, an `MDX_EMBEDS` entry and its editor entry
   (`blog.md` §4).
5. Optionally: **another language** — the article `running-the-site/languages.mdx` (`/blog/running-the-site/languages`)
   walks through it, `theming-and-languages.md` §5 for agents (one language only is not a recipe yet, T14); the footer on (`SHELL_OPTIONS.footer`); the whole
   tree in the sidebar instead of the docs alone (drop `sidebarScope` from `/` and `/blog/*` in `routes.tsx`).
6. `yarn test:run && yarn lint && yarn build`, then `VITE_SITE_URL=<url> yarn build:static && yarn
   check:static-build`; then `git init -b main`, commit, add the remote, push, and `git switch -c development && git
   push -u origin development`.
7. On GitHub (`releases.md` §4): Settings → Pages → Source **GitHub Actions**; Settings → Actions → General → **Allow
   GitHub Actions to create and approve pull requests**. Then Actions → *Cut release*, merge its pull request, and the
   site is on Pages. The workflows name no repository, so nothing in `.github/` needs editing.

## Where the detail is

This file is what every session needs. The rest is in `.claude/rules/`, each file loaded only when the work touches
its `paths:`, so **Read one by hand** when the question is its subject but the files you are on are not:

| File | Loads when you work on | Covers |
| --- | --- | --- |
| [`blog.md`](.claude/rules/blog.md) | `src/views/blog/`, `plugins/`, `src/lib/articleFrontmatter.ts`, `src/lib/localizedText.ts`, `scripts/check-dist-blog.js`, `scripts/mermaid.mjs` | The article format and frontmatter, the build plugin and its validation, the screens, the components map (**adding an embed**), drafts and the dist check, **diagrams** (`yarn diagrams:*`) |
| [`mdx-editor.md`](.claude/rules/mdx-editor.md) | `src/mdxEditor/`, `plugins/mdxEditorStorage.ts`, `src/views/blog/mdxEditorComponents.ts` | `yarn mdx-editor`, the gating, the storage plugin and **its security model**, the component registry (**adding a component to it**), removing it |
| [`shell-and-navigation.md`](.claude/rules/shell-and-navigation.md) | `src/views/main/`, `src/routes.tsx`, `src/App.tsx` | The layout, the sidebar tree, routes and their `handle`, page titles and focus, **adding a screen** |
| [`static-pages.md`](.claude/rules/static-pages.md) | the head, `src/staticPages.ts`, `src/entry-server.tsx`, `scripts/prerender.mjs` | Every page's head, the static build, hosts and variables, the browser taking over |
| [`theming-and-languages.md`](.claude/rules/theming-and-languages.md) | `src/theme/`, `src/design-system/theme(s)/`, `src/i18n.ts`, `src/languages.ts`, `src/lib/languagePath.ts`, `src/locales/`, `src/main.tsx` | The themes and the stored choice, light/dark, direction and RTL, the language in the URL, the catalogs, **adding a theme or a language** |
| [`design-system.md`](.claude/rules/design-system.md) | `src/design-system/`, `src/views/shared/`, `src/views/dev/`, `docs/design/` | **Use it before writing UI**; tiers and imports; the house rules the conventions tests enforce; the gallery; porting more |
| [`screens.md`](.claude/rules/screens.md) | `src/views/**` | How a screen is written: its title, strings, unsaved work, mirroring |
| [`releases.md`](.claude/rules/releases.md) | `.github/` | The branches (`development`, `release/*`, `hotfix/*`, `main`), CI, **cutting a release**, the GitHub Pages deploy, the repository settings they need |
| [`testing.md`](.claude/rules/testing.md) | `src/**/*.test.ts(x)`, `src/test/`, `vite.config.ts` | Vitest's two groups, the helpers, what each test covers, how to test a screen, what jsdom can't check |

## Commands

The package manager is **Yarn classic (1.22, `yarn.lock` v1)**; never run `npm install` here (it would write a
`package-lock.json` beside `yarn.lock`). On the author's machine Node comes from `fnm`, so run these from a shell
where it is on `PATH`.

```bash
yarn              # install
yarn dev          # http://localhost:5173
yarn mdx-editor   # the same, with the MDX editor on (vite --mode mdx-editor, .env.mdx-editor)
yarn build        # tsc -b, then vite build into dist/ (the >500 kB chunk warning is MUI and mermaid; expected)
yarn lint         # oxlint (.oxlintrc.json)
yarn test:run     # every test once (Vitest: `unit` = *.test.ts, `ui` = *.test.tsx); `yarn test` watches
yarn test:unit    # pure logic only
yarn test:ui      # components and screens on jsdom
yarn test:coverage
yarn theme:bootstrap <id>   # a new theme from a registered one (--from, --name, --name-he, --dry-run; --help)
yarn check:blog-build       # after yarn build: no draft in dist/, each article body in its own chunk, none in the entry
yarn build:static           # yarn build + the server bundle + scripts/prerender.mjs: static HTML per page (static-pages.md)
yarn check:static-build     # after yarn build:static: every page's head, language and content; sitemap; fallback
yarn -s diagrams:check [paths]          # every ```mermaid block parses (the site's mermaid, in Node) and has an accTitle
yarn -s diagrams:render <file> --out <path>   # a diagram (.mmd, or each in a .md/.mdx, or - for stdin) to SVG/PNG
```

Before calling a change done: `yarn test:run`, `yarn lint` and `yarn build` (which is also the type-check, test files
included via `tsconfig.test.json`), and after a change to the Blog or the build, `yarn check:blog-build`; after a
change to the head, the static list or anything a static page renders, `VITE_SITE_URL=https://example.org yarn
build:static && yarn check:static-build`. A change to behaviour comes with a test (`testing.md`).

**Mermaid diagrams: only through `yarn diagrams:check` / `yarn diagrams:render`** (`scripts/mermaid.mjs`), never
`npx @mermaid-js/mermaid-cli` — it downloads puppeteer and a Chrome and fails offline or unsandboxed. The two commands
use the repository's own `mermaid` and any Chrome on the machine (`CHROME_PATH` to name one). The how-to is the
article `writing-an-article/diagrams.mdx`; the rule is `blog.md` §9.

## Layout of the source

```text
src/
  main.tsx, App.tsx           boot: i18n first, then the theme provider, then one router per language (appRouter.ts)
  entry-server.tsx            the static build's server entry (renderPage); staticPages.ts the one list of static pages
  routes.tsx                  every route; each names its screen in handle.title
  i18n.ts, languages.ts       i18next set-up and the language list (en, he)
  lib/languagePath.ts         the language prefix in the URL (/he/...)
  lib/download.ts             saving a file the app made (the MDX editor's Download)
  lib/articleFrontmatter.ts   the Blog's frontmatter schema and the files held together (Node-runnable: `.ts` imports)
  lib/articleText.ts          an article's words by section, for the search (Node-runnable, build only)
  lib/localizedText.ts        { en, he? } data text and its English fallback (Blog titles, sidebar data labels)
  locales/en.ts, he.ts        the catalogs; he is typed as typeof en
  theme/                      AppThemeWithLang (theme choice + direction + MUI locale), themeChoice, the header's switches
  design-system/theme/        buildTheme, the RTL/LTR emotion caches, ForceLTR, paletteVar/seriesColor, the accessibility overrides, MUI type augmentation
  design-system/themes/       themes as data (default, highContrast, console), registry.ts, series.ts, knobs → overrides, contrast.ts,
                              codegen.ts (a theme → its file) and bootstrap.ts (what `yarn theme:bootstrap` writes)
  design-system/components/   base components, one folder per section, each section's index.ts its surface
  design-system/patterns/     tables/ (DataTable), trees/ (TreeView), content/ (Markdown, mermaid, "On this page")
  design-system/gallery/      the gallery: DesignGallery, discovery of *.gallery.tsx, WithState / WithHook / DialogFrame
  views/main/                 the shell: Layout, FullPageLayout, shellPage, Sidebar, nav registries, route handle, page title, the head, unsaved work
  views/blog/                 the Blog: articles.ts (registry), blogPageMeta.ts, the screens, mdxComponents.tsx (map + MDX_EMBEDS), articles/ (the .mdx files),
                              mdxEditorComponents.ts (what the MDX editor offers of the embeds)
  mdxEditor/                  the MDX editor (yarn mdx-editor): enabled.ts (the switch), the lobby, the editor, compileMdx, storageClient
  views/home/, settings/, dev/design/   Home, Settings → Appearance, the gallery's route
  views/shared/               ScreenHeader, InLanguage (words in another language: lang + dir)
  assets/share/default.png    the site's share image (link previews)
  test/                       Vitest setup and helpers, tierConventions.ts, importBoundary.ts, themeSource.ts
docs/design/                  the design system's docs: README (tiers, sections, rules, gallery), a doc per section, adding-a-component
plugins/blogArticles.ts       the Blog's Vite plugin: virtual:blog-articles (checked metadata, a lazy import per body, drafts out of builds)
plugins/mdxEditorStorage.ts   the MDX editor's storage, mounted on the dev server under /__mdx-editor/ only under yarn mdx-editor
scripts/check-dist-blog.js    yarn check:blog-build; scripts/theme-bootstrap.js, yarn theme:bootstrap
scripts/mermaid.mjs           yarn diagrams:check / diagrams:render (src/lib/mermaidBlocks.ts finds the blocks)
scripts/prerender.mjs         yarn build:static's last step; scripts/check-dist-pages.js, yarn check:static-build
```

## Core principles

- **Articles are repository code.** MDX compiles to JavaScript and runs JSX and expressions: an article is reviewed
  like code, never fed from users or a CMS (`blog.md` §6).
- **Everything mirrors.** Hebrew is right-to-left, so use logical properties (`paddingInlineStart`, `marginInlineEnd`,
  `borderInlineEnd`, `insetInlineStart`), never left/right. Direction-bearing icons flip by hand.
- **No literal user-facing text** in the app's chrome. Every string is a key in `src/locales/en.ts` *and* `he.ts`
  (`he` typed as `typeof en`, so a missing key fails `yarn build`). An article's words are data, in its own file.
- **One owner for the look.** `AppThemeWithLang` derives direction, the emotion cache and the MUI locale from the
  language and holds the theme choice; do not add a second `ThemeProvider` or `CacheProvider` that sets any of them.
  The one sanctioned exception is `ForceLTR` (`design-system/theme`), which keeps a subtree left to right under Hebrew
  (code, an English article body).
- **Colours come from the theme**: `text.secondary`, `background.sunken`, `primary.main` in `sx`, never a hex literal
  in a component. Light and dark are CSS variables, so a colour read from the palette follows the toggle.
- **Accessibility is WCAG 2.2 AA**, and the shell and shared components carry most of it (`design-system.md`).
  Icon-only buttons go through `IconAction` (its `label` is the accessible name and the tooltip).

## MUI questions: use the mui-mcp server

1. Call `useMuiDocs` for the package the question is about.
2. Call `fetchDocs` for anything more, using only URLs from the content it returned.
3. Repeat until you have what you need, then answer from that content. This project is on **MUI 9**; do not answer
   from memory of older versions (`slotProps` replaced most `*Props` props).

## Verifying in a browser

Check behaviour with a headless Playwright script against `yarn dev` (or `yarn preview` of a static build).
Playwright is not a dependency here: on the author's machine `require` it from
`~/projects/chess-app/chessapp-analyze-v1/node_modules/playwright`; elsewhere install it outside the repo. Keep the
script outside this repo (`/tmp/...`) and collect console errors as well as screenshots. Prefer DOM checks (URL,
`document.title`, `dir`, roles and names) to screenshots; take screenshots for layout and RTL questions, and wait
out MUI's transitions before one.

## Git workflow

Decided with the user 2026-12-09; `development` and the release workflows 2026-12-11 (T16, [`releases.md`](.claude/rules/releases.md)).

- **Every piece of work has a key in `kanban.jsonl`** (`T…`). Before starting a new feature or fix, add its line
  (`status: "doing"`) or move an existing one to `doing`.
- **Each feature gets its own branch** from `development`, named `feature/<KEY>-<slug>`: the key, then a short kebab-case
  slug of the title (`feature/T08-start-page-tab-title`).
- **Commit after each logical change**, without waiting to be asked. Start the message with the key (`T08: …`) and
  put the change's `kanban.jsonl` update in the same commit. Run the checks the change needs ("Commands", above) before
  committing.
- **When the feature is done** and its checks pass, mark its line `done` (with `done` and `result`; no `commit`, which
  a commit can't name itself — `git log --grep '^T08:'` lists a key's commits), merge the branch into `development`
  with `git merge --no-ff`, and delete the branch.
- **`main` changes only by a release** (or a `hotfix/*` pull request): Actions → *Cut release* opens a pull request from
  `release/<X.Y.Z>`; merging it tags, publishes the GitHub Release, merges `main` back into `development` and deploys
  the site to GitHub Pages (`releases.md` §3). Never merge a feature into `main` by hand.
- **Push only when asked.** The remote is `origin` (`git@github.com:kantorv/react-mdx-blog.git`); CI runs on every pull
  request and every push to `development`.
