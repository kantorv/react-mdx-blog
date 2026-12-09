import type { LocalizedText } from '../../../lib/localizedText';

/*
  The product pages' sample content — data, not chrome: the products' names
  (brands, as written in every language), repository names, code, and the
  learning product's library in both languages. Every product and figure is
  made up. A real page reads its live figures from the product's API.
*/

/** Where the product pages live. */
export const PRODUCT_PAGE_BASE = '/templates/product-page';

/** The three products: brands, shown as written in every language. */
export const BRANDS = { scanner: 'Cloneguard', service: 'Stepline', guide: 'Patternbook' } as const;

// ── The scanner (a utility) ───────────────────────────────────────────────

/** Today's and this week's figures, for the live line and the figures band. */
export const SCAN_FIGURES = { today: 285, flaggedToday: 64, week: 1875, flaggedWeek: 413 } as const;

export type Verdict = 'safe' | 'low' | 'dangerous';

/** A score's verdict: under 10 safe, under 50 low, else dangerous. */
export const verdictOf = (score: number): Verdict => (score < 10 ? 'safe' : score < 50 ? 'low' : 'dangerous');

/** The latest scans: repository names are machine words; `minutesAgo` from now. */
export const RECENT_SCANS: readonly { repo: string; score: number; minutesAgo: number }[] = [
    { repo: 'kuraeow/ultratears', score: 0, minutesAgo: 2 },
    { repo: 'valent-dev/pc-recomp', score: 25, minutesAgo: 6 },
    { repo: 'mikemil/brush-manga', score: 70, minutesAgo: 23 },
    { repo: 'armellar/home-heating', score: 2, minutesAgo: 26 },
    { repo: 'helge/sysex-utility', score: 0, minutesAgo: 30 },
    { repo: 'buildkit-labs/agent', score: 25, minutesAgo: 40 },
];

/** The six things it looks for; their names are the catalog's, their examples machine words. */
export const CHECKS: readonly { id: string; examples: string }[] = [
    { id: 'execution', examples: 'eval(), Function(), child_process' },
    { id: 'exfiltration', examples: 'suspicious domains, hardcoded IPs' },
    { id: 'credentials', examples: 'browser profiles, wallets, SSH keys' },
    { id: 'obfuscation', examples: 'packed strings, base64 payloads' },
    { id: 'supplyChain', examples: 'postinstall hooks, typosquats' },
    { id: 'web', examples: 'XSS sinks, open redirects' },
];

/** The sample report: one repository's scan. */
export const SAMPLE_REPORT = {
    repo: 'marvin-dev/victory',
    language: 'Rust',
    files: 191,
    commit: '63bcca4',
    score: 15,
    stars: 13_605,
    /** Each risk category's share of the score, 0–100. */
    categories: [
        { id: 'execution', percent: 25 },
        { id: 'exfiltration', percent: 0 },
        { id: 'credentials', percent: 0 },
        { id: 'obfuscation', percent: 0 },
    ],
} as const;

// ── The service (a microservice / API) ─────────────────────────────────────

/** The teams that "use" it: made-up names, as written. */
export const CUSTOMERS = ['Northwind', 'Lumen Health', 'Parcelly', 'Orbitly', 'Brightloom', 'Quillpay'] as const;

export type StepState = 'done' | 'running' | 'failed' | 'waiting';

/** The hero's code, a line at a time; a line that opens a step carries its state. Machine text. */
export const STEP_CODE: readonly { text: string; step?: { state: StepState; attempt?: string } }[] = [
    { text: "import { stepline } from './client';" },
    { text: '' },
    { text: 'export default stepline.fn(' },
    { text: "  { id: 'import-product-images', retries: 4 }," },
    { text: '  async ({ event, step }) => {' },
    { text: "    const urls = await step.run('copy-images', () =>", step: { state: 'done' } },
    { text: '      copyAll(event.data.imageUrls));' },
    { text: "    const thumbs = await step.run('resize', () =>", step: { state: 'running', attempt: '2/4' } },
    { text: '      resizeAll(urls));' },
    { text: "    await step.sleep('wait-for-review', '1h');", step: { state: 'waiting' } },
    { text: "    await step.run('publish', () => publish(thumbs));" },
    { text: '  },' },
    { text: ');' },
];

