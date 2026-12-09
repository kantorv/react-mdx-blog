# Libraries — a template

Landing pages for JavaScript libraries: not a startup's product page, but the front page of a package people install.
Ten made-up libraries, each after a real library's site, all on the layout with no sidebar and filed in the sidebar
under *Templates → Libraries*. One route draws them all: `/templates/libraries/:libraryId`. Their lobby, `/templates/libraries` (the folder itself), shows every
library as a card in the templates' shared lobby: its page in miniature (`LibraryPreview.tsx`), what it is, the site
it follows (`follows`), its version, licence and stars; the trail above every library page leads back to it.

| Library | What it is | Address | After | Hero | Its sections |
| --- | --- | --- | --- | --- | --- |
| **Kiln** | A build tool | `…/kiln` | Vite | Centred, a create command per package manager | Logo row, feature grid, figures, quotes, sponsor tiers |
| **Tachyon** | A JSON parser | `…/tachyon` | Bun | Split, its picture a benchmark | Benchmarks in tabs, code beside words, a comparison table |
| **Strata** | Schema validation | `…/strata` | Zod | A documentation home: badges, one command | Introduction in code, features, requirements, ecosystem, sponsors |
| **Crumb** | Toasts for React | `…/crumb` | Sonner | Centred, short | A live demo beside its code, details, bundle sizes, questions |
| **Facet** | Accessible components | `…/facet` | Tailwind, Radix, shadcn/ui | Split, code beside what it renders (live) | Features, quotes, what it works with |
| **Cachet** | Server-state cache | `…/cachet` | TanStack Query | Split, a cache to drive by hand (live) | Figures, a numbered lifecycle, code beside words, a prompt for agents, partners |
| **Mend** | Immutable updates | `…/mend` | Immer | Centred | Before and after, how it works, figures, quotes, questions |
| **Ferrule** | Typed effects | `…/ferrule` | Effect | Centred, an event pill | Logos, features, the one-type idea in code, a prompt for agents, quotes, questions |
| **Shipwright** | A release CLI | `…/shipwright` | Vitest, Biome, Bun | Split, a terminal; an install script per system | Commands in tabs with what each replaces, before and after, releases |
| **Tiller** | A SQL ORM | `…/tiller` | Drizzle, Astro | Centred, database chips over it | Code beside words, a roadmap bar, a benchmark, drivers, news, quotes, questions |

Every page has the same frame: **its own bar** (mark, name, version; links to the sections it names; GitHub with the
star count; "Get started", which goes to the closing call to install), **the hero** with the `h1` and the install
command, **its sections** in the order its data lists, **a closing call to install** (the command again: almost every
site repeats it at the foot), and **a footer** (licence, makers, and a line saying all of it is invented).

## How it is built

