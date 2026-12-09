import type { Startup } from '../startupTypes';
import { tx } from './text';

/**
 * Kindling, internal tools, apps and agents built from a prompt, with hosting,
 * a database, auth and payments built in — after Lovable (a short centred
 * headline over a big prompt box as the hero's only call, a soft gradient
 * wash, a logo strip, the "For building and beyond" bento of what comes
 * built in, "The proof is in production" stories, big numbers, the stack it
 * connects to), with Cal.com's story cards with a figure each and Cursor's
 * wall of short quotes. Pages: Home, Templates (a gallery of apps to start
 * from, each drawn), Pricing (four plans of monthly credits with a yearly
 * switch, a comparison, questions).
 */
export const kindling: Startup = {
    id: 'kindling',
    name: 'Kindling',
    kind: tx('Build internal tools, apps and agents from a prompt', 'בונים כלים פנימיים, אפליקציות וסוכנים מהנחיה'),
    follows: ['Lovable', 'Cal.com', 'Cursor'],
    look: {
        scheme: 'auto',
        heroBand: 'none',
        type: 'sans',
        backdrop: 'wash',
        corners: 'round',
        nav: 'pill',
        buttons: 'ink',
        align: 'center',
        slot: 4,
        accent: 'color',
        caps: false,
        footer: 'plain',
        frame: 'none',
    },
    primary: tx('Start building', 'מתחילים לבנות'),
    secondary: tx('See templates', 'לתבניות'),
    pages: [
        {
            id: '',
            nav: tx('Home', 'בית'),
            hero: {
                layout: 'prompt',
                announcement: tx('New: agents that run on a schedule', 'חדש: סוכנים שרצים לפי לוח זמנים'),
                title: tx('Build the tool', 'בונים את הכלי'),
                accent: tx('your team keeps asking for.', 'שהצוות לא מפסיק לבקש.'),
                text: tx('Describe it in a sentence. Kindling builds the app, its database and its sign-in, and puts it online.', 'מתארים אותו במשפט. Kindling בונה את האפליקציה, את מסד הנתונים ואת ההתחברות, ומעלה אותה לאוויר.'),
                picture: {
                    kind: 'prompt',
                    placeholder: tx('Ask Kindling to build an expense approval app…', 'בקשו מ-Kindling לבנות אפליקציה לאישור הוצאות…'),
                    suggestions: [
                        tx('A CRM for our partners', 'CRM לשותפים שלנו'),
                        tx('An on-call rota with Slack alerts', 'סבב תורנויות עם התראות ב-Slack'),
                        tx('A booking page for demos', 'דף הזמנת פגישות דמו'),
                        tx('An agent that triages support email', 'סוכן שממיין מיילים של תמיכה'),
                        tx('A dashboard over our Stripe data', 'לוח מעל נתוני ה-Stripe שלנו'),
                    ],
                },
            },
            sections: [
                {
                    kind: 'logos',
                    id: 'logos',
                    heading: tx('Teams at these companies build with Kindling', 'צוותים בחברות האלה בונים עם Kindling'),
                    names: ['Brightline', 'Cobalt & Co', 'Harbourview', 'Juniper Health', 'Northpeak', 'Saltmarsh', 'Verity Bank'],
                },
                {
                    kind: 'bento',
                    id: 'beyond',
                    heading: tx('For building and beyond', 'לבנייה, ולכל מה שאחריה'),
                    intro: tx('What a real app needs comes built in, so the first version is also the one you ship.', 'מה שאפליקציה אמיתית צריכה כבר מובנה, כך שהגרסה הראשונה היא גם זו שמשחררים.'),
                    tiles: [
                        {
                            id: 'dashboards',
                            wide: true,
                            icon: 'insights',
                            title: tx('Dashboards from your own data', 'לוחות מהנתונים שלכם'),
                            text: tx('Point it at Postgres, a sheet or Stripe and ask for the chart you want.', 'מכוונים ל-Postgres, לגיליון או ל-Stripe ומבקשים את הגרף שרוצים.'),
                            picture: {
                                kind: 'dashboard',
                                title: 'Expenses · Q4',
                                figures: [
                                    { label: tx('Submitted', 'הוגשו'), value: '1,284' },
                                    { label: tx('Approved', 'אושרו'), value: '1,107' },
                                    { label: tx('Avg. time to approve', 'זמן אישור ממוצע'), value: '4.2 h' },
                                ],
                                series: [12, 18, 15, 22, 26, 24, 31, 29, 35, 33, 38, 41],
                            },
                        },
                        {
                            id: 'scheduling',
                            icon: 'calendar',
                            title: tx('Scheduling, handled', 'תזמון, מטופל'),
                            text: tx('Booking pages and reminders, synced with Google and Outlook.', 'דפי הזמנה ותזכורות, מסונכרנים עם Google ו-Outlook.'),
                            picture: {
                                kind: 'calendar',
                                title: 'Partner onboarding · 30 min',
                                days: [tx('Mon', 'ב׳'), tx('Tue', 'ג׳'), tx('Wed', 'ד׳')],
                                slots: [
                                    ['09:00', '11:30', '14:00'],
                                    ['10:00', '15:30'],
                                    ['09:30', '13:00', '16:00'],
                                ],
                            },
                        },
                        {
                            id: 'agents',
                            wide: true,
                            icon: 'ai',
                            title: tx('Agents that do the busywork', 'סוכנים שעושים את העבודה השחורה'),
                            text: tx('Give an app an agent with tools: it reads the inbox, updates the records and asks before it spends money.', 'מוסיפים לאפליקציה סוכן עם כלים: הוא קורא את תיבת הדואר, מעדכן רשומות ושואל לפני שהוא מוציא כסף.'),
                            picture: {
                                kind: 'chat',
                                title: 'expense-agent',
                                messages: [
                                    { from: 'user', text: tx('Approve anything under $200 from the sales team.', 'לאשר כל מה שמתחת ל-200$ מצוות המכירות.') },
                                    { from: 'tool', text: tx('expenses.list(team: sales, status: pending) → 14', 'expenses.list(team: sales, status: pending) → 14') },
                                    { from: 'agent', text: tx('Approved 11. Three are over $200 — I’ve sent them to Dana.', 'אישרתי 11. שלוש מעל 200$ — העברתי אותן לדנה.') },
                                ],
                            },
                        },
                        {
                            id: 'payments',
                            icon: 'globe',
                            title: tx('Payments, processed', 'תשלומים, מעובדים'),
                            text: tx('Stripe checkout and subscriptions, in 135 currencies.', 'תשלום ומנויים של Stripe, ב-135 מטבעות.'),
                            figure: '135',
                        },
                        {
                            id: 'database',
                            wide: true,
                            icon: 'database',
                            title: tx('A real database, not a spreadsheet', 'מסד נתונים אמיתי, לא גיליון'),
                            text: tx('Every app gets Postgres with backups. Open the table, or ask a question of it.', 'כל אפליקציה מקבלת Postgres עם גיבויים. פותחים את הטבלה, או שואלים אותה שאלה.'),
                            picture: {
                                kind: 'table',
                                title: 'expenses',
                                query: "select employee, amount, status from expenses where status = 'pending' order by amount desc;",
                                columns: ['employee', 'amount', 'status'],
                                rows: [
                                    ['Dana Levi', '$1,240.00', 'pending'],
                                    ['Marcus Hill', '$318.50', 'pending'],
                                    ['Aiko Tanaka', '$96.20', 'pending'],
                                ],
                            },
                        },
                        {
                            id: 'releases',
                            icon: 'flag',
                            title: tx('Ship safely', 'משחררים בבטחה'),
                            text: tx('Preview every change, then roll it out to one team first.', 'רואים תצוגה מקדימה של כל שינוי, ומשחררים קודם לצוות אחד.'),
                            picture: {
                                kind: 'flags',
                                title: 'Releases',
                                flags: [
                                    { key: 'new-approval-flow', on: true, rollout: 25 },
                                    { key: 'receipt-ocr', on: true, rollout: 100 },
                                    { key: 'multi-currency', on: false, rollout: 0 },
                                ],
                            },
                        },
                    ],
                },
                {
                    kind: 'customers',
                    id: 'proof',
                    heading: tx('The proof is in production', 'ההוכחה נמצאת בייצור'),
                    stories: [
                        {
                            company: 'Juniper Health',
                            industry: tx('Healthcare', 'בריאות'),
                            text: tx('The operations team replaced a 40-tab spreadsheet with a shift-swap app in one afternoon. Nurses use it on their phones.', 'צוות התפעול החליף גיליון של 40 לשוניות באפליקציה להחלפת משמרות בצהריים אחד. האחיות משתמשות בה מהטלפון.'),
                            figure: '6 h',
                            figureLabel: tx('from prompt to every ward', 'מהנחיה ועד כל המחלקות'),
                        },
                        {
                            company: 'Verity Bank',
                            industry: tx('Financial services', 'שירותים פיננסיים'),
                            text: tx('Compliance built an agent that drafts the first review of each vendor contract and flags what a lawyer must read.', 'מחלקת הציות בנתה סוכן שכותב סקירה ראשונה לכל חוזה ספק ומסמן מה עורך דין חייב לקרוא.'),
                            figure: '−72%',
                            figureLabel: tx('time per contract review', 'זמן לסקירת חוזה'),
                        },
                        {
                            company: 'Saltmarsh',
                            industry: tx('E-commerce', 'מסחר מקוון'),
                            text: tx('A returns portal with Stripe refunds, built by the support lead, now handles every return the shop gets.', 'פורטל החזרות עם החזרים ב-Stripe, שבנתה ראש התמיכה, מטפל היום בכל החזרה שהחנות מקבלת.'),
                            figure: '31k',
                            figureLabel: tx('returns a month', 'החזרות בחודש'),
                        },
                    ],
                },
                {
                    kind: 'stats',
                    id: 'numbers',
                    heading: tx('Millions of people use what Kindling built', 'מיליוני אנשים משתמשים במה ש-Kindling בנתה'),
                    figures: [
                        { id: 'apps', value: '2.8M', label: tx('apps built', 'אפליקציות נבנו') },
                        { id: 'live', value: '410k', label: tx('apps live in production', 'אפליקציות פעילות בייצור') },
                        { id: 'visits', value: '1.2B', label: tx('visits a month', 'ביקורים בחודש') },
                        { id: 'builders', value: '64%', label: tx('of builders aren’t engineers', 'מהבונים אינם מהנדסים') },
                    ],
                },
                {
                    kind: 'integrations',
                    id: 'integrations',
                    heading: tx('Your app stack, connected', 'כל הכלים שלכם, מחוברים'),
                    intro: tx('Ask for it by name; Kindling wires the keys, the webhooks and the permissions.', 'מבקשים בשם; Kindling מחברת את המפתחות, ה-webhooks וההרשאות.'),
                    items: [
                        { name: 'Stripe', category: tx('Payments', 'תשלומים') },
                        { name: 'Supabase', category: tx('Database', 'מסד נתונים') },
                        { name: 'Slack', category: tx('Messaging', 'הודעות') },
                        { name: 'GitHub', category: tx('Code', 'קוד') },
                        { name: 'Google Sheets', category: tx('Data', 'נתונים') },
                        { name: 'Resend', category: tx('Email', 'דוא״ל') },
                        { name: 'Okta', category: tx('Sign-in', 'התחברות') },
                        { name: 'HubSpot', category: tx('CRM', 'CRM') },
                    ],
                },
                {
                    kind: 'quotes',
                    id: 'quotes',
                    heading: tx('What builders say', 'מה הבונים אומרים'),
                    items: [
                        {
                            quote: tx('I described the approval flow our finance team had drawn on a whiteboard. Twenty minutes later they were using it.', 'תיארתי את תהליך האישור שצוות הכספים צייר על הלוח. עשרים דקות אחר כך הם כבר השתמשו בו.'),
                            name: 'Dana Levi',
                            role: tx('Operations manager, Northpeak', 'מנהלת תפעול, Northpeak'),
                        },
                        {
                            quote: tx('Our engineers review the code it writes. Mostly they approve it, which annoys them.', 'המהנדסים שלנו סוקרים את הקוד שהיא כותבת. בדרך כלל הם מאשרים, וזה מעצבן אותם.'),
                            name: 'Felix Brandt',
                            role: tx('CTO, Harbourview', 'CTO, Harbourview'),
                        },
                        {
                            quote: tx('The backlog of “small internal tools” is gone. People build their own now.', 'רשימת „הכלים הפנימיים הקטנים” שחיכו נעלמה. אנשים בונים לעצמם עכשיו.'),
                            name: 'Priya Natarajan',
                            role: tx('Head of IT, Cobalt & Co', 'ראש IT, Cobalt & Co'),
                        },
                    ],
                },
                {
                    kind: 'cta',
                    id: 'start',
                    heading: tx('What will you build first?', 'מה תבנו קודם?'),
                    text: tx('Five free builds a day, no card needed. Your first app can be online before lunch.', 'חמש בניות חינם ביום, בלי כרטיס. האפליקציה הראשונה יכולה לעלות לאוויר לפני הצהריים.'),
                },
            ],
        },
        {
            id: 'templates',
            nav: tx('Templates', 'תבניות'),
            hero: {
                layout: 'page',
                eyebrow: tx('Templates', 'תבניות'),
                title: tx('Start from something that works', 'מתחילים ממשהו שעובד'),
                text: tx('Each template is a full app: data, sign-in and hosting. Remix it, then ask for the changes you need.', 'כל תבנית היא אפליקציה שלמה: נתונים, התחברות ואירוח. משכפלים, ואז מבקשים את השינויים שצריך.'),
                noActions: true,
            },
            sections: [
                {
                    kind: 'bento',
                    id: 'gallery',
                    heading: tx('Popular templates', 'תבניות פופולריות'),
                    tiles: [
                        {
                            id: 'crm',
                            wide: true,
                            icon: 'team',
                            title: tx('Partner CRM', 'CRM לשותפים'),
                            text: tx('Accounts, deals and the next step for each, with a weekly digest in Slack.', 'לקוחות, עסקאות והצעד הבא לכל אחת, עם סיכום שבועי ב-Slack.'),
                            picture: {
                                kind: 'table',
                                title: 'deals',
                                query: "select account, stage, value from deals where owner = 'me';",
                                columns: ['account', 'stage', 'value'],
                                rows: [
                                    ['Brightline', 'Proposal', '$48,000'],
                                    ['Saltmarsh', 'Negotiation', '$22,500'],
                                    ['Cobalt & Co', 'Discovery', '$9,000'],
                                ],
                            },
                        },
                        {
                            id: 'booking',
                            icon: 'calendar',
                            title: tx('Demo booking', 'הזמנת דמו'),
                            text: tx('A public booking page that routes each lead to the right rep.', 'דף הזמנה ציבורי שמנתב כל ליד לנציג הנכון.'),
                            picture: {
                                kind: 'calendar',
                                title: 'Product demo · 45 min',
                                days: [tx('Thu', 'ה׳'), tx('Fri', 'ו׳')],
                                slots: [
                                    ['10:00', '13:30', '15:00'],
                                    ['09:00', '11:00'],
                                ],
                            },
                        },
                        {
                            id: 'tracker',
                            icon: 'bug',
                            title: tx('Issue tracker', 'מעקב משימות'),
                            text: tx('A board for a small team, with statuses and owners.', 'לוח לצוות קטן, עם סטטוסים ואחראים.'),
                            picture: {
                                kind: 'issues',
                                title: 'Office move',
                                rows: [
                                    { id: 'OM-12', title: tx('Book the movers', 'להזמין מובילים'), status: 'done' },
                                    { id: 'OM-15', title: tx('New desks for floor 3', 'שולחנות חדשים לקומה 3'), status: 'doing' },
                                    { id: 'OM-18', title: tx('Update the Wi-Fi signs', 'לעדכן את שלטי ה-Wi-Fi'), status: 'todo' },
                                ],
                            },
                        },
                        {
                            id: 'helpdesk',
                            wide: true,
                            icon: 'email',
                            title: tx('Helpdesk inbox', 'תיבת תמיכה'),
                            text: tx('Shared replies with an agent that drafts the answer and tags the ticket.', 'מענה משותף עם סוכן שמנסח את התשובה ומתייג את הפנייה.'),
                            picture: {
                                kind: 'inbox',
                                title: 'support@ · replies',
                                rows: [
                                    { to: 'lena@fernway.io', subject: tx('Re: Can’t export my invoices', 'Re: לא מצליחה לייצא חשבוניות'), state: 'opened' },
                                    { to: 'sam@quarry.dev', subject: tx('Re: Change of billing address', 'Re: שינוי כתובת לחיוב'), state: 'delivered' },
                                    { to: 'ops@oddfellow.co', subject: tx('Re: SSO for the whole team', 'Re: SSO לכל הצוות'), state: 'queued' },
                                ],
                            },
                        },
                        {
                            id: 'analytics',
                            wide: true,
                            icon: 'insights',
                            title: tx('Revenue dashboard', 'לוח הכנסות'),
                            text: tx('MRR, churn and new customers from Stripe, refreshed every hour.', 'MRR, נטישה ולקוחות חדשים מ-Stripe, מתעדכנים כל שעה.'),
                            picture: {
                                kind: 'dashboard',
                                title: 'Revenue · 2026',
                                figures: [
                                    { label: tx('MRR', 'MRR'), value: '$84.2k' },
                                    { label: tx('Net churn', 'נטישה נטו'), value: '1.9%' },
                                    { label: tx('New this month', 'חדשים החודש'), value: '126' },
                                ],
                                series: [52, 55, 57, 60, 61, 65, 68, 70, 74, 77, 80, 84],
                            },
                        },
                        {
                            id: 'deploys',
                            icon: 'rocket',
                            title: tx('Release checklist', 'רשימת שחרור'),
                            text: tx('Each step of a release with who signed it off.', 'כל שלב בשחרור, ומי אישר אותו.'),
                            picture: {
                                kind: 'pipeline',
                                title: 'release 3.4',
                                steps: [
                                    { name: tx('Build', 'בנייה'), seconds: 48, state: 'passed' },
                                    { name: tx('Tests', 'בדיקות'), seconds: 112, state: 'passed' },
                                    { name: tx('QA sign-off', 'אישור QA'), seconds: 0, state: 'running' },
                                    { name: tx('Deploy', 'פריסה'), seconds: 0, state: 'queued' },
                                ],
                            },
                        },
                    ],
                },
                {
                    kind: 'cta',
                    id: 'start',
                    heading: tx('Don’t see yours?', 'לא מצאתם את שלכם?'),
                    text: tx('Describe it instead. Most apps start as one sentence.', 'תארו אותו במקום. רוב האפליקציות מתחילות במשפט אחד.'),
                },
            ],
        },
        {
            id: 'pricing',
            nav: tx('Pricing', 'מחירים'),
            hero: {
                layout: 'page',
                eyebrow: tx('Pricing', 'מחירים'),
                title: tx('Pay for what you build,', 'משלמים על מה שבונים,'),
                accent: tx('not for who uses it.', 'לא על מי שמשתמש.'),
                text: tx('Each plan comes with credits for building every month. The people using your apps are free.', 'כל תוכנית כוללת קרדיטים לבנייה בכל חודש. מי שמשתמש באפליקציות שלכם — בחינם.'),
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
                            description: tx('To try an idea.', 'לנסות רעיון.'),
                            features: [tx('5 credits a day', '5 קרדיטים ביום'), tx('Public apps', 'אפליקציות ציבוריות'), tx('Kindling subdomain', 'תת-דומיין של Kindling')],
                            action: tx('Start building', 'מתחילים לבנות'),
                        },
                        {
                            id: 'pro',
                            name: tx('Pro', 'Pro'),
                            monthly: 25,
                            yearly: 21,
                            description: tx('For one builder shipping real apps.', 'לבונה אחד שמשחרר אפליקציות אמיתיות.'),
                            features: [tx('100 credits a month', '100 קרדיטים בחודש'), tx('Private apps', 'אפליקציות פרטיות'), tx('Custom domains', 'דומיינים משלכם'), tx('Code export to GitHub', 'ייצוא קוד ל-GitHub')],
                            recommended: true,
                            action: tx('Get Pro', 'משדרגים ל-Pro'),
                        },
                        {
                            id: 'business',
                            name: tx('Business', 'עסקי'),
                            monthly: 50,
                            yearly: 42,
                            description: tx('For a team building together.', 'לצוות שבונה יחד.'),
                            features: [tx('250 credits a month, shared', '250 קרדיטים בחודש, משותפים'), tx('SSO sign-in for your apps', 'התחברות SSO לאפליקציות'), tx('Roles and workspaces', 'תפקידים וסביבות עבודה'), tx('Scheduled agents', 'סוכנים מתוזמנים')],
                            action: tx('Get Business', 'משדרגים לעסקי'),
                        },
                        {
                            id: 'enterprise',
                            name: tx('Enterprise', 'ארגוני'),
                            monthly: null,
                            description: tx('For company-wide building, with controls.', 'לבנייה בכל הארגון, עם בקרה.'),
                            features: [tx('Credits to your volume', 'קרדיטים לפי ההיקף'), tx('Data residency', 'מיקום נתונים לבחירתכם'), tx('Audit log and SCIM', 'יומן ביקורת ו-SCIM'), tx('A dedicated success team', 'צוות הצלחה ייעודי')],
                            action: tx('Talk to sales', 'מדברים עם מכירות'),
                        },
                    ],
                    note: tx('Prices in US dollars per builder. One credit is about one change to an app. Unused credits roll over for a month.', 'המחירים בדולרים לבונה. קרדיט אחד הוא בערך שינוי אחד באפליקציה. קרדיטים שלא נוצלו עוברים לחודש הבא.'),
                },
                {
                    kind: 'compare',
                    id: 'compare',
                    heading: tx('Compare the plans', 'השוואת התוכניות'),
                    columns: [tx('Free', 'חינם'), tx('Pro', 'Pro'), tx('Business', 'עסקי'), tx('Enterprise', 'ארגוני')],
                    groups: [
                        {
                            title: tx('Building', 'בנייה'),
                            rows: [
                                { feature: tx('Credits', 'קרדיטים'), values: [tx('5 a day', '5 ביום'), tx('100 a month', '100 בחודש'), tx('250 a month', '250 בחודש'), tx('Custom', 'מותאם')] },
                                { feature: tx('Private apps', 'אפליקציות פרטיות'), values: [false, true, true, true] },
                                { feature: tx('Code export to GitHub', 'ייצוא קוד ל-GitHub'), values: [false, true, true, true] },
                                { feature: tx('Scheduled agents', 'סוכנים מתוזמנים'), values: [false, false, true, true] },
                            ],
                        },
                        {
                            title: tx('Running', 'הפעלה'),
                            rows: [
                                { feature: tx('Hosting and database', 'אירוח ומסד נתונים'), values: [true, true, true, true] },
                                { feature: tx('Custom domains', 'דומיינים משלכם'), values: [false, true, true, true] },
                                { feature: tx('SSO for your apps', 'SSO לאפליקציות'), values: [false, false, true, true] },
                                { feature: tx('Data residency', 'מיקום נתונים לבחירתכם'), values: [false, false, false, true] },
                            ],
                        },
                    ],
                },
                {
                    kind: 'faq',
                    id: 'faq',
                    heading: tx('Questions', 'שאלות'),
                    items: [
                        { id: 'credit', q: tx('What is a credit?', 'מה זה קרדיט?'), a: tx('One message that changes your app. A big change may take two; asking a question about your app is free.', 'הודעה אחת שמשנה את האפליקציה. שינוי גדול עשוי לקחת שניים; שאלה על האפליקציה היא בחינם.') },
                        { id: 'users', q: tx('Do I pay for the people who use my apps?', 'אני משלם על האנשים שמשתמשים באפליקציות?'), a: tx('No. Builders pay; users are free, up to fair-use hosting limits.', 'לא. הבונים משלמים; המשתמשים בחינם, עד גבולות שימוש הוגן באירוח.') },
                        { id: 'own', q: tx('Do I own the code?', 'הקוד שייך לי?'), a: tx('Yes. Export it to GitHub at any time and run it anywhere: it’s a normal React and Postgres app.', 'כן. מייצאים ל-GitHub בכל רגע ומריצים בכל מקום: זו אפליקציית React ו-Postgres רגילה.') },
                    ],
                },
            ],
        },
    ],
};
