---
paths:
  - "src/views/blog/**"
  - "plugins/**"
  - "src/lib/articleFrontmatter.ts"
  - "src/lib/localizedText.ts"
  - "scripts/check-dist-blog.js"
  - "scripts/mermaid.mjs"
  - "src/lib/mermaidBlocks.ts"
---

# The Blog — articles as MDX files

Loaded when you work on `src/views/blog/`, `plugins/`, the frontmatter schema or the dist check. Ported from the
sublimation app's Blog (`~/projects/subappv4/sublimationapp-v4/sublimationapp-front-v5`, on the author's machine),
itself a de-branded copy of the chess app's (`~/projects/chess-app/chessapp-analyze-v1/src/views/blog/`); the dist
check, `InLanguage` and the page-outline test come from chess. The how-to for authors is itself an article:
`articles/writing-an-article/guide.mdx` (people) and `agent-guide.mdx` (coding agents). Articles can also be written in
the optional, dev-only **MDX editor** (`yarn mdx-editor`, `/dev/mdx-editor`; `mdx-editor.md`), which previews with this
map, checks the frontmatter with this schema and saves into `articles/` through the dev server.

## 1. Authoring format

- An article is `src/views/blog/articles/<path>.mdx`, served at `/blog/<path>`; its Hebrew version is
  `<path>.he.mdx` beside it. A folder is a directory, named by its `index.mdx` (+ `index.he.mdx`); its body introduces
  the folder on its page. `articles/index.mdx` is the Blog's own introduction. Names are kebab-case; `index` is no
  article's name.
