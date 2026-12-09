# Product pages — a template

A digital product's own website: a utility, a microservice, a learning product. Each page opens with a **split
hero**, with the words on one side (what it is, what it does, how to start) and a picture of the product on the other.
Below it are sections in the same spirit. Three examples, all on the layout with no sidebar, filed in the sidebar under
*Templates → Product pages*, whose own page is their lobby (`/templates/product-page`, `ProductPagesLobbyMain.tsx`
over `productPagesIndex.ts`: a card per page with its split hero as a wireframe and the site it follows):

| Page | Route | File | After | What it shows |
| --- | --- | --- | --- | --- |
| A utility: repo scanner | `/templates/product-page/scanner` | `ScannerMain.tsx` | scanrepo.dev | A live line; the hero with a form to use it (an address, checked, then a pretend scan) and the command for a terminal beside a **radar of dots**; four figures; a sample report (a **score gauge**, a verdict, risk by category); what it checks (numbered cards); the latest scans |
| A microservice | `/templates/product-page/service` | `ServiceMain.tsx` | inngest.com, resend.com | The hero with a start button and the command to try it beside **its code, each step marked with its state**; the teams that use it; three features, each a **split row** (alternating sides: a run's steps, its settings, a list of runs); a quick start in three code blocks; a closing call |
| A microservice, an agent at work | `/templates/product-page/service-agent` | `ServiceAgentMain.tsx` | agent-log-gif | **The same page** (`ServicePage.tsx` is shared), its picture a **Claude Code session replayed as text** (`AgentTerminal.tsx` over `agentSession.ts`). The request is typed into the `❯` prompt. A pinned status line cycles `· ✢ ✳ ∗ ✻ ✽` beside "Combobulating… (12s · esc to interrupt)". The agent's words stream, and each tool call (`Read`, `Update` with its diff, `Write`, `Bash`) blinks a grey `●` while it runs, then turns solid green with its `⎿` result. It ends on "✻ Churned for 54s", rests, and plays again. A pause button sits in the window's title bar; with reduced motion it starts paused on the finished session; screen readers get the whole transcript as a list |
| A learning product | `/templates/product-page/guide` | `GuideMain.tsx` | sdlc.dev | The hero on a band, with three figures, two actions and a "new" link beside **the product in a window** (a system diagram, mirrored under Hebrew); the library: search, topic chips, cards with a diagram thumbnail and the walkthrough's length |

Shared pieces:
- `ProductPageParts.tsx`: `SplitHero`, `FeatureRow` (the same split for a feature, `flip` to alternate), `ProductBar`
  (the product's own bar), `ProductSection`, `FigureList`, `Eyebrow`.
- `Illustrations.tsx`: `DotRadar`, `ScoreGauge`, `AppWindow`, `FlowDiagram`, `DiagramThumb`, `StepCode`, `RunSteps`.
  They are drawn rather than images, in the theme's colours, so they follow light and dark mode and every theme.
- `productPageData.ts`: every product, name and figure is made up.

Nothing is sent anywhere: each button shows a snackbar saying what a real page would do. For the scanner's terminal
look, pick the *Console* theme in Settings → Appearance.

## Sources — the sites visited for inspiration (2026-11-28)

Your two screenshots set the brief: words on one side, a picture on the other, for a digital product. Below is every
page opened while researching, in the order visited. Tell me which one's take you like better and the matching page
can follow it more closely.

| # | Source | What it looks like | What this template took from it |
| --- | --- | --- | --- |
| 1 | [scanrepo.dev](https://scanrepo.dev/) (and your screenshot of a [scan result](https://scanrepo.dev/scan/github/Marvisak/VIctory)) | Dark, terminal-like: a live status strip ("285 scans today · 3554 dangerous"), a pixel-font headline "SCAN BEFORE YOU CLONE_", a URL field with a Scan button, an `npx` alternative, chips, a big figures band, the latest scans with score bars and verdict badges, numbered category cards (01–06), and an animated **dot-matrix globe** on the side. The result page: a report card with a **score gauge** and verdict beside the same animation, and "risk by category" bars | The whole **scanner page**: the live line, the form plus the CLI command, the chips, the figures band, the report with a gauge and risk by category, the numbered checks, the latest scans. The globe became a static **radar of dots** |
| 2 | [sdlc.dev](https://www.sdlc.dev/) (your screenshot) | A dark hero band with the text on the left (eyebrow, a headline with an accent-coloured end, a paragraph, **three figures with bold names**, two buttons, a "NEW" pill link) and on the right **a screenshot of the product in a window** with a system diagram; then the library: a search, tabs with counts, topic chips, cards with **diagram thumbnails and a duration badge** | The whole **learning-product page**: the band, the figures list, the buttons and the "new" link, the product in a window (`AppWindow` + `FlowDiagram`), and the library |
| 3 | [Resend](https://resend.com/) | Black page, a large **serif** headline "Email for developers" on the left, a glossy 3D cube on the right, two buttons, a logo wall below | The **split** with a single strong picture; the "trusted by" strip on the service page |
| 4 | [Trigger.dev](https://trigger.dev/) | A centred headline over a tilted 3D **trace timeline**; "Start building now" and **"Copy setup prompt"**; a strip of use-case tabs | The run's steps as a picture (`RunSteps`) |
| 5 | [Upstash](https://upstash.com/) | Centred gradient headline, "Start for free" and "Copy agent prompt", then **product tabs** each with its own card | Not used; a centred alternative |
| 6 | [Neon](https://neon.com/) | Text over a full-width **generative bar pattern**, two buttons, a logo strip | Not used; a full-bleed picture behind the text instead of beside it |
| 7 | [Tailwind Plus — Hero sections](https://tailwindcss.com/plus/ui-blocks/marketing/sections/heroes) | Redirected to a sign-in page; not viewed | — |
| 8 | [Clerk](https://clerk.com/) | Headline on the left, a "Copy prompt" pill on the right, then a **live product demo** (the sign-up form) under feature tabs | The idea of showing the product itself rather than an illustration |
| 9 | [Railway](https://railway.com/) | A painted sky, a centred serif headline, then **the product's window** ("Deploy GitHub Repo") rising from the bottom | The product in a window, framed (`AppWindow`) |
| 10 | [Warp](https://www.warp.dev/) | Monospace accents, a headline on the left, then a **grid of squares as a figure** ("Fig. 1 — the factory") with a legend | Not used; a diagram-as-figure idea for a later page |
| 11 | [Fly.io](https://fly.io/) | A headline with an **italic accent line** on the left, a hand-drawn illustration (balloons, a rocket) on the right; a cookie banner, left untouched | The **accent-coloured end of the headline** (`SplitHero`'s `accent`) |
| 12 | [Better Stack](https://betterstack.com/) | Dark; text with an **email field and button** on the left, a product screenshot carousel (with dots and arrows) on the right | The form inside the hero (the scanner's address field) |
| 13 | [Inngest](https://www.inngest.com/) | Dark; an eyebrow, a huge all-caps headline whose last word is outlined, `npx inngest` as a copy button, and on the right **code with step annotations** ("COMPLETED 1.1s", "FAILED · RETRYING 1/4") | The whole **microservice hero**: code with each step's state (`StepCode`), the command to copy, the start button |
| 14 | [ysamlan/agent-log-gif](https://github.com/ysamlan/agent-log-gif) (its README, `docs/ui-layout-model.md` and `spinner.py`) | A Python tool that turns Claude Code and Codex session logs into terminal GIFs. Its layout model: a **scrolling transcript** above a **pinned status line, a gap and the prompt**, always the same height so the prompt never moves. Its spinner: six glyphs `· ✢ ✳ ∗ ✻ ✽` in Claude's orange, with a whimsical verb ("Imagining…", "Combobulating…"), ending as "Churned for 54s". Tool calls: a **blinking grey `●` while running, solid green when done**, with the result indented under it | The whole **agent terminal**: the same three zones, glyphs, verb and tool states, timed in TypeScript (`agentSession.ts`: `frameAt(script, ms)`) and drawn as text in the theme's colours instead of rendered to a GIF |

## Making it real

1. Pick the page closest to your product and copy it into the app's own screens. Keep `ProductPageParts.tsx` and
   `Illustrations.tsx` beside it, or move what you use into the design system.
2. Replace the picture: keep a drawn one, or put a real screenshot in `AppWindow`.
3. Wire the buttons (sign-up, docs, scan) to the product's API, and read the live figures from it.
