# Startups — a template, and the research behind it

Mini-sites for made-up cloud and AI startups: a home page plus two to four inner pages each (Pricing, Changelog, Customers,
About, Docs, Blog…), the way a young product's site hangs together in 2026. Ten startups, each after one to three real
sites, each with a look of its own, all on the layout with no sidebar and filed under *Templates → Startups*. One
route draws them all: `/templates/startups/:startupId/:pageId?` (`/templates/startups/tracewell` is a home page,
`/templates/startups/tracewell/pricing` one of its pages).

**The gallery**, `/templates/startups` (the sidebar's *Templates → Startups* folder itself), shows every site as a card
in the templates' shared lobby (`catalog/TemplateLobby`): its home page in miniature, in its own look, its name (the
link to it), what it is, the real sites it follows, and a link to each of its pages. The trail above every site
(*Templates › Startups*, `catalog/TemplateFrame`) leads back to it, and coming back — by the trail or the browser's
Back — returns it to where it was scrolled, the focus on the card the reader opened.

## The ten startups

| Startup | What it is | Follows | Look | Pages |
| --- | --- | --- | --- | --- |
| **Tracewell** | Tracing and observability for apps and agents | Linear (+ Vercel, Neon) | Dark, quiet; a large claim at the start whose second half fades, the app wide under it on a glow | Home, Pricing, Changelog |
| **Lumen** | An email API for developers | Resend (+ Stripe) | Dark; a serif headline under beams of light; code in tabs | Home, Pricing, About |
| **Keystone** | Authentication and user management | Clerk (+ Tailscale) | Light, a floating pill nav; the product's sign-in card as the hero; a dark bento of components | Home, Pricing, Changelog |
| **Driftwood** | A deploy and compute platform | Railway, Fly.io (+ Modal) | A twilight sky on a dark band, a serif headline with an italic word, the service graph over it | Home, Customers, Pricing |
| **Relay** | Durable workflows and background jobs | Inngest (+ Neon) | Dark, a grid; a capitals headline whose last word is outlined; the install command as a button | Home, Pricing, Docs |
| **Gridlock** | A serverless SQL database | PlanetScale (+ Supabase) | All monospace, text first, no hero art: the logo wall is the picture | Home, Pricing, Blog |
| **Plate** | An agent skill that draws editorial diagrams | diagramdesign.dev (+ Granola) | Paper with a grid; a spec strip; a serif headline with an italic accent beside a "FIG." plate | Home, Gallery, Install |
| **Northlight Lab** | An AI-evaluation lab's knowledge hub | andyagentlab.com | A deep gradient band with a centred claim and no buttons; cards to start from; articles; updates; a newsletter | Home, Articles, Company |
| **Burrow** | Product analytics, replays and flags | PostHog | Every page a window on a wallpaper; a marker-highlighted headline; candid, funny copy | Home, Pricing, Changelog |
| **Kindling** | Build apps and agents from a prompt | Lovable (+ Cal.com, Cursor) | A prompt box as the hero's call; a gradient wash; a bento of what comes built in | Home, Templates, Pricing |

