import type { Library } from '../libraryTypes';
import { managers, tx } from './text';

/** Tiller, a SQL ORM — after Drizzle's and Astro's sites: database chips over the hero, a roadmap bar, a benchmark, the drivers it connects to, news, a wall of quotes, questions. */
export const tiller: Library = {
    id: 'tiller',
    name: 'Tiller',
    kind: tx('A SQL-shaped TypeScript ORM', 'ORM ל-TypeScript בצורת SQL'),
    follows: ['Drizzle', 'Astro'],
    version: '0.96.0',
    license: 'Apache-2.0',
    stars: 21_500,
    weeklyDownloads: 4_700_000,
    sizeKb: 7.4,
    maintainers: 'the Tiller team',
    install: managers('tiller'),
    hero: {
        layout: 'centered',
        chips: ['PostgreSQL', 'MySQL', 'SQLite', 'MSSQL', 'libSQL'],
        announcement: tx('v1.0 release candidate is out', 'מועמדת לגרסה 1.0 יצאה'),
        title: tx('If you know SQL,', 'אם אתם יודעים SQL,'),
        accent: tx('you know Tiller', 'אתם יודעים Tiller'),
        text: tx(
            'Tiller is a headless ORM whose queries read like the SQL they send: typed end to end, one query per call, no runtime dependencies, and it runs on the edge.',
            'Tiller היא ORM בלי ראש שהשאילתות שלה נקראות כמו ה-SQL שהן שולחות: טיפוסים מקצה לקצה, שאילתה אחת לכל קריאה, בלי תלויות בזמן ריצה, והיא רצה בקצה.',
        ),
    },
    sections: [
        {
            kind: 'featureCode',
            id: 'queries',
            nav: tx('Queries', 'שאילתות'),
            heading: tx('Queries that read like SQL', 'שאילתות שנקראות כמו SQL'),
            items: [
                {
                    title: tx('Schema in TypeScript', 'סכמה ב-TypeScript'),
                    text: tx('Tables are code, migrations are generated from the diff, and the types come along.', 'הטבלאות הן קוד, ההגירות נוצרות מההבדל, והטיפוסים באים איתן.'),
                    language: 'ts',
                    code: `export const users = table('users', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  city: text('city'),
});`,
                },
                {
                    title: tx('One call, one query', 'קריאה אחת, שאילתה אחת'),
                    text: tx('What you write is what runs. Joins are joins, and you can read the SQL any time with .toSQL().', 'מה שכותבים הוא מה שרץ. join הוא join, ואפשר לקרוא את ה-SQL בכל רגע עם ‎.toSQL()‎.'),
                    language: 'ts',
                    code: `const rows = await db
  .select({ name: users.name, orders: count(orders.id) })
  .from(users)
  .leftJoin(orders, eq(orders.userId, users.id))
  .where(eq(users.city, 'Haifa'))
  .groupBy(users.id);`,
                },
            ],
        },
        {
            kind: 'roadmap',
            id: 'roadmap',
            nav: tx('Roadmap', 'מפת דרכים'),
            heading: tx('On the way to 1.0', 'בדרך ל-1.0'),
            intro: tx('The last issues before a stable API, tracked in the open.', 'הבעיות האחרונות לפני API יציב, במעקב גלוי.'),
            percent: 96,
            text: tx('Issues closed for v1.0', 'בעיות שנסגרו ל-v1.0'),
        },
        {
            kind: 'benchmark',
            id: 'performance',
            nav: tx('Performance', 'ביצועים'),
            heading: tx('Thin on purpose', 'דקה בכוונה'),
            benches: [
                {
                    id: 'latency',
                    label: tx('A join with 1,000 rows, p95', 'join עם 1,000 שורות, אחוזון 95'),
                    unit: tx('milliseconds', 'אלפיות שנייה'),
                    lowerIsBetter: true,
                    rows: [
                        { name: 'tiller', value: 4.2 },
                        { name: 'raw driver', value: 3.9 },
                        { name: 'ormatic', value: 11.6 },
                        { name: 'querycraft', value: 17.3 },
                    ],
                },
            ],
            note: tx('PostgreSQL 17 on the same machine, 10,000 requests, 50 at a time.', 'PostgreSQL 17 באותה מכונה, 10,000 בקשות, 50 במקביל.'),
        },
        {
            kind: 'ecosystem',
            id: 'drivers',
            heading: tx('Connect to any database', 'מתחברים לכל מסד נתונים'),
            items: [
                { name: 'tiller/pg', text: tx('PostgreSQL through node-postgres or postgres.js.', 'PostgreSQL דרך node-postgres או postgres.js.') },
                { name: 'tiller/mysql', text: tx('MySQL and MariaDB.', 'MySQL ו-MariaDB.') },
                { name: 'tiller/sqlite', text: tx('SQLite, in Node, Bun or the browser.', 'SQLite, ב-Node, ב-Bun או בדפדפן.') },
                { name: 'tiller/edge', text: tx('Serverless drivers over HTTP.', 'מנהלי התקן ללא שרת מעל HTTP.') },
            ],
        },
        {
            kind: 'releases',
            id: 'news',
            heading: tx('We ship decently fast', 'אנחנו משחררים די מהר'),
            items: [
                { version: 'v0.96.0', date: '2026-11-24', notes: [tx('Release candidate for 1.0: the API is frozen.', 'מועמדת ל-1.0: ה-API קפוא.')] },
                { version: 'v0.95.0', date: '2026-10-29', notes: [tx('MSSQL support.', 'תמיכה ב-MSSQL.'), tx('Relational queries load nested rows in one query.', 'שאילתות יחסיות טוענות שורות מקוננות בשאילתה אחת.')] },
                { version: 'v0.94.0', date: '2026-09-30', notes: [tx('Migrations you can review before they run.', 'הגירות שאפשר לבדוק לפני שהן רצות.')] },
            ],
        },
        {
            kind: 'quotes',
            id: 'love',
            heading: tx('Developers love Tiller', 'מפתחים אוהבים את Tiller'),
            items: [
                { quote: tx('First ORM where I never had to open the query log to see what it did.', 'ה-ORM הראשון שבו מעולם לא הייתי צריך לפתוח את יומן השאילתות כדי לראות מה הוא עשה.'), name: 'Noa Peretz', role: tx('Backend developer', 'מפתחת בקאנד') },
                { quote: tx('It runs in our edge functions, which nothing else did.', 'היא רצה בפונקציות הקצה שלנו, מה ששום דבר אחר לא עשה.'), name: 'Tomás Ibarra', role: tx('Founder, Saltmarsh', 'מייסד, Saltmarsh') },
                { quote: tx('Migrations from the diff saved our Friday deploys.', 'הגירות מתוך ההבדל הצילו את הפריסות שלנו בימי שישי.'), name: 'Mira Lindqvist', role: tx('SRE, Harborline', 'SRE, ‏Harborline') },
            ],
        },
        {
            kind: 'faq',
            id: 'faq',
            nav: tx('FAQ', 'שאלות'),
            heading: tx('Questions', 'שאלות'),
            items: [
                { id: 'price', q: tx('What does it cost?', 'כמה זה עולה?'), a: tx('Nothing: Tiller is open source under Apache 2.0, and will stay so.', 'כלום: Tiller בקוד פתוח תחת Apache 2.0, ותישאר כך.') },
                { id: 'raw', q: tx('Can I still write raw SQL?', 'אפשר עדיין לכתוב SQL גולמי?'), a: tx('Yes, with the sql tag: values are parameters, and the result is typed by what you select.', 'כן, עם התגית sql: ערכים הם פרמטרים, והתוצאה מקבלת טיפוס לפי מה שבוחרים.') },
            ],
        },
        {
            kind: 'cta',
            id: 'get-started',
            heading: tx('Ship your first query', 'מריצים את השאילתה הראשונה'),
            text: tx('Install it with the driver for your database and write a table.', 'מתקינים עם מנהל ההתקן של מסד הנתונים שלכם וכותבים טבלה.'),
        },
    ],
};