| File | Does |
| --- | --- |
| `libraryTypes.ts` | A page as data: `Library` (facts, `install`, `hero`, `sections`), the 20 section kinds, the hero's three layouts and four pictures |
| `libraryIndex.ts` | The ten ids, names, marks and colours (a series slot): all the sidebar needs, so all the entry chunk holds |
| `data/<id>.ts`, `data/index.ts` | Each library's words (English and Hebrew, `tx(en, he)`), code, commands and figures. Loaded with the page |
| `LibraryMain.tsx` | The route's screen: the library by its id, its name in the page title, a miss for an unknown id |
| `LibrarySections.tsx` | The hero (`centered`, `split` through the product pages' `SplitHero`, `docs`) and one renderer per section kind |
| `LibraryParts.tsx` | The bar, the mark, the GitHub button, the install command (tabs per package manager or system, then a `CopyField`), a code window, benchmark bars, the badge row, the footer |
| `libraryFormat.ts` | Figures, sizes, dates and words in the reader's language |
| `demos/` | The live demos: `CrumbDemo` (real toasts through the app's snackbar queue), `CachetDemo` (a query cache with a clock that moves when asked), `FacetDemo` (code beside the card it renders, from this design system's fields) |

**A new library** is a file in `data/`, a line in `data/index.ts` and one in `libraryIndex.ts` (in the same order);
no catalog key, since a library's words are its data. **A new section kind** is a member of `Section` in
`libraryTypes.ts`, a `case` in `LibrarySection`, and a library that uses it (`libraryData.test.ts` checks that every
kind is used somewhere). Words a reader reads are `{ en, he }`; code, commands and package, company and person names
are shown as written in both languages.

Nothing is sent anywhere: GitHub and "Become a sponsor" show a snackbar saying where a real site would go.

## Making it real

1. Keep the library your package needs, rename it in `libraryIndex.ts` and its data file, and delete the other nine
   (or take `LibraryMain` out of the route and render your one library at `/`).
2. Replace the figures (stars, downloads, size) with real ones. A site that wants them live reads them at build time
   (the npm registry's downloads API, GitHub's repository API) rather than in every reader's browser.
3. Point GitHub, the sponsor button and the docs at real addresses instead of the snackbars.
4. The live demos are stand-ins: swap each for the library's own component.

## Sources — the sites visited for inspiration (2026-11-29)

Every home page read while researching this template. Each was fetched as text, so colours and motion were not seen;
the structure (the bar, the hero, the sections in order, the footer) was. Tell me which one's take you like better
and the matching page can follow it more closely.

| # | Source | What its page has | What this template took from it |
| --- | --- | --- | --- |
| 1 | [Vite](https://vite.dev) | "By VoidZero" mark; headline "The Build Tool for the Web"; *Get Started* and *View on GitHub*; **install tabs npm / Yarn / pnpm / Bun / Deno** with a create command; a logo row "Trusted by…"; four feature panels; "80k+ GitHub Stars, 80m+ weekly downloads" over **quoted posts**; sponsors; a closing CTA; version badge, ⌘K search and six languages in the bar | **Kiln**: the centred hero with a create command per package manager, the logo row, figures over quotes, the closing CTA |
| 2 | [Vitest](https://vitest.dev) | "Next Generation Testing Framework"; a **terminal screenshot** as the hero's picture; "Why Vitest"; four features; **sponsor tiers** (Special, Platinum, Gold); a closing CTA | **Shipwright**'s terminal hero; the sponsor tiers |
| 3 | [Bun](https://bun.sh) | "Bun is a fast JavaScript runtime & toolkit. All in one."; **install by OS tabs** (macOS & Linux / Windows, a curl and a PowerShell line); an **animated benchmark with tabs** in the hero; a benchmark per section with numbers; "Six tools, one binary" as **command tabs with "Replaces" tags**; a grid of API code samples; a **Bun / Node.js / Deno comparison table**; a release block | **Tachyon**: the benchmark hero, benchmarks in tabs, the comparison table. **Shipwright**: install per system, commands in tabs with what each replaces |
| 4 | [Zod](https://zod.dev) | A **documentation home**: sidebar, "Zod 4" label, ⌘K; H1 "Zod" and a tagline; **shields.io badges** (CI, licence, downloads, stars); one `npm install zod`; Introduction in code; Features as bullets ("2kb core"); Requirements (TypeScript 5.5, `strict`); Ecosystem; **sponsor tiers** Platinum to Bronze | **Strata**: the docs hero with a badge row and one command, introduction in code, features, requirements, ecosystem, tiers |
| 5 | [Valibot](https://valibot.dev) | Returned its `llms.txt`-style index, not the page: "The modular and type safe schema library…", guides, API, an MCP server | Not used; a reminder that 2026 library sites publish an **llms.txt** for agents (see Cachet, Ferrule) |
| 6 | [Effect](https://effect.website) | Event bar; release pill "Effect … Out now"; "Reliable TypeScript for the AI era"; **install tabs** npm / bun / pnpm / yarn / deno; "In production at" logos; talks as video cards; six problem blocks; a code sample of one type for success, errors and needs; "**Write Effect code with AI**" (numbered points, an LLM guide); a looping testimonial strip; **FAQ**; the install tabs again at the foot; `// ` eyebrows | **Ferrule**: the event pill, logos, problem features, the one-type code, the agents section, quotes, questions, install again at the foot |
| 7 | [TanStack Query](https://tanstack.com/query/latest) | "The server-state standard for modern frontend apps"; an **interactive "query client" demo** in the hero (keys, fresh and stale counts, controls); a **stats row** (downloads, weekly downloads, stars); "Copy Query prompt"; a **numbered cache lifecycle** (Fetch, Share, Revalidate, Collect); mutations as code; **partner tiers** | **Cachet**: the live cache in the hero, figures, the numbered lifecycle, mutations as code, the agent prompt, partner tiers |
| 8 | [tRPC](https://trpc.io) | Returned its docs index: "End-to-end typesafe APIs for TypeScript" | Not used |
| 9 | [Hono](https://hono.dev) | Returned a plain-text index: "small, simple, and ultrafast web framework built on Web Standards", the runtimes it runs on | Not used |
| 10 | [Motion](https://motion.dev) | "The animation library loved by humans and agents alike"; `npm install motion && npx motion-ai`; **code beside a demo for each feature** (layout, gestures, scroll, springs); "Small by default" (from 3.2 kB); a changelog list; "Your agent, now a Motion expert" | The **code-beside-words rows** (`featureCode`); Cachet's agents heading |
| 11 | [Radix UI](https://www.radix-ui.com) | "Start building your app now"; a code sample in the hero; *Get started* and *Playground*; the rest of the page is **static product-UI mockups** | **Facet**: code in the hero and what it renders |
| 12 | [shadcn/ui](https://ui.shadcn.com) | "The Foundation for your Design System"; a dashboard screenshot with floating component labels; app-like demo cards; **GitHub star count in the bar**; theme toggle | The star count on every page's GitHub button; Facet's live card |
| 13 | [Drizzle ORM](https://orm.drizzle.team) | **Database chips** over the hero; a playful headline; "We ship decently fast" and a **v1.0 progress bar**; a dated news timeline; a benchmark; runtime and driver grids; sponsors; "Developers love Drizzle ORM!" (posts) | **Tiller**: the chips, the roadmap bar, news, a benchmark, the drivers, the wall of quotes |
| 14 | [Biome](https://biomejs.dev) | "One toolchain for your web project"; **install tabs including macOS / Linux and Windows**; a CODE / OUTPUT **before-and-after** panel and a "~35x" bar; 844 rules; a feature grid; logos; contributor avatars; sponsors | **Shipwright**'s "commits in, changelog out" before and after |
| 15 | [Tailwind CSS](https://tailwindcss.com) | "Rapidly build modern websites without ever leaving your HTML."; the hero shows **HTML beside its rendered card**; sponsor logos; a feature section per idea with a live demo; "Ship faster and smaller"; a showcase of sites | **Facet**: code beside the thing it renders |
| 16 | [date-fns](https://date-fns.org) | Client-rendered: only its title came back | Not used |
| 17 | [Jotai](https://jotai.org) | A docs-style single page: mascot, "Primitive and flexible state management for React", **npm / yarn / pnpm** blocks, logos "trusted in production", Getting started, **live code demos** inline, a credit footer | The requirements list (Strata); live demos inline (Crumb) |
| 18 | [Astro](https://astro.build) | Release pill; "The web framework for content-driven websites"; **one `npm create astro@latest` with a copy button**; logos; a **benchmark bar chart with its source**; framework logos; a feature grid; themes by category; agencies; the command again at the foot; sponsors; a newsletter | The benchmark's source note under its bars (Tachyon, Tiller); the create command (Kiln) |
| 19 | [Floating UI](https://floating-ui.com) | "A JavaScript library to position floating elements…"; six interactive demos; **per-function sizes in kB**; sponsors; two install cards (package manager, CDN) | **Crumb**'s "What it adds to your bundle" sizes |
| 20 | [Sonner](https://sonner.emilkowal.ski) | H1 "Sonner", "An opinionated toast component for React."; `npm install sonner`; Usage in code; **a button per toast type** that shows one; Position, Expand, Other | **Crumb**: the live demo, a button per kind of toast beside the code |
| 21 | [Immer](https://immerjs.github.io/immer/) | A docs introduction: "Immer (German for: always) is a tiny package…"; a **"Without Immer / With Immer" comparison**; how it works with a diagram; "Small: 3KB gzipped" | **Mend**: the before and after, how it works in steps, the size figure |

What most of them share, and every page here has: an install command near the top (tabs when there are several
package managers), the GitHub star count, figures (downloads, stars, size), proof from others (logos, quotes,
sponsors) and the install command again at the foot. Newer in 2026: a prompt or an `llms.txt` for coding agents
(TanStack, Motion, Effect, Drizzle, Valibot, Zod's MCP server).
