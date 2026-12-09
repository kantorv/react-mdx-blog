# Skills marketplace — a template

A storefront for agent skills, plugins and MCP servers, built from this boilerplate's design system. Five pages, all
on the layout with no sidebar, filed in the sidebar under *Templates → Skills marketplace*:

| Page | Route | File | What it shows |
| --- | --- | --- | --- |
| Marketplace home | `/templates/skills-marketplace` | `MarketplaceHomeMain.tsx` | The marketplace's bar, a hero with search and suggestions, three figures, featured cards, categories, a ranked "trending" list, the newest of each kind, a call to publish |
| Browse | `/templates/skills-marketplace/browse` | `MarketplaceBrowseMain.tsx` | Filters at the side (kind, category, client, verified only), search, sort, a card grid, an empty state. The filter is in the address (`?q=…&category=…&kind=…`) |
| A listing's page | `/templates/skills-marketplace/plugins/:listingId` | `ListingMain.tsx` | Breadcrumbs, the header with figures, tabs (overview, what's inside, releases, reviews), an install card with a command per client, details and tags, more from its category; an unknown id gives a miss |
| A product page | `/templates/skills-marketplace/product` | `ProductMain.tsx` | One plugin's own website: its own bar, a hero with the install command and a terminal showing a run, the agents inside, how it works, FAQ, a closing call to action |
| A skill's page | `/templates/skills-marketplace/skill` | `SkillMain.tsx` | One skill's own site, after the product page: a made-up skill, *Mise en place*, explained the way a skill works. The same bar and hero, the install command, and on the end side a Claude Code session in which the skill loads by itself and its recipe plays out (`SkillDemoTerminal.tsx`, below); its five steps, how a skill works beside its whole `SKILL.md`, FAQ, a closing call to action |

