import type { Library } from '../libraryTypes';
import { managers, tx } from './text';

/** Cachet, a server-state cache — after TanStack Query's site: a live cache in the hero, figures, a numbered lifecycle, code beside words, a prompt for agents, partner tiers. */
export const cachet: Library = {
    id: 'cachet',
    name: 'Cachet',
    kind: tx('Server state for frontend apps', 'מצב שרת לאפליקציות פרונטאנד'),
    follows: ['TanStack Query'],
    version: '5.9.0',
    license: 'MIT',
    stars: 44_200,
    weeklyDownloads: 12_800_000,
    sizeKb: 13.1,
    maintainers: 'Cachet maintainers',
    install: managers('cachet'),
    hero: {
        layout: 'split',
        title: tx('Your server’s data,', 'הנתונים של השרת,'),
        accent: tx('fresh without trying', 'טריים בלי להתאמץ'),
        text: tx(
            'Cachet gives async data a cache, a lifecycle and a hook: requests are shared, stale answers refresh in the background, and your components just read.',
            'Cachet נותנת לנתונים אסינכרוניים מטמון, מחזור חיים ו-hook: בקשות משותפות, תשובות ישנות מתרעננות ברקע, והרכיבים פשוט קוראים.',
        ),
        picture: { kind: 'demo', demo: 'cachet' },
    },
    sections: [
        {
            kind: 'stats',
            id: 'numbers',
            heading: tx('In production everywhere', 'בייצור בכל מקום'),
            figures: [
                { id: 'downloads', value: 12_800_000, unit: 'compact', label: tx('Weekly downloads', 'הורדות בשבוע') },
                { id: 'stars', value: 44_200, unit: 'compact', label: tx('GitHub stars', 'כוכבים ב-GitHub') },
                { id: 'size', value: 13.1, unit: 'kb', label: tx('Minified and gzipped', 'אחרי הקטנה ו-gzip') },
            ],
        },
        {
            kind: 'steps',
            id: 'lifecycle',
            nav: tx('Lifecycle', 'מחזור חיים'),
            heading: tx('Keep data useful while the network catches up', 'שומרים על נתונים שימושיים בזמן שהרשת משיגה'),
            items: [
                { title: tx('Fetch', 'מביאים'), text: tx('The first component to ask starts the request; the rest wait for the same one.', 'הרכיב הראשון ששואל מתחיל את הבקשה; האחרים מחכים לאותה אחת.') },
                { title: tx('Share', 'משתפים'), text: tx('Every component reading the key gets the cached answer at once.', 'כל רכיב שקורא את המפתח מקבל מיד את התשובה מהמטמון.') },
                { title: tx('Revalidate', 'מאמתים מחדש'), text: tx('Once stale, the answer is still shown while a fresh one is fetched.', 'כשהתשובה מתיישנת, היא עדיין מוצגת בזמן שמביאים חדשה.') },
                { title: tx('Collect', 'מפנים'), text: tx('Keys nobody reads for five minutes are dropped from memory.', 'מפתחות שאף אחד לא קורא חמש דקות נמחקים מהזיכרון.') },
            ],
        },
        {
            kind: 'featureCode',
            id: 'mutations',
            nav: tx('Mutations', 'שינויים'),
            heading: tx('Writes update the world, then the cache', 'כתיבה מעדכנת את העולם, ואז את המטמון'),
            items: [
                {
                    title: tx('Optimistic by choice', 'אופטימי כשבוחרים'),
                    text: tx('Show the change at once, roll back if the server says no, and refetch what it touched.', 'מציגים את השינוי מיד, מחזירים אם השרת מסרב, ומביאים מחדש את מה שהושפע.'),
                    language: 'ts',
                    code: `const save = useMutation({
  mutationFn: saveTodo,
  onMutate: (todo) => cache.set(['todos'], (all) => [...all, todo]),
  onError: (_e, _todo, snapshot) => cache.restore(snapshot),
  onSettled: () => cache.invalidate(['todos']),
});`,
                },
            ],
        },
        {
            kind: 'agents',
            id: 'agents',
            nav: tx('With agents', 'עם סוכנים'),
            heading: tx('Your coding agent, now a Cachet expert', 'סוכן הקוד שלכם, עכשיו מומחה ל-Cachet'),
            intro: tx('Copy one prompt and your agent writes queries the way the docs recommend.', 'מעתיקים פרומפט אחד, והסוכן כותב שאילתות כמו שהתיעוד ממליץ.'),
            points: [
                tx('It reads the docs as plain text from /llms.txt.', 'הוא קורא את התיעוד כטקסט רגיל מ-‎/llms.txt.'),
                tx('It uses query keys as arrays, from the general to the specific.', 'הוא משתמש במפתחות שאילתה כמערכים, מהכללי לפרטי.'),
                tx('It invalidates after a mutation instead of setting state by hand.', 'הוא מבטל תוקף אחרי שינוי במקום לקבוע מצב ידנית.'),
            ],
            prompt: 'Use Cachet for all server state. Read https://cachet.example/llms.txt first. Keys are arrays from general to specific; invalidate after mutations; never copy query data into component state.',
        },
        {
            kind: 'sponsors',
            id: 'partners',
            heading: tx('Partners', 'שותפים'),
            tiers: [
                { tier: 'gold', names: ['Ostrava Cloud', 'Harborline', 'Kestrel Pay'] },
                { tier: 'silver', names: ['Orbitkit', 'Verity Health', 'Arcwell', 'Copperleaf'] },
                { tier: 'bronze', names: ['Saltmarsh', 'Driftwood', 'Marigold', 'Larchmont', 'Juniper Grid'] },
            ],
        },
        {
            kind: 'cta',
            id: 'get-started',
            heading: tx('Stop writing loading flags', 'מפסיקים לכתוב דגלי טעינה'),
            text: tx('Install it, wrap your app in a CacheProvider, and read your first query.', 'מתקינים, עוטפים את האפליקציה ב-CacheProvider, וקוראים את השאילתה הראשונה.'),
        },
    ],
};
