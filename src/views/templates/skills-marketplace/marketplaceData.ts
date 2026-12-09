import { localizedText, type LocalizedText } from '../../../lib/localizedText';
import type { AppLanguage } from '../../../languages';

/*
  The skills marketplace's sample catalog — content, not chrome: every
  listing's name is a brand (as written in every language), its summary and
  description in both languages (`localizedText`), its figures made up. A
  real marketplace reads its listings from the app's client (`src/api/`,
  `screens.md` §5) and pages them on the server.
*/

/** What a listing is: a plugin (a bundle of skills, commands, agents, hooks), a single skill, or an MCP server. */
export const LISTING_KINDS = ['plugin', 'skill', 'mcp'] as const;
export type ListingKind = (typeof LISTING_KINDS)[number];

/** The shelves. Their names are the catalog's (`templates.skills.categories.<id>`). */
export const CATEGORIES = ['engineering', 'writing', 'data', 'design', 'marketing', 'operations'] as const;
export type CategoryId = (typeof CATEGORIES)[number];

/** Where a listing runs. The clients' names are brands, shown as written in every language. */
export const CLIENTS = { code: 'Claude Code', desktop: 'Claude Desktop', api: 'Claude API' } as const;
export type ClientId = keyof typeof CLIENTS;

/** The marketplace's own name in the install commands: machine words. */
export const MARKETPLACE_ID = 'skillyard';

export type Listing = {
    /** Its address and its install name: machine words. */
    id: string;
    /** A brand: as written in every language. */
    name: string;
    publisher: string;
    /** The publisher is who it says it is. */
    verified: boolean;
    kind: ListingKind;
    category: CategoryId;
    summary: LocalizedText;
    description: LocalizedText;
    installs: number;
    /** This week's new installs: what "Trending" sorts by. */
    weekly: number;
    /** Out of 5, with how many reviews gave it. */
    rating: number;
    ratings: number;
    version: string;
    /** ISO date of the last release. */
    released: string;
    license: string;
    worksWith: readonly ClientId[];
    tags: readonly string[];
    /** What is inside: machine names, as typed. */
    contents: { skills: readonly string[]; commands: readonly string[]; agents: readonly string[] };
    /** The releases, newest first. */
    changes: readonly { version: string; date: string; note: LocalizedText }[];
    reviews: readonly { id: string; author: string; stars: number; date: string; text: LocalizedText }[];
};