/** The quick start: each step's command or code, machine text. */
export const QUICKSTART = {
    install: 'npm install stepline',
    define: "export const hello = stepline.fn({ id: 'hello' },\n  async ({ step }) => step.run('greet', () => 'Hello'));",
    run: 'npx stepline dev',
} as const;

// ── The guide (a learning product) ─────────────────────────────────────────

export const GUIDE_FIGURES = { patterns: 38, companies: 20, paths: 10 } as const;

export const LIBRARY_TOPICS = ['apis', 'scaling', 'data', 'resilience', 'caching', 'messaging'] as const;
export type LibraryTopic = (typeof LIBRARY_TOPICS)[number];
export const LEVELS = ['beginner', 'intermediate', 'advanced'] as const;
export type Level = (typeof LEVELS)[number];

export type LibraryEntry = {
    id: string;
    title: LocalizedText;
    summary: LocalizedText;
    topic: LibraryTopic;
    level: Level;
    /** The walkthrough's length, in seconds. */
    seconds: number;
    /** Which of the thumbnail's shapes to draw (0–3). */
    shape: number;
};

export const LIBRARY: readonly LibraryEntry[] = [
    {
        id: 'api-gateway',
        title: { en: 'API gateway', he: 'API gateway' },
        summary: { en: 'Give every client one front door that routes, combines and protects.', he: 'דלת כניסה אחת לכל לקוח, שמנתבת, מאחדת ומגינה.' },
        topic: 'apis',
        level: 'beginner',
        seconds: 383,
        shape: 0,
    },
    {
        id: 'backpressure',
        title: { en: 'Backpressure', he: 'לחץ חוזר' },
        summary: { en: 'Let the slow side set the pace: bound every buffer and signal upstream.', he: 'הצד האיטי קובע את הקצב: כל חוצץ מוגבל, והאות עולה למעלה.' },
        topic: 'scaling',
        level: 'intermediate',
        seconds: 414,
        shape: 1,
    },
    {
        id: 'bloom-filters',
        title: { en: 'Bloom filters', he: 'מסנני Bloom' },
        summary: { en: 'A few bits per item tell you it is definitely not there.', he: 'כמה ביטים לכל פריט אומרים בוודאות שהוא לא שם.' },
        topic: 'data',
        level: 'intermediate',
        seconds: 400,
        shape: 2,
    },
    {
        id: 'bulkhead',
        title: { en: 'Bulkhead', he: 'מחיצות' },
        summary: { en: 'Partition capacity so one failing dependency cannot sink the rest.', he: 'מחלקים את הקיבולת כך שתלות אחת שנכשלת לא תטביע את השאר.' },
        topic: 'resilience',
        level: 'intermediate',
        seconds: 379,
        shape: 3,
    },
    {
        id: 'cache-aside',
        title: { en: 'Cache-aside', he: 'מטמון בצד' },
        summary: { en: 'Read the cache, load from the database on a miss, delete on write.', he: 'קוראים מהמטמון, טוענים ממסד הנתונים כשחסר, ומוחקים בכתיבה.' },
        topic: 'caching',
        level: 'beginner',
        seconds: 441,
        shape: 1,
    },
    {
        id: 'circuit-breaker',
        title: { en: 'Circuit breaker', he: 'מפסק זרם' },
        summary: { en: 'Stop calling what is failing; answer from a fallback, then test again.', he: 'מפסיקים לקרוא למה שנכשל; עונים מגיבוי, ובודקים שוב אחר כך.' },
        topic: 'resilience',
        level: 'intermediate',
        seconds: 311,
        shape: 0,
    },
    {
        id: 'competing-consumers',
        title: { en: 'Competing consumers', he: 'צרכנים מתחרים' },
        summary: { en: 'Put slow work on a queue and let a pool of workers take the next message.', he: 'עבודה איטית נכנסת לתור, ומאגר עובדים לוקח את ההודעה הבאה.' },
        topic: 'messaging',
        level: 'beginner',
        seconds: 409,
        shape: 2,
    },
    {
        id: 'event-sourcing',
        title: { en: 'Event sourcing', he: 'Event sourcing' },
        summary: { en: 'Store every change as an event; rebuild state by replaying them.', he: 'כל שינוי נשמר כאירוע; את המצב בונים מחדש על ידי הרצתם שוב.' },
        topic: 'data',
        level: 'advanced',
        seconds: 419,
        shape: 3,
    },
];
