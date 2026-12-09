import type { Startup } from '../startupTypes';
import { tx } from './text';

/**
 * Keystone, authentication and user management — after Clerk (a light grey
 * page under a floating pill nav, the product's own sign-in card as the
 * hero, a dark band with a bento of its components drawn small — code boxes,
 * sessions, sign-up rules — then the prompt for an agent, a framework grid
 * and the FAQ), with Tailscale's tabs of use cases driving one product
 * panel. Its Pricing is per monthly active user (plans, a slider, the
 * comparison, the FAQ); its Changelog follows Clerk's (a reading column of
 * entries, each with its chips and bullets) with a sign-up under it.
 * Pages: Home, Pricing, Changelog.
 */
export const keystone: Startup = {
    id: 'keystone',
    name: 'Keystone',
    kind: tx('Authentication and user management', 'אימות משתמשים וניהולם'),
    follows: ['Clerk', 'Tailscale'],
    look: {
        scheme: 'auto',
        heroBand: 'none',
        type: 'sans',
        backdrop: 'dots',
        corners: 'round',
        nav: 'pill',
        buttons: 'primary',
        align: 'center',
        slot: 2,
        accent: 'color',
        caps: false,
        footer: 'plain',
        frame: 'none',
    },
    primary: tx('Start building', 'מתחילים לבנות'),
    secondary: tx('Book a demo', 'קובעים הדגמה'),
    pages: [
        {
            id: '',
            nav: tx('Home', 'בית'),
            hero: {
                layout: 'split',
                announcement: tx('New: sign-in for AI agents, with scoped tokens', 'חדש: כניסה לסוכני AI, עם טוקנים מוגבלי הרשאות'),
                title: tx('Everything you need for', 'כל מה שצריך'),
                accent: tx('authentication.', 'לאימות משתמשים.'),
                text: tx(
                    'Drop-in sign-in, multi-factor, organizations and sessions — components you can style, APIs you can trust, and a dashboard for the people behind them.',
                    'כניסה מוכנה, אימות רב-שלבי, ארגונים וסשנים — קומפוננטות שאפשר לעצב, ממשקי API שאפשר לסמוך עליהם, ולוח בקרה לאנשים שמאחוריהם.',
                ),
                picture: { kind: 'signin', title: tx('Sign in to Acme', 'כניסה ל-Acme'), providers: ['Google', 'GitHub', 'Apple'] },
                proof: [tx('Free up to 10,000 monthly users', 'חינם עד 10,000 משתמשים בחודש'), tx('SOC 2 Type II · HIPAA', 'SOC 2 Type II · HIPAA')],
            },
            sections: [
                {
                    kind: 'featureTabs',
                    id: 'use-cases',
                    eyebrow: tx('Product', 'מוצר'),
                    heading: tx('One platform for every way users sign in', 'פלטפורמה אחת לכל דרך שבה משתמשים נכנסים'),
                    tabs: [
                        {
                            id: 'sign-in',
                            label: tx('Sign-in', 'כניסה'),
                            title: tx('Sign-in that is done on day one', 'כניסה שמוכנה כבר ביום הראשון'),
                            text: tx(
                                'Passwords, passkeys, magic links and twenty social providers in one component. Change the theme, the fields and the order from the dashboard, no deploy.',
                                'סיסמאות, מפתחות גישה, קישורי קסם ועשרים ספקים חברתיים בקומפוננטה אחת. משנים ערכת נושא, שדות וסדר מלוח הבקרה, בלי פריסה.',
                            ),
                            picture: { kind: 'signin', title: tx('Create your account', 'יצירת חשבון'), providers: ['Google', 'Microsoft'] },
                        },
                        {
                            id: 'mfa',
                            label: tx('Multi-factor', 'אימות רב-שלבי'),
                            title: tx('A second factor without a second project', 'גורם שני בלי פרויקט שני'),
                            text: tx(
                                'Codes by SMS or an authenticator app, passkeys and backup codes. Require them for everyone, for admins, or only on a new device.',
                                'קודים ב-SMS או באפליקציית אימות, מפתחות גישה וקודי גיבוי. דורשים אותם מכולם, ממנהלים בלבד, או רק במכשיר חדש.',
                            ),
                            picture: { kind: 'otp', label: tx('Enter the code from your authenticator app', 'הזינו את הקוד מאפליקציית האימות'), code: '482913' },
                        },
                        {
                            id: 'organizations',
                            label: tx('Organizations', 'ארגונים'),
                            title: tx('Teams, roles and invitations, built in', 'צוותים, תפקידים והזמנות, מובנים'),
                            text: tx(
                                'Let customers create workspaces, invite colleagues and assign roles. Your API checks one permission; Keystone keeps the membership.',
                                'מאפשרים ללקוחות ליצור סביבות עבודה, להזמין עמיתים ולהקצות תפקידים. ה-API שלכם בודק הרשאה אחת; Keystone מחזיקה את החברות.',
                            ),
                            picture: {
                                kind: 'table',
                                title: 'org_2fK9 · Northwind',
                                query: "members.list({ org: 'northwind' })",
                                columns: ['email', 'role', 'joined'],
                                rows: [
                                    ['dana@northwind.io', 'admin', '2026-03-02'],
                                    ['omar@northwind.io', 'member', '2026-06-14'],
                                    ['li@northwind.io', 'billing', '2026-09-30'],
                                    ['guest@agency.co', 'viewer', 'invited'],
                                ],
                            },
                        },
                        {
                            id: 'sso',
                            label: tx('Enterprise SSO', 'SSO ארגוני'),
                            title: tx('SAML and SCIM when the big customer asks', 'SAML ו-SCIM כשהלקוח הגדול מבקש'),
                            text: tx(
                                'Connect Okta, Entra ID or Google Workspace per organization. Users are created and removed as their company’s directory changes.',
                                'מחברים Okta,‏ Entra ID או Google Workspace לכל ארגון. משתמשים נוצרים ונמחקים כשהספרייה של החברה שלהם משתנה.',
                            ),
                            picture: {
                                kind: 'flow',
                                nodes: [
                                    { id: 'idp', label: 'Okta', note: tx('The customer’s directory', 'הספרייה של הלקוח') },
                                    { id: 'keystone', label: 'Keystone', note: tx('SAML · SCIM', 'SAML · SCIM'), accent: true },
                                    { id: 'app', label: 'Your app', note: tx('A session and a role', 'סשן ותפקיד') },
                                ],
                            },
                        },
                    ],
                },
                {
                    kind: 'bento',
                    id: 'components',
                    band: 'dark',
                    heading: tx('Components for every screen of the account', 'קומפוננטות לכל מסך בחשבון'),
                    intro: tx('Prebuilt, accessible, and yours to style. Or call the API and draw your own.', 'מוכנות, נגישות ומעוצבות כרצונכם. או קוראים ל-API ומציירים בעצמכם.'),
                    tiles: [
                        {
                            id: 'otp',
                            title: tx('Verification codes', 'קודי אימות'),
                            text: tx('Six boxes that paste, autofill from SMS and announce errors to screen readers.', 'שש תיבות שמקבלות הדבקה, מתמלאות אוטומטית מ-SMS ומודיעות על שגיאות לקוראי מסך.'),
                            picture: { kind: 'otp', label: tx('We sent a code to +1 ••• 0142', 'שלחנו קוד ל-+1 ••• 0142'), code: '730215' },
                        },
                        {
                            id: 'sessions',
                            title: tx('Active sessions', 'סשנים פעילים'),
                            text: tx('Every device a user is signed in on, and a button to sign each one out.', 'כל מכשיר שהמשתמש מחובר בו, וכפתור להוציא כל אחד מהם.'),
                            wide: true,
                            picture: {
                                kind: 'table',
                                title: 'Sessions · ada@example.com',
                                query: "sessions.list({ user: 'user_31xQ' })",
                                columns: ['device', 'city', 'last active'],
                                rows: [
                                    ['MacBook · Safari', 'Lisbon', 'now'],
                                    ['Pixel 9 · Chrome', 'Lisbon', '2 h ago'],
                                    ['iPad · Keystone app', 'Porto', '6 d ago'],
                                ],
                            },
                        },
                        {
                            id: 'rules',
                            title: tx('Sign-up rules', 'כללי הרשמה'),
                            text: tx('Block disposable addresses and bots, allow only your domains, all from switches.', 'חוסמים כתובות חד-פעמיות ובוטים, מאפשרים רק את הדומיינים שלכם — הכול במתגים.'),
                            wide: true,
                            picture: {
                                kind: 'flags',
                                title: 'Restrictions · production',
                                flags: [
                                    { key: 'block_disposable_email', on: true, rollout: 100 },
                                    { key: 'bot_protection', on: true, rollout: 100 },
                                    { key: 'require_passkey_for_admins', on: true, rollout: 40 },
                                    { key: 'allowlist_only', on: false, rollout: 0 },
                                ],
                            },
                        },
                        {
                            id: 'profile',
                            title: tx('User profile', 'פרופיל משתמש'),
                            text: tx('Email, phone, connected accounts and passkeys, edited by the user.', 'דוא״ל, טלפון, חשבונות מקושרים ומפתחות גישה, שהמשתמש עורך בעצמו.'),
                            icon: 'fingerprint',
                        },
                    ],
                },
                {
                    kind: 'agentPrompt',
                    id: 'agents',
                    heading: tx('Agents build faster with Keystone', 'סוכנים בונים מהר יותר עם Keystone'),
                    intro: tx('Hand this to your coding agent. It reads our docs over MCP and wires the rest.', 'מעבירים את זה לסוכן התכנות. הוא קורא את התיעוד שלנו דרך MCP ומחבר את השאר.'),
                    prompt: 'Add Keystone authentication to this Next.js app. Install @keystone/nextjs, wrap the root layout in <KeystoneProvider>, add /sign-in and /sign-up pages with the prebuilt components, protect everything under /dashboard with the middleware, and read the keys from KEYSTONE_PUBLISHABLE_KEY and KEYSTONE_SECRET_KEY.',
                    points: [tx('Sign-in and sign-up pages', 'דפי כניסה והרשמה'), tx('Protected routes', 'נתיבים מוגנים'), tx('The user’s menu in your header', 'תפריט המשתמש בכותרת')],
                },
                {
                    kind: 'integrations',
                    id: 'frameworks',
                    heading: tx('Works with the stack you already have', 'עובדת עם הסטאק שכבר יש לכם'),
                    items: [
                        { name: 'Next.js', category: tx('Web', 'ווב') },
                        { name: 'Remix', category: tx('Web', 'ווב') },
                        { name: 'Astro', category: tx('Web', 'ווב') },
                        { name: 'React', category: tx('Web', 'ווב') },
                        { name: 'Expo', category: tx('Mobile', 'מובייל') },
                        { name: 'iOS', category: tx('Mobile', 'מובייל') },
                        { name: 'Rails', category: tx('Backend', 'צד שרת') },
                        { name: 'Django', category: tx('Backend', 'צד שרת') },
                        { name: 'Laravel', category: tx('Backend', 'צד שרת') },
                        { name: 'Go', category: tx('Backend', 'צד שרת') },
                        { name: 'Supabase', category: tx('Database', 'מסד נתונים') },
                        { name: 'Stripe', category: tx('Billing', 'חיוב') },
                    ],
                },
                {
                    kind: 'stats',
                    id: 'scale',
                    heading: tx('Sign-ins you never have to think about', 'כניסות שלא צריך לחשוב עליהן'),
                    figures: [
                        { id: 'users', value: '120M', label: tx('users managed', 'משתמשים בניהול') },
                        { id: 'apps', value: '48K', label: tx('apps in production', 'אפליקציות בייצור') },
                        { id: 'latency', value: '38 ms', label: tx('median session check', 'בדיקת סשן חציונית') },
                        { id: 'uptime', value: '99.99%', label: tx('uptime, last year', 'זמינות בשנה האחרונה') },
                    ],
                },
                {
                    kind: 'quotes',
                    id: 'quotes',
                    heading: tx('Developers stopped writing auth', 'מפתחים הפסיקו לכתוב אימות'),
                    items: [
                        {
                            quote: tx('We deleted 4,000 lines of session code and shipped organizations the same week.', 'מחקנו 4,000 שורות של קוד סשנים ושחררנו ארגונים באותו שבוע.'),
                            name: 'Felipe Duarte',
                            role: tx('CTO, Quarry', 'CTO, ‏Quarry'),
                        },
                        {
                            quote: tx('Our first enterprise deal needed SAML. With Keystone it was a checkbox, not a quarter.', 'העסקה הארגונית הראשונה שלנו דרשה SAML. עם Keystone זו הייתה תיבת סימון, לא רבעון.'),
                            name: 'Naomi Bernstein',
                            role: tx('Founder, Ledgerly', 'מייסדת, Ledgerly'),
                        },
                        {
                            quote: tx('The components look like ours, pass our accessibility audit and never page us at night.', 'הקומפוננטות נראות כמו שלנו, עוברות את בדיקת הנגישות ואף פעם לא מעירות אותנו בלילה.'),
                            name: 'Arjun Mehta',
                            role: tx('Staff engineer, Moxie Health', 'מהנדס בכיר, Moxie Health'),
                        },
                    ],
                },
                {
                    kind: 'faq',
                    id: 'faq',
                    heading: tx('Frequently asked questions', 'שאלות נפוצות'),
                    items: [
                        { id: 'mau', q: tx('What is a monthly active user?', 'מה זה משתמש פעיל חודשי?'), a: tx('A user who signs in or refreshes a session in a calendar month. Users who sign up and never return are free.', 'משתמש שנכנס או מרענן סשן בחודש קלנדרי. מי שנרשם ולא חוזר — חינם.') },
                        { id: 'own', q: tx('Do I own my users’ data?', 'הנתונים של המשתמשים שייכים לי?'), a: tx('Yes. Export every user, including password hashes, at any time, or sync them to your database by webhook.', 'כן. מייצאים כל משתמש, כולל גיבובי סיסמאות, בכל עת, או מסנכרנים אותם למסד הנתונים שלכם ב-webhook.') },
                        { id: 'migrate', q: tx('Can I migrate from my own auth?', 'אפשר לעבור ממערכת אימות שבניתי?'), a: tx('Import users with their bcrypt or argon2 hashes; nobody has to reset a password.', 'מייבאים משתמשים עם גיבובי ה-bcrypt או ה-argon2 שלהם; אף אחד לא צריך לאפס סיסמה.') },
                        { id: 'style', q: tx('Can the components match my design?', 'אפשר להתאים את הקומפוננטות לעיצוב שלי?'), a: tx('Set your colours, fonts and radius once, or pass your own class names to every element.', 'מגדירים פעם אחת צבעים, גופנים ורדיוס פינות, או מעבירים class משלכם לכל רכיב.') },
                    ],
                },
                {
                    kind: 'cta',
                    id: 'start',
                    heading: tx('Ship sign-in today.', 'משחררים כניסה עוד היום.'),
                    text: tx('Free for your first 10,000 monthly active users. No credit card.', 'חינם ל-10,000 המשתמשים הפעילים החודשיים הראשונים. בלי כרטיס אשראי.'),
                },
            ],
        },
        {
            id: 'pricing',
            nav: tx('Pricing', 'מחירים'),
            hero: {
                layout: 'page',
                eyebrow: tx('Pricing', 'מחירים'),
                title: tx('Pay for the users', 'משלמים על המשתמשים'),
                accent: tx('who come back.', 'שחוזרים.'),
                text: tx('Every plan has the components and the API. You pay for monthly active users past the first 10,000.', 'בכל תוכנית יש את הקומפוננטות ואת ה-API. משלמים על משתמשים פעילים חודשיים מעבר ל-10,000 הראשונים.'),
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
                            description: tx('For a new app and its first users.', 'לאפליקציה חדשה ולמשתמשים הראשונים שלה.'),
                            features: [tx('10,000 monthly active users', '10,000 משתמשים פעילים בחודש'), tx('Social and email sign-in', 'כניסה חברתית ובדוא״ל'), tx('Prebuilt components', 'קומפוננטות מוכנות')],
                            action: tx('Start building', 'מתחילים לבנות'),
                        },
                        {
                            id: 'pro',
                            name: tx('Pro', 'Pro'),
                            monthly: 25,
                            yearly: 20,
                            description: tx('For a product in production.', 'למוצר בייצור.'),
                            features: [tx('10,000 users included, then $0.02 each', '10,000 משתמשים כלולים, ואחר כך 0.02$ לכל אחד'), tx('Multi-factor and passkeys', 'אימות רב-שלבי ומפתחות גישה'), tx('Remove our branding', 'הסרת המיתוג שלנו')],
                            recommended: true,
                            action: tx('Get Pro', 'עוברים ל-Pro'),
                        },
                        {
                            id: 'business',
                            name: tx('Business', 'עסקי'),
                            monthly: 99,
                            yearly: 85,
                            description: tx('For B2B apps sold to teams.', 'לאפליקציות B2B שנמכרות לצוותים.'),
                            features: [tx('Everything in Pro', 'כל מה שב-Pro'), tx('Organizations and custom roles', 'ארגונים ותפקידים מותאמים'), tx('3 SAML connections', '3 חיבורי SAML'), tx('Audit log', 'יומן ביקורת')],
                            action: tx('Get Business', 'עוברים לעסקי'),
                        },
                        {
                            id: 'enterprise',
                            name: tx('Enterprise', 'ארגוני'),
                            monthly: null,
                            description: tx('For volume pricing and your own terms.', 'לתמחור לפי נפח ולתנאים משלכם.'),
                            features: [tx('Unlimited SAML and SCIM', 'SAML ו-SCIM ללא הגבלה'), tx('99.99% uptime SLA', 'SLA לזמינות 99.99%'), tx('HIPAA and a BAA', 'HIPAA והסכם BAA'), tx('A named support engineer', 'מהנדס תמיכה צמוד')],
                            action: tx('Book a demo', 'קובעים הדגמה'),
                        },
                    ],
                    note: tx('Prices in US dollars. Yearly prices are per month, billed once a year.', 'המחירים בדולרים. המחירים השנתיים הם לחודש, בחיוב אחד בשנה.'),
                },
                {
                    kind: 'calculator',
                    id: 'estimate',
                    heading: tx('Estimate your bill', 'הערכת החשבון'),
                    intro: tx('On Pro, as your users grow.', 'בתוכנית Pro, ככל שמספר המשתמשים גדל.'),
                    base: 25,
                    meters: [
                        { id: 'mau', label: tx('Monthly active users', 'משתמשים פעילים בחודש'), unit: tx('users', 'משתמשים'), min: 0, max: 200000, step: 1000, start: 25000, included: 10000, per: 1000, price: 20 },
                        { id: 'sms', label: tx('SMS codes sent', 'קודי SMS שנשלחו'), unit: tx('messages', 'הודעות'), min: 0, max: 20000, step: 500, start: 2000, included: 0, per: 100, price: 1 },
                    ],
                },
                {
                    kind: 'compare',
                    id: 'compare',
                    heading: tx('Compare the plans', 'השוואת התוכניות'),
                    columns: [tx('Free', 'חינם'), tx('Pro', 'Pro'), tx('Business', 'עסקי'), tx('Enterprise', 'ארגוני')],
                    groups: [
                        {
                            title: tx('Authentication', 'אימות'),
                            rows: [
                                { feature: tx('Email, password and social sign-in', 'כניסה בדוא״ל, בסיסמה וברשתות חברתיות'), values: [true, true, true, true] },
                                { feature: tx('Passkeys and multi-factor', 'מפתחות גישה ואימות רב-שלבי'), values: [false, true, true, true] },
                                { feature: tx('SAML connections', 'חיבורי SAML'), values: [false, false, tx('3', '3'), tx('Unlimited', 'ללא הגבלה')] },
                            ],
                        },
                        {
                            title: tx('Users and organizations', 'משתמשים וארגונים'),
                            rows: [
                                { feature: tx('Organizations', 'ארגונים'), values: [tx('Up to 5', 'עד 5'), tx('Up to 100', 'עד 100'), tx('Unlimited', 'ללא הגבלה'), tx('Unlimited', 'ללא הגבלה')] },
                                { feature: tx('Custom roles and permissions', 'תפקידים והרשאות מותאמים'), values: [false, false, true, true] },
                                { feature: tx('Audit log', 'יומן ביקורת'), values: [false, false, tx('90 days', '90 יום'), tx('1 year', 'שנה')] },
                            ],
                        },
                    ],
                },
                {
                    kind: 'faq',
                    id: 'faq',
                    heading: tx('Billing questions', 'שאלות על חיוב'),
                    items: [
                        { id: 'first-day', q: tx('Does the first day count?', 'היום הראשון נספר?'), a: tx('No. A user is billed only if they come back more than a day after signing up.', 'לא. משתמש מחויב רק אם חזר יותר מיום אחרי שנרשם.') },
                        { id: 'spike', q: tx('What if a launch brings a spike?', 'מה אם השקה מביאה קפיצה?'), a: tx('Set a monthly cap and we alert you at 80%. We never lock users out for going over.', 'מגדירים תקרה חודשית ואנחנו מתריעים ב-80%. אף פעם לא נועלים משתמשים בגלל חריגה.') },
                        { id: 'startups', q: tx('Is there a startup discount?', 'יש הנחה לסטארט-אפים?'), a: tx('Companies under two years old and $5M raised get Pro free for a year.', 'חברות בנות פחות משנתיים שגייסו פחות מ-5 מיליון דולר מקבלות Pro בחינם לשנה.') },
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
                title: tx('What we shipped', 'מה שחררנו'),
                text: tx('Product updates, SDK releases and fixes, newest first.', 'עדכוני מוצר, גרסאות SDK ותיקונים, מהחדש לישן.'),
                noActions: true,
            },
            sections: [
                {
                    kind: 'changelog',
                    id: 'releases',
                    heading: tx('Releases', 'גרסאות'),
                    entries: [
                        {
                            id: 'agent-tokens',
                            date: '2026-11-20',
                            title: tx('Sign-in for AI agents', 'כניסה לסוכני AI'),
                            tags: [tx('Product', 'מוצר'), tx('Agents', 'סוכנים')],
                            text: tx('Agents can now act for a user with a token scoped to the permissions that user granted, and the user can revoke it from their profile.', 'סוכנים יכולים עכשיו לפעול בשם משתמש עם טוקן שמוגבל להרשאות שהמשתמש נתן, והמשתמש יכול לבטל אותו מהפרופיל שלו.'),
                            items: [tx('Consent screen as a component', 'מסך הסכמה כקומפוננטה'), tx('Agent sessions in the dashboard', 'סשנים של סוכנים בלוח הבקרה')],
                        },
                        {
                            id: 'nextjs-6',
                            date: '2026-11-04',
                            version: '@keystone/nextjs 6.2',
                            title: tx('Next.js SDK 6.2', 'Next.js SDK 6.2'),
                            tags: [tx('SDK', 'SDK')],
                            text: tx('Session checks in middleware are now cached at the edge for the token’s lifetime.', 'בדיקות סשן ב-middleware נשמרות עכשיו במטמון בקצה הרשת למשך חיי הטוקן.'),
                            items: [tx('Fixed: a redirect loop on sign-out in the App Router', 'תוקן: לולאת הפניה ביציאה ב-App Router')],
                        },
                        {
                            id: 'passkeys-default',
                            date: '2026-10-15',
                            title: tx('Passkeys on by default', 'מפתחות גישה מופעלים כברירת מחדל'),
                            tags: [tx('Product', 'מוצר'), tx('Security', 'אבטחה')],
                            text: tx('New applications offer a passkey right after the first sign-in. Existing ones can turn it on in one switch.', 'אפליקציות חדשות מציעות מפתח גישה מיד אחרי הכניסה הראשונה. קיימות יכולות להפעיל זאת במתג אחד.'),
                        },
                        {
                            id: 'scim-groups',
                            date: '2026-09-23',
                            title: tx('SCIM groups map to roles', 'קבוצות SCIM ממופות לתפקידים'),
                            tags: [tx('Enterprise', 'ארגוני')],
                            text: tx('A group in the customer’s directory can now grant a role in their organization.', 'קבוצה בספרייה של הלקוח יכולה עכשיו להעניק תפקיד בארגון שלו.'),
                            items: [tx('Okta, Entra ID and JumpCloud tested', 'נבדק עם Okta,‏ Entra ID ו-JumpCloud'), tx('Changes show in the audit log', 'השינויים מופיעים ביומן הביקורת')],
                        },
                        {
                            id: 'expo-3',
                            date: '2026-09-02',
                            version: '@keystone/expo 3.0',
                            title: tx('Expo SDK 3.0', 'Expo SDK 3.0'),
                            tags: [tx('SDK', 'SDK'), tx('Mobile', 'מובייל')],
                            text: tx('Native sign-in with Apple and Google, and biometric unlock for returning users.', 'כניסה מקורית עם Apple ו-Google, ופתיחה ביומטרית למשתמשים חוזרים.'),
                        },
                    ],
                },
                {
                    kind: 'newsletter',
                    id: 'subscribe',
                    heading: tx('Get the changelog by email', 'יומן השינויים במייל'),
                    text: tx('A short digest every other Friday: what shipped and what to upgrade.', 'סיכום קצר כל יום שישי שני: מה יצא ומה כדאי לשדרג.'),
                    note: tx('No marketing, ever. Unsubscribe in one click.', 'בלי שיווק, אף פעם. ביטול בלחיצה אחת.'),
                },
            ],
        },
    ],
};
