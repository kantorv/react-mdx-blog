import type { LocalizedText } from '../../../lib/localizedText';

/*
  A startup's mini-site as data: its look, its call to action, and its pages,
  each a hero and the sections under it, in order. `StartupMain` draws any of
  them; each startup (`data/<id>.ts`) picks the look, the heroes and the
  sections its site needs. Words a reader reads are `LocalizedText` (English
  and Hebrew); code, commands, company and product names are machine text or
  names, shown as written in every language.
*/

export type Text = LocalizedText;

/**
 * **The site's look** — what makes one startup's site look unlike the next,
 * all of it from the app's theme (colours by palette and series slot, never
 * a literal):
 * - `scheme`: `auto` follows the reader's light/dark; `dark` keeps the whole
 *   site dark (the theme's own dark scheme on the site's subtree), as the
 *   dark-only developer sites are.
 * - `heroBand`: the hero on the page (`none`), on a dark band across it
 *   (`dark`, the theme's dark scheme on that band only), or a sunken one.
 * - `type`: the headlines' face — the theme's sans, a serif (editorial) or
 *   the monospace (terminal-born tools).
 * - `backdrop`: behind the hero — plain, graph paper, dots, a glow of the
 *   accent from above, a diagonal wash, or beams.
 * - `corners`: square-ish, soft or round cards and buttons.
 * - `nav`: a bar across the top, or a floating pill.
 * - `buttons`: the main button in the theme's primary, or in ink (the text
 *   colour, black on light and white on dark, as most developer sites).
 * - `align`: section headings centred or at the start.
 * - `slot`: the accent, a series colour (3:1 on every surface: decoration
 *   and large text only, never body text).
 * - `accent`: how the headline's accent part is set — in the accent colour,
 *   italic in it (the serif sites), outlined in it, under a marker
 *   highlight, or dimmed to the secondary text (a statement whose second
 *   half fades).
 * - `caps`: headlines in capitals (the loud developer sites).
 * - `footer`: the footer on the page, or on a dark band.
 * - `frame`: the pages in the open (`none`) or each in a window on a
 *   wallpaper, as a desktop's (`window`, after PostHog).
 */
export type Look = {
    scheme: 'auto' | 'dark';
    heroBand: 'none' | 'dark' | 'sunken';
    type: 'sans' | 'serif' | 'mono';
    backdrop: 'plain' | 'grid' | 'dots' | 'glow' | 'wash' | 'beams' | 'sky';
    corners: 'sharp' | 'soft' | 'round';
    nav: 'bar' | 'pill';
    buttons: 'primary' | 'ink';
    align: 'center' | 'start';
    slot: number;
    accent: 'color' | 'italic' | 'outline' | 'marker' | 'dim';
    caps: boolean;
    footer: 'plain' | 'dark';
    frame: 'none' | 'window';
};

/**
 * The pictures a hero, a feature or a bento tile can show: the product drawn
 * in the theme's colours (no images), each a stand-in for a screenshot.
 */
export type Picture =
    /** A tracker's list of issues, each with its status and assignee. */
    | { kind: 'issues'; title: string; rows: readonly { id: string; title: Text; status: 'todo' | 'doing' | 'done' | 'review' }[] }
    /** A dashboard: figures over a line chart. */
    | { kind: 'dashboard'; title: string; figures: readonly { label: Text; value: string }[]; series: readonly number[] }
    /** Sent messages with their delivery state (an email API's log). */
    | { kind: 'inbox'; title: string; rows: readonly { to: string; subject: Text; state: 'delivered' | 'opened' | 'bounced' | 'queued' }[] }
    /** A trace as a waterfall of spans (observability). */
    | { kind: 'traces'; title: string; spans: readonly { name: string; start: number; length: number; depth: number; error?: boolean }[] }
    /** A table of rows with a query over it (a database's console). */
    | { kind: 'table'; title: string; query: string; columns: readonly string[]; rows: readonly (readonly string[])[] }
    /** A conversation with an agent: the person's ask and the agent's steps. */
    | { kind: 'chat'; title: string; messages: readonly { from: 'user' | 'agent' | 'tool'; text: Text }[] }
    /** A week of open slots to book (scheduling). */
    | { kind: 'calendar'; title: string; days: readonly Text[]; slots: readonly (readonly string[])[] }
    /** Feature flags, each on or off for a share of users. */
    | { kind: 'flags'; title: string; flags: readonly { key: string; on: boolean; rollout: number }[] }
    /** A pipeline's steps and how long each took (CI, deploys). */
    | { kind: 'pipeline'; title: string; steps: readonly { name: Text; seconds: number; state: 'passed' | 'running' | 'failed' | 'queued' }[] }
    /** Regions on a dotted world, each with its latency. */
    | { kind: 'regions'; regions: readonly { code: string; x: number; y: number; ms: number }[] }
    /** Code in a window. */
    | { kind: 'code'; title: string; language: string; code: string }
    /** A terminal session. */
    | { kind: 'terminal'; title: string; text: string }
    /** A box to type an ask into, with suggestions under it (the prompt-first AI products). */
    | { kind: 'prompt'; placeholder: Text; suggestions: readonly Text[] }
    /** A flow of boxes and arrows (an architecture). */
    | { kind: 'flow'; nodes: readonly { id: string; label: string; note?: Text; accent?: boolean }[] }
    /** An exploded stack of layers, labelled (the editorial axonometric figure). */
    | { kind: 'layers'; caption: Text; layers: readonly { label: string; note: Text; accent?: boolean }[] }
    /** A sign-in card: the product's own component, as the auth products lead with. */
    | { kind: 'signin'; title: Text; providers: readonly string[] }
    /** A one-time code in its boxes. */
    | { kind: 'otp'; label: Text; code: string }
    /** A meeting's notes as a document, the AI's lines marked. */
    | { kind: 'notes'; title: Text; lines: readonly { text: Text; ai?: boolean; heading?: boolean }[] };