export const LISTINGS: readonly Listing[] = [
    {
        id: 'review-crew',
        name: 'Review Crew',
        publisher: 'Northwind Labs',
        verified: true,
        kind: 'plugin',
        category: 'engineering',
        summary: {
            en: 'Five reviewers read every pull request in parallel and post only what they are sure of.',
            he: 'חמישה סוקרים קוראים כל pull request במקביל, ומפרסמים רק את מה שהם בטוחים בו.',
        },
        description: {
            en: 'Review Crew runs five specialised agents over a pull request — bugs, security, tests, the project’s own rules and the history of the lines it touches. Each finding carries a confidence score, and only those above your threshold reach the pull request, each with a link to the exact lines.',
            he: 'Review Crew מריץ חמישה סוכנים מתמחים על pull request — באגים, אבטחה, בדיקות, הכללים של הפרויקט וההיסטוריה של השורות שהשינוי נוגע בהן. כל ממצא מקבל ציון ביטחון, ורק מה שעובר את הסף שקבעתם מגיע ל-pull request, עם קישור לשורות המדויקות.',
        },
        installs: 438_525,
        weekly: 12_400,
        rating: 4.8,
        ratings: 1_204,
        version: '2.3.0',
        released: '2026-11-21',
        license: 'MIT',
        worksWith: ['code', 'api'],
        tags: ['code-review', 'pull-requests', 'agents', 'security'],
        contents: {
            skills: ['review-rules', 'confidence-scoring'],
            commands: ['/review', '/review-config'],
            agents: ['bug-hunter', 'security-reader', 'test-checker', 'rules-keeper', 'history-reader'],
        },
        changes: [
            {
                version: '2.3.0',
                date: '2026-11-21',
                note: { en: 'Findings link to the exact lines; drafts are skipped.', he: 'ממצאים מקשרים לשורות המדויקות; טיוטות מדולגות.' },
            },
            {
                version: '2.2.0',
                date: '2026-10-02',
                note: { en: 'A history reader that knows why a line is the way it is.', he: 'קורא היסטוריה שיודע למה שורה נראית כמו שהיא נראית.' },
            },
            { version: '2.0.0', date: '2026-07-14', note: { en: 'Confidence scores and a threshold.', he: 'ציוני ביטחון וסף.' } },
        ],
        reviews: [
            {
                id: 'r1',
                author: 'Dana Levi',
                stars: 5,
                date: '2026-11-24',
                text: { en: 'Caught a race condition two humans missed. The comments are short and to the point.', he: 'תפס race condition ששני אנשים פספסו. ההערות קצרות וענייניות.' },
            },
            {
                id: 'r2',
                author: 'Marcus Webb',
                stars: 4,
                date: '2026-11-10',
                text: { en: 'Quiet by default, which is what I want. I raised the threshold to 90 for our monorepo.', he: 'שקט כברירת מחדל, וזה בדיוק מה שאני רוצה. העליתי את הסף ל-90 במונוריפו שלנו.' },
            },
            {
                id: 'r3',
                author: 'יעל כהן',
                stars: 5,
                date: '2026-10-29',
                text: { en: 'Setup took a minute and it reads our rules file properly.', he: 'ההתקנה לקחה דקה, והוא קורא את קובץ הכללים שלנו כמו שצריך.' },
            },
        ],
    },
    {
        id: 'design-lens',
        name: 'Design Lens',
        publisher: 'Studio Parallax',
        verified: true,
        kind: 'plugin',
        category: 'design',
        summary: {
            en: 'Distinctive, production-grade interfaces — and a second look at the ones you already have.',
            he: 'ממשקים מובחנים ברמת production — ומבט נוסף על אלה שכבר יש לכם.',
        },
        description: {
            en: 'Design Lens gives your agent taste: a type scale, spacing that breathes, colour with contrast to spare. It reviews a screen against your design tokens and proposes the smallest change that fixes it.',
            he: 'Design Lens נותן לסוכן טעם: סולם טיפוגרפי, ריווח שנושם, צבע עם ניגודיות בשפע. הוא בודק מסך מול ה-design tokens שלכם ומציע את השינוי הקטן ביותר שמתקן אותו.',
        },
        installs: 291_300,
        weekly: 15_800,
        rating: 4.7,
        ratings: 860,
        version: '1.6.2',
        released: '2026-11-18',
        license: 'Apache-2.0',
        worksWith: ['code', 'desktop'],
        tags: ['frontend', 'ui', 'design-tokens'],
        contents: { skills: ['frontend-design', 'token-review'], commands: ['/design-review'], agents: ['layout-critic'] },
        changes: [{ version: '1.6.2', date: '2026-11-18', note: { en: 'Reads tokens from CSS variables.', he: 'קורא tokens ממשתני CSS.' } }],
        reviews: [],
    },
    {
        id: 'locale-kit',
        name: 'Locale Kit',
        publisher: 'Polyglot Co.',
        verified: true,
        kind: 'plugin',
        category: 'writing',
        summary: {
            en: 'Translation catalogs that stay in step, and right-to-left layouts that mirror.',
            he: 'קטלוגי תרגום שנשארים מעודכנים, ופריסות מימין לשמאל שמשתקפות כמו שצריך.',
        },
        description: {
            en: 'Locale Kit finds strings that never reached the catalog, keys missing from a language, and left/right styles that will not mirror. It drafts the translation in the tone the catalog already uses.',
            he: 'Locale Kit מוצא מחרוזות שלא הגיעו לקטלוג, מפתחות שחסרים בשפה, וסגנונות שמאל/ימין שלא ישתקפו. הוא מנסח את התרגום בטון שהקטלוג כבר משתמש בו.',
        },
        installs: 64_210,
        weekly: 6_900,
        rating: 4.9,
        ratings: 212,
        version: '0.9.0',
        released: '2026-11-25',
        license: 'MIT',
        worksWith: ['code'],
        tags: ['i18n', 'rtl', 'translation'],
        contents: { skills: ['catalog-sync', 'rtl-audit'], commands: ['/i18n-check'], agents: [] },
        changes: [],
        reviews: [],
    },
    {
        id: 'test-pilot',
        name: 'Test Pilot',
        publisher: 'Northwind Labs',
        verified: true,
        kind: 'skill',
        category: 'engineering',
        summary: { en: 'Writes the failing test first, then the fix.', he: 'כותב קודם את הבדיקה שנכשלת, ואחר כך את התיקון.' },
        description: {
            en: 'A skill that makes test-first a habit: it reproduces the bug in a test, watches it fail, fixes it and watches it pass.',
            he: 'סקיל שהופך כתיבת בדיקה ראשונה להרגל: הוא משחזר את הבאג בבדיקה, רואה אותה נכשלת, מתקן ורואה אותה עוברת.',
        },
        installs: 346_500,
        weekly: 8_100,
        rating: 4.6,
        ratings: 990,
        version: '3.1.0',
        released: '2026-10-30',
        license: 'MIT',
        worksWith: ['code', 'desktop', 'api'],
        tags: ['testing', 'tdd', 'debugging'],
        contents: { skills: ['test-first'], commands: [], agents: [] },
        changes: [],
        reviews: [],
    },
    {
        id: 'commit-tidy',
        name: 'Commit Tidy',
        publisher: 'Gitwise',
        verified: false,
        kind: 'plugin',
        category: 'engineering',
        summary: { en: 'Commits, branches and pull request descriptions, written the way your team writes them.', he: 'קומיטים, ענפים ותיאורי pull request, כתובים כמו שהצוות שלכם כותב אותם.' },
        description: {
            en: 'Reads the last fifty commits to learn your style, then commits, pushes and opens the pull request in one command.',
            he: 'קורא את חמישים הקומיטים האחרונים כדי ללמוד את הסגנון שלכם, ואז מבצע commit, push ופותח pull request בפקודה אחת.',
        },
        installs: 120_030,
        weekly: 2_300,
        rating: 4.3,
        ratings: 402,
        version: '1.2.4',
        released: '2026-09-12',
        license: 'MIT',
        worksWith: ['code'],
        tags: ['git', 'commits'],
        contents: { skills: ['commit-style'], commands: ['/commit', '/commit-push-pr'], agents: [] },
        changes: [],
        reviews: [],
    },
    {
        id: 'doc-scribe',
        name: 'Doc Scribe',
        publisher: 'Inkwell',
        verified: false,
        kind: 'skill',
        category: 'writing',
        summary: { en: 'Keeps the README and the docs in step with the code.', he: 'שומר על ה-README והתיעוד מעודכנים מול הקוד.' },
        description: {
            en: 'After each change, Doc Scribe lists the pages that now say something untrue and drafts the fix.',
            he: 'אחרי כל שינוי, Doc Scribe מפרט את הדפים שעכשיו אומרים משהו לא נכון ומנסח את התיקון.',
        },
        installs: 58_900,
        weekly: 1_900,
        rating: 4.4,
        ratings: 150,
        version: '0.7.1',
        released: '2026-11-02',
        license: 'MIT',
        worksWith: ['code', 'desktop'],
        tags: ['docs', 'readme'],
        contents: { skills: ['docs-sync'], commands: [], agents: [] },
        changes: [],
        reviews: [],
    },
    {
        id: 'brand-voice',
        name: 'Brand Voice',
        publisher: 'Copyhouse',
        verified: true,
        kind: 'skill',
        category: 'marketing',
        summary: { en: 'Landing pages, emails and posts in your brand’s own tone.', he: 'דפי נחיתה, מיילים ופוסטים בטון של המותג שלכם.' },
        description: {
            en: 'Give it three pieces you are proud of; it writes the next one in the same voice and tells you where it was unsure.',
            he: 'תנו לו שלוש עבודות שאתם גאים בהן; הוא כותב את הבאה באותו קול ואומר לכם איפה לא היה בטוח.',
        },
        installs: 88_400,
        weekly: 4_200,
        rating: 4.5,
        ratings: 230,
        version: '2.0.1',
        released: '2026-11-14',
        license: 'CC-BY-4.0',
        worksWith: ['desktop', 'api'],
        tags: ['copywriting', 'seo'],
        contents: { skills: ['brand-voice'], commands: [], agents: [] },
        changes: [],
        reviews: [],
    },
    {
        id: 'sheet-wrangler',
        name: 'Sheet Wrangler',
        publisher: 'Tabula',
        verified: false,
        kind: 'skill',
        category: 'data',
        summary: { en: 'Cleans, reshapes and charts spreadsheets without breaking the formulas.', he: 'מנקה, מארגן מחדש ומציג בגרף גיליונות, בלי לשבור את הנוסחאות.' },
        description: {
            en: 'Merged headers, stray totals, dates in three formats: Sheet Wrangler fixes them and leaves a note of each change.',
            he: 'כותרות ממוזגות, סיכומים תועים, תאריכים בשלושה פורמטים: Sheet Wrangler מתקן אותם ומשאיר הערה על כל שינוי.',
        },
        installs: 41_700,
        weekly: 3_100,
        rating: 4.2,
        ratings: 96,
        version: '1.0.3',
        released: '2026-11-20',
        license: 'MIT',
        worksWith: ['desktop', 'api'],
        tags: ['spreadsheets', 'csv'],
        contents: { skills: ['sheet-clean', 'sheet-chart'], commands: [], agents: [] },
        changes: [],
        reviews: [],
    },
    {
        id: 'query-scout',
        name: 'Query Scout',
        publisher: 'Datafold Studio',
        verified: true,
        kind: 'mcp',
        category: 'data',
        summary: { en: 'Read-only SQL over your warehouse, with the schema explained.', he: 'SQL לקריאה בלבד מול מחסן הנתונים, עם הסבר על הסכמה.' },
        description: {
            en: 'An MCP server that lets the agent explore tables, explain columns and run read-only queries, with a row limit you set.',
            he: 'שרת MCP שמאפשר לסוכן לחקור טבלאות, להסביר עמודות ולהריץ שאילתות לקריאה בלבד, עם מגבלת שורות שאתם קובעים.',
        },
        installs: 152_800,
        weekly: 5_600,
        rating: 4.6,
        ratings: 318,
        version: '1.4.0',
        released: '2026-11-08',
        license: 'Apache-2.0',
        worksWith: ['code', 'desktop', 'api'],
        tags: ['sql', 'warehouse', 'mcp'],
        contents: { skills: [], commands: [], agents: [] },
        changes: [],
        reviews: [],
    },
    {
        id: 'access-check',
        name: 'Access Check',
        publisher: 'Inclusive UI',
        verified: false,
        kind: 'skill',
        category: 'design',
        summary: { en: 'WCAG audits of a page, with the fix for each failure.', he: 'בדיקות WCAG לעמוד, עם תיקון לכל כשל.' },
        description: {
            en: 'Names, roles, contrast, focus order: each failure with the rule it breaks and the smallest change that fixes it.',
            he: 'שמות, תפקידים, ניגודיות, סדר מיקוד: כל כשל עם הכלל שהוא מפר והשינוי הקטן ביותר שמתקן אותו.',
        },
        installs: 37_200,
        weekly: 2_800,
        rating: 4.7,
        ratings: 84,
        version: '0.5.0',
        released: '2026-11-26',
        license: 'MIT',
        worksWith: ['code'],
        tags: ['accessibility', 'wcag'],
        contents: { skills: ['a11y-audit'], commands: ['/a11y'], agents: [] },
        changes: [],
        reviews: [],
    },
    {
        id: 'release-notes',
        name: 'Release Notes',
        publisher: 'Gitwise',
        verified: false,
        kind: 'plugin',
        category: 'writing',
        summary: { en: 'A changelog your users will actually read, from the merged pull requests.', he: 'יומן שינויים שהמשתמשים באמת יקראו, מתוך ה-pull requests שמוזגו.' },
        description: {
            en: 'Groups the merged pull requests since the last tag, drops the noise and writes the notes for people, not for git.',
            he: 'מקבץ את ה-pull requests שמוזגו מאז התגית האחרונה, מסנן את הרעש וכותב את ההערות לבני אדם, לא ל-git.',
        },
        installs: 29_600,
        weekly: 900,
        rating: 4.1,
        ratings: 61,
        version: '1.1.0',
        released: '2026-08-30',
        license: 'MIT',
        worksWith: ['code'],
        tags: ['changelog', 'releases'],
        contents: { skills: ['release-notes'], commands: ['/release-notes'], agents: [] },
        changes: [],
        reviews: [],
    },
    {
        id: 'incident-desk',
        name: 'Incident Desk',
        publisher: 'Pagerline',
        verified: true,
        kind: 'mcp',
        category: 'operations',
        summary: { en: 'Logs, metrics and the runbook, in one place when you are on call.', he: 'לוגים, מדדים וה-runbook, במקום אחד כשאתם בכוננות.' },
        description: {
            en: 'An MCP server over your logs and dashboards: it lines up what changed, what broke and what the runbook says to do next.',
            he: 'שרת MCP מעל הלוגים והדשבורדים שלכם: הוא מסדר מה השתנה, מה נשבר ומה ה-runbook אומר לעשות עכשיו.',
        },
        installs: 73_900,
        weekly: 3_900,
        rating: 4.5,
        ratings: 140,
        version: '2.2.1',
        released: '2026-11-11',
        license: 'Apache-2.0',
        worksWith: ['code', 'desktop'],
        tags: ['on-call', 'logs', 'mcp'],
        contents: { skills: [], commands: [], agents: [] },
        changes: [],
        reviews: [],
    },
];