Every site has the same frame: **its own bar** (its mark and name, which is the link home; its pages, the current one
marked; "Sign in"; its main call), **a hero** in the layout the page asks for (the page's only `h1`), **the page's
sections** in the order its data lists, and **a footer** (what the company does, its pages again, and a line saying
all of it is invented). Nothing is sent anywhere: every call, plan, application and article opens a snackbar saying
where a real site would go, and the email fields check the address and say so.

## How it is built

| File | Does |
| --- | --- |
| `startupTypes.ts` | A site as data: `Startup` (its name, the real sites it `follows`, its `look`, its two calls, its `pages`), a page's `Hero` (seven layouts), 18 kinds of `Picture`, 32 kinds of `Section` |
| `startupIndex.ts` | The ten ids, names and marks: all the sidebar needs, so all the entry chunk holds; `startupPagePath` |
| `data/<id>.ts`, `data/load.ts`, `data/all.ts` | Each site's words (English and Hebrew, `tx(en, he)`), look, pages, figures and code, each file its own chunk: `loadStartup(id)` loads the one a page shows; `all.ts` holds all ten for the tests |
| `StartupsGalleryMain.tsx`, `StartupPreview.tsx` | The gallery: a card per site in `catalog/TemplateLobby`, with its miniature (`StartupPreview`: the home page's bar and headline in the site's look) |
| `StartupMain.tsx` | The route's screen: the site and the page by their ids, the page title, the look's frame (a dark site, a window), the focus on the new `h1` when moving between a site's pages, a miss for an unknown startup or page |
| `StartupParts.tsx` | The bar, the footer, the mark, the buttons (primary or ink), a band across the page (sunken, or dark whatever the scheme), the email field, what the calls say |
| `StartupHero.tsx` | The heroes (`centered`, `split`, `stage`, `editorial`, `prompt`, `minimal`, `page`), the headline with its accent, the backdrops |
| `StartupSections.tsx` | One renderer per section kind |
| `StartupPictures.tsx` | The product drawn in the theme's colours where a real site has a screenshot: issues, a dashboard, an email log, a trace waterfall, a table with its query, an agent chat, a calendar, flags, a pipeline, regions on a dotted world, code, a terminal, a prompt box, a flow, an exploded stack of layers, a sign-in card, a one-time code, meeting notes |
| `startupFormat.ts` | Words, prices, numbers and dates in the reader's language |

**The look** (`Look` in `startupTypes.ts`) is what makes ten sites from one engine, and all of it is the app's
theme, never a colour literal: `scheme` (follow the reader's light/dark, or `dark` — the theme's own dark scheme on
the site's subtree through `data-mui-color-scheme`, the selector the theme is built with, so not a second theme),
`heroBand`, `type` (the theme's sans, a serif, or the monospace), `backdrop` (plain, graph paper, dots, a glow, a
wash, beams, a twilight sky), `corners`, `nav` (a bar or a floating pill), `buttons` (primary or ink), `align`,
`slot` (the accent: a series colour, so 3:1 on every surface — decoration and large text only), `accent` (the
headline's accent part in colour, italic, outlined, under a marker, or dimmed), `caps`, `footer` and `frame` (pages
in the open, or each in a window).

**A new startup** is a file in `data/`, a line in `data/load.ts`, `data/all.ts` and `startupIndex.ts` (in the same order); no
catalog key, since a site's words are its data. **A new page** is an entry in a site's `pages`. **A new section
kind** is a member of `Section`, a `case` in `StartupSection`, and a site that uses it (`startupData.test.ts` checks
that every kind is used and every hero layout too).

---

# The research

**Asked for:** demos of modern startup landing pages and small sites, mostly for cloud products, after two examples
the request named (andyagentlab.com and diagramdesign.dev), each representing one product's modern look.

**Method (2026-11-30):** every site below was opened in a real browser (Chrome, through Claude in Chrome), so unlike the
Libraries template's research this saw the colours, type and layout, not only the text. For each: the computed fonts
and background, the bar's links, the page's headings, and screenshots at the top, a quarter, half, three quarters and
the foot of the page; for several, an inner page as well. Cookie banners were left alone (nothing accepted), nothing
was signed into and no form was sent. All 24 sites loaded. What follows describes and paraphrases; headlines are
summarised, not copied.

## The two examples

### Andy Agent Lab — https://www.andyagentlab.com/
- **Bar:** the name at the start; Topics, Articles, Guides, Library; Company and Newsletter at the end. The page is a cool
  light grey.
- **Hero:** a full-width band, deep wine red fading to near black, with a centred two-line claim (that AI pays off when
  used well), one short paragraph, and **no buttons**.
- **Type:** Rethink Sans throughout, with Noto Sans Hebrew beside it.
- **Then:** "Start here", a 2×2 grid of white cards (title, one line, an arrow); featured technical articles as cards
  with a small outline icon in the accent and "Read article →"; a split block about the company behind the hub between
  hairline rules; "Latest updates" (a heading and a link on one side, dated rows on the other); a newsletter card (words
  on one side, an email field and a wine button on the other, "Free. Unsubscribe anytime."); a dark wine footer. A
  newsletter card also slides in at the corner after a scroll.
- **Taken:** the content-hub home — start-here cards, featured articles, an updates feed, the newsletter — and one
  accent carried into the icons, links and footer. → **Northlight Lab**.

### Diagram Design — https://diagramdesign.dev/
- **Bar:** a logo tile with the name and its domain in mono under it; mono capitals for What, Install, Use, Gallery;
  a Dark | Light switch; a star count; GitHub.
- **Hero:** split.
  - Words side: a **spec strip** of three labelled cells (what it draws, what it runs on, what it outputs) in mono
    capitals; a huge serif headline (Instrument Serif) whose last words are italic terracotta; a short paragraph; a mono
    line of figures; a filled terracotta "install" button and an outlined GitHub one; a mono proof line.
  - Picture side: an exploded axonometric drawing in a framed plate captioned "FIG. 01".
- **Look:** warm off-white paper with a faint grid, black ink, one terracotta accent; serif display, Geist sans, mono
  labels.
- **Then:**
  - a large framed figure of the skill at work;
  - a statement that the model had the content but lacked the taste, with a mono aside;
  - **before and after**, the same diagram as a first pass and redrawn;
  - three principles, a pull quote in italic serif, six features, a gallery;
  - **install cards per agent**, each with a copy button;
  - "Then just ask": example requests beside a terminal.
- **Taken:** the editorial look — the spec strip, the serif headline with an italic accent word, figure plates with mono
  captions, before and after, install per agent, the requests. → **Plate**.

## The sites studied

### Linear — https://linear.app/ · https://linear.app/pricing · https://linear.app/changelog
- **Look:** near-black (`#08090A`), Inter, almost no accent.
- **Bar:** sticky, with a hairline under it; "Log in" and a white "Sign up" pill.
- **Hero:** left-aligned, a very large two-line claim, one line under it with a small "New: …" link at its end; then a
  huge dark product screenshot fading into the page.
- **Then:**
  - a monochrome logo strip;
  - a **statement whose second half is dimmed grey**;
  - four chapters, each a split heading and paragraph over a wide product fragment;
  - a changelog teaser as **four dated dots on a line**;
  - two big coloured quote cards; a centred closing call.
- **Pricing:** four tiers with monthly/yearly switches and a long comparison table grouped by headings, ticks and
  crosses.
- **Changelog:** a rail of dated dots, entries with an image and prose, then folding Fixes / Improvements / API lists.
- **Taken by Tracewell:** the stage hero, the fading statement, the chapters, the dated timeline, the tiers with a
  grouped comparison, the changelog.

### Vercel — https://vercel.com/ · https://vercel.com/pricing
- **Look:** light, Swiss, sparse; Geist.
- **Hero:** three columns — a two-line claim with "Deploy now" and "Talk to sales", the black triangle logo as the hero
  object, and three short lines of what it is for.
- **Then:** a monochrome logo row; use-case chapters, each a framed customer app beside a rail with a customer figure
  and the features used; "Recently shipped"; a closing call; a giant footer.
- **Pricing:** three tier cards joined edge to edge (Hobby, Pro marked popular, Enterprise), each "everything in X,
  plus".
- **Taken by Tracewell:** the plans' "for whom" lines and the per-workspace, not per-seat, framing.

### Supabase — https://supabase.com/ · https://supabase.com/pricing
- **Look:** near-white, Inter with Manrope headings; the second headline line in the brand green.
- **Then:**
  - right under the hero, a **product bento** — Postgres as the big tile, then Auth, Edge Functions, Storage,
    Realtime, Vector, each a bordered tile with a line drawing;
  - a logo wall;
  - framework tabs over a code block;
  - templates;
  - a customer story as one vivid card beside collapsed tabs for the others;
  - a tweet wall; a closing band.
- **Pricing:** four columns with mono plan names, then a compute-size table, add-ons, a full comparison and questions.
- **Taken:** the bento (Kindling, Keystone), tabs over code (Lumen, Relay), compute sizes as a comparison (Gridlock).

### Resend — https://resend.com/ · https://resend.com/pricing · https://resend.com/about
- **Look:** a black page with a soft diagonal **beam of light**; a serif display (Domaine) with Inter; monochrome,
  green only inside the product.
- **Hero:** an announcement pill, the serif headline, a small line, "Get started" and "Documentation".
- **Then:** code with language tabs; split text and product UI (an email log, webhooks); glossy 3D icon tiles opening
  sections; a nine-cell deliverability grid; a centred quote; a serif closing line; a giant faded wordmark behind the
  footer.
- **Pricing:** a switch between transactional and marketing, and a **volume slider** that reprices the tiers.
- **About:** the company's values as cards styled like **messages**, each with a sender and a date.
- **Taken by Lumen:** the serif on black under beams, code tabs, the email log, the deliverability grid, the volume
  calculator, values as messages.

### Railway — https://railway.com/ · https://railway.com/customers
- **Look:** deep purple-black; IBM Plex Serif headings over Inter.
- **Hero:** a centred serif headline over a full-bleed, **painted pixel-art sky**, the product's canvas window
  overlapping it.
- **Then:** feature chapters with two-line serif headings over large product canvases (service graph, metrics); quote
  cards and scrolling tweets; a **live deploy counter**; a giant dotted wordmark on a wire floor.
- **Customers:** a serif headline, a featured story with a large quote, a grid of quote cards with "Read story".
- **Taken by Driftwood:** the illustrated sky behind a serif headline, the service graph, the customers page.

### Neon — https://neon.com/ · https://neon.com/docs/introduction
- **Look:** black.
- **Hero:** left and bottom-anchored over an animated field of green light bars, with a tiny mono eyebrow.
- **Then:** **numbered chapters** with outlined numerals and mono capitals eyebrows, each a white sentence running on
  into grey; a dotted sphere wearing customer logos; a big figure; a closing line over a dotted mountain.
- **Docs landing:** its own bar, a sidebar, a boxed **prompt for agents** with "Copy prompt", and start cards.
- **Taken:** the fading statement (Tracewell), mono eyebrows (Relay), the agent prompt on a docs landing (Relay,
  Plate).

### Clerk — https://clerk.com/ · https://clerk.com/changelog
- **Look:** light grey; a **floating pill bar**.
- **Hero:** a left claim; under it, a tab strip (user authentication, multi-tenancy, enterprise…) driving a big preview
  of the **product's own sign-up card**.
- **Then:** a dark band with a **bento of component previews** (MFA code boxes, sessions, devices); a multi-tenancy
  bento; agents; a framework grid; questions, through notched light/dark transitions.
- **Changelog:** a centred reading column, category chips, the newest entry on a glow.
- **Taken by Keystone:** the pill bar, the sign-in card as the hero, feature tabs, the dark component bento,
  frameworks, the changelog.

### Raycast — https://www.raycast.com/
- **Look:** near-black.
- **Hero:** one short sentence and one "Download" button in an otherwise empty, dark hero with a red glow.
- **Then:** a statement; category pill tabs over tall, colourful extension cards; AI; keycap shortcuts as a picture;
  isometric line drawings on a grid.
- **Taken:** the glow backdrop, and the courage of a near-empty hero (Tracewell's quiet dark).

### PostHog — https://posthog.com/
- **Look:** the whole site is a **desktop**: a painted wallpaper, a menu bar, desktop icons, and every page opening in
  a window that scrolls inside itself. Warm beige, a rounded custom face.
- **Hero:** a headline whose last words sit under a blue **marker highlight**, and a sign-up card with ticks.
- **Then:**
  - tabs over an AI chat demo;
  - two logo panels jokingly labelled "colourful" and "sleek";
  - numbered "how it helps" steps with live demos and an ASCII-art terminal;
  - a "shameless" call to action;
  - a self-mocking cookie card.
- **Taken by Burrow:** the window frame on a wallpaper, the marker headline, the tabs with an agent chat, numbered
  steps, the candour.

### Fly.io — https://fly.io/
- **Look:** a Mackinac serif with its second line italic purple.
- **Hero:** split, a whimsical hand-drawn illustration on a pastel lavender-to-blue sky; a coral "Start free".
- **Then:** six pastel use-case cards; a dark band of framework logos; three big figures beside a heading; a logo
  marquee; two testimonial cards; a closing call on a lavender gradient.
- **Taken by Driftwood:** the serif with an italic accent, use-case cards, figures, the warm call on a sky.

### Modal — https://modal.com/
- **Look:** dark.
- **Hero:** centred, its last two words in lime; a row of glowing **voxel objects**, one per product line.
- **Then:** a vertical tab list beside a dotted diagram; a **dot-matrix world map** with capacity facts; the page
  turning light grey halfway down for a grid of customer logos.
- **Taken by Driftwood:** regions on a dotted world, each with its latency.

### Cal.com — https://cal.com/
- **Look:** white; Cal Sans.
- **Hero:** centred, with **UI chips inside the headline** (a photo, a booking card, a clock); sign-up with Google or
  Microsoft as the two buttons; a full desktop mock of the booking page.
- **Then:** a live bookings counter; feature cards with UI fragments (time slots, routing); "give your agents a
  calendar"; a story accordion whose rows open into photo cards with figures.
- **Taken:** the calendar picture (Kindling's templates), and big figures with small captions.

### PlanetScale — https://planetscale.com/
- **Look:** a yellow announcement bar; **everything in monospace**; a narrow README column; no hero art.
- **Hero:** a bold mono headline and two plain paragraphs with inline links; then a **bordered grid of customer
  logos** as the hero's only picture.
- **Then:** a one-line quote in a bordered block; engine tabs over prose and an ASCII architecture; plain document
  sections (performance, uptime, cost, security) with bullets.
- **Taken by Gridlock:** all of it — the mono voice, the logo grid, the tabs, the plain sections.

### Cursor — https://cursor.com/
- **Look:** warm off-white; a calm, small headline.
- **Hero:** product windows floating on a **landscape painting**.
- **Then:** alternating painted panels with copy; a masonry of plain quote cards; a changelog teaser; a research team
  card; dated highlight cards.
- **Taken:** the quote masonry (every site's quotes), and dated highlight cards (Gridlock's blog, Northlight's
  articles).

### Warp — https://www.warp.dev/
- **Look:** light grey; **mono headings** (Azeret Mono).
- **Hero:** left; a framed dot-matrix where a few dots light up as agents run.
- **Then:** an accordion list driving a product panel; a metric written as a heading; two text case studies; a
  layer-stack diagram; product cards each with an install command and OS tabs; questions.
- **Taken:** mono headings on a light page (Gridlock), the layer stack (Plate's figure), a metric as the point of a
  customer story (Driftwood, Kindling).

### Tailscale — https://tailscale.com/
- **Look:** warm off-white, one brick-red accent.
- **Hero:** centred, **deadpan and witty** — keep it off the public internet — over a long sub listing what it
  replaces.
- **Then:** five use-case tabs as cards over one product panel; three customer cards each with a big figure; a logo
  wall of pill chips; a tweet wall; integrations.
- **Taken:** the use-case tabs (Keystone), customer cards with a figure (the `customers` section), dry candour
  (Burrow, Relay).

### Browserbase — https://www.browserbase.com/
- **Look:** the page framed by **vertical hairline gutters** with rules between sections, like a blueprint; mono
  capitals links.
- **Hero:** centred, its headline on orange highlighter blocks, over a **dithered pixel mountain range**.
- **Then:** API tabs over a browser being filled in; a circuit-board diagram.
- **Taken:** the marker headline (Burrow), the graph-paper backdrop with hairlines (Relay, Plate).

### Attio — https://attio.com/
- **Look:** white, Inter Display.
- **Hero:** centred; a pill with the latest news; a headline whose words **fade from grey to black**.
- **Then:** a vertical step list driving a pipeline panel; three feature cards; a black band with a glowing wordmark;
  a thin growth curve with big numbers.
- **Taken:** a list of steps beside the product (Relay's chapters), the growth curve as a dashboard line.

### Mercury — https://mercury.com/
- **Hero:** centred over a **cinematic photograph**, with an **inline email field** and the call in one row; the
  dashboard rises over the scene on scroll.
- **Look below:** dark navy.
- **Then:** an accordion of product areas beside a product mock; a benefit grid.
- **Taken:** the inline email capture (the `email` hero and every newsletter).

### Granola — https://www.granola.ai/
- **Look:** a floating pill bar; a **large serif headline over four lines** with an olive accent.
- **Hero:** a collage of the notepad app over art panels.
- **Then:** a sticky before/during/after index beside app windows on landscape photos; a giant serif statement.
- **Taken:** the meeting-notes picture, and serif statements (Plate).

### Lovable — https://lovable.dev/
- **Look:** light grey.
- **Hero:** a short centred headline and a **big prompt box** as the main call, a soft blue-pink-orange
  **gradient wash** rising from the bottom.
- **Then:**
  - logos;
  - a bento — integration icons, payments on a globe, hosting, security;
  - customer story cards;
  - **stacked big gradient numbers**;
  - templates.
- **Taken by Kindling:** the prompt hero, the wash, the bento, the figures, the templates gallery.

### Inngest — https://www.inngest.com/
- **Look:** warm near-black with a faint grain; mono capitals labels.
- **Hero:** split.
  - Words side: a coral mono eyebrow; a **massive capitals headline whose last word is drawn outlined**; the
    **install command as a button** beside "Start free".
  - Picture side: code in which the failing step is boxed and retried.
- **Then:** four "Know what…" chapters with mono eyebrows beside dashboards; a quote slider; use cases; a frank
  security section — no fancy animations, just the facts.
- **Taken by Relay:** all of that.

### Stripe — https://stripe.com/
- **Hero:** left; a long **two-tone** headline paragraph (dark, then violet) beside the flowing silk gradient ribbon.
- **Then:** product cards with mini UI; a big **figure row with hairline dividers** on a pale band; story cards with
  artwork tops; a dark navy developer band.
- **Taken:** the figure row (the `stats` section), two-tone lines (Tracewell's dimmed accent), the integration paths
  (Lumen).

## What a 2026 startup site has

Nearly all of them:

1. **An announcement** — a bar over the page or a pill over the headline — for a launch, a round or an event.
2. **A sticky bar**, often floating and rounded: four to seven links, mega menus listing products with a line each,
   "Log in" and one filled call (sometimes "Contact sales" too), GitHub stars when open source.
3. **A hero:** a short claim, one sentence, **two calls** (filled, then quiet), and a picture that is the real product
   (a framed window), code, or one signature artwork.
4. **A logo strip** at the fold, in one colour.
5. **Chapters:** three to five, each a heading (often split: heading at the start, words beside it) over a large
   product picture; tabs, step lists or accordions swap the picture.
6. **A bento grid** of what the product does, each tile with a small UI or a line drawing.
7. **Numbers:** a figure row (customers, requests, uptime) or a live counter.
8. **Proof from others:** customer stories with a figure each, quote cards, a wall of posts.
9. **Proof for developers:** code in language or framework tabs, an install command to copy, a grid of frameworks.
10. **Security and enterprise:** SOC 2, SSO, encryption, often frankly put.
11. **A closing call** repeating the hero's, then a large footer — often with a giant wordmark.
12. **The mini-site:**
    - Pricing: three or four tiers, a monthly/yearly switch or a usage slider, "everything in X, plus", a comparison
      table, questions.
    - Changelog: dated entries on a timeline.
    - Customers: one featured story and a grid.
    - About: the mission, values, team and backers.
    - A docs landing: start cards and a prompt for agents.

New in 2026:

- **Agents everywhere:** "for teams and agents", connect your agent, MCP, "copy this prompt into your agent", llms.txt,
  install with AI.
- **A prompt box as the hero's call** (Lovable), an agent chat in the hero (PostHog).
- **Serif display is back** (Resend, Railway, Fly.io, Granola, diagramdesign.dev), often with one italic or
  coloured word.
- **Monospace as a voice** (PlanetScale, Warp; Inngest's and Neon's labels).
- **Dot-matrix, dithered and voxel art** (Neon, Modal, Browserbase, Warp) rather than glossy 3D.
- **Fine art and photography** behind product windows (Cursor, Granola, Mercury, Railway, Fly.io).
- **A statement whose second half fades** (Linear, Neon; Stripe's two tones).
- **Marker highlights** (PostHog, Browserbase).
- **UI chips inside the headline** (Cal.com).
- **Humour and candour** (PostHog's cookie card and logo panels, Tailscale's deadpan headline, Inngest's frank
  security facts).

## What the template leaves out

- **Pictures.** Paintings, photographs, voxels and 3D are out: the template draws its pictures in the theme's colours,
  with no images. The look of those sites survives as backdrops: a glow, beams, graph paper, dots, a wash and a
  twilight sky.
- **Mega menus.** Each site has two to four pages, so a bar of links is enough.
- **Animation.** Word reveals, scrolling marquees and live counters are left out: the template stays still, and stays
  readable under reduced motion.
- **Fonts.** Faces are the theme's sans and monospace, plus a serif stack that uses Instrument Serif if it is
  installed and the system's serif otherwise. No web font is loaded.
