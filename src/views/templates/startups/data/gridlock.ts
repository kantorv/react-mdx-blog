import type { Startup } from '../startupTypes';
import { tx } from './text';

/**
 * Gridlock, a serverless SQL database — after PlanetScale's "brutalist
 * README" (everything monospace, a narrow text column, no hero art: a blunt
 * claim and plain words, then a bordered grid of customers' names as the
 * picture; a one-line quote; engine tabs over a panel; then plain document
 * sections — Performance, Uptime, Cost, Security), with Supabase's pricing
 * (plan columns, then how compute is priced as a table of instance sizes,
 * then FAQ) and a dated blog index. Pages: Home, Pricing, Blog.
 */
export const gridlock: Startup = {
    id: 'gridlock',
    name: 'Gridlock',
    kind: tx('Serverless MySQL and Postgres that never goes down', 'MySQL ו-Postgres ללא שרתים, שלא נופלים אף פעם'),
    follows: ['PlanetScale', 'Supabase'],
    look: {
        scheme: 'auto',
        heroBand: 'none',
        type: 'mono',
        backdrop: 'plain',
        corners: 'sharp',
        nav: 'bar',
        buttons: 'primary',
        align: 'start',
        slot: 1,
        accent: 'color',
        caps: false,
        footer: 'plain',
        frame: 'none',
    },
    primary: tx('Get started', 'מתחילים'),
    secondary: tx('View the sandbox', 'לסביבת הניסוי'),
    pages: [
        {
            id: '',
            nav: tx('Home', 'בית'),
            hero: {
                layout: 'minimal',
                eyebrow: tx('$ gridlock --help', '$ gridlock --help'),
                title: tx('The SQL database', 'מסד הנתונים SQL'),
                accent: tx('that does not stop.', 'שלא עוצר.'),
                text: tx(
                    'Gridlock runs MySQL and Postgres on local NVMe, sharded when you need it and branched like code. Schema changes go out without a lock, a maintenance window or a 3 a.m. page. If you have outgrown one big instance, this is the next one.',
                    'Gridlock מריצה MySQL ו-Postgres על NVMe מקומי, עם חלוקה לרסיסים כשצריך והסתעפויות כמו בקוד. שינויי סכמה יוצאים בלי נעילה, בלי חלון תחזוקה ובלי קריאה לתורן בשלוש לפנות בוקר. אם גדלתם מעבר לשרת גדול אחד — זה השלב הבא.',
                ),
                proof: [tx('MySQL-compatible and Postgres', 'תואם MySQL, וגם Postgres'), tx('Schema changes with no downtime', 'שינויי סכמה בלי השבתה'), tx('99.999% SLA on Enterprise', 'SLA של 99.999% בתוכנית הארגונית')],
            },
            sections: [
                {
                    kind: 'logos',
                    id: 'customers',
                    heading: tx('Gridlock runs the databases of:', 'Gridlock מריצה את מסדי הנתונים של:'),
                    grid: true,
                    names: ['Ledgerly', 'Pavement', 'Arcadia Games', 'Quillmate', 'Northbound', 'Copperleaf', 'Fieldnote', 'Tandem Pay', 'Orbitly', 'Saltmarsh', 'Kiteworks', 'Blue Heron', 'Mosaic Health', 'Driftless', 'Upshot'],
                },
                {
                    kind: 'quote',
                    id: 'quote',
                    heading: tx('From a customer', 'מפי לקוח'),
                    quote: tx('We moved 14 TB off RDS on a Tuesday afternoon and nobody noticed. That was the point.', 'העברנו 14 טרה-בייט מ-RDS ביום שלישי אחר הצהריים ואף אחד לא שם לב. זו בדיוק הייתה המטרה.'),
                    name: 'Hannah Okafor',
                    role: tx('Head of infrastructure, Ledgerly', 'ראש תשתיות, Ledgerly'),
                },
                {
                    kind: 'featureTabs',
                    id: 'engines',
                    heading: tx('Engines', 'מנועים'),
                    intro: tx('Two databases, one way of running them.', 'שני מסדי נתונים, דרך אחת להריץ אותם.'),
                    tabs: [
                        {
                            id: 'mysql',
                            label: tx('MySQL (Vitess)', 'MySQL ‏(Vitess)'),
                            title: tx('MySQL, sharded under the hood', 'MySQL, עם חלוקה לרסיסים מתחת למכסה'),
                            text: tx(
                                'Your app sees one MySQL database. Underneath, Vitess routes each query to the shard that holds its rows, so a table can grow past any one machine without a line of application code changing.',
                                'האפליקציה רואה מסד MySQL אחד. מתחת, Vitess מנתבת כל שאילתה לרסיס שמחזיק את השורות שלה, כך שטבלה יכולה לגדול מעבר לכל מכונה בודדת בלי לשנות שורה בקוד.',
                            ),
                            picture: {
                                kind: 'table',
                                title: 'ledgerly / main · 32 shards',
                                query: 'SELECT id, account_id, amount, created_at FROM payments WHERE account_id = 4821 ORDER BY created_at DESC LIMIT 4;',
                                columns: ['id', 'account_id', 'amount', 'created_at'],
                                rows: [
                                    ['9918231', '4821', '120.00', '2026-11-29 18:02:11'],
                                    ['9918007', '4821', '42.50', '2026-11-29 16:47:03'],
                                    ['9917412', '4821', '9.99', '2026-11-28 09:15:44'],
                                    ['9916880', '4821', '310.00', '2026-11-27 21:30:12'],
                                ],
                            },
                        },
                        {
                            id: 'postgres',
                            label: tx('Postgres', 'Postgres'),
                            title: tx('Postgres on local NVMe', 'Postgres על NVMe מקומי'),
                            text: tx(
                                'Plain Postgres 17 with the extensions you expect, a primary and two replicas in three zones, and storage that sits next to the CPU instead of across the network.',
                                'Postgres 17 רגיל עם ההרחבות שמצפים להן, שרת ראשי ושני העתקים בשלושה אזורי זמינות, ואחסון שיושב ליד המעבד במקום מעבר לרשת.',
                            ),
                            picture: {
                                kind: 'terminal',
                                title: 'psql · gridlock',
                                text: `$ gridlock connect quillmate --branch main
psql (17.2, server 17.2 · gridlock)
quillmate=> \\timing on
quillmate=> SELECT count(*) FROM documents WHERE workspace_id = 88;
 count
--------
 412906
(1 row)

Time: 3.841 ms`,
                            },
                        },
                        {
                            id: 'branching',
                            label: tx('Branching', 'הסתעפויות'),
                            title: tx('Branch the schema, then deploy it', 'מסתעפים מהסכמה, ואז פורסים'),
                            text: tx(
                                'Every change starts on a branch with its own copy of the schema. Open a deploy request, see the diff, and Gridlock applies it online — and can revert it for 30 minutes after.',
                                'כל שינוי מתחיל בהסתעפות עם עותק משלה של הסכמה. פותחים בקשת פריסה, רואים את ההבדלים, ו-Gridlock מחילה אותה בלי לעצור את המסד — ואפשר לבטל אותה עד 30 דקות אחר כך.',
                            ),
                            picture: {
                                kind: 'terminal',
                                title: 'gridlock cli',
                                text: `$ gridlock branch create pavement add-eta-index
Branch add-eta-index created from main.

$ gridlock deploy-request create pavement add-eta-index
Deploy request #212 opened.
  + ALTER TABLE deliveries ADD INDEX idx_eta (eta);

$ gridlock deploy-request deploy pavement 212
Deploying #212 · online, no locks · 41 s
✓ Deployed. Revert available for 30 minutes.`,
                            },
                        },
                    ],
                },
                {
                    kind: 'features',
                    id: 'performance',
                    heading: tx('Performance', 'ביצועים'),
                    intro: tx('Fast because of where the data sits, not because of a cache in front of it.', 'מהיר בגלל המקום שבו הנתונים יושבים, לא בגלל מטמון שעומד לפניהם.'),
                    items: [
                        { icon: 'speed', title: tx('Local NVMe storage', 'אחסון NVMe מקומי'), text: tx('Reads in microseconds, not milliseconds: no network between the database and its disk.', 'קריאות במיקרו-שניות ולא באלפיות: אין רשת בין המסד לדיסק שלו.') },
                        { icon: 'search', title: tx('Query insights', 'תובנות שאילתות'), text: tx('Every query pattern with its p99, rows read and the index it is missing.', 'כל דפוס שאילתה עם ה-p99 שלו, השורות שנקראו והאינדקס שחסר לו.') },
                        { icon: 'hub', title: tx('Connection pooling built in', 'מאגר חיבורים מובנה'), text: tx('A million connections from serverless functions, one pool behind them.', 'מיליון חיבורים מפונקציות serverless, ומאגר אחד מאחוריהם.') },
                        { icon: 'globe', title: tx('Read replicas near users', 'העתקי קריאה ליד המשתמשים'), text: tx('Add a replica in another region from the console; reads route to the nearest.', 'מוסיפים העתק באזור אחר מהקונסולה; קריאות מנותבות לקרוב ביותר.') },
                    ],
                },
                {
                    kind: 'stats',
                    id: 'uptime',
                    heading: tx('Uptime', 'זמינות'),
                    intro: tx('Measured across every production database, not a status page’s average.', 'נמדד על כל מסדי הנתונים בייצור, לא ממוצע של דף סטטוס.'),
                    figures: [
                        { id: 'sla', value: '99.999%', label: tx('Enterprise SLA', 'SLA ארגוני') },
                        { id: 'failover', value: '< 5 s', label: tx('automatic failover', 'מעבר אוטומטי לגיבוי') },
                        { id: 'zones', value: '3', label: tx('zones per database', 'אזורי זמינות לכל מסד') },
                        { id: 'maintenance', value: '0', label: tx('maintenance windows', 'חלונות תחזוקה') },
                    ],
                },
                {
                    kind: 'story',
                    id: 'cost',
                    heading: tx('Cost', 'עלות'),
                    paragraphs: [
                        tx(
                            'Most teams pay for the database they might need next year. On Gridlock you pick an instance size, and you move to the next one online when you need it — in either direction.',
                            'רוב הצוותים משלמים על מסד הנתונים שאולי יצטרכו בשנה הבאה. ב-Gridlock בוחרים גודל מכונה, ועוברים לגודל הבא בלי השבתה כשצריך — לשני הכיוונים.',
                        ),
                        tx(
                            'Replicas, backups and branches for development are in the price. There is no charge for I/O, no charge for connections and no surprise egress line at the end of the month.',
                            'העתקים, גיבויים והסתעפויות לפיתוח כלולים במחיר. אין חיוב על I/O, אין חיוב על חיבורים ואין שורת תעבורה יוצאת מפתיעה בסוף החודש.',
                        ),
                        tx('Customers who moved from a managed cloud database report a median bill 38% lower for the same load.', 'לקוחות שעברו ממסד נתונים מנוהל בענן מדווחים על חשבון נמוך ב-38% בחציון, לאותו עומס.'),
                    ],
                },
                {
                    kind: 'security',
                    id: 'security',
                    heading: tx('Security', 'אבטחה'),
                    badges: ['SOC 2 Type II', 'HIPAA', 'PCI DSS', 'GDPR'],
                    items: [
                        { icon: 'lock', title: tx('Encrypted everywhere', 'מוצפן בכל מקום'), text: tx('TLS on every connection, AES-256 at rest, backups included.', 'TLS בכל חיבור, AES-256 במנוחה, כולל הגיבויים.') },
                        { icon: 'policy', title: tx('Private connectivity', 'חיבור פרטי'), text: tx('AWS PrivateLink and GCP Private Service Connect, no public endpoint needed.', 'AWS PrivateLink ו-GCP Private Service Connect, בלי צורך בכתובת ציבורית.') },
                        { icon: 'history', title: tx('Audit log', 'יומן ביקורת'), text: tx('Every login, password and deploy request, kept for a year.', 'כל כניסה, סיסמה ובקשת פריסה, נשמרים לשנה.') },
                    ],
                },
                {
                    kind: 'cta',
                    id: 'start',
                    heading: tx('Create a database.', 'יוצרים מסד נתונים.'),
                    text: tx('It takes about ten seconds. Import an existing one with no downtime when you are ready.', 'זה לוקח עשר שניות בערך. מייבאים מסד קיים בלי השבתה כשמוכנים.'),
                },
            ],
        },
        {
            id: 'pricing',
            nav: tx('Pricing', 'מחירים'),
            hero: {
                layout: 'page',
                eyebrow: tx('Pricing', 'מחירים'),
                title: tx('Pay for the instance.', 'משלמים על המכונה.'),
                accent: tx('Nothing else.', 'וזהו.'),
                text: tx('A plan for support and limits, an instance size for compute. Storage and reads past the plan are metered.', 'תוכנית לתמיכה ולמגבלות, גודל מכונה לחישוב. אחסון וקריאות מעבר לתוכנית נמדדים לפי שימוש.'),
                noActions: true,
            },
            sections: [
                {
                    kind: 'pricing',
                    id: 'plans',
                    heading: tx('Plans', 'תוכניות'),
                    plans: [
                        {
                            id: 'hobby',
                            name: tx('Hobby', 'תחביב'),
                            monthly: 0,
                            description: tx('One database for a side project.', 'מסד נתונים אחד לפרויקט צדדי.'),
                            features: [tx('1 database, 5 GB', 'מסד אחד, 5GB'), tx('1 billion rows read a month', 'מיליארד שורות נקראות בחודש'), tx('2 development branches', '2 הסתעפויות פיתוח'), tx('Community support', 'תמיכה בקהילה')],
                            action: tx('Get started', 'מתחילים'),
                        },
                        {
                            id: 'scaler',
                            name: tx('Scaler', 'Scaler'),
                            monthly: 39,
                            description: tx('Production databases, sized as you grow.', 'מסדי נתונים בייצור, בגודל שמתאים לצמיחה.'),
                            features: [tx('10 GB included, then $0.50 per GB', '10GB כלולים, ואז 0.50$ לכל GB'), tx('100 billion rows read a month', '100 מיליארד שורות נקראות בחודש'), tx('Deploy requests and reverts', 'בקשות פריסה וביטולים'), tx('Daily backups, kept 30 days', 'גיבוי יומי, נשמר 30 יום')],
                            recommended: true,
                            action: tx('Get started', 'מתחילים'),
                        },
                        {
                            id: 'enterprise',
                            name: tx('Enterprise', 'ארגוני'),
                            monthly: null,
                            description: tx('Sharding, your cloud account and a 99.999% SLA.', 'חלוקה לרסיסים, חשבון הענן שלכם ו-SLA של 99.999%.'),
                            features: [tx('Horizontal sharding', 'חלוקה אופקית לרסיסים'), tx('Run in your AWS or GCP account', 'רץ בחשבון AWS או GCP שלכם'), tx('SSO and audit log', 'SSO ויומן ביקורת'), tx('A named database engineer', 'מהנדס מסדי נתונים צמוד')],
                            action: tx('Get in touch', 'יוצרים קשר'),
                        },
                    ],
                    note: tx('Prices in US dollars a month, plus the instance size below.', 'המחירים בדולרים לחודש, בתוספת גודל המכונה שבטבלה.'),
                },
                {
                    kind: 'compare',
                    id: 'instances',
                    heading: tx('Instance sizes', 'גודלי מכונות'),
                    intro: tx('Each with a primary and two replicas. Resize online at any time.', 'כל אחת עם שרת ראשי ושני העתקים. משנים גודל בלי השבתה, מתי שרוצים.'),
                    columns: [tx('vCPU', 'vCPU'), tx('Memory', 'זיכרון'), tx('Storage', 'אחסון'), tx('Per hour', 'לשעה')],
                    groups: [
                        {
                            title: tx('General purpose', 'שימוש כללי'),
                            rows: [
                                { feature: tx('GL-10', 'GL-10'), values: [tx('1/8', '1/8'), tx('1 GB', '1GB'), tx('10 GB', '10GB'), tx('$0.013', '0.013$')] },
                                { feature: tx('GL-40', 'GL-40'), values: [tx('1', '1'), tx('4 GB', '4GB'), tx('100 GB', '100GB'), tx('$0.068', '0.068$')] },
                                { feature: tx('GL-80', 'GL-80'), values: [tx('2', '2'), tx('8 GB', '8GB'), tx('250 GB', '250GB'), tx('$0.137', '0.137$')] },
                                { feature: tx('GL-160', 'GL-160'), values: [tx('4', '4'), tx('16 GB', '16GB'), tx('500 GB', '500GB'), tx('$0.274', '0.274$')] },
                            ],
                        },
                        {
                            title: tx('Memory optimised', 'מותאם לזיכרון'),
                            rows: [
                                { feature: tx('GL-M-320', 'GL-M-320'), values: [tx('4', '4'), tx('32 GB', '32GB'), tx('1 TB', '1TB'), tx('$0.548', '0.548$')] },
                                { feature: tx('GL-M-640', 'GL-M-640'), values: [tx('8', '8'), tx('64 GB', '64GB'), tx('2 TB', '2TB'), tx('$1.096', '1.096$')] },
                            ],
                        },
                    ],
                },
                {
                    kind: 'calculator',
                    id: 'estimate',
                    heading: tx('Estimate your bill', 'הערכת החשבון'),
                    intro: tx('On Scaler, past what the plan includes. The instance is billed by the hour on top.', 'בתוכנית Scaler, מעבר למה שהיא כוללת. המכונה מחויבת לפי שעה בנוסף.'),
                    base: 39,
                    meters: [
                        { id: 'storage', label: tx('Storage', 'אחסון'), unit: tx('GB', 'GB'), min: 0, max: 2000, step: 10, start: 120, included: 10, per: 1, price: 0.5 },
                        { id: 'reads', label: tx('Rows read a month', 'שורות נקראות בחודש'), unit: tx('billion rows', 'מיליארד שורות'), min: 0, max: 1000, step: 10, start: 180, included: 100, per: 10, price: 10 },
                    ],
                },
                {
                    kind: 'faq',
                    id: 'faq',
                    heading: tx('Questions', 'שאלות'),
                    items: [
                        { id: 'compatible', q: tx('Is it really MySQL-compatible?', 'זה באמת תואם MySQL?'), a: tx('It speaks the MySQL 8 protocol, so your driver and ORM work unchanged. Foreign keys are supported on unsharded databases.', 'הוא מדבר בפרוטוקול של MySQL 8, כך שהדרייבר וה-ORM עובדים בלי שינוי. מפתחות זרים נתמכים במסדים שאינם מחולקים לרסיסים.') },
                        { id: 'import', q: tx('How do I move an existing database?', 'איך מעבירים מסד נתונים קיים?'), a: tx('Point the importer at it. Gridlock copies the data, keeps it in sync, and you switch over when the lag is zero.', 'מכוונים אליו את כלי הייבוא. Gridlock מעתיקה את הנתונים, שומרת אותם מסונכרנים, ועוברים כשהפיגור מגיע לאפס.') },
                        { id: 'reads', q: tx('What is a row read?', 'מה זו שורה נקראת?'), a: tx('A row the database looked at to answer a query. A missing index reads more rows; Query insights shows which.', 'שורה שהמסד בדק כדי לענות לשאילתה. אינדקס חסר גורם לקריאת יותר שורות; תובנות השאילתות מראות איזה.') },
                        { id: 'cancel', q: tx('Can I leave?', 'אפשר לעזוב?'), a: tx('Any time. It is MySQL or Postgres: dump it with the tools you already know.', 'בכל רגע. זה MySQL או Postgres: מייצאים עם הכלים שכבר מכירים.') },
                    ],
                },
            ],
        },
        {
            id: 'blog',
            nav: tx('Blog', 'בלוג'),
            hero: {
                layout: 'page',
                eyebrow: tx('Blog', 'בלוג'),
                title: tx('Notes from the database team', 'רשימות מצוות מסדי הנתונים'),
                text: tx('How we run a few hundred thousand databases, and what broke along the way.', 'איך אנחנו מריצים כמה מאות אלפי מסדי נתונים, ומה נשבר בדרך.'),
                noActions: true,
            },
            sections: [
                {
                    kind: 'articles',
                    id: 'posts',
                    heading: tx('Latest posts', 'פוסטים אחרונים'),
                    columns: 2,
                    items: [
                        { id: 'nvme', kind: tx('Engineering', 'הנדסה'), date: '2026-11-24', title: tx('Why we put the disk next to the CPU', 'למה שמנו את הדיסק ליד המעבד'), text: tx('Network storage cost us a millisecond on every read. Here is what local NVMe changed, and what it made harder.', 'אחסון ברשת עלה לנו באלפית שנייה בכל קריאה. הנה מה ש-NVMe מקומי שינה, ומה הוא הקשה.') },
                        { id: 'pg17', kind: tx('Product', 'מוצר'), date: '2026-11-10', title: tx('Postgres 17 on every new database', 'Postgres 17 בכל מסד נתונים חדש'), text: tx('Incremental backups, faster vacuum and the upgrade path for existing databases.', 'גיבויים מצטברים, vacuum מהיר יותר ומסלול השדרוג למסדים קיימים.') },
                        { id: 'revert', kind: tx('Engineering', 'הנדסה'), date: '2026-10-28', title: tx('Undoing a schema change without losing writes', 'ביטול שינוי סכמה בלי לאבד כתיבות'), text: tx('How a revert replays thirty minutes of traffic into the old table.', 'איך ביטול מריץ מחדש שלושים דקות של תעבורה לתוך הטבלה הישנה.') },
                        { id: 'outage', kind: tx('Engineering', 'הנדסה'), date: '2026-10-09', title: tx('Postmortem: 11 minutes of slow writes in us-east-1', 'תחקיר: 11 דקות של כתיבות איטיות ב-us-east-1'), text: tx('What happened on October 2nd, why failover did not trigger, and what we changed.', 'מה קרה ב-2 באוקטובר, למה המעבר לגיבוי לא הופעל ומה שינינו.') },
                        { id: 'series-c', kind: tx('Company', 'חברה'), date: '2026-09-17', title: tx('Our Series C, and what it pays for', 'סבב C שלנו, ומה הוא מממן'), text: tx('More regions, a team in Tokyo, and staying boring.', 'עוד אזורים, צוות בטוקיו, ולהמשיך להיות משעממים.') },
                        { id: 'insights', kind: tx('Product', 'מוצר'), date: '2026-08-26', title: tx('Query insights now suggests indexes', 'תובנות השאילתות מציעות עכשיו אינדקסים'), text: tx('It finds the query, writes the index and opens a branch to try it.', 'הוא מוצא את השאילתה, כותב את האינדקס ופותח הסתעפות כדי לנסות אותו.') },
                    ],
                },
                {
                    kind: 'newsletter',
                    id: 'subscribe',
                    heading: tx('New posts by email', 'פוסטים חדשים במייל'),
                    text: tx('One email per post, about twice a month. Mostly databases.', 'מייל אחד לכל פוסט, בערך פעמיים בחודש. בעיקר מסדי נתונים.'),
                    note: tx('Unsubscribe from any email.', 'אפשר לבטל מכל מייל.'),
                },
            ],
        },
    ],
};