/** The listings the home page puts first. */
export const FEATURED_IDS = ['review-crew', 'design-lens', 'locale-kit'] as const;

/** The listing the product page (`ProductMain`) is the website of. */
export const PRODUCT_ID = 'review-crew';

/** What the hero suggests typing. */
export const SEARCH_SUGGESTIONS = ['code review', 'i18n', 'sql', 'accessibility'] as const;

export const listingById = (id: string): Listing | undefined => LISTINGS.find((listing) => listing.id === id);

/** How a listing is installed, per client: machine words, as typed. */
export const installCommand = (listing: Listing, client: ClientId): string => {
    if (listing.kind === 'mcp') {
        return client === 'code' ? `claude mcp add ${listing.id} -- npx -y @${MARKETPLACE_ID}/${listing.id}` : `npx -y @${MARKETPLACE_ID}/${listing.id}`;
    }
    return client === 'code' ? `/plugin install ${listing.id}@${MARKETPLACE_ID}` : `npx ${MARKETPLACE_ID} add ${listing.id}`;
};

export const SORTS = ['trending', 'installs', 'newest'] as const;
export type SortId = (typeof SORTS)[number];

export type ListingFilter = {
    query: string;
    kinds: readonly ListingKind[];
    category: CategoryId | '';
    clients: readonly ClientId[];
    verifiedOnly: boolean;
    sort: SortId;
};