export type PictureKind = Picture['kind'];

/**
 * **A page's hero**:
 * - `centered`: the headline, words and buttons in a column, the picture
 *   wide under them (the product shot most cloud sites lead with);
 * - `split`: words on the start side, the picture on the end side;
 * - `stage`: the words at the start, the picture wide under them (Linear's
 *   claim over its app);
 * - `editorial`: a serif headline with a spec strip over it and a captioned
 *   figure beside it (after diagramdesign.dev);
 * - `prompt`: the headline over a box to type an ask into (the AI builders);
 * - `minimal`: a large headline at the start, words and one line of links,
 *   no picture (the quiet infrastructure sites);
 * - `page`: an inner page's smaller heading (Pricing, Changelog, About).
 */
export type Hero = {
    layout: 'centered' | 'split' | 'stage' | 'editorial' | 'prompt' | 'minimal' | 'page';
    /** A pill above the headline: a launch, a round, an event. */
    announcement?: Text;
    /** A small line over the headline. */
    eyebrow?: Text;
    title: Text;
    /** The headline's second part, in the accent (italic under the serif face). */
    accent?: Text;
    text: Text;
    picture?: Picture;
    /** Labelled facts in a strip over the headline (`editorial`): what it draws, where it runs. */
    spec?: readonly { label: Text; value: string }[];
    /** Short proof under the buttons: "SOC 2 Type II", "Free up to 10k events". */
    proof?: readonly Text[];
    /** An email field and a button instead of the two buttons (a waitlist). */
    email?: boolean;
    /** No buttons (an inner page that is all reading). */
    noActions?: boolean;
    /** The install command as a button to copy, beside the main call (after Inngest). */
    command?: string;
};

/** What every section has: an anchor, its `h2`, a line under it, a small line over it, and a band across the page (sunken, or dark whatever the scheme). */
type Base = { id: string; heading: Text; intro?: Text; eyebrow?: Text; band?: 'sunken' | 'dark' };

export type Figure = { id: string; value: string; label: Text };

export type Plan = {
    id: string;
    name: Text;
    /** A month's price in dollars, billed monthly; `0` free, `null` — talk to sales. */
    monthly: number | null;
    /** A month's price billed yearly; absent, the same as monthly. */
    yearly?: number | null;
    description: Text;
    features: readonly Text[];
    recommended?: boolean;
    action: Text;
};