**The skill page's terminal** is [conversationjs](https://github.com/sdlctools/conversationjs)'s `TranscriptPlayer`
(`@conversationjs/react`): it replays a Claude Code session log as Claude Code drew it — the typed prompt, the
spinner and its verb, streamed words, tool calls that blink until their result lands, the time the turn took — then
rests and plays again. It isn't on npm yet, so its two packages are vendored as tarballs in `vendor/conversationjs/`
(`npm pack` of `packages/core` and `packages/react`) and installed from there (`file:` dependencies, and a
`resolutions` entry so the react package's own `@conversationjs/core` resolves to the tarball too). When it is
published, swap both for version ranges and delete `vendor/`. To refresh the build meanwhile: `npm run build` in the
library, `npm pack --pack-destination <this repo>/vendor/conversationjs` in each package, then `yarn`.
The session is a script (`SKILL_SESSION` in `skillDemo.ts`: the request, then the steps — say, a tool call and its
result) that `scriptToJsonl` turns into the records Claude Code logs. To show a real session instead, pass the
library a log's text or `fromUrl('/session.jsonl')`, after `@conversationjs/redact` has masked its secrets.

Shared pieces: `MarketplaceParts.tsx` (the bar, a listing's card and row, its icon and verified mark),
`marketplaceFormat.ts` (paths, figures and dates in the reader's language), `marketplaceData.ts` (the sample catalog:
12 made-up listings, every name invented, summaries in English and Hebrew, plus the filter). Nothing is sent
anywhere: "Submit a plugin" shows a snackbar saying what a real marketplace would do. A real one reads its listings
from the app's client (`src/api/`) and filters and pages on the server.

## Sources — the sites visited for inspiration (2026-11-28)

Every page opened while researching this template, in the order visited. Tell me which one's take you like better
and the matching page can follow it more closely.

| # | Source | What it looks like | What this template took from it |
| --- | --- | --- | --- |
| 1 | [DuckDuckGo: "claude code plugins skills marketplace"](https://duckduckgo.com/?q=claude+code+plugins+skills+marketplace) | The search that found the marketplaces below | — |
| 2 | [Claude Marketplace — Plugins](https://claude.com/marketplace/plugins) (Anthropic) | Large serif headline "Add new capabilities to Claude", a *Submit a plugin* button, a filter column ("Works with: Claude, Claude Code"), a search, a 3-column grid of cards (icon, name, verified tick, 2-line description), *View more* | The **verified tick** beside the name, the **"Works with" filter**, cards with a **2-line clamped summary**, *Submit a plugin* in the bar |
| 3 | [Claude Marketplace — Code Review](https://claude.com/marketplace/plugins/code-review) (Anthropic) | A listing's page: title + tick, one-line summary, a side column (Install in, Plugin source, Installs), a long description with "How to use", then *Other plugins* | The listing page's **side column** and the **"More like this"** row at the foot |
| 4 | [Claude Code Marketplaces (claudemarketplaces.com)](https://claudemarketplaces.com/) | Centred hero "Find the best tools for Claude Code" over a dotted background, a big search with ⌃K and **"Try:" suggestion chips**, a ranked *Featured* list, **Recently added in three columns** (Skills / MCP servers / Plugins, each with *See all*), *Popular skills* as a **ranked list with install counts at the end**, a newsletter pop-up | The home page's hero, the **"Try:" chips**, **Recently added by kind in three columns**, the **ranked rows** with a figure at the end (*Trending this week*) |
| 5 | [claudemarketplaces.com — anthropics/skills](https://claudemarketplaces.com/plugins/anthropics-skills) | A listing: logo, name, "Official" badge, stats (GitHub stars, plugins, last updated), buttons (View on GitHub, Save, Copy link), an **"Add marketplace" box with a client picker and a copy button** for `/plugin marketplace add …`, then the plugins inside | The **install card**: a client picker and the command to copy (`CopyField`); the figures row (installs, rating, version, last release) |
| 6 | [SkillsMP](https://skillsmp.com/) | Split hero: "Agent Skills Marketplace" on one side, search with quick links on the other; a **huge count** ("4,349,701 collected SKILL.md files"); a logo grid of MCP servers; *Featured skill collections* as cards with an author avatar and a count chip | The **figures band** under the hero (listings, publishers, installs) |
| 7 | [Smithery](https://smithery.ai/) | Serif headline "Give agents more agency", a search, then **rows of tool cards scrolling sideways** (a marquee), *Browse MCPs* | Not used — a moving marquee fights reduced motion; noted as an option for a livelier hero |
| 8 | [Raycast Store](https://www.raycast.com/store) | Dark page, a cluster of glossy app icons over the headline "Store", a centred search with ⌘K, *Featured* as centred cards (big icon, name, description, author avatar, *Install Extension* button) | Not used directly; the closest alternative look for the cards (centred, icon-first, an install button on each) |
| 9 | [Visual Studio Code Marketplace](https://marketplace.visualstudio.com/vscode) | Centred title and search, then shelves — *Featured*, *Most Popular*, *Recently Added* — each a row of cards with icon, publisher with tick, installs, star rating, FREE | The card's **figures line** (installs and stars) and **shelves by category** |
| 10 | [VS Code Marketplace — Prettier](https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode) | A coloured banner with icon, name, verified publisher, installs, rating; an **install command box with Copy**; tabs **Overview / Version History / Q & A / Rating & Review**; a side column of categories, tags, "Works with", resources | The listing page's **tabs** (overview, what's inside, releases, reviews) and the **tags** in the side column |
| 11 | [ChatGPT — GPTs](https://chatgpt.com/gpts) | Only a banner saying GPTs are being retired in favour of plugins; the grid did not load | Nothing |
| 12 | [Cursor Directory](https://cursor.directory/) | Very large two-line headline "Extend Cursor with community plugins.", a pill search, **Trending / Top / New tabs** over a ranked list with counts in monospace | The **sort** on Browse (Trending / Most installed / Newest) |
| 13 | [Claude Code Marketplace (claudemarketplace.net)](https://www.claudemarketplace.net/) | All monospace on cream, a headline with the product name in the accent colour, a catalog search, a stats line, *Featured* cards, *Browse* cards by kind with counts | The **headline with an accent-coloured second half**, and the **category cards with counts** |
| 14 | [Figma Community — Plugins](https://www.figma.com/community/plugins) | A carousel of one featured plugin beside a large image collage, then categories | Not used; a richer "featured" hero if the listings have screenshots |

Found in the search but not opened — worth a look:
- [alirezarezvani.github.io/claude-skills/plugins](https://alirezarezvani.github.io/claude-skills/plugins) — "121 agent plugins", domain bundles
- [claudeai.directory/plugins](https://www.claudeai.directory/plugins) — another directory
- [Create a marketplace — Claude Code docs](https://code.claude.com/docs/en/plugin-marketplaces) — how a real plugin marketplace is defined (`marketplace.json`), for wiring this template to real data
- [github.com/mhattingpete/claude-skills-marketplace](https://github.com/mhattingpete/claude-skills-marketplace) — a marketplace as a repository

## Making it real

1. Replace `marketplaceData.ts` with a client in `src/api/` and send the filter (`ListingFilter`) to the server.
   Keep the filter in the address as Browse does.
2. Rename the marketplace (`templates.skills.brand` in both catalogs) and `MARKETPLACE_ID` (in the install commands).
3. Wire *Submit a plugin* to a form, and give each listing real resources (repository, docs) in its side column.
4. The product page is one listing's site. Point `PRODUCT_ID` at your own plugin, or take the page out on its own
   for your plugin's website.
5. The skill's page is the same for a skill: put your own skill's `SKILL.md`, install command and session in
   `skillDemo.ts`, and its words in `templates.skills.skill`.