export const NO_FILTER: ListingFilter = { query: '', kinds: [], category: '', clients: [], verifiedOnly: false, sort: 'trending' };

/**
 * **The listings a filter keeps, in its order.** The query matches the name,
 * the publisher, the tags and the summary in the reader's language or in
 * English, ignoring case; an empty set of kinds or clients keeps them all.
 */
export const filterListings = (listings: readonly Listing[], filter: ListingFilter, language: AppLanguage): Listing[] => {
    const words = filter.query.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
    const kept = listings.filter((listing) => {
        if (filter.kinds.length > 0 && !filter.kinds.includes(listing.kind)) return false;
        if (filter.category !== '' && listing.category !== filter.category) return false;
        if (filter.clients.length > 0 && !filter.clients.some((client) => listing.worksWith.includes(client))) return false;
        if (filter.verifiedOnly && !listing.verified) return false;
        const haystack = [listing.name, listing.publisher, ...listing.tags, listing.summary.en, localizedText(listing.summary, language)]
            .join(' ')
            .toLocaleLowerCase();
        return words.every((word) => haystack.includes(word));
    });
    const by: Record<SortId, (a: Listing, b: Listing) => number> = {
        trending: (a, b) => b.weekly - a.weekly,
        installs: (a, b) => b.installs - a.installs,
        newest: (a, b) => b.released.localeCompare(a.released),
    };
    return kept.sort(by[filter.sort]);
};

/** How many listings each category holds. */
export const countByCategory = (listings: readonly Listing[]): Record<CategoryId, number> =>
    Object.fromEntries(CATEGORIES.map((id) => [id, listings.filter((listing) => listing.category === id).length])) as Record<CategoryId, number>;
