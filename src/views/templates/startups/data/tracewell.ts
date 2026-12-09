import type { Startup } from '../startupTypes';
import { tx } from './text';

/**
 * Tracewell, tracing for apps and agents — after Linear (a dark, quiet page:
 * a large claim at the start over a wide product shot on a glow, a
 * statement whose second half fades, chapters of words beside the product,
 * a dated timeline of what shipped) with Vercel's pricing and Linear's own
 * changelog. Pages: Home, Pricing, Changelog.
 */
export const tracewell: Startup = {
    id: 'tracewell',
    name: 'Tracewell',
    kind: tx('Tracing and observability for apps and agents', 'מעקב ותצפיתיות לאפליקציות ולסוכנים'),
    follows: ['Linear', 'Vercel', 'Neon'],
    look: {
        scheme: 'dark',
        heroBand: 'none',
        type: 'sans',
        backdrop: 'glow',
        corners: 'soft',
        nav: 'bar',
        buttons: 'ink',
        align: 'start',
        slot: 0,
        accent: 'dim',
        caps: false,
        footer: 'plain',
        frame: 'none',
    },
    primary: tx('Start tracing', 'מתחילים לעקוב'),
    secondary: tx('Talk to an engineer', 'שיחה עם מהנדס'),
    pages: [
        {
            id: '',
            nav: tx('Home', 'בית'),
            hero: {
                layout: 'stage',
                announcement: tx('New: traces for AI agents, step by step', 'חדש: מעקב אחרי סוכני AI, צעד אחר צעד'),
                title: tx('Find the slow span', 'מוצאים את הקטע האיטי'),
                accent: tx('before your users do.', 'לפני שהמשתמשים מוצאים.'),
                text: tx(
                    'Tracewell follows every request, queue job and agent step across your services, and shows you the one that broke — with the deploy that broke it.',
                    'Tracewell עוקבת אחרי כל בקשה, משימה בתור וצעד של סוכן בכל השירותים שלכם, ומראה את זה שנשבר — יחד עם הפריסה ששברה אותו.',
                ),
                picture: {
                    kind: 'traces',
                    title: 'POST /api/checkout · trace 7f3a…e19',
                    spans: [
                        { name: 'POST /api/checkout', start: 0, length: 920, depth: 0 },
                        { name: 'auth.verify', start: 12, length: 48, depth: 1 },
                        { name: 'cart.load', start: 64, length: 130, depth: 1 },
                        { name: 'db.query orders', start: 70, length: 110, depth: 2 },
                        { name: 'pricing.quote', start: 200, length: 610, depth: 1, error: true },
                        { name: 'http GET tax-api', start: 214, length: 580, depth: 2, error: true },
                        { name: 'payments.charge', start: 820, length: 90, depth: 1 },
                    ],
                },
            },
            sections: [
                {
                    kind: 'logos',
                    id: 'trusted',
                    heading: tx('Trusted by engineering teams at', 'צוותי הנדסה שסומכים עליה'),
                    names: ['Northwind', 'Halcyon', 'Parcelry', 'Moxie Health', 'Quarry', 'Lattice Bank'],
                },
                {
                    kind: 'statement',
                    id: 'statement',
                    eyebrow: tx('Why Tracewell', 'למה Tracewell'),
                    heading: tx('A tracing tool for the way teams ship now.', 'כלי מעקב לדרך שבה צוותים משחררים היום.'),
                    dim: tx(
                        'Every request, job and agent step on one timeline, searchable in milliseconds and kept for a year — without sampling away the one that mattered.',
                        'כל בקשה, משימה וצעד של סוכן על ציר זמן אחד, ניתנים לחיפוש באלפיות שנייה ונשמרים לשנה — בלי לדגום החוצה בדיוק את זה שהיה חשוב.',
                    ),
                },
                {
                    kind: 'featureRows',
                    id: 'product',
                    heading: tx('From a slow page to the line that made it slow', 'מדף איטי עד השורה שהאטה אותו'),
                    intro: tx('Four views of the same data, each one click from the next.', 'ארבע תצוגות של אותם נתונים, כל אחת במרחק לחיצה מהבאה.'),
                    items: [
                        {
                            id: 'timeline',
                            title: tx('One timeline for every request', 'ציר זמן אחד לכל בקשה'),
                            text: tx(
                                'Spans from your browser, your API, your queues and your database line up on one waterfall. The slow one is red before you look for it.',
                                'הקטעים מהדפדפן, מה-API, מהתורים וממסד הנתונים מסתדרים על מפל אחד. האיטי כבר אדום לפני שמחפשים אותו.',
                            ),
                            points: [tx('No sampling on errors', 'בלי דגימה בשגיאות'), tx('OpenTelemetry in, OpenTelemetry out', 'OpenTelemetry פנימה ו-OpenTelemetry החוצה')],
                            picture: {
                                kind: 'traces',
                                title: 'GET /dashboard',
                                spans: [
                                    { name: 'GET /dashboard', start: 0, length: 340, depth: 0 },
                                    { name: 'session.read', start: 8, length: 22, depth: 1 },
                                    { name: 'widgets.load', start: 40, length: 260, depth: 1 },
                                    { name: 'db.query widgets', start: 46, length: 240, depth: 2 },
                                ],
                            },
                        },
                        {
                            id: 'issues',
                            title: tx('From an alert to an issue in one click', 'מהתראה לבעיה בלחיצה אחת'),
                            text: tx(
                                'Tracewell groups errors by their cause, names the deploy that started them and files them where your team already works.',
                                'Tracewell מקבצת שגיאות לפי הסיבה שלהן, מציינת את הפריסה שהתחילה אותן ומתייקת אותן איפה שהצוות כבר עובד.',
                            ),
                            picture: {
                                kind: 'issues',
                                title: 'Issues · checkout-service',
                                rows: [
                                    { id: 'TRC-412', title: tx('Tax API times out over 500 ms', 'ה-API של המס חורג מ-500 אלפיות'), status: 'doing' },
                                    { id: 'TRC-409', title: tx('N+1 query on the orders list', 'שאילתת N+1 ברשימת ההזמנות'), status: 'review' },
                                    { id: 'TRC-405', title: tx('Retry storm after the 14:02 deploy', 'סערת ניסיונות חוזרים אחרי הפריסה של 14:02'), status: 'done' },
                                    { id: 'TRC-398', title: tx('Cold start on the image worker', 'עלייה קרה בעובד התמונות'), status: 'todo' },
                                ],
                            },
                        },
                        {
                            id: 'dashboards',
                            title: tx('Dashboards that build themselves', 'לוחות שבונים את עצמם'),
                            text: tx(
                                'Every service gets its latency, throughput and error rate on day one. Ask in plain words for anything else.',
                                'כל שירות מקבל זמן תגובה, תפוקה ושיעור שגיאות כבר ביום הראשון. כל דבר אחר מבקשים במילים פשוטות.',
                            ),
                            picture: {
                                kind: 'dashboard',
                                title: 'checkout-service · last 24 h',
                                figures: [
                                    { label: tx('p95 latency', 'זמן תגובה p95'), value: '182 ms' },
                                    { label: tx('Requests', 'בקשות'), value: '4.2M' },
                                    { label: tx('Errors', 'שגיאות'), value: '0.08%' },
                                ],
                                series: [40, 42, 38, 45, 50, 47, 62, 58, 49, 44, 41, 39, 43, 46],
                            },
                        },
                        {
                            id: 'agents',
                            title: tx('Agent runs, step by step', 'ריצות של סוכנים, צעד אחר צעד'),
                            text: tx(
                                'See every model call, tool call and retry an agent made, what each cost and where it went wrong.',
                                'רואים כל קריאה למודל, כל קריאה לכלי וכל ניסיון חוזר של סוכן, כמה כל אחד עלה ואיפה זה השתבש.',
                            ),
                            picture: {
                                kind: 'chat',
                                title: 'agent run · refund-assistant',
                                messages: [
                                    { from: 'user', text: tx('Refund order 1842, it arrived broken.', 'החזר כספי להזמנה 1842, היא הגיעה שבורה.') },
                                    { from: 'tool', text: tx('orders.get(1842) → 212 ms', 'orders.get(1842) → 212 ms') },
                                    { from: 'tool', text: tx('payments.refund(1842) → timeout, retried', 'payments.refund(1842) → timeout, retried') },
                                    { from: 'agent', text: tx('Done: $64.00 is on its way back to the card.', 'בוצע: 64.00$ בדרך חזרה לכרטיס.') },
                                ],
                            },
                        },
                    ],
                },
                {
                    kind: 'stats',
                    id: 'scale',
                    heading: tx('Built for the busiest hour of your year', 'בנויה לשעה העמוסה ביותר בשנה שלכם'),
                    figures: [
                        { id: 'spans', value: '38B', label: tx('spans a day', 'קטעים ביום') },
                        { id: 'query', value: '120 ms', label: tx('median search', 'חיפוש חציוני') },
                        { id: 'retention', value: '13 mo', label: tx('kept, unsampled', 'נשמרים, בלי דגימה') },
                        { id: 'uptime', value: '99.99%', label: tx('uptime, last year', 'זמינות בשנה האחרונה') },
                    ],
                },
                {
                    kind: 'quotes',
                    id: 'quotes',
                    heading: tx('Teams that stopped guessing', 'צוותים שהפסיקו לנחש'),
                    items: [
                        {
                            quote: tx('We found a 600 ms tax call hiding in checkout on our first afternoon. It had been there for a year.', 'מצאנו קריאת מס של 600 אלפיות שהסתתרה בתשלום כבר בצהריים הראשונים. היא הייתה שם שנה.'),
                            name: 'Priya Raman',
                            role: tx('Staff engineer, Parcelry', 'מהנדסת בכירה, Parcelry'),
                        },
                        {
                            quote: tx('Our agents call nine tools. Tracewell is the only place we can see all nine in order.', 'הסוכנים שלנו קוראים לתשעה כלים. Tracewell היא המקום היחיד שבו רואים את כל התשעה לפי הסדר.'),
                            name: 'Jonas Albrecht',
                            role: tx('Head of platform, Halcyon', 'ראש פלטפורמה, Halcyon'),
                        },
                        {
                            quote: tx('On-call got quiet. Not because less breaks, but because we know why within a minute.', 'התורנות נהייתה שקטה. לא כי פחות נשבר, אלא כי תוך דקה יודעים למה.'),
                            name: 'Ama Owusu',
                            role: tx('SRE lead, Moxie Health', 'ראש SRE, Moxie Health'),
                        },
                    ],
                },
                {
                    kind: 'milestones',
                    id: 'shipped',
                    heading: tx('Recently shipped', 'שוחרר לאחרונה'),
                    items: [
                        { id: 'agents', date: '2026-11-18', text: tx('Agent traces: every model and tool call as a span', 'מעקב סוכנים: כל קריאה למודל ולכלי כקטע') },
                        { id: 'ask', date: '2026-10-29', text: tx('Ask in plain words: dashboards from a sentence', 'שואלים במילים: לוחות ממשפט אחד') },
                        { id: 'deploys', date: '2026-10-07', text: tx('Deploy markers on every chart', 'סימוני פריסה בכל גרף') },
                        { id: 'eu', date: '2026-09-15', text: tx('Data kept in the EU, on request', 'נתונים שנשמרים באיחוד האירופי, לפי בקשה') },
                    ],
                },
                {
                    kind: 'cta',
                    id: 'start',
                    heading: tx('See your first trace in five minutes.', 'רואים את המעקב הראשון בתוך חמש דקות.'),
                    text: tx('Add one package, deploy, and open the slowest request of the day. Free for your first 10 million spans.', 'מוסיפים חבילה אחת, פורסים ופותחים את הבקשה האיטית ביותר היום. חינם ל-10 מיליון הקטעים הראשונים.'),
                },
            ],
        },
        {
            id: 'pricing',
            nav: tx('Pricing', 'מחירים'),
            hero: {
                layout: 'page',
                eyebrow: tx('Pricing', 'מחירים'),
                title: tx('Start free.', 'מתחילים בחינם.'),
                accent: tx('Pay for what you keep.', 'משלמים על מה ששומרים.'),
                text: tx('Every plan traces everything. You pay for how much you keep and for how long.', 'כל תוכנית עוקבת אחרי הכול. משלמים על כמה ששומרים ולכמה זמן.'),
                noActions: true,
            },
            sections: [
                {
                    kind: 'pricing',
                    id: 'plans',
                    heading: tx('Plans', 'תוכניות'),
                    plans: [
                        {
                            id: 'free',
                            name: tx('Free', 'חינם'),
                            monthly: 0,
                            description: tx('For a side project or a first look.', 'לפרויקט צד או למבט ראשון.'),
                            features: [tx('10M spans a month', '10 מיליון קטעים בחודש'), tx('7 days kept', 'נשמרים 7 ימים'), tx('One project', 'פרויקט אחד')],
                            action: tx('Start free', 'מתחילים בחינם'),
                        },
                        {
                            id: 'team',
                            name: tx('Team', 'צוות'),
                            monthly: 39,
                            yearly: 32,
                            description: tx('For a team with services in production.', 'לצוות עם שירותים בייצור.'),
                            features: [tx('100M spans a month', '100 מיליון קטעים בחודש'), tx('30 days kept', 'נשמרים 30 יום'), tx('Alerts and issues', 'התראות ובעיות'), tx('Agent traces', 'מעקב סוכנים')],
                            recommended: true,
                            action: tx('Start a trial', 'מתחילים ניסיון'),
                        },
                        {
                            id: 'business',
                            name: tx('Business', 'עסקי'),
                            monthly: 199,
                            yearly: 166,
                            description: tx('For many teams sharing one view.', 'לצוותים רבים שחולקים תצוגה אחת.'),
                            features: [tx('1B spans a month', 'מיליארד קטעים בחודש'), tx('90 days kept', 'נשמרים 90 יום'), tx('SSO and audit log', 'SSO ויומן ביקורת'), tx('Priority support', 'תמיכה בעדיפות')],
                            action: tx('Start a trial', 'מתחילים ניסיון'),
                        },
                        {
                            id: 'enterprise',
                            name: tx('Enterprise', 'ארגוני'),
                            monthly: null,
                            description: tx('For your own region, contract and limits.', 'לאזור, לחוזה ולמגבלות משלכם.'),
                            features: [tx('Unlimited spans', 'קטעים ללא הגבלה'), tx('13 months kept', 'נשמרים 13 חודשים'), tx('Data in your region', 'נתונים באזור שלכם'), tx('A named engineer', 'מהנדס צמוד')],
                            action: tx('Talk to us', 'מדברים איתנו'),
                        },
                    ],
                    note: tx('Prices in US dollars, per seat-free workspace. Yearly prices are per month, billed once a year.', 'המחירים בדולרים, לסביבת עבודה ללא תשלום לפי משתמש. המחירים השנתיים הם לחודש, בחיוב אחד בשנה.'),
                },
                {
                    kind: 'calculator',
                    id: 'estimate',
                    heading: tx('Estimate your bill', 'הערכת החשבון'),
                    intro: tx('On Team, past what the plan includes.', 'בתוכנית צוות, מעבר למה שהיא כוללת.'),
                    base: 39,
                    meters: [
                        { id: 'spans', label: tx('Spans a month', 'קטעים בחודש'), unit: tx('million spans', 'מיליון קטעים'), min: 0, max: 1000, step: 10, start: 160, included: 100, per: 10, price: 2 },
                        { id: 'retention', label: tx('Extra days kept', 'ימי שמירה נוספים'), unit: tx('days', 'ימים'), min: 0, max: 60, step: 15, start: 15, included: 0, per: 15, price: 12 },
                    ],
                },
                {
                    kind: 'compare',
                    id: 'compare',
                    heading: tx('Compare the plans', 'השוואת התוכניות'),
                    columns: [tx('Free', 'חינם'), tx('Team', 'צוות'), tx('Business', 'עסקי'), tx('Enterprise', 'ארגוני')],
                    groups: [
                        {
                            title: tx('Tracing', 'מעקב'),
                            rows: [
                                { feature: tx('Browser, API and queue spans', 'קטעים מהדפדפן, מה-API ומהתורים'), values: [true, true, true, true] },
                                { feature: tx('Agent traces', 'מעקב סוכנים'), values: [false, true, true, true] },
                                { feature: tx('Days kept', 'ימי שמירה'), values: [tx('7', '7'), tx('30', '30'), tx('90', '90'), tx('395', '395')] },
                            ],
                        },
                        {
                            title: tx('Teams and security', 'צוותים ואבטחה'),
                            rows: [
                                { feature: tx('Alerts and issues', 'התראות ובעיות'), values: [false, true, true, true] },
                                { feature: tx('SSO and SCIM', 'SSO ו-SCIM'), values: [false, false, true, true] },
                                { feature: tx('Data in your region', 'נתונים באזור שלכם'), values: [false, false, false, true] },
                            ],
                        },
                    ],
                },
                {
                    kind: 'faq',
                    id: 'faq',
                    heading: tx('Questions', 'שאלות'),
                    items: [
                        { id: 'seats', q: tx('Do you charge per seat?', 'אתם גובים לפי משתמש?'), a: tx('No. Invite the whole company; you pay for data, not for people.', 'לא. מזמינים את כל החברה; משלמים על נתונים, לא על אנשים.') },
                        { id: 'over', q: tx('What happens past my plan’s spans?', 'מה קורה מעבר לקטעים שבתוכנית?'), a: tx('We keep tracing and bill the extra at the rate above. Set a cap and we sample instead.', 'ממשיכים לעקוב ומחייבים את התוספת בתעריף שלמעלה. מגדירים תקרה — ואנחנו דוגמים במקום.') },
                        { id: 'otel', q: tx('Can I leave?', 'אפשר לעזוב?'), a: tx('Yes. Everything comes in as OpenTelemetry and can be exported the same way.', 'כן. הכול נכנס כ-OpenTelemetry ואפשר לייצא אותו באותה דרך.') },
                    ],
                },
            ],
        },
        {
            id: 'changelog',
            nav: tx('Changelog', 'שינויים'),
            hero: {
                layout: 'page',
                eyebrow: tx('Changelog', 'יומן שינויים'),
                title: tx('What’s new in Tracewell', 'מה חדש ב-Tracewell'),
                text: tx('New features and fixes, every week or two.', 'יכולות ותיקונים חדשים, כל שבוע-שבועיים.'),
                noActions: true,
            },
            sections: [
                {
                    kind: 'changelog',
                    id: 'releases',
                    heading: tx('Releases', 'גרסאות'),
                    entries: [
                        {
                            id: 'agent-traces',
                            date: '2026-11-18',
                            version: '2026.47',
                            title: tx('Agent traces', 'מעקב סוכנים'),
                            tags: [tx('New', 'חדש'), tx('Agents', 'סוכנים')],
                            text: tx('Every model call, tool call and retry an agent makes is now a span, with its tokens and its cost.', 'כל קריאה למודל, קריאה לכלי וניסיון חוזר של סוכן הם עכשיו קטע, עם הטוקנים והעלות שלהם.'),
                            items: [tx('Group runs by prompt version', 'קיבוץ ריצות לפי גרסת הנחיה'), tx('Cost per run on every trace', 'עלות לריצה בכל מעקב')],
                        },
                        {
                            id: 'ask',
                            date: '2026-10-29',
                            version: '2026.44',
                            title: tx('Ask in plain words', 'שואלים במילים פשוטות'),
                            tags: [tx('Dashboards', 'לוחות')],
                            text: tx('Type “p95 of checkout by region since Monday” and get the chart.', 'מקלידים „p95 של התשלום לפי אזור מאז יום שני” ומקבלים את הגרף.'),
                        },
                        {
                            id: 'deploys',
                            date: '2026-10-07',
                            version: '2026.41',
                            title: tx('Deploy markers', 'סימוני פריסה'),
                            tags: [tx('Improvement', 'שיפור')],
                            text: tx('Each deploy is a line on every chart, linked to its commit.', 'כל פריסה היא קו בכל גרף, עם קישור לקומיט שלה.'),
                            items: [tx('Fixed: markers drawn twice after a rollback', 'תוקן: סימונים שצוירו פעמיים אחרי חזרה לאחור')],
                        },
                        {
                            id: 'eu',
                            date: '2026-09-15',
                            version: '2026.38',
                            title: tx('Data kept in the EU', 'נתונים שנשמרים באיחוד האירופי'),
                            tags: [tx('Security', 'אבטחה')],
                            text: tx('Workspaces can now keep every span in Frankfurt.', 'סביבות עבודה יכולות עכשיו לשמור כל קטע בפרנקפורט.'),
                        },
                    ],
                },
                {
                    kind: 'newsletter',
                    id: 'subscribe',
                    heading: tx('The changelog, by email', 'יומן השינויים, בדוא״ל'),
                    text: tx('One short email when something ships. Nothing else.', 'מייל קצר אחד כשמשהו יוצא. שום דבר אחר.'),
                    note: tx('Unsubscribe from any email.', 'אפשר לבטל מכל מייל.'),
                },
            ],
        },
    ],
};