export type Section =
    /** Company names in a row, or (`grid`) in a bordered grid, the logo wall as the picture. */
    | (Base & { kind: 'logos'; names: readonly string[]; grid?: boolean })
    /** A statement as large type: the heading, then its continuation dimmed (after Linear, Neon). */
    | (Base & { kind: 'statement'; dim: Text })
    /** Values as messages: each from someone, dated, with a subject and a body (after Resend's About). */
    | (Base & { kind: 'values'; items: readonly { id: string; from: string; date: string; title: Text; text: Text }[] })
    /** A prompt to hand a coding agent, to copy, with what it sets up. */
    | (Base & { kind: 'agentPrompt'; prompt: string; points?: readonly Text[] })
    /** Tiles of two widths, some with a picture: the bento grid. */
    | (Base & { kind: 'bento'; tiles: readonly { id: string; title: Text; text: Text; icon?: string; wide?: boolean; picture?: Picture; figure?: string }[] })
    /** Icon cards in a grid. */
    | (Base & { kind: 'features'; items: readonly { icon: string; title: Text; text: Text }[] })
    /** Words beside a picture, alternating sides. */
    | (Base & { kind: 'featureRows'; items: readonly { id: string; title: Text; text: Text; points?: readonly Text[]; picture: Picture }[] })
    /** A picture per tab. */
    | (Base & { kind: 'featureTabs'; tabs: readonly { id: string; label: Text; title: Text; text: Text; picture: Picture }[] })
    /** Big figures. */
    | (Base & { kind: 'stats'; figures: readonly Figure[] })
    /** One large quote. */
    | (Base & { kind: 'quote'; quote: Text; name: string; role: Text })
    /** Quotes in a grid (a wall of love). */
    | (Base & { kind: 'quotes'; items: readonly { quote: Text; name: string; role: Text }[] })
    /** Numbered steps. */
    | (Base & { kind: 'steps'; items: readonly { title: Text; text: Text; code?: string }[] })
    /** The same call in several languages, a tab each. */
    | (Base & { kind: 'code'; tabs: readonly { id: string; label: string; language: string; code: string }[] })
    /** Plans as cards, with a monthly / yearly switch when any plan differs. */
    | (Base & { kind: 'pricing'; plans: readonly Plan[]; note?: Text })
    /** What a month of use costs: a slider per meter, the total live. */
    | (Base & {
          kind: 'calculator';
          base: number;
          meters: readonly { id: string; label: Text; unit: Text; min: number; max: number; step: number; start: number; included: number; per: number; price: number }[];
      })
    /** The plans side by side, feature by feature. */
    | (Base & { kind: 'compare'; columns: readonly Text[]; groups: readonly { title: Text; rows: readonly { feature: Text; values: readonly (boolean | Text)[] }[] }[] })
    /** Questions, one open at a time. */
    | (Base & { kind: 'faq'; items: readonly { id: string; q: Text; a: Text }[] })
    /** The closing call: words and the site's buttons on a band. */
    | (Base & { kind: 'cta'; text: Text })
    /** Releases, newest first. */
    | (Base & { kind: 'changelog'; entries: readonly { id: string; date: string; version?: string; title: Text; text: Text; tags?: readonly Text[]; items?: readonly Text[] }[] })
    /** Customers' stories, each with the figure it moved. */
    | (Base & { kind: 'customers'; stories: readonly { company: string; industry: Text; text: Text; figure: string; figureLabel: Text }[] })
    /** The people. */
    | (Base & { kind: 'team'; people: readonly { name: string; role: Text }[] })
    /** Paragraphs of prose (a story, a manifesto). */
    | (Base & { kind: 'story'; paragraphs: readonly Text[] })
    /** Open roles. */
    | (Base & { kind: 'jobs'; roles: readonly { id: string; title: Text; team: Text; place: Text }[] })
    /** Certifications as badges, and the practices behind them. */
    | (Base & { kind: 'security'; badges: readonly string[]; items: readonly { icon: string; title: Text; text: Text }[] })
    /** What it plugs into, by category. */
    | (Base & { kind: 'integrations'; items: readonly { name: string; category: Text }[] })
    /** Articles as cards (a content hub, a blog's index). */
    | (Base & { kind: 'articles'; items: readonly { id: string; kind: Text; title: Text; text: Text; date?: string }[]; columns?: 2 | 3 })
    /** A newsletter sign-up on a card. */
    | (Base & { kind: 'newsletter'; text: Text; note?: Text })
    /** Regions and their latency, as a list. */
    | (Base & { kind: 'regions'; items: readonly { code: string; city: Text; ms: number }[] })
    /** Before and after, side by side. */
    | (Base & { kind: 'beforeAfter'; before: { label: Text; points: readonly Text[] }; after: { label: Text; points: readonly Text[] } })
    /** "Then just ask": things to say to the product, and what it answers. */
    | (Base & { kind: 'prompts'; asks: readonly Text[]; reply: Picture })
    /** Who backs the company. */
    | (Base & { kind: 'investors'; names: readonly string[]; text?: Text })
    /** A company's milestones, oldest first. */
    | (Base & { kind: 'milestones'; items: readonly { id: string; date: string; text: Text }[] });

export type SectionKind = Section['kind'];

/** One page of the site: its address under the site (`''` the home page), its name in the site's bar, its hero and sections. */
export type SitePage = {
    id: string;
    nav: Text;
    hero: Hero;
    sections: readonly Section[];
};

/** A startup's whole mini-site. `id` is its address (`/templates/startups/<id>`). */
export type Startup = {
    id: string;
    name: string;
    /** What it is, in a few words: the footer's line and the sidebar's hint. */
    kind: Text;
    /** The real sites it follows, the first the closest (the gallery's card says so; `README.md` says what each gave). */
    follows: readonly string[];
    look: Look;
    /** The site's two calls: the main one ("Start for free") and the second ("Book a demo"). */
    primary: Text;
    secondary?: Text;
    /** Its home page first. */
    pages: readonly SitePage[];
};
