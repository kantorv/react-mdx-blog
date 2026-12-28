# Architecture

How the template is put together: from an `.mdx` file to a page, the sidebar, the editor, the static build, and
the theme around them. Written 2026-12-09; updated the same day for the start page, the docs-only sidebar and
the `Callout` embed. The rules files in `.claude/rules/`
hold the detail of each part; this file is the map between them.

## 1. What it is, in one picture

A single-page app (Vite, React 19, MUI 9, react-router 8, i18next) whose content is MDX files in the repository.
Nothing is fetched at run time: the articles are compiled into the bundle, one chunk each, and their metadata is
part of the entry chunk.

```mermaid
flowchart LR
  accTitle: From the articles folder to the reader's page
  files["src/views/blog/articles/**/*.mdx"] -->|frontmatter, checked| plugin["plugins/blogArticles.ts"]
  plugin --> manifest["virtual:blog-articles<br/>(metadata eager, a lazy import per body)"]
  files -->|"@mdx-js/rollup"| chunks["one JS chunk per article"]
  manifest --> registry["views/blog/articles.ts<br/>BLOG_ARTICLES, BLOG_FOLDERS"]
  registry --> nav["views/main/navFolders.ts + navItems.ts"]
  nav --> sidebar["Sidebar.tsx (tree, rail, drawer)"]
  registry --> route["/blog/* → BlogPage.tsx"]
  route --> index["BlogIndex (list or cards)"]
  route --> article["BlogArticle"]
  registry --> start["/ → StartMain<br/>(articles/start.mdx)"]
  article --> page["ArticlePage"]
  start --> page
  chunks -.->|React.lazy| page
  registry --> meta["blogPageMeta.ts → the page's head"]
```

## 2. The layers

| Layer | Where | Knows | Rule file |
| --- | --- | --- | --- |
| Content | `src/views/blog/articles/` | Words, frontmatter, embeds by name | `blog.md` §1 |
| Build | `plugins/blogArticles.ts`, `src/lib/articleFrontmatter.ts`, `vite.config.ts` | The files on disk; runs in Node | `blog.md` §2 |
| Registry | `src/views/blog/articles.ts`, `blogPageMeta.ts` | The manifest; pure functions over it | `blog.md` §3 |
| Screens | `src/views/blog/` (`ArticlePage`, `BlogArticle`, `StartMain`, `BlogIndex`), `views/home/`, `views/settings/` | Routes, the reader's language, the catalogs | `screens.md` |
| Shell | `src/views/main/`, `src/routes.tsx`, `src/App.tsx`, `src/appRouter.ts` | Layout, sidebar, page title, focus, the head | `shell-and-navigation.md`, `static-pages.md` |
| Look | `src/theme/`, `src/design-system/theme(s)/` | Theme choice, light/dark, direction | `theming-and-languages.md` |
| Components | `src/design-system/components/`, `patterns/` | Nothing of the app: words and links come as props | `design-system.md` |
| Dev tools | `src/mdxEditor/`, `plugins/mdxEditorStorage.ts`, `views/dev/design/` | Gated out of every build | `mdx-editor.md`, `design-system.md` §4 |

Imports go down the table, never up: the design system imports no screen, catalog or router
(`src/design-system/boundary.test.ts` checks it), and the build layer imports nothing Vite-only so Node can run it
(the dist check does).

## 3. An article, from file to page

1. **Authoring.** `articles/<folder>/<name>.mdx`, with `<name>.he.mdx` beside it for Hebrew; a folder is named by its
   `index.mdx`. Frontmatter: text keys per language (`title`, `summary`, `description`, `image`, `imageAlt`),
   structural keys in the English file only (`order`, `date`, `updated`, `tags`, `draft`, `redirectFrom`). The body
   starts at `##`: the page draws the title as its one `h1`. A **series** is `articles/series/<name>.mdx`, whose
   `articles` lists its articles in reading order; the articles stay in their folders and say nothing of it.
2. **Build.** `blogArticles` reads every file, validates it (`readArticleFiles`: unknown key, missing title, a `#`
   heading, a translation with no English file, a missing image… each fails the build naming the file) and answers
   `virtual:blog-articles`: one entry per file with `load: () => import("…mdx")` where it has a body. Drafts are
   listed under `serve` and left out of `vite build` entirely. `virtual:blog-search/<language>` is every article's text by
   section, a lazy chunk for the search. `@mdx-js/rollup` compiles each body (remark-gfm,
   remark-frontmatter); an `?raw` import is skipped so the editor can read a source as text.
