import type { Startup } from '../startupTypes';
import { tx } from './text';

/**
 * Lumen, an email API for developers — after Resend (a black page in a
 * serif display with a beam of light, the call in four languages' tabs, the
 * product beside its words, a nine-cell deliverability grid, one centred
 * testimonial and a closing "available today"), with Stripe's row of big
 * figures. Its Pricing follows Resend's (a volume slider over the plans, a
 * grouped comparison, the FAQ) and its About Resend's too (the story, values
 * written as emails with a sender and a date, the team, the backers, open
 * roles). Pages: Home, Pricing, About.
 */
export const lumen: Startup = {
    id: 'lumen',
    name: 'Lumen',
    kind: tx('The email API for developers', 'ה-API לדוא״ל למפתחים'),
    follows: ['Resend', 'Stripe'],
    look: {
        scheme: 'dark',
        heroBand: 'none',
        type: 'serif',
        backdrop: 'beams',
        corners: 'soft',
        nav: 'bar',
        buttons: 'ink',
        align: 'center',
        slot: 5,
        accent: 'italic',
        caps: false,
        footer: 'plain',
        frame: 'none',
    },
    primary: tx('Get started', 'מתחילים'),
    secondary: tx('Documentation', 'תיעוד'),
    pages: [
        {
            id: '',
            nav: tx('Home', 'בית'),
            hero: {
                layout: 'minimal',
                announcement: tx('Broadcasts are here: newsletters from the same API', 'Broadcasts כבר כאן: ניוזלטרים מאותו API'),
                eyebrow: tx('Transactional and marketing email', 'דוא״ל טרנזקציוני ושיווקי'),
                title: tx('Email for', 'דוא״ל'),
                accent: tx('developers.', 'למפתחים.'),
                text: tx(
                    'The best way to reach humans instead of spam folders. Send receipts, sign-in links and newsletters from one API, and see every message land.',
                    'הדרך הטובה ביותר להגיע לבני אדם ולא לתיקיית הספאם. שולחים קבלות, קישורי כניסה וניוזלטרים מ-API אחד, ורואים כל הודעה מגיעה ליעדה.',
                ),
                proof: [tx('3,000 emails a month free', '3,000 מיילים בחודש בחינם'), tx('SOC 2 Type II', 'SOC 2 Type II')],
            },
            sections: [
                {
                    kind: 'logos',
                    id: 'trusted',
                    heading: tx('Companies of all sizes send with Lumen', 'חברות בכל גודל שולחות עם Lumen'),
                    names: ['Ferngrove', 'Cobalt Pay', 'Ledgerly', 'Outpost', 'Mintwise', 'Harbor & Co'],
                },
                {
                    kind: 'code',
                    id: 'integrate',
                    eyebrow: tx('Integrate', 'שילוב'),
                    heading: tx('A simple, elegant interface', 'ממשק פשוט ואלגנטי'),
                    intro: tx('Start sending in minutes: one call, in the language you already write.', 'מתחילים לשלוח בתוך דקות: קריאה אחת, בשפה שכבר כותבים בה.'),
                    tabs: [
                        {
                            id: 'node',
                            label: 'Node.js',
                            language: 'ts',
                            code: [
                                "import { Lumen } from 'lumen';",
                                '',
                                'const lumen = new Lumen(process.env.LUMEN_API_KEY);',
                                '',
                                'await lumen.emails.send({',
                                "  from: 'Acme <orders@acme.dev>',",
                                "  to: ['ada@example.com'],",
                                "  subject: 'Your order has shipped',",
                                "  html: '<p>It’s on its way. Track it <a href=\"https://acme.dev/t/8812\">here</a>.</p>',",
                                '});',
                            ].join('\n'),
                        },
                        {
                            id: 'python',
                            label: 'Python',
                            language: 'python',
                            code: [
                                'import os',
                                'import lumen',
                                '',
                                'lumen.api_key = os.environ["LUMEN_API_KEY"]',
                                '',
                                'lumen.Emails.send({',
                                '    "from": "Acme <orders@acme.dev>",',
                                '    "to": ["ada@example.com"],',
                                '    "subject": "Your order has shipped",',
                                '    "html": "<p>It’s on its way.</p>",',
                                '})',
                            ].join('\n'),
                        },
                        {
                            id: 'go',
                            label: 'Go',
                            language: 'go',
                            code: [
                                'client := lumen.NewClient(os.Getenv("LUMEN_API_KEY"))',
                                '',
                                'sent, err := client.Emails.Send(ctx, &lumen.SendRequest{',
                                '    From:    "Acme <orders@acme.dev>",',
                                '    To:      []string{"ada@example.com"},',
                                '    Subject: "Your order has shipped",',
                                '    Html:    "<p>It’s on its way.</p>",',
                                '})',
                            ].join('\n'),
                        },
                        {
                            id: 'curl',
                            label: 'cURL',
                            language: 'bash',
                            code: [
                                'curl -X POST https://api.lumen.dev/emails \\',
                                '  -H "Authorization: Bearer $LUMEN_API_KEY" \\',
                                '  -H "Content-Type: application/json" \\',
                                '  -d \'{"from":"Acme <orders@acme.dev>","to":["ada@example.com"],"subject":"Your order has shipped","html":"<p>It’s on its way.</p>"}\'',
                            ].join('\n'),
                        },
                    ],
                },
                {
                    kind: 'featureRows',
                    id: 'experience',
                    heading: tx('First-class developer experience', 'חוויית מפתח ממדרגה ראשונה'),
                    intro: tx('We are a team of engineers who love building tools for other engineers.', 'אנחנו צוות של מהנדסים שאוהבים לבנות כלים למהנדסים אחרים.'),
                    items: [
                        {
                            id: 'logs',
                            title: tx('Every email, accounted for', 'כל מייל, עם דין וחשבון'),
                            text: tx(
                                'A log of each message with its state, the headers it went out with and the answer the inbox gave back. Search by address, subject or id.',
                                'יומן של כל הודעה עם המצב שלה, הכותרות שאיתן יצאה והתשובה שתיבת הדואר החזירה. מחפשים לפי כתובת, נושא או מזהה.',
                            ),
                            points: [tx('Webhooks for every event', 'Webhooks לכל אירוע'), tx('Test mode that never reaches a real inbox', 'מצב בדיקה שלא מגיע לאף תיבה אמיתית')],
                            picture: {
                                kind: 'inbox',
                                title: 'Emails · last hour',
                                rows: [
                                    { to: 'ada@example.com', subject: tx('Your order has shipped', 'ההזמנה שלך נשלחה'), state: 'opened' },
                                    { to: 'li.wei@example.org', subject: tx('Sign in to Acme', 'כניסה ל-Acme'), state: 'delivered' },
                                    { to: 'noreply@old-domain.test', subject: tx('Your invoice for November', 'החשבונית שלך לנובמבר'), state: 'bounced' },
                                    { to: 'sam@example.net', subject: tx('Reset your password', 'איפוס הסיסמה'), state: 'queued' },
                                ],
                            },
                        },
                        {
                            id: 'broadcasts',
                            title: tx('Newsletters from the same API', 'ניוזלטרים מאותו API'),
                            text: tx(
                                'Write a broadcast in the editor, pick an audience and send. Opens, clicks and unsubscribes come back to the same dashboard as your receipts.',
                                'כותבים הודעת תפוצה בעורך, בוחרים קהל ושולחים. פתיחות, הקלקות והסרות חוזרות לאותו לוח שבו נמצאות הקבלות.',
                            ),
                            picture: {
                                kind: 'dashboard',
                                title: 'Broadcast · November product update',
                                figures: [
                                    { label: tx('Subscribers', 'מנויים'), value: '48,210' },
                                    { label: tx('Deliverability', 'שיעור מסירה'), value: '98.6%' },
                                    { label: tx('Opened', 'נפתחו'), value: '41%' },
                                ],
                                series: [12, 30, 52, 61, 58, 49, 40, 33, 28, 24, 21, 19, 18, 17],
                            },
                        },
                        {
                            id: 'react',
                            title: tx('Develop emails using React', 'מפתחים מיילים ב-React'),
                            text: tx(
                                'Build templates as components with props and types, preview them in the browser, and send the rendered HTML with one call.',
                                'בונים תבניות כקומפוננטות עם props וטיפוסים, מציגים אותן בדפדפן ושולחים את ה-HTML המוכן בקריאה אחת.',
                            ),
                            picture: {
                                kind: 'code',
                                title: 'emails/OrderShipped.tsx',
                                language: 'tsx',
                                code: [
                                    "import { Button, Html, Text } from '@lumen/email';",
                                    '',
                                    'export const OrderShipped = ({ name, url }: Props) => (',
                                    '  <Html lang="en">',
                                    '    <Text>Hi {name}, your order is on its way.</Text>',
                                    '    <Button href={url}>Track your parcel</Button>',
                                    '  </Html>',
                                    ');',
                                ].join('\n'),
                            },
                        },
                    ],
                },
                {
                    kind: 'features',
                    id: 'deliverability',
                    heading: tx('Reach humans, not spam folders', 'מגיעים לבני אדם, לא לתיקיית הספאם'),
                    intro: tx('Deliverability is the product. Everything below is on for every account.', 'שיעור המסירה הוא המוצר. כל מה שלמטה פועל בכל חשבון.'),
                    items: [
                        { icon: 'key', title: tx('DKIM, SPF and DMARC', 'DKIM,‏ SPF ו-DMARC'), text: tx('Your domain verified in three DNS records, checked every hour.', 'הדומיין שלכם מאומת בשלוש רשומות DNS, ונבדק כל שעה.') },
                        { icon: 'server', title: tx('Dedicated IPs', 'כתובות IP ייעודיות'), text: tx('Your own sending reputation, warmed up for you over four weeks.', 'מוניטין שליחה משלכם, שאנחנו מחממים בשבילכם במשך ארבעה שבועות.') },
                        { icon: 'shield', title: tx('Suppression lists', 'רשימות חסימה'), text: tx('Bounces and complaints stop future sends to that address automatically.', 'החזרות ותלונות עוצרות שליחה עתידית לכתובת הזו באופן אוטומטי.') },
                        { icon: 'globe', title: tx('Regional sending', 'שליחה לפי אזור'), text: tx('Send from the US, Frankfurt or Tokyo, close to whoever reads it.', 'שולחים מארה״ב, מפרנקפורט או מטוקיו, קרוב למי שקורא.') },
                        { icon: 'insights', title: tx('Inbox placement', 'מיקום בתיבה'), text: tx('See which providers put you in the inbox, and which in promotions.', 'רואים אילו ספקים שמים אתכם בתיבה הראשית ואילו בקידומי מכירות.') },
                        { icon: 'notifications', title: tx('Blocklist alerts', 'התראות על רשימות שחורות'), text: tx('Know within minutes if your domain or IP shows up on a blocklist.', 'יודעים תוך דקות אם הדומיין או ה-IP שלכם הופיעו ברשימה שחורה.') },
                        { icon: 'speed', title: tx('Fast delivery', 'מסירה מהירה'), text: tx('A median of 1.8 seconds from API call to the recipient’s server.', 'חציון של 1.8 שניות מהקריאה ל-API ועד שרת הנמען.') },
                        { icon: 'replay', title: tx('Automatic retries', 'ניסיונות חוזרים אוטומטיים'), text: tx('Soft bounces are retried with backoff for up to 72 hours.', 'החזרות רכות נשלחות שוב בהשהיה עולה, עד 72 שעות.') },
                        { icon: 'policy', title: tx('One-click unsubscribe', 'הסרה בלחיצה אחת'), text: tx('The headers Gmail and Yahoo now require, added to every broadcast.', 'הכותרות ש-Gmail ו-Yahoo דורשות היום, בכל הודעת תפוצה.') },
                    ],
                },
                {
                    kind: 'quote',
                    id: 'testimonial',
                    heading: tx('What developers say', 'מה מפתחים אומרים'),
                    quote: tx(
                        'We moved forty templates and two million emails a month in an afternoon. The React components alone deleted a folder of HTML we were all afraid of.',
                        'העברנו ארבעים תבניות ושני מיליון מיילים בחודש בצהריים אחד. הקומפוננטות של React לבדן מחקו תיקייה של HTML שכולנו פחדנו ממנה.',
                    ),
                    name: 'Marta Lindqvist',
                    role: tx('Engineering lead, Cobalt Pay', 'ראש צוות הנדסה, Cobalt Pay'),
                },
                {
                    kind: 'stats',
                    id: 'numbers',
                    heading: tx('The backbone of your product’s email', 'עמוד השדרה של הדוא״ל במוצר שלכם'),
                    figures: [
                        { id: 'sent', value: '2.4B', label: tx('emails sent last month', 'מיילים שנשלחו בחודש שעבר') },
                        { id: 'teams', value: '310K', label: tx('developers sending', 'מפתחים ששולחים') },
                        { id: 'delivery', value: '98.6%', label: tx('average deliverability', 'שיעור מסירה ממוצע') },
                        { id: 'uptime', value: '99.99%', label: tx('API uptime, last year', 'זמינות ה-API בשנה האחרונה') },
                    ],
                },
                {
                    kind: 'cta',
                    id: 'start',
                    heading: tx('Email reimagined. Available today.', 'הדוא״ל, מחדש. זמין כבר היום.'),
                    text: tx('Verify a domain, copy a key and send your first email before your coffee cools.', 'מאמתים דומיין, מעתיקים מפתח ושולחים את המייל הראשון לפני שהקפה מתקרר.'),
                },
            ],
        },
        {
            id: 'pricing',
            nav: tx('Pricing', 'מחירים'),
            hero: {
                layout: 'page',
                eyebrow: tx('Pricing', 'מחירים'),
                title: tx('Pricing that grows', 'תמחור שגדל'),
                accent: tx('with your list.', 'יחד עם הרשימה שלכם.'),
                text: tx('Start with 3,000 emails a month for free. Pay for volume, never for seats.', 'מתחילים עם 3,000 מיילים בחודש בחינם. משלמים על הנפח, אף פעם לא על משתמשים.'),
                noActions: true,
            },
            sections: [
                {
                    kind: 'calculator',
                    id: 'volume',
                    heading: tx('How many emails do you send?', 'כמה מיילים אתם שולחים?'),
                    intro: tx('On Pro: 50,000 emails a month included, then by the thousand.', 'בתוכנית Pro: ‏50,000 מיילים בחודש כלולים, ואחר כך לפי אלף.'),
                    base: 20,
                    meters: [
                        { id: 'emails', label: tx('Emails a month', 'מיילים בחודש'), unit: tx('thousand emails', 'אלף מיילים'), min: 0, max: 2500, step: 10, start: 120, included: 50, per: 10, price: 9 },
                        { id: 'contacts', label: tx('Marketing contacts', 'אנשי קשר לשיווק'), unit: tx('thousand contacts', 'אלף אנשי קשר'), min: 0, max: 200, step: 1, start: 8, included: 5, per: 1, price: 4 },
                        { id: 'ips', label: tx('Dedicated IPs', 'כתובות IP ייעודיות'), unit: tx('IP', 'כתובת IP'), min: 0, max: 4, step: 1, start: 0, included: 0, per: 1, price: 30 },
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
                            description: tx('For trying Lumen and for side projects.', 'לניסיון ראשון ולפרויקטים צדדיים.'),
                            features: [tx('3,000 emails a month', '3,000 מיילים בחודש'), tx('100 emails a day', '100 מיילים ביום'), tx('One domain', 'דומיין אחד'), tx('1 day of logs', 'יום אחד של יומנים')],
                            action: tx('Start for free', 'מתחילים בחינם'),
                        },
                        {
                            id: 'pro',
                            name: tx('Pro', 'Pro'),
                            monthly: 20,
                            yearly: 17,
                            description: tx('For a product with real users.', 'למוצר עם משתמשים אמיתיים.'),
                            features: [tx('50,000 emails a month', '50,000 מיילים בחודש'), tx('No daily limit', 'בלי מגבלה יומית'), tx('10 domains', '10 דומיינים'), tx('3 days of logs', '3 ימים של יומנים')],
                            recommended: true,
                            action: tx('Get Pro', 'עוברים ל-Pro'),
                        },
                        {
                            id: 'scale',
                            name: tx('Scale', 'Scale'),
                            monthly: 90,
                            yearly: 75,
                            description: tx('For teams sending at volume.', 'לצוותים ששולחים בנפח גדול.'),
                            features: [tx('100,000 emails a month', '100,000 מיילים בחודש'), tx('1,000 domains', '1,000 דומיינים'), tx('7 days of logs', '7 ימים של יומנים'), tx('Dedicated IP add-on', 'תוסף IP ייעודי')],
                            action: tx('Get Scale', 'עוברים ל-Scale'),
                        },
                        {
                            id: 'enterprise',
                            name: tx('Enterprise', 'ארגוני'),
                            monthly: null,
                            description: tx('For millions of emails and your own terms.', 'למיליוני מיילים ולתנאים משלכם.'),
                            features: [tx('Custom volume', 'נפח לפי הצורך'), tx('Managed dedicated IPs', 'כתובות IP ייעודיות מנוהלות'), tx('Deliverability reviews', 'סקירות של שיעור המסירה'), tx('SSO and a support SLA', 'SSO ו-SLA לתמיכה')],
                            action: tx('Contact sales', 'פונים למכירות'),
                        },
                    ],
                    note: tx('Prices in US dollars. Yearly prices are per month, billed once a year.', 'המחירים בדולרים. המחירים השנתיים הם לחודש, בחיוב אחד בשנה.'),
                },
                {
                    kind: 'compare',
                    id: 'compare',
                    heading: tx('Compare the plans', 'השוואת התוכניות'),
                    columns: [tx('Free', 'חינם'), tx('Pro', 'Pro'), tx('Scale', 'Scale'), tx('Enterprise', 'ארגוני')],
                    groups: [
                        {
                            title: tx('Sending', 'שליחה'),
                            rows: [
                                { feature: tx('Transactional email', 'דוא״ל טרנזקציוני'), values: [true, true, true, true] },
                                { feature: tx('Broadcasts', 'הודעות תפוצה'), values: [true, true, true, true] },
                                { feature: tx('Dedicated IPs', 'כתובות IP ייעודיות'), values: [false, false, tx('Add-on', 'תוסף'), tx('Managed', 'מנוהל')] },
                                { feature: tx('Logs kept', 'שמירת יומנים'), values: [tx('1 day', 'יום'), tx('3 days', '3 ימים'), tx('7 days', '7 ימים'), tx('30 days', '30 יום')] },
                            ],
                        },
                        {
                            title: tx('Team and support', 'צוות ותמיכה'),
                            rows: [
                                { feature: tx('Team members', 'חברי צוות'), values: [tx('1', '1'), tx('Unlimited', 'ללא הגבלה'), tx('Unlimited', 'ללא הגבלה'), tx('Unlimited', 'ללא הגבלה')] },
                                { feature: tx('SSO', 'SSO'), values: [false, false, false, true] },
                                { feature: tx('Support', 'תמיכה'), values: [tx('Community', 'קהילה'), tx('Email', 'דוא״ל'), tx('Priority', 'בעדיפות'), tx('Slack and SLA', 'Slack ו-SLA')] },
                            ],
                        },
                    ],
                },
                {
                    kind: 'faq',
                    id: 'faq',
                    heading: tx('Frequently asked questions', 'שאלות נפוצות'),
                    items: [
                        { id: 'count', q: tx('What counts as an email?', 'מה נחשב מייל?'), a: tx('Each recipient is one email: a message to three addresses counts three times.', 'כל נמען הוא מייל אחד: הודעה לשלוש כתובות נספרת שלוש פעמים.') },
                        { id: 'over', q: tx('What if I go over my plan?', 'מה קורה אם עוברים את התוכנית?'), a: tx('We keep sending and bill the extra by the thousand. On Free we pause until the month turns.', 'ממשיכים לשלוח ומחייבים את התוספת לפי אלף. בתוכנית החינמית עוצרים עד תחילת החודש הבא.') },
                        { id: 'ip', q: tx('Do I need a dedicated IP?', 'צריך כתובת IP ייעודית?'), a: tx('Not below about 100,000 emails a month; a shared pool with a good reputation does better.', 'לא מתחת לכ-100,000 מיילים בחודש; מאגר משותף עם מוניטין טוב עובד טוב יותר.') },
                        { id: 'switch', q: tx('Can I switch plans any time?', 'אפשר להחליף תוכנית בכל עת?'), a: tx('Yes. Upgrades apply at once; downgrades at the end of the billing period.', 'כן. שדרוג חל מיד; שנמוך בסוף תקופת החיוב.') },
                    ],
                },
            ],
        },
        {
            id: 'about',
            nav: tx('About', 'אודות'),
            hero: {
                layout: 'page',
                eyebrow: tx('About', 'אודות'),
                title: tx('Building the modern', 'בונים את פלטפורמת'),
                accent: tx('email platform.', 'הדוא״ל המודרנית.'),
                text: tx('Email is fifty years old and still the one channel everyone reads. We think it deserves better tools.', 'הדוא״ל בן חמישים, ועדיין הערוץ היחיד שכולם קוראים. אנחנו חושבים שמגיעים לו כלים טובים יותר.'),
                noActions: true,
            },
            sections: [
                {
                    kind: 'story',
                    id: 'story',
                    heading: tx('Why we started Lumen', 'למה הקמנו את Lumen'),
                    paragraphs: [
                        tx(
                            'In 2023 we were three engineers at a payments company, and the email that most often broke was the receipt. Templates were tables inside tables, logs were a CSV a day late, and nobody could say why a message went missing.',
                            'ב-2023 היינו שלושה מהנדסים בחברת תשלומים, והמייל שהכי הרבה נשבר היה הקבלה. התבניות היו טבלאות בתוך טבלאות, היומנים היו קובץ CSV שהגיע באיחור של יום, ואף אחד לא ידע להגיד למה הודעה נעלמה.',
                        ),
                        tx(
                            'So we built the tool we wanted: an API you can learn in five minutes, templates written as code, and a log that tells you what every inbox said back.',
                            'אז בנינו את הכלי שרצינו: API שלומדים בחמש דקות, תבניות שנכתבות כקוד, ויומן שמספר מה כל תיבת דואר ענתה.',
                        ),
                        tx(
                            'Today Lumen sends billions of emails a month for companies from two-person startups to public banks, and we are still a small team that answers its own support.',
                            'היום Lumen שולחת מיליארדי מיילים בחודש לחברות מסטארט-אפים של שני אנשים ועד בנקים ציבוריים, ואנחנו עדיין צוות קטן שעונה בעצמו לפניות התמיכה.',
                        ),
                    ],
                },
                {
                    kind: 'values',
                    id: 'values',
                    heading: tx('What we value', 'מה חשוב לנו'),
                    items: [
                        { id: 'ego', from: 'zeno@lumen.dev', date: '2026-02-03', title: tx('No ego', 'בלי אגו'), text: tx('The best idea wins, whoever had it. Say “I was wrong” early and often.', 'הרעיון הטוב מנצח, לא משנה של מי הוא. אומרים „טעיתי” מוקדם ולעיתים קרובות.') },
                        { id: 'ship', from: 'ines@lumen.dev', date: '2026-04-17', title: tx('Keep shipping', 'ממשיכים לשחרר'), text: tx('Small changes, every day, in front of real users. A perfect plan that never ships helps no one.', 'שינויים קטנים, כל יום, מול משתמשים אמיתיים. תוכנית מושלמת שלא יוצאת לא עוזרת לאף אחד.') },
                        { id: 'craft', from: 'kofi@lumen.dev', date: '2026-07-09', title: tx('Sweat the details', 'מקפידים על הפרטים'), text: tx('An error message is part of the product. So is the docs page you land on at 2 a.m.', 'הודעת שגיאה היא חלק מהמוצר. כך גם דף התיעוד שנוחתים עליו בשתיים בלילה.') },
                        { id: 'trust', from: 'zeno@lumen.dev', date: '2026-10-21', title: tx('Earn the inbox', 'מרוויחים את התיבה'), text: tx('We turn away senders who spam. Every customer’s deliverability depends on it.', 'אנחנו דוחים שולחים שמפיצים ספאם. שיעור המסירה של כל לקוח תלוי בזה.') },
                    ],
                },
                {
                    kind: 'team',
                    id: 'team',
                    heading: tx('The team', 'הצוות'),
                    people: [
                        { name: 'Zeno Ferraz', role: tx('Co-founder, CEO', 'מייסד-שותף, מנכ״ל') },
                        { name: 'Inês Carvalho', role: tx('Co-founder, CTO', 'מייסדת-שותפה, CTO') },
                        { name: 'Kofi Mensah', role: tx('Design engineer', 'מהנדס עיצוב') },
                        { name: 'Hana Kobayashi', role: tx('Deliverability', 'שיעור מסירה') },
                        { name: 'Tomás Rivera', role: tx('Developer relations', 'קשרי מפתחים') },
                        { name: 'Ruth Adler', role: tx('Support engineer', 'מהנדסת תמיכה') },
                    ],
                },
                {
                    kind: 'investors',
                    id: 'investors',
                    heading: tx('Backed by', 'המשקיעים שלנו'),
                    text: tx('An $18M Series A in 2026, alongside founders of the tools we grew up on.', 'סבב A של 18 מיליון דולר ב-2026, לצד מייסדים של הכלים שגדלנו עליהם.'),
                    names: ['Ridgeline Ventures', 'Lantern Capital', 'Fieldstone', 'Orbit Angels'],
                },
                {
                    kind: 'jobs',
                    id: 'jobs',
                    heading: tx('Open roles', 'משרות פתוחות'),
                    intro: tx('Fully remote, between UTC−5 and UTC+3.', 'עבודה מרחוק מלאה, בין UTC−5 ל-UTC+3.'),
                    roles: [
                        { id: 'mta', title: tx('Senior engineer, mail transfer', 'מהנדס/ת בכיר/ה, העברת דואר'), team: tx('Infrastructure', 'תשתיות'), place: tx('Remote', 'מרחוק') },
                        { id: 'design', title: tx('Product designer', 'מעצב/ת מוצר'), team: tx('Product', 'מוצר'), place: tx('Remote', 'מרחוק') },
                        { id: 'deliver', title: tx('Deliverability specialist', 'מומחה/ית שיעור מסירה'), team: tx('Operations', 'תפעול'), place: tx('Lisbon or remote', 'ליסבון או מרחוק') },
                    ],
                },
            ],
        },
    ],
};
