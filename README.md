# react-mdx-blog

[![release](https://img.shields.io/github/v/release/kantorv/react-mdx-blog?sort=semver&label=release)](https://github.com/kantorv/react-mdx-blog/releases/latest)
[![tests](https://img.shields.io/github/actions/workflow/status/kantorv/react-mdx-blog/ci.yml?branch=development&label=tests)](https://github.com/kantorv/react-mdx-blog/actions/workflows/ci.yml?query=branch%3Adevelopment)
[![build](https://img.shields.io/github/actions/workflow/status/kantorv/react-mdx-blog/deploy-pages.yml?branch=main&label=build)](https://github.com/kantorv/react-mdx-blog/actions/workflows/deploy-pages.yml)
[![docs](https://img.shields.io/badge/docs-GitHub%20Pages-1f2937)](https://kantorv.github.io/react-mdx-blog/)

A template for a project's **documentation site**: articles as MDX files in folders, a sidebar tree read off those
files, and a dev-only MDX editor, on React 19 + TypeScript (Vite), **MUI 9**, react-router 8 and i18next, with Vitest
tests and Claude Code docs (`CLAUDE.md`, `.claude/rules/`).

It is the Blog part of [`react-mui-app-boilerplate-2026`](https://github.com/kantorv/react-mui-app-boilerplate-2026)
(on the author's machine `~/projects/react-mui-app-boilerplate-2026`), extracted with the shell, the themes and the
part of the design system the Blog uses, and nothing else. Names stay the boilerplate's (`views/blog/`, `/blog/*`,
`blog.*` keys), so a fix in either repository ports to the other as is. `CLAUDE.md` § "The upstream" has the details.

- **Articles** (`src/views/blog/articles/`): one `.mdx` file per page, in folders, English and Hebrew (`<name>.he.mdx`
  beside it). Frontmatter is checked at build time (a bad file fails the build, named), the metadata is eager and each
  body its own chunk, drafts show in `yarn dev` only. One route, `/blog/*`. Code blocks, tables, images, mermaid
  diagrams, "On this page", and embeds an article writes by name (`MDX_EMBEDS`: images, rows, callouts — note, tip,
  warning, danger — and cards of articles). How to write one is itself an
  article (`/blog/writing-an-article/guide`).
- **Series**: articles to read in order, across folders. One file, `articles/series/<name>.mdx`, lists them; each
  article then shows its part, the whole list and the previous and next parts, and `/blog/series` lists every series.
- **Search**: in the titles, tags and whole text of every article, on `/blog` with tags, topics and sorting, and from
  any page with Ctrl+K; it opens an article at the section it found. Built with the site, no service.
- **A blog's parts**: a cover on each article, folder and series; lists or cards; a page per tag (`/blog/tags`);
  previous and next on every article; an RSS feed per language (with `VITE_SITE_URL`).
- **Start page** at `/`: `articles/start.mdx`, an article like the others (sections, "On this page", a translation),
  listed in no index.
- **Sidebar tree**: the docs alone — *All articles*, the topics (folders and their articles) and the series, each kind
  under its heading, generated from the files; each folder is a page
  of its own (a list or cards of what it holds). A rail of icons when collapsed, a drawer on narrow windows; the dev
  tools pinned at its foot in `yarn dev`.
- **MDX editor** (`yarn mdx-editor`, dev-only, never in a build): the articles as a tree, an article's MDX beside its
  live preview with scroll sync and line/column errors, frontmatter as a form, components and images inserted by form,
  Save / Save as / Delete into the folder through Vite's own dev server (loopback and same-origin only).
- **Shell**: header (brand, language, light/dark, settings), the sidebar, body, optional footer; page titles, one
  `h1`, focus moved on navigation, a skip link.
- **MUI themes**: default, high contrast and console, each light and dark, picked in Settings → Appearance, held to
  WCAG AA contrast by a test. A new one is `yarn theme:bootstrap <id>`.
- **Languages**: English and Hebrew, the language in the URL (`/he/blog/...`), right-to-left mirroring. Adding one is
  a few compile-checked steps: the article *Adding a language* (`src/views/blog/articles/running-the-site/languages.mdx`).
- **Design system** (`src/design-system/`, `docs/design/`): the 56 components the Blog, the editor and the shell use —
  dialogs, table parts and `DataTable`, form fields, navigation (`NavDrawer`, `NavRail`, `Breadcrumbs`), `TreeView`,
  the content kit (`CodeBlock`, `ProseTable`, `Figure`, `MarkdownText`, `MermaidDiagram`, `DocumentSections`) — each
  with tests, a doc and a live gallery at `/dev/design` in `yarn dev`.
- **SEO and static pages**: every page renders its description, Open Graph / Twitter tags and share image; with
  `VITE_SITE_URL` also its canonical URL and `hreflang` alternates. `yarn build:static` writes every page as static
  HTML in both languages (plus `sitemap.xml` / `robots.txt`, GitHub Pages / Azure Static Web Apps files via
  `DEPLOY_TARGET`, a sub-path via `BASE_PATH`), which the app replaces when it loads.

```bash
yarn              # install (Yarn classic 1.x, yarn.lock; don't mix in npm)
yarn dev          # http://localhost:5173
yarn mdx-editor   # the same, with the MDX editor at /dev/mdx-editor (dev-only; .claude/rules/mdx-editor.md)
yarn build        # type-check + production build into dist/
yarn lint         # oxlint
yarn test         # Vitest, watching; yarn test:run once, yarn test:unit / test:ui one group
yarn theme:bootstrap ocean   # a new theme: its file, its registry entry, its name in both catalogs
yarn check:blog-build        # after yarn build: no draft in dist/, each article in its own chunk
VITE_SITE_URL=https://docs.example.org yarn build:static   # + a static index.html per page
yarn check:static-build      # after yarn build:static: every page's head, language and content; the sitemap
yarn diagrams:check          # every ```mermaid block parses (the site's own mermaid, no browser)
yarn diagrams:render <file>  # a diagram to SVG/PNG through any local Chrome; nothing downloaded
```

| Variable | Default | What |
|---|---|---|
| `VITE_SITE_URL` | unset | The site's address: canonical URLs, `hreflang`, absolute share images; `sitemap.xml` and `robots.txt` in a static build. Unset, those are left out. |
| `BASE_PATH` | `/` | The sub-path the site is served under (`/my-project/` on a GitHub Pages project site). |
| `DEPLOY_TARGET` | unset | `yarn build:static` only: `gh` (GitHub Pages) or `swa` (Azure Static Web Apps, `staticwebapp.config.json`). |

Releases and the deploy: features merge into `development`; Actions → *Cut release* opens a pull request from
`release/<X.Y.Z>` into `main`, and merging it tags the release, publishes it and deploys the site to GitHub Pages
(`.github/workflows/`, `.claude/rules/releases.md`). Once per repository: Settings → Pages → Source *GitHub Actions*,
and Settings → Actions → General → *Allow GitHub Actions to create and approve pull requests*.

## Starting a project's docs site

1. Copy without history: `git archive HEAD | tar -x -C ../my-project-docs`, then `cd ../my-project-docs && yarn`.
2. Rename: `package.json` `name`; `app.brandText` and `app.description` in `src/locales/en.ts` and `he.ts`; `<title>`
   in `index.html`; the favicon; the share image `src/assets/share/default.png` and `app.shareImageAlt`; the
   `localStorage` keys `app.language` (`src/i18n.ts`), `app.theme` (`src/theme/themeChoice.ts`), `app.sidebar`
   (`src/views/main/sidebarState.ts`) and `app.blog.view` (`src/views/blog/blogView.ts`).
3. Write the docs: replace the start page (`articles/start.mdx`), `src/views/blog/articles/getting-started/` and the
   root `index.mdx` with the project's own folders and pages (by hand or in `yarn mdx-editor`). Keep `writing-an-article/` (the authors' guides and the draft
   fixture the dist check needs) or move it. Update the tests that name the sample articles (`.claude/rules/blog.md`
   §7).
4. `yarn test:run && yarn lint && yarn build`, then `git init -b main` and push to the project's repo.

`CLAUDE.md` has the same checklist in more detail, for Claude Code.

## What is where

| Path | What |
|---|---|
| `HANDOFF.md`, `ARCHITECTURE.md`, `kanban.jsonl` | Where the work stands, how the parts fit, and the board of done and planned work. |
| `src/views/blog/articles/` | The articles: the site's content. |
| `src/views/blog/`, `plugins/blogArticles.ts`, `src/lib/articleFrontmatter.ts` | The Blog: the build plugin that checks the articles and makes `virtual:blog-articles`, the registry, the screens, the MDX components map (`mdxComponents.tsx`, `MDX_EMBEDS`) and a page's metadata (`blogPageMeta.ts`). `.claude/rules/blog.md`. |
| `src/mdxEditor/`, `plugins/mdxEditorStorage.ts`, `src/views/blog/mdxEditorComponents.ts` | The MDX editor: the lobby and the editor, its storage on the dev server under `/__mdx-editor/`, and what it offers of the Blog's embeds. `.claude/rules/mdx-editor.md`. |
| `src/routes.tsx` | Every route. Each has `handle.title` (a `pages.*` key): page title, `main` landmark name, hidden `h1`. |
| `src/views/main/` | The shell: `Layout.tsx`, `Sidebar.tsx` and the registries it builds its tree from (`navFolders.ts`, `navItems.ts`), the document's head, `FullPageLayout.tsx` (a page with no sidebar, for a landing page). |
| `src/i18n.ts`, `src/languages.ts`, `src/lib/languagePath.ts`, `src/locales/` | Languages and the catalogs (`he` typed as `typeof en`). |
| `src/theme/`, `src/design-system/theme(s)/` | The theme provider (direction, RTL cache, MUI locale, the theme choice) and the themes as data. |
| `src/design-system/` | The base components, patterns and gallery. Docs: `docs/design/`. |
| `src/staticPages.ts`, `src/entry-server.tsx`, `scripts/prerender.mjs` | The static build. `.claude/rules/static-pages.md`. |
| `src/test/` | Vitest setup and helpers: `renderApp(path)`, `expectNoAxeViolations`, viewport and reduced-motion stubs. |

## Conventions

- Logical CSS properties (`paddingInlineStart`, `marginInlineEnd`), never left/right, so a page mirrors under Hebrew.
- No literal UI text: every string is a key in both catalogs. An article's words are its own, in its file.
- Colours from the theme's palette, never hex literals in components.
- UI from the design system first: a section's `index.ts` (`design-system/components/dialogs`), never a deep import.
- An article is code (MDX runs JSX): reviewed like code, never fed from users or a CMS.
