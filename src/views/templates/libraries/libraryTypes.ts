import type { LocalizedText } from '../../../lib/localizedText';

/*
  A library's landing page as data: its facts, its install command, its hero
  and the sections under it, in order. `LibraryMain` draws any of them; each
  library (`data/<id>.ts`) picks the hero and the sections its page needs.
  Words a reader reads are `LocalizedText` (English and Hebrew); code,
  commands, package and company names are machine text or names, shown as
  written in every language.
*/

export type Text = LocalizedText;

/** How the library is installed: a package manager's command each, one command, or a script per system. */
export type Install =
    | { kind: 'managers'; commands: Readonly<Record<'npm' | 'pnpm' | 'yarn' | 'bun', string>> }
    | { kind: 'single'; command: string }
    | { kind: 'os'; unix: string; windows: string };

/** The live demos a page can embed (`demos/`), by name. */
export type DemoId = 'crumb' | 'cachet' | 'facet';

/** One benchmark: what is measured, in what unit, and each contender's result (the library first). */
export type Bench = {
    id: string;
    label: Text;
    unit: Text;
    lowerIsBetter: boolean;
    rows: readonly { name: string; value: number }[];
};

/** The hero's picture, on the end side of a split hero. */
export type Picture =
    | { kind: 'code'; title: string; language: string; code: string }
    | { kind: 'terminal'; title: string; text: string }
    | { kind: 'demo'; demo: DemoId }
    | { kind: 'bench'; bench: Bench };

/**
 * The hero: `centered` (headline, buttons and install in a column, as most
 * tool sites), `split` (words on the start side, a picture on the end side)
 * or `docs` (a documentation home: smaller, with a row of badges).
 */
export type Hero = {
    layout: 'centered' | 'split' | 'docs';
    /** A pill above the headline: a release, an event. */
    announcement?: Text;
    title: Text;
    /** The headline's second half, in the library's colour. */
    accent?: Text;
    text: Text;
    picture?: Picture;
    /** Chips above the headline: what it works with (databases, runtimes). */
    chips?: readonly string[];
};

type Base = { id: string; heading: Text; intro?: Text; /** Its link in the bar; absent, not in the bar. */ nav?: Text };

export type Figure = { id: string; value: number; unit: 'compact' | 'whole' | 'kb' | 'times' | 'percent'; label: Text };

export type Section =
    | (Base & { kind: 'features'; items: readonly { icon: string; title: Text; text: Text }[] })
    | (Base & { kind: 'featureCode'; items: readonly { title: Text; text: Text; language: string; code: string }[] })
    | (Base & { kind: 'logos'; names: readonly string[] })
    | (Base & { kind: 'stats'; figures: readonly Figure[] })
    | (Base & { kind: 'benchmark'; benches: readonly Bench[]; note: Text })
    | (Base & { kind: 'compare'; before: { label: Text; code: string }; after: { label: Text; code: string }; language: string })
    | (Base & { kind: 'table'; columns: readonly string[]; rows: readonly { feature: Text; values: readonly ('yes' | 'no' | 'partial')[] }[] })
    | (Base & { kind: 'steps'; items: readonly { title: Text; text: Text }[] })
    | (Base & { kind: 'quotes'; items: readonly { quote: Text; name: string; role: Text }[] })
    | (Base & { kind: 'sponsors'; tiers: readonly { tier: 'platinum' | 'gold' | 'silver' | 'bronze'; names: readonly string[] }[] })
    | (Base & { kind: 'faq'; items: readonly { id: string; q: Text; a: Text }[] })
    | (Base & { kind: 'releases'; items: readonly { version: string; date: string; notes: readonly Text[] }[] })
    | (Base & { kind: 'sizes'; items: readonly { name: string; kb: number }[] })
    | (Base & { kind: 'requirements'; items: readonly { label: Text; value: string }[] })
    | (Base & { kind: 'ecosystem'; items: readonly { name: string; text: Text }[] })
    | (Base & { kind: 'agents'; prompt: string; points: readonly Text[] })
    | (Base & { kind: 'tools'; items: readonly { id: string; command: string; text: Text; replaces: readonly string[]; output: string }[] })
    | (Base & { kind: 'roadmap'; percent: number; text: Text })
    | (Base & { kind: 'demo'; demo: DemoId; code?: string })
    | (Base & { kind: 'cta'; text: Text });

export type SectionKind = Section['kind'];

/** A library's whole page. `id` is its address (`/templates/libraries/<id>`). */
export type Library = {
    id: string;
    name: string;
    /** What it is, in a few words: the eyebrow over the headline and the footer's line. */
    kind: Text;
    /** The real library sites its page follows, the closest first (the lobby's card names them). */
    follows: readonly string[];
    version: string;
    license: 'MIT' | 'Apache-2.0';
    stars: number;
    weeklyDownloads: number;
    /** Minified and gzipped, in kB; absent for a tool that isn't bundled. */
    sizeKb?: number;
    /** Who makes it, as the footer names them. */
    maintainers: string;
    install: Install;
    hero: Hero;
    sections: readonly Section[];
};