- **`articles/start.mdx` is the site's start page** (`START_PAGE_PATH`, decided 2026-12-09): an article in every way
  (frontmatter, translations, checks, its own chunk, the editor) but shown at **`/`** with the article's layout and no
  trail (`StartMain.tsx`), and listed nowhere in the Blog — not in `BLOG_ARTICLES`, the sidebar, an index or a card;
  `/blog/start` leads to `/`. Its head is `startRouteMeta` (its title, description and languages; the tab reads
  "Welcome — MDX Blog", the screen's name dropped at `/`). Delete the file and `/` is Home's cards again. Only at the root: `guides/start.mdx` is an
  ordinary article.
- **Frontmatter** (`src/lib/articleFrontmatter.ts`, the one schema): *text keys* per file and language — `title`,
  `summary` (required of an article), `description`, `image`, `imageAlt`; *structural keys* in the English file only —
  `order`, `date`, `updated`, `tags`, `draft`, `redirectFrom`. A folder's `index.mdx` takes `title`, `summary`,
  `description`, `order`, `image`, `imageAlt`. `image` is a PNG/JPEG beside the file (`./cover.png`), 1200 × 630
  best, the page's **share image** (`og:image`, `twitter:image`, with `imageAlt` as its words): the article's own, else
  its nearest folder's, else the Blog's (`articles/index.mdx`), else the site's (`static-pages.md` §1). The article's
  **own** `image` is also the picture on its card (`ArticleCards.tsx`; none, a tinted band — no folder's fallback there). `description`
  (else `summary`) is the page's `<meta name="description">`; `date` / `updated` / `tags` its `article:*` tags.
- **Order** in a folder: `order` first (ascending), then `date` (newest first), then English title; the parts of a
  series, unless pinned, in reading order in the places those give them (`withSeriesInOrder`). Folders by
  `order`, then title.
- **Three groupings, one question each** (T35, 2026-12-28): a **folder** is a topic (what is it about; every article in
  one), a **series** a reading path (what next; only where the order matters), a **tag** a cross-reference (what else).
  Keep each looking like what it is: a topic a heading with its articles, a series a numbered path (`SeriesPath`), an
  article a card with its cover. Never list two kinds together without a heading between them. A series that merely
  repeats a folder is not one.
- **A series** (T30, 2026-12-28) is `articles/series/<name>.mdx` (+ `.he.mdx`), kind `series`: articles read in an order,
  whatever folders they sit in. Keys: a folder's, `summary` required, plus **`articles`** (English file only), their
  Blog paths, first part first. Its `image` (+ `imageAlt`) is its card's picture on `/blog/series` and its page's share image, as an
  article's is. The list is the one place the order lives; nothing is written in the articles. One
  series per article (the user's decision). Served at `/blog/series/<name>`; `series/index.mdx` names `/blog/series`,
  the page of them all. `series` is reserved at the articles' root (`SERIES_FOLDER`), holds no folders and is not in
  `BLOG_FOLDERS`. With no series there is no page and no sidebar row.
- **An address may name a section** (`/blog/<path>#<slug>`): `ArticlePage` scrolls to it and focuses it once the headings
  have their anchors.
- **A tag** has a page, `/blog/tags/<slug>` (`tagSlug`: its Latin letters and digits), and `/blog/tags` lists them all:
  read off the articles (`BLOG_TAGS`), no file. Two spellings with one slug, or a tag with no slug, fail the build;
  `tags` is reserved at the articles' root (`TAGS_FOLDER`).
- **`image` is the page's cover**: over an article's text (`PageCover` in `ArticlePage`), on its card and as its share
  image — so an article does not show it again in its body. A folder's is on its card, a series' beside its title too.
- **The body starts at `##`** (the screen draws the title as the one `h1`); a `#` outside fenced code fails the build.
- A translation with frontmatter alone shows its title over the English body; no translation shows the English title
  marked `lang="en" dir="ltr"` (`views/shared/InLanguage.tsx`). An English body under Hebrew is wrapped in the design
  system's `ForceLTR` with `lang="en"` (`ArticleBody`).

## 2. The pipeline — `vite.config.ts`, `plugins/blogArticles.ts`

1. `blogArticles({ dir })` reads every `.mdx` under the folder, runs `readArticleFiles` over the text and answers
   `virtual:blog-articles` (typed in `src/globals.d.ts`): one entry per file — `file`, `path`, `language`, `kind`,
   `meta`, `hasBody`, `draft` — and `load: () => import("/src/views/blog/articles/<file>.mdx")` for each file with a
   body. **Metadata is eager** (the entry chunk), **each body its own chunk**. Drafts are listed under `serve` (dev,
   Vitest) and **dropped from `vite build`** — no entry, no `import()`, no chunk, and gone from their series' list, a series of drafts alone with them (`publishedEntries`). In dev, adding / editing / removing
   an `.mdx` reloads the manifest.
   **The search's text** is `virtual:blog-search/<language>`, every article's words by `##`/`###` section
   (`src/lib/articleText.ts`, over MDX's own parser), English where an article has no body; the manifest's `searchTexts`
   imports each lazily, so it is a chunk of its own that the first search loads. No draft in a build.
2. `@mdx-js/rollup` (`mdExtensions: []`, `include: /\.mdx$/`, remark-frontmatter + remark-gfm), `enforce: 'pre'`,
   **skipping `?raw` ids** (an editor reads an article's source as `import src from "./x.mdx?raw"`), then
   `react({ include: /\.(mdx|js|jsx|ts|tsx)$/ })`.
3. **Validation fails the build naming the file**: a missing/empty title or summary, an unknown key, a bad value, a
   structural key in a translation, a language the app does not ship (`src/languages.ts`), a translation with no
   English file, an English article with no body, a path that is both article and folder, a `redirectFrom` that is a
   page or claimed twice, a `#` heading, a share `image` that is not there, a series listing a path that is no article
   or an article of another series. A folder with no `index.mdx` is a warning.
4. `plugins/blogArticles.ts`, `src/lib/articleFrontmatter.ts`, `src/lib/localizedText.ts` and `src/languages.ts` run in
   Node: they import each other **with the `.ts` extension** and are type-checked by `tsconfig.node.json` too. Keep
   them free of anything Vite-only.

## 3. The screens — `src/views/blog/`

| File | Does |
| --- | --- |
| `articles.ts` | The registry built from the manifest: `BLOG_ARTICLES`, `BLOG_FOLDERS`, `BLOG_ROOT`, `START_PAGE` (+ `findArticleEntry`, `articleAddressOf`), `blogPageOf(path)` (article / folder / series / series-index / tag / tags-index / redirect / missing), `BLOG_SERIES`, `BLOG_SERIES_INDEX`, `blogSeriesOf(path)` (an article's series and part), `articleDocument` / `folderDocument` / `seriesDocument` (lazy, English fallback; a body loaded ahead by `preloadBlogDocuments` renders without suspending), the tree helpers the sidebar uses |
| `blogPageMeta.ts` | **The metadata seam**: `blogPageMeta(path, language)` → `{ kind, path (canonical), title?, description?, image?, imageAlt?, published?, modified?, tags?, languages }`. Pure, from the registry only — the screens title the page with it (`usePageTitle(meta.title)`), and the head reads it through `blogRouteMeta` |
| `blogRouteMeta.ts` | The `/blog/*` route's `handle.meta` and `handle.preload` (and `/`'s: `startRouteMeta`, `startRoutePreload`) (`static-pages.md`): `blogPageMeta` as the shell's `PageMeta` — the share image as its published URL (`blogImageUrl`, an eager `?url&no-inline` glob over `articles/`), `/blog/<path>` as the canonical path, a missing address `index: false`; and the body loaded ahead (`preloadBlogDocuments`) before the app replaces a pre-rendered page |
| `blogStaticPages.ts` | What `yarn build:static` writes of the Blog (`blogStaticPaths`: the index, the folders, the series, the tags, the published articles; one source in `src/staticPages.ts`) and its old addresses (`blogRedirects`) |
| `BlogMain.tsx` → `BlogPage.tsx` | The one route `/blog/*` (lazy in `routes.tsx`): a folder → `BlogIndex`, a series or their list → `BlogSeries.tsx`, a tag or their list → `BlogTags.tsx`, a `redirectFrom` → `<Navigate replace>` (query and hash kept), else `BlogArticle` (which shows "not found" itself) |
| `articleSearch.ts` | **The search engine** (T37), pure: every word asked for must be in an article (title, tags, summary, topic and series names, text); ranked by where; the best section, its anchor (`assignHeadingIds`, as the page gives it) and an excerpt; case, accents and an English plural folded |
| `ArticleSearch.tsx`, `articleFilters.ts`, `SearchResult.tsx` | A page's search, over `/blog` and a folder of more than 8 articles, in either view: words, tags (each with how many it would leave), topic, order, all in the address (`?q=&tag=&topic=&sort=`); while any is on, what it finds instead of the page. The field keeps its own words and the address follows (`useTypedQuery`): a field that showed the address lost letters typed fast |
| `SearchDialog.tsx` (+ `views/main/SiteSearch.tsx`) | The search from any page: the header's button, Ctrl+K / ⌘K; a combobox over articles and series, an article opened at its section. Lazy |
| `useSearchTexts.ts` | Loads the text once a search is near; without it (still loading, or failed: said) the registry alone is searched |
| `BlogOverview.tsx`, `SeriesPath.tsx` | `/blog` as cards: the first series by `order` as a numbered path ("New here?"), any others by name (`SeriesList`), then the top folders, a row of 4 articles each and "All N articles in …"; articles in no folder under "Other articles"; on a narrow screen the cards are rows. **Its length follows the topics, not the articles**: keep it so (tried on 100 articles, 9 topics, a 24-part series, T36). `SeriesPath` draws up to 5 parts, else 4 and "+N, All N parts" |
| `BlogIndex.tsx` | `/blog` (`BlogOverview`; as a list, the series then the table) and a folder: breadcrumbs, `h1`, the folder's intro, the search (`ArticleSearch`), then a **list** (`BlogLobbyList`: the `DataTable` tree over `blogLobby.ts` — sort, expand/collapse) or **cards** (`?view=cards`: folder cards with their covers, then `ArticleCards`) |
| `blogView.ts`, `BlogViewToggle.tsx`, `CardList.tsx` | **List or cards, one choice for every page that lists** (folders, `/blog/series`, a series): `useBlogView` reads `?view=`, else `localStorage` **`app.blog.view`** (`VIEW_KEY`), else cards. `CardList` lays `MediaCard`s out: a `CardGrid`, or a list of `layout="row"` cards (`ol` where order counts). A new listing page uses these three |
| `ArticlePage.tsx` | An article's page, shared by the two below: the row (trail, Edit under `yarn mdx-editor`, Sections), `ArticleHeader` (h1, Draft chip, dates via `Intl`), its cover, `ArticleBody` (Suspense over the lazy MDX), the design system's `DocumentSections` ("On this page", open by default when wide), and under it the folder's other articles (`folderSiblings.tsx`: headed by the folder's name, in the sidebar's order, this one marked; none when the folder holds no other, as the start page at the root) — the Sections toggle shows for either. **In a series** (`blogSeriesOf`), `SeriesLine` under the title ("Part 2 of 4 in the series …"), the series' parts in that second block instead of the folder's (`seriesParts.tsx`); past 7 items that block is the 5 around the article and a link to all (`neighbours.ts`), a folder's too. Every article ends with `ArticleNav`: the ones before and after it, in its series, else in its folder, then its tags (`ArticleTags`) |
| `ListingPage.tsx`, `BlogTags.tsx`, `PageCover.tsx` | The frame every series and tag page shares (trail, title, summary, cover, heading and switch); the tags' two pages; a page's own cover |
| `blogFeed.ts` | The RSS feed per language (`/rss.xml`, `/he/rss.xml`): published, dated articles written in it. A file of the static build, with `VITE_SITE_URL` only (`static-pages.md` §2), linked on `/blog` then |
| `articleSeries.tsx`, `seriesParts.tsx`, `BlogSeries.tsx` | The series on an article's page (above); `BlogSeriesPage` (`/blog/series/<name>`: summary, introduction, its cover, the parts through `ArticleCards parts`, "Part N" over each title) and `BlogSeriesIndex` (`/blog/series`: `SeriesCards.tsx`), both list or cards, covers in both |
| `BlogArticle.tsx` | `/blog/<path>`: `ArticlePage` under the breadcrumbs, "not found" for an address that names nothing |
| `StartMain.tsx` | `/`: `ArticlePage` over `START_PAGE`, no trail |
| `mdxComponents.tsx` | **The components map and the embed list** (§4) |
| `embeds.tsx` | The generic embeds: `ArticleImage` (= `Figure`), `EmbedRow`, `Callout` (`InlineAlert` as a `note`: `type` note / tip / warning / danger, `title`, Markdown inside; its kind's name from `blog.callout.*`), `NavCards`, `RecentArticles` (both `ArticleCards`) |
| `ArticleCards.tsx` | Articles as a blog's cards — the card view, `NavCards`, `RecentArticles`: a `MediaCard` each, with the article's own `image` (else a tinted band), its folder's name over the title when the cards span several folders, its series and part under the summary, the summary, the date and up to three tags; `view="list"` as rows; ids `<testId>-<path>` |
| `docEmbeds.tsx` (+ `fileTree.ts`) | A docs site's embeds: `Tabs` / `Tab` (`PanelTabs`, the strip named by `label` or `blog.mdx.tabs`, only `<Tab>` children kept, a lone `Tab` a labelled block), `Steps` (styles the Markdown numbered list inside: numbered circles, a line between, the item's first paragraph its title), `Details` (native `details`/`summary`, `summary`, `open`), `Kbd` (inline, `dir="ltr"`), `FileTree` (a code fence inside, `parseFileTree`: indentation nests, a trailing `/` or children make a folder, a note after a name, `...` for more; nested lists, `dir="ltr"`) |

The sidebar's Blog folder is generated: `navFolders.ts` turns `BLOG_FOLDERS` into nested folders with a data `label`
and `to` (a **destination folder**: its row links to its index page, a chevron beside it toggles it), `navItems.ts`
files each article (`label`, `draft`) under its folder (`shell-and-navigation.md` §4), then each series by name, a group of its own. Tags are not in it: they are reached from an article. Home's cards and the rail's
menu pick it up with no edit.

## 4. The components map — `mdxComponents.tsx`

- `mdxComponents(labels)` = the design system's `markdownComponents({ headingOffset: 0, internalLink: RouterLink, … })`
  (headings, prose, links — `/…` through react-router —, `CodeBlock` / `InlineCode`, `ProseTable`, ` ```mermaid ` →
  `MermaidDiagram`) plus every entry of `MDX_EMBEDS`. `useMdxComponents()` is the page's, its words from `blog.mdx.*`.
- `MDX_EMBEDS: { name, component, description, example }[]` is **the one list** of what an article may write by name
  (no import). The MDX editor's registry (`mdxEditorComponents.ts`), the author guide's table and the tests read it.
- **Adding an embed**: the component (generic → `embeds.tsx` or `docEmbeds.tsx`; one the project's docs alone need → beside it in `views/blog/`), an entry in
  `MDX_EMBEDS`, a row in `guide.mdx`'s (and `guide.he.mdx`'s) table, a case in `Blog.test.tsx`, and its entry in the
  MDX editor's registry (`mdxEditorComponents.ts`, `mdx-editor.md` §4 — its test fails until it is there). A tag not
  in the map throws at render.

## 5. Drafts and the dist check

`draft: true` (English file): listed and marked in `yarn dev` and Vitest, absent from `yarn build`.
`yarn check:blog-build` (`scripts/check-dist-blog.js`, after `yarn build`) holds `dist/` to it: **no draft's path or
first sentence anywhere**, **no article body in the entry chunk**, **each published body in the chunk named after its
file**. The fixture `articles/writing-an-article/a-draft.mdx` (also an English-only article and a `redirectFrom`
example) keeps it from passing on nothing — keep it, and never write its path in another article. Each article must
open with a plain sentence of its own (the check finds its chunk by it).

## 6. Articles are repository code

MDX compiles to JavaScript and **runs JSX and expressions by design** — an article can import modules and execute
code. It is reviewed like code, never fed from users or a CMS. Text from outside (a record's description, a comment)
goes through the design system's `MarkdownText`, which runs nothing.

## 7. Tests

`src/lib/articleFrontmatter.test.ts` (schema, files held together, `localizedText`), `blogArticlesPlugin.test.ts`
(the manifest from a temp folder: lazy loaders, drafts dropped in build, errors naming the file, `#` headings, missing
image), `articles.test.ts` (the shipped registry: every published page in both languages, order, fallback, redirects,
the embed list), `blogLobby.test.ts` (the list's rows on a fixture), `blogPageMeta.test.ts`, `blogRouteMeta.test.ts` (the head's view of
it), `articlePreload.test.tsx` (a preloaded body renders at once), `Blog.test.tsx` (the
screens: list and cards, search, the view remembered, an article's parts, the image, the diagram, sections, Hebrew and
the English fallback, the route in the shell, the sidebar), `blogPages.test.tsx` (whole pages in both languages: one
`h1`, no skipped heading level, axe page rules). Adding or renaming a shipped article means updating
`articles.test.ts`, `Blog.test.tsx`, `blogPages.test.tsx` and `views/main/navTree.test.ts`.

## 8. In this repository

The Blog is this repository's purpose (a project's documentation site, `CLAUDE.md`): it is not removed here. The
boilerplate it came from (`react-mui-app-boilerplate-2026`) keeps the removal list in its own `blog.md` §8. The names
(`views/blog/`, `/blog/*`, `BLOG_*`, `blog.*`) are kept on purpose, so fixes port between the two as they are.

## 9. Diagrams — `scripts/mermaid.mjs`

One way to check and draw Mermaid, here and in any project started from this template (the people's version is the
article `writing-an-article/diagrams.mdx`):

- **In an article**: a ```` ```mermaid ```` block with an `accTitle` (required: `src/lib/mermaidBlocks.test.ts` fails
  without it, and on any diagram in the repository that does not parse). Hebrew: `flowchart RL`, and a label in one
  script — Hebrew mixed with Latin words in one SVG label can come out reversed. Drawn by the design system's
  `MermaidDiagram` (`drawMermaid.ts`: strict, no HTML labels, the `default` / `dark` theme).
- **Check**: `yarn -s diagrams:check [paths]` — every ```` ```mermaid ```` block (CommonMark fences:
  `src/lib/mermaidBlocks.ts`, so an example inside a longer fence is skipped) and `.mmd` file parsed by the repo's own
  `mermaid` in Node over jsdom; `file:line` for each error; a missing `accTitle` warns (`--require-title`: fails).
- **Draw**: `yarn -s diagrams:render <file|-> [--out f|dir] [--format svg|png] [--theme light|dark] [--background c]
  [--scale n] [--block n]` — the site's settings, natural size; default out `mermaid-out/` (git-ignored). A browser is
  needed for layout: any Chrome/Chromium/Edge found (`CHROME_PATH`, `PUPPETEER_EXECUTABLE_PATH`, the PATH, install
  folders, the Playwright and puppeteer caches; `node scripts/mermaid.mjs which-browser` says which), driven over the
  DevTools protocol with Node's global `WebSocket` — no puppeteer/Playwright package, no download, no version match.
- **Never** `npx @mermaid-js/mermaid-cli` (it fetches puppeteer and a Chrome; the failure every project hit).
