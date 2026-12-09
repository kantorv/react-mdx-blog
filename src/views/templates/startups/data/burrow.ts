import type { Startup } from '../startupTypes';
import { tx } from './text';

/**
 * Burrow, open-source product analytics, session replay, feature flags and an
 * AI that answers questions about your users — after PostHog: the site as a
 * playful desktop where every page opens in a window, a headline whose last
 * words sit under a marker, a sign-up hero with ticks (free tier, no card)
 * beside an AI chat demo, tabs that swap the product's views, a jokey logo
 * section, numbered "how it helps" steps with the install command, a candid
 * FAQ (cookies included) and a "Shameless CTA". Pages: Home, Pricing (usage
 * sliders with generous free tiers, PostHog's pay-as-you-go plans),
 * Changelog.
 */
export const burrow: Startup = {
    id: 'burrow',
    name: 'Burrow',
    kind: tx('Open-source product analytics, replays and flags', 'אנליטיקת מוצר, הקלטות ודגלים בקוד פתוח'),
    follows: ['PostHog'],
    look: {
        scheme: 'auto',
        heroBand: 'none',
        type: 'sans',
        backdrop: 'wash',
        corners: 'round',
        nav: 'bar',
        buttons: 'primary',
        align: 'center',
        slot: 3,
        accent: 'marker',
        caps: false,
        footer: 'plain',
        frame: 'window',
    },
    primary: tx('Get started – free', 'מתחילים – בחינם'),
    secondary: tx('Install with AI', 'התקנה עם AI'),
    pages: [
        {
            id: '',
            nav: tx('Home', 'בית'),
            hero: {
                layout: 'split',
                announcement: tx('New: Ask Burrow writes your SQL (and admits when it’s guessing)', 'חדש: Ask Burrow כותב לכם SQL (ומודה כשהוא מנחש)'),
                title: tx('Find out why users leave,', 'מגלים למה משתמשים עוזבים,'),
                accent: tx('then fix it before Friday.', 'ומתקנים לפני סוף השבוע.'),
                text: tx(
                    'Burrow is product analytics, session replay, feature flags and an AI that has read every event you ever sent. One snippet, one bill, and a hedgehog who refuses to sell your data.',
                    'Burrow היא אנליטיקת מוצר, הקלטת סשנים, דגלי פיצ׳רים ו-AI שקרא כל אירוע ששלחתם אי פעם. קטע קוד אחד, חשבון אחד, וקיפוד שמסרב למכור את הנתונים שלכם.',
                ),
                proof: [tx('1M events free every month', 'מיליון אירועים בחינם כל חודש'), tx('No credit card', 'בלי כרטיס אשראי'), tx('Open source, self-host if you like', 'קוד פתוח, ואפשר לארח בעצמכם')],
                picture: {
                    kind: 'chat',
                    title: 'Ask Burrow',
                    messages: [
                        { from: 'user', text: tx('Why did churn jump in October?', 'למה הנטישה קפצה באוקטובר?') },
                        { from: 'tool', text: tx('query: cohorts · cancelled_at in 2026-10 → 412 users', 'query: cohorts · cancelled_at in 2026-10 → 412 users') },
                        { from: 'tool', text: tx('replays: 38 sessions with rage clicks on /billing', 'replays: 38 sessions with rage clicks on /billing') },
                        {
                            from: 'agent',
                            text: tx(
                                '61% of October’s cancellations hit the new billing page first, and most clicked “Change plan” six times. The button has been disabled for annual customers since the 2026-10-02 release.',
                                '61% מהביטולים באוקטובר עברו קודם בדף החיוב החדש, ורובם לחצו על „שינוי תוכנית” שש פעמים. הכפתור מושבת ללקוחות שנתיים מאז הגרסה של 2026-10-02.',
                            ),
                        },
                    ],
                },
            },
            sections: [
                {
                    kind: 'featureTabs',
                    id: 'products',
                    heading: tx('One burrow, every tool', 'מחילה אחת, כל הכלים'),
                    intro: tx('They share one copy of your data, so a chart links to the replay that explains it.', 'כולם חולקים עותק אחד של הנתונים, כך שגרף מוביל להקלטה שמסבירה אותו.'),
                    tabs: [
                        {
                            id: 'ask',
                            label: tx('Ask Burrow', 'Ask Burrow'),
                            title: tx('Ask in words, get answers with receipts', 'שואלים במילים, מקבלים תשובות עם הוכחות'),
                            text: tx('Every answer links to the query it ran and the sessions it watched, so you can check its homework.', 'כל תשובה מקשרת לשאילתה שהריצה ולסשנים שצפתה בהם, כך שאפשר לבדוק לה את שיעורי הבית.'),
                            picture: {
                                kind: 'chat',
                                title: 'Ask Burrow',
                                messages: [
                                    { from: 'user', text: tx('Which signup source keeps users past week 4?', 'איזה מקור הרשמה מחזיק משתמשים אחרי השבוע הרביעי?') },
                                    { from: 'tool', text: tx('retention by $initial_utm_source, 8 weeks', 'retention by $initial_utm_source, 8 weeks') },
                                    { from: 'agent', text: tx('Docs referrals: 47% still active at week 4, twice the paid-ads cohort.', 'הפניות מהתיעוד: 47% עדיין פעילים בשבוע 4, פי שניים מקבוצת המודעות בתשלום.') },
                                ],
                            },
                        },
                        {
                            id: 'analytics',
                            label: tx('Product analytics', 'אנליטיקת מוצר'),
                            title: tx('Funnels, retention and paths, without a data team', 'משפכים, שימור ומסלולים, בלי צוות דאטה'),
                            text: tx('Autocapture gets you started; your own events make it sharp. SQL is there when the buttons aren’t enough.', 'לכידה אוטומטית מתחילה את העבודה; האירועים שלכם מחדדים אותה. ו-SQL זמין כשהכפתורים לא מספיקים.'),
                            picture: {
                                kind: 'dashboard',
                                title: 'Activation · last 30 days',
                                figures: [
                                    { label: tx('Weekly active users', 'משתמשים פעילים בשבוע'), value: '18,402' },
                                    { label: tx('Signup → first project', 'הרשמה ← פרויקט ראשון'), value: '62%' },
                                    { label: tx('Week-4 retention', 'שימור בשבוע 4'), value: '38%' },
                                ],
                                series: [31, 33, 32, 35, 34, 37, 36, 39, 41, 40, 44, 43, 46, 48],
                            },
                        },
                        {
                            id: 'flags',
                            label: tx('Feature flags', 'דגלי פיצ׳רים'),
                            title: tx('Ship to 5%, watch, then ship to everyone', 'משחררים ל-5%, צופים, ואז לכולם'),
                            text: tx('Roll out by percentage, cohort or country, and see the flag’s effect on the same dashboard.', 'פורסים לפי אחוז, קבוצה או מדינה, ורואים את השפעת הדגל באותו לוח.'),
                            picture: {
                                kind: 'flags',
                                title: 'Feature flags · production',
                                flags: [
                                    { key: 'new-billing-page', on: true, rollout: 100 },
                                    { key: 'annual-plan-switch', on: true, rollout: 5 },
                                    { key: 'ai-onboarding-tips', on: true, rollout: 30 },
                                    { key: 'dark-mode-v2', on: false, rollout: 0 },
                                ],
                            },
                        },
                        {
                            id: 'replay',
                            label: tx('Session replay', 'הקלטת סשנים'),
                            title: tx('Watch the session, not just the number', 'צופים בסשן, לא רק במספר'),
                            text: tx('Every click, scroll and console error on one timeline, with inputs masked before they leave the browser.', 'כל לחיצה, גלילה ושגיאת קונסול על ציר זמן אחד, והקלט מוסתר עוד לפני שהוא יוצא מהדפדפן.'),
                            picture: {
                                kind: 'traces',
                                title: 'Session 4c1e… · 3m 12s',
                                spans: [
                                    { name: 'pageview /pricing', start: 0, length: 900, depth: 0 },
                                    { name: 'click "Annual"', start: 120, length: 30, depth: 1 },
                                    { name: 'pageview /billing', start: 220, length: 680, depth: 0 },
                                    { name: 'click "Change plan"', start: 300, length: 40, depth: 1 },
                                    { name: 'rage click × 6', start: 360, length: 220, depth: 1, error: true },
                                    { name: 'console: 403 /api/plan', start: 380, length: 20, depth: 2, error: true },
                                    { name: 'click "Cancel subscription"', start: 820, length: 40, depth: 1 },
                                ],
                            },
                        },
                    ],
                },
                {
                    kind: 'logos',
                    id: 'logos',
                    heading: tx('Logos of companies that use Burrow (we asked nicely)', 'לוגואים של חברות שמשתמשות ב-Burrow (ביקשנו יפה)'),
                    intro: tx('Our designer wanted them in full colour. Our other designer wanted them “sleek”. You get grey.', 'המעצב שלנו רצה אותם בצבע מלא. המעצבת השנייה רצתה אותם „מינימליסטיים”. קיבלתם אפור.'),
                    names: ['Pebblepost', 'Fernway', 'Quokka Pay', 'Mintleaf', 'Oddfellow', 'Sprocketry', 'Hollow Oak', 'Tinybird Labs'],
                },
                {
                    kind: 'steps',
                    id: 'how',
                    heading: tx('How Burrow helps you build better products', 'איך Burrow עוזר לבנות מוצרים טובים יותר'),
                    items: [
                        {
                            title: tx('Install it (or let your agent do it)', 'מתקינים (או נותנים לסוכן להתקין)'),
                            text: tx('The wizard finds your framework, adds the snippet and opens a pull request. It takes about as long as reading this.', 'האשף מזהה את הפריימוורק, מוסיף את הקוד ופותח pull request. זה לוקח בערך כמו לקרוא את זה.'),
                            code: 'npx -y @burrow/wizard@latest',
                        },
                        {
                            title: tx('Watch events roll in', 'רואים את האירועים נכנסים'),
                            text: tx('Pageviews, clicks and sessions show up live. Name the ones that matter, like “project created”.', 'צפיות, לחיצות וסשנים מופיעים בזמן אמת. נותנים שם לאלה שחשובים, כמו „נוצר פרויקט”.'),
                            code: "burrow.capture('project_created', { template: 'blank' })",
                        },
                        {
                            title: tx('Ask what’s going on', 'שואלים מה קורה'),
                            text: tx('Ask Burrow builds the funnel, finds the drop-off and hands you the five replays that explain it.', 'Ask Burrow בונה את המשפך, מוצא את נקודת הנטישה ומגיש את חמש ההקלטות שמסבירות אותה.'),
                        },
                        {
                            title: tx('Ship the fix behind a flag', 'משחררים את התיקון מאחורי דגל'),
                            text: tx('Roll it out to a slice of users and watch the same funnel move. If it doesn’t, roll back with one switch.', 'פורסים לחלק מהמשתמשים ורואים את אותו משפך זז. אם לא, מחזירים אחורה במתג אחד.'),
                        },
                    ],
                },
                {
                    kind: 'features',
                    id: 'more',
                    heading: tx('Also in the burrow', 'עוד דברים במחילה'),
                    intro: tx('Things we built because customers kept asking, and one because we wanted it.', 'דברים שבנינו כי לקוחות לא הפסיקו לבקש, ואחד כי אנחנו רצינו.'),
                    items: [
                        { icon: 'insights', title: tx('Web analytics', 'אנליטיקת אתר'), text: tx('Visitors, sources and pages, without a cookie banner.', 'מבקרים, מקורות ודפים, בלי באנר עוגיות.') },
                        { icon: 'tune', title: tx('Experiments', 'ניסויים'), text: tx('A/B tests on top of your flags, with the maths done properly.', 'ניסויי A/B מעל הדגלים שלכם, עם מתמטיקה כמו שצריך.') },
                        { icon: 'bug', title: tx('Error tracking', 'מעקב שגיאות'), text: tx('Exceptions linked to the replay where they happened.', 'חריגות שמקושרות להקלטה שבה הן קרו.') },
                        { icon: 'notifications', title: tx('Surveys', 'סקרים'), text: tx('Ask users one question at the right moment. Not ten.', 'שואלים משתמשים שאלה אחת ברגע הנכון. לא עשר.') },
                        { icon: 'database', title: tx('Data warehouse', 'מחסן נתונים'), text: tx('Join Stripe, your database and your events in one query.', 'מחברים את Stripe, מסד הנתונים והאירועים בשאילתה אחת.') },
                        { icon: 'server', title: tx('Self-host', 'אירוח עצמי'), text: tx('MIT-licensed. Run it on your own boxes if legal says so.', 'ברישיון MIT. מריצים על השרתים שלכם אם המחלקה המשפטית אומרת.') },
                    ],
                },
                {
                    kind: 'quote',
                    id: 'quote',
                    heading: tx('A customer said something nice', 'לקוחה אמרה משהו נחמד'),
                    quote: tx(
                        'We replaced four tools and a spreadsheet with Burrow. The bill went down, and our PMs stopped asking engineers for SQL.',
                        'החלפנו ארבעה כלים וגיליון אחד ב-Burrow. החשבון ירד, ומנהלי המוצר הפסיקו לבקש SQL מהמהנדסים.',
                    ),
                    name: 'Rosa Lindqvist',
                    role: tx('VP Product, Fernway', 'סמנכ״לית מוצר, Fernway'),
                },
                {
                    kind: 'faq',
                    id: 'faq',
                    heading: tx('Questions people actually ask', 'שאלות שאנשים באמת שואלים'),
                    items: [
                        {
                            id: 'cookies',
                            q: tx('Why is there no cookie banner on this site?', 'למה אין באנר עוגיות באתר הזה?'),
                            a: tx(
                                'Because we don’t use third-party cookies. We considered adding a banner anyway, for the nostalgia, and decided you have suffered enough.',
                                'כי אנחנו לא משתמשים בעוגיות צד שלישי. שקלנו להוסיף באנר בכל זאת, מתוך נוסטלגיה, והחלטנו שסבלתם מספיק.',
                            ),
                        },
                        {
                            id: 'free',
                            q: tx('Is the free tier actually free?', 'השכבה החינמית באמת חינמית?'),
                            a: tx('Yes. 1M events, 5,000 recordings and 1M flag requests a month, every month, no card. Most companies never leave it.', 'כן. מיליון אירועים, 5,000 הקלטות ומיליון בקשות דגלים בחודש, כל חודש, בלי כרטיס. רוב החברות אף פעם לא עוזבות אותה.'),
                        },
                        {
                            id: 'data',
                            q: tx('Do you sell my data?', 'אתם מוכרים את הנתונים שלי?'),
                            a: tx('No. Your users’ data is yours. Pick US or EU hosting, or host it yourself.', 'לא. הנתונים של המשתמשים שלכם שייכים לכם. בוחרים אירוח בארה״ב או באיחוד האירופי, או מארחים בעצמכם.'),
                        },
                        {
                            id: 'ai',
                            q: tx('Does Ask Burrow train on my data?', 'Ask Burrow מתאמן על הנתונים שלי?'),
                            a: tx('No. It reads your data to answer you, and forgets it after. Turn it off per project if you prefer.', 'לא. הוא קורא את הנתונים כדי לענות לכם, ושוכח אחר כך. אפשר לכבות אותו לכל פרויקט.'),
                        },
                    ],
                },
                {
                    kind: 'cta',
                    id: 'shameless-cta',
                    heading: tx('Shameless CTA', 'קריאה לפעולה, בלי בושה'),
                    text: tx('You scrolled all the way down. That’s basically a commitment. Sign up, it’s free.', 'גללתם עד הסוף. זה כמעט התחייבות. נרשמים, זה בחינם.'),
                },
            ],
        },
        {
            id: 'pricing',
            nav: tx('Pricing', 'מחירים'),
            hero: {
                layout: 'page',
                eyebrow: tx('Pricing', 'מחירים'),
                title: tx('Free until you’re big.', 'חינם עד שאתם גדולים.'),
                accent: tx('Cheap after that.', 'זול אחרי זה.'),
                text: tx('Every product has a free tier that resets each month. Past it you pay per use, and the price per unit goes down as you grow.', 'לכל מוצר יש שכבה חינמית שמתאפסת כל חודש. מעבר לה משלמים לפי שימוש, והמחיר ליחידה יורד ככל שגדלים.'),
                noActions: true,
            },
            sections: [
                {
                    kind: 'calculator',
                    id: 'estimate',
                    heading: tx('What would I pay?', 'כמה אשלם?'),
                    intro: tx('Drag the sliders. Most teams land on $0, which our finance team is thrilled about.', 'גוררים את המחוונים. רוב הצוותים יוצאים 0$, ומחלקת הכספים שלנו מאושרת.'),
                    base: 0,
                    meters: [
                        { id: 'events', label: tx('Product analytics events', 'אירועי אנליטיקה'), unit: tx('million events', 'מיליון אירועים'), min: 0, max: 50, step: 1, start: 3, included: 1, per: 1, price: 50 },
                        { id: 'recordings', label: tx('Session recordings', 'הקלטות סשנים'), unit: tx('recordings', 'הקלטות'), min: 0, max: 100000, step: 5000, start: 15000, included: 5000, per: 1000, price: 5 },
                        { id: 'flags', label: tx('Feature flag requests', 'בקשות דגלים'), unit: tx('million requests', 'מיליון בקשות'), min: 0, max: 50, step: 1, start: 2, included: 1, per: 1, price: 100 },
                    ],
                },
                {
                    kind: 'pricing',
                    id: 'plans',
                    heading: tx('Plans', 'תוכניות'),
                    plans: [
                        {
                            id: 'free',
                            name: tx('Free', 'חינם'),
                            monthly: 0,
                            description: tx('No card, no trial clock, no catch.', 'בלי כרטיס, בלי שעון ניסיון, בלי קאץ׳.'),
                            features: [tx('Every product, with its free tier', 'כל המוצרים, עם השכבה החינמית שלהם'), tx('One project', 'פרויקט אחד'), tx('1 year of data', 'שנה של נתונים'), tx('Community support', 'תמיכה בקהילה')],
                            action: tx('Get started', 'מתחילים'),
                        },
                        {
                            id: 'usage',
                            name: tx('Pay as you go', 'תשלום לפי שימוש'),
                            monthly: 0,
                            description: tx('Same free tier, then pay only for what you use past it.', 'אותה שכבה חינמית, ואז משלמים רק על מה שמעבר לה.'),
                            features: [tx('Unlimited projects', 'פרויקטים ללא הגבלה'), tx('7 years of data', '7 שנים של נתונים'), tx('Billing caps per product', 'תקרת חיוב לכל מוצר'), tx('Support by email', 'תמיכה במייל')],
                            recommended: true,
                            action: tx('Get started – free', 'מתחילים – בחינם'),
                        },
                        {
                            id: 'enterprise',
                            name: tx('Enterprise', 'ארגוני'),
                            monthly: null,
                            description: tx('For when procurement has a form.', 'לרגע שבו למחלקת הרכש יש טופס.'),
                            features: [tx('SSO, SAML and audit log', 'SSO, SAML ויומן ביקורת'), tx('Volume pricing', 'תמחור לפי היקף'), tx('A dedicated Slack channel', 'ערוץ Slack ייעודי'), tx('Security questionnaires, filled in', 'שאלוני אבטחה, ממולאים')],
                            action: tx('Talk to a human', 'מדברים עם בן אדם'),
                        },
                    ],
                    note: tx('Prices in US dollars. Each product is billed on its own, so you only pay for the ones you use.', 'המחירים בדולרים. כל מוצר מחויב בנפרד, כך שמשלמים רק על אלה שמשתמשים בהם.'),
                },
                {
                    kind: 'faq',
                    id: 'faq',
                    heading: tx('Pricing questions', 'שאלות על המחיר'),
                    items: [
                        { id: 'spike', q: tx('What if a bot sends us a billion events?', 'ומה אם בוט ישלח לנו מיליארד אירועים?'), a: tx('Set a billing cap per product. Past it we stop ingesting, not charging you more.', 'מגדירים תקרת חיוב לכל מוצר. מעבר לה אנחנו מפסיקים לקלוט, לא ממשיכים לחייב.') },
                        { id: 'startup', q: tx('Do you have a startup deal?', 'יש מבצע לסטארטאפים?'), a: tx('$50,000 in credits for a year if you’ve raised less than $5M. Also stickers.', 'קרדיטים בשווי 50,000$ לשנה אם גייסתם פחות מ-5 מיליון דולר. וגם מדבקות.') },
                        { id: 'self-host', q: tx('Is self-hosting free?', 'אירוח עצמי בחינם?'), a: tx('The software is. Your servers, sadly, are still your problem.', 'התוכנה כן. השרתים שלכם, למרבה הצער, עדיין הבעיה שלכם.') },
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
                title: tx('We ship a lot.', 'אנחנו משחררים הרבה.'),
                accent: tx('Here’s the proof.', 'הנה ההוכחה.'),
                text: tx('Everything that went out, newest first. The small stuff too, because someone asked for it.', 'כל מה שיצא, מהחדש לישן. גם הדברים הקטנים, כי מישהו ביקש אותם.'),
                noActions: true,
            },
            sections: [
                {
                    kind: 'changelog',
                    id: 'releases',
                    heading: tx('Releases', 'גרסאות'),
                    entries: [
                        {
                            id: 'ask-sql',
                            date: '2026-11-20',
                            title: tx('Ask Burrow writes SQL', 'Ask Burrow כותב SQL'),
                            tags: [tx('Ask Burrow', 'Ask Burrow'), tx('New', 'חדש')],
                            text: tx('Ask a question it can’t answer with a chart and it writes the query, runs it and shows you both.', 'שואלים שאלה שאי אפשר לענות עליה בגרף, והוא כותב את השאילתה, מריץ ומראה את שתיהן.'),
                            items: [tx('Marks a guess as a guess', 'מסמן ניחוש כניחוש'), tx('Saves the query as an insight in one click', 'שומר את השאילתה כתובנה בלחיצה אחת')],
                        },
                        {
                            id: 'mobile-replay',
                            date: '2026-11-04',
                            title: tx('Session replay for iOS and Android', 'הקלטת סשנים ל-iOS ול-Android'),
                            tags: [tx('Session replay', 'הקלטת סשנים')],
                            text: tx('Native screens, masked by default, on the same timeline as your web sessions.', 'מסכים נייטיב, מוסתרים כברירת מחדל, על אותו ציר זמן של הסשנים מהאתר.'),
                        },
                        {
                            id: 'flag-schedules',
                            date: '2026-10-21',
                            title: tx('Scheduled flag changes', 'שינויי דגלים מתוזמנים'),
                            tags: [tx('Feature flags', 'דגלי פיצ׳רים')],
                            text: tx('Roll out to 50% on Tuesday at 09:00 without setting an alarm.', 'פורסים ל-50% ביום שלישי ב-09:00 בלי לכוון שעון מעורר.'),
                            items: [tx('Fixed: rollout slider jumped by 10 instead of 1', 'תוקן: מחוון הפריסה קפץ ב-10 במקום ב-1')],
                        },
                        {
                            id: 'mcp',
                            date: '2026-10-02',
                            title: tx('The Burrow MCP server', 'שרת ה-MCP של Burrow'),
                            tags: [tx('Agents', 'סוכנים'), tx('New', 'חדש')],
                            text: tx('Your coding agent can now read your funnels and flags while it works. It still can’t fix your roadmap.', 'סוכן הקוד שלכם יכול עכשיו לקרוא את המשפכים והדגלים תוך כדי עבודה. את מפת הדרכים הוא עדיין לא יתקן.'),
                        },
                    ],
                },
                {
                    kind: 'newsletter',
                    id: 'newsletter',
                    heading: tx('Product for engineers', 'מוצר למהנדסים'),
                    text: tx('Our newsletter about building products: what we learned, what broke, and the occasional hedgehog.', 'הניוזלטר שלנו על בניית מוצרים: מה למדנו, מה נשבר, ומדי פעם קיפוד.'),
                    note: tx('Every other Wednesday. No spam, we promise on the hedgehog.', 'כל יום רביעי שני. בלי ספאם, מבטיחים בשם הקיפוד.'),
                },
            ],
        },
    ],
};