3. **Registry.** `articles.ts` groups the manifest's files by path and language: `BLOG_ARTICLES` (sorted by
   `order`, then `date` newest first, then title), `BLOG_FOLDERS`, `BLOG_SERIES`, `blogPageOf(path)` (article / folder /
   series / series-index / tag / tags-index / redirect / missing), and `articleDocument(path, language)`, which falls back to the English body. `blogPageMeta` turns a path
   into the head's metadata (title, description, dates, tags, share image walking up the folders, languages).
4. **Route.** One route, `/blog/*`, lazy (`routes.tsx`), with `handle.meta` (the head, from `blogRouteMeta.ts`) and
   `handle.preload` (the body, for the static build's take-over). `BlogPage` picks `BlogIndex`, `BlogOverview` for `/blog`, a series' or a tag's page (`ListingPage`), a `<Navigate>` for a
   `redirectFrom`, or `BlogArticle`.
5. **Rendering.** `ArticlePage` (shared by `BlogArticle` and the start page) shows the trail, `ArticleHeader`, the
   body under `Suspense` with the components map (`mdxComponents.tsx`: the design system's `markdownComponents` —
   headings, links through the router, `CodeBlock`, `ProseTable`, mermaid — plus `MDX_EMBEDS`, what an article may
   write by name: `ArticleImage`, `EmbedRow`, `Callout`, `NavCards`, `RecentArticles`), and `DocumentSections` ("On
   this page"). An article in a series also shows its part, the series' list and the parts before and after it. An English body under Hebrew is wrapped in `ForceLTR`.

**The start page.** `articles/start.mdx` (`START_PAGE_PATH`) goes through the same build, checks and chunking, but the
registry keeps it out of `BLOG_ARTICLES` and exposes it as `START_PAGE`. While it exists, `routes.tsx`'s index route
is `StartMain` (lazy): `ArticlePage` with no trail, its head from `startRouteMeta` (description, languages, share
image; the title stays the screen's) and its body preloaded by `startRoutePreload`, so the static `/` is the article.
`/blog/start` redirects to `/`. Without the file, `/` is Home's cards.

## 4. The sidebar

```mermaid
flowchart TB
  accTitle: How the sidebar's tree is built
  folders["navFolders(): the Blog folder, its sub-folders from BLOG_FOLDERS, Development (dev only, pinned)"] --> build["navTree.ts: buildNavTree + folds"]
  items["navItems(): each article under its folder; the gallery and the MDX editor (dev only)"] --> build
  build --> tree["NavTreeNode[]"]
  tree --> wide["Sidebar: a tree, one open chain that follows the route"]
  tree --> rail["NavRail: icons, a menu per folder"]
  tree --> drawer["NavDrawer under the md breakpoint"]
  tree --> home["HomeMain: a card per top-level section (only without a start page)"]
```

- Both registries are **functions**, so dev-only entries are spreads gated on `import.meta.env.DEV` (and the editor's
  on `MDX_EDITOR_ENABLED`), constant-folded away in a build.
- A Blog folder is a **destination folder** (`to`): its name links to its index page, a chevron toggles it.
- A route may ask for the rail (`handle.sidebar: "collapsed"`, the gallery and the editor do) or for a sidebar of one
  folder's contents (`handle.sidebarScope: "<folder id>"`). **`/` and `/blog/*` are scoped to `"blog"`**: the sidebar
  is the docs alone (`scopedNavTree`: the Blog's contents, then the pinned folders), with *Development* pinned at the
  foot (`pinToBottom`) in dev. Settings and the not-found page show the whole tree.

## 5. Languages and look

- **The language is in the URL**: English unprefixed, Hebrew under `/he/`. The prefix is the router's `basename`; a
  language switch makes a new router (`appRouter.ts`), so screens remount.
- **One provider** (`theme/AppThemeWithLang.tsx`) derives direction, the RTL emotion cache and the MUI locale from the
  language, and holds the theme choice. Themes are data (`design-system/themes/`: default, high contrast, console),
  each with light and dark as CSS variables, held to WCAG AA by `contrast.test.ts`. A new theme: `yarn
  theme:bootstrap <id>`.

## 6. The head and the static build

- Every page renders its head (`views/main/DocumentHead.tsx`): title, description, Open Graph / Twitter, share image;
  with `VITE_SITE_URL` also the canonical, `hreflang` alternates and absolute URLs.
- `yarn build:static` = `yarn build` → `vite build --ssr src/entry-server.tsx` → `scripts/prerender.mjs`: every path
  of `src/staticPages.ts` (`/` and every published Blog page) in every language as `dist/<lang>/<path>/index.html`,
  plus `sitemap.xml`, `robots.txt`, `404.html` and the host's files (`DEPLOY_TARGET=gh|swa`, `BASE_PATH`).
- In the browser, `main.tsx` waits for the route's lazy screen and `handle.preload` (the article body), then
  **replaces** the pre-rendered HTML (`createRoot`, not hydration), so the reader's theme, language and sidebar are
  right from the first frame.
- Two checks hold `dist/` to this: `yarn check:blog-build` (no draft ships; each body in its own chunk, none in the
  entry) and `yarn check:static-build` (every page's head, language, content and one `h1`; the sitemap).
- On GitHub (`.github/workflows/`, `.claude/rules/releases.md`): `ci.yml` runs the tests, lint and both checks on every
  pull request; *Cut release* branches `release/<X.Y.Z>` off `development`, and its merge into `main` tags, publishes,
  merges back and dispatches *Deploy to GitHub Pages*, which builds with the base path and origin Pages reports.

## 7. The MDX editor

```mermaid
flowchart LR
  accTitle: The MDX editor's parts
  lobby["/dev/mdx-editor<br/>ArticlesLobby: the folder as a tree"] --> editor["/dev/mdx-editor/edit<br/>MdxEditor: source beside preview"]
  editor -->|"compileMdx (@mdx-js/mdx evaluate)"| preview["preview with useMdxComponents()"]
  editor --> client["storageClient.ts (same origin)"]
  lobby --> client
  client -->|"/__mdx-editor/* (GET folders, git-status, importers; PUT, DELETE files)"| storage["plugins/mdxEditorStorage.ts<br/>on the Vite dev server"]
  storage --> disk["src/views/blog/articles/"]
```

- On only under `yarn mdx-editor` (`.env.mdx-editor`: `VITE_MDX_EDITOR=1`): the routes, the sidebar entries and the
  article page's Edit button read `MDX_EDITOR_ENABLED`; the storage mounts only in that mode. Never in a build.
- The storage is the security-sensitive part: loopback `Host`, same-origin `Origin`, JSON-only writes, paths confined
  to the articles folder (symlinks resolved), an extension allow-list, a body cap, `git` read-only with fixed
  arguments (`mdx-editor.md` §3).
- The editor offers the embeds through `views/blog/mdxEditorComponents.ts`, one entry per `MDX_EMBEDS` entry (a test
  holds the two together).

## 8. The design system, as cut

56 components — 55 of the boilerplate's 131, plus `MediaCard`: 51 base in 12 sections and 5 patterns (`DataTable`, `TreeView`,
`MarkdownText`, `MermaidDiagram`, `DocumentSections`). Each is a folder of `Name.tsx`, its test, its gallery and
`index.ts`, re-exported from its section's barrel, with a heading in `docs/design/sections/…`; the conventions tests
enforce the shape and the house rules (logical properties, palette colours, a `testId`). The gallery
(`/dev/design`) discovers `*.gallery.tsx` by glob.

`node scripts/design-system-usage.cjs [why]` lists which components the app uses, which only galleries and tests
need, and which nothing uses: run it after removing a screen or porting a component in.

## 9. Relation to the boilerplate

This repository is `react-mui-app-boilerplate-2026` at `e171dfc`, cut down (`CLAUDE.md`, "The upstream"). Names are
kept so fixes port both ways; the one behaviour change is `sidebarScope` taking any folder id. What was removed, and
how to bring a part back, is in `CLAUDE.md`; the work log is `kanban.jsonl`, and where the work stands is `HANDOFF.md`.
