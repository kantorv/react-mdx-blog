import type { Startup } from '../startupTypes';
import { tx } from './text';

/**
 * Driftwood, a place to run code: push it, get a URL in 18 regions — after
 * Railway (a centred serif headline over a painted twilight sky, the app's
 * service graph under it, a logo row at the illustration's foot, chapters
 * of words over the product, a live count of deploys) and Fly.io (the
 * italic second line, pastel use-case cards, the stats beside their
 * heading, testimonials, a closing call to "talk to an engineer", a dark
 * footer), with Modal's dot-matrix map of regions. Its Customers page
 * follows Railway's (a featured story's large quote, then stories with
 * their figure, a logo grid); its Pricing Railway's usage plans with a
 * calculator by the meter. Pages: Home, Customers, Pricing.
 */
export const driftwood: Startup = {
    id: 'driftwood',
    name: 'Driftwood',
    kind: tx('Push code, get a URL in 18 regions', 'דוחפים קוד, מקבלים כתובת ב-18 אזורים'),
    follows: ['Railway', 'Fly.io', 'Modal'],
    look: {
        scheme: 'auto',
        heroBand: 'dark',
        type: 'serif',
        backdrop: 'sky',
        corners: 'round',
        nav: 'bar',
        buttons: 'primary',
        align: 'center',
        slot: 6,
        accent: 'italic',
        caps: false,
        footer: 'dark',
        frame: 'none',
    },
    primary: tx('Deploy now', 'פורסים עכשיו'),
    secondary: tx('Talk to an engineer', 'שיחה עם מהנדס'),
    pages: [
        {
            id: '',
            nav: tx('Home', 'בית'),
            hero: {
                layout: 'centered',
                announcement: tx('Agents can deploy now: one MCP server, scoped tokens', 'גם סוכנים פורסים עכשיו: שרת MCP אחד, טוקנים מוגבלים'),
                title: tx('Ship the app tonight,', 'משחררים את האפליקציה הלילה,'),
                accent: tx('run it everywhere by morning.', 'ומריצים אותה בכל מקום עד הבוקר.'),
                text: tx(
                    'Push a repo or a Dockerfile and Driftwood builds it, wires its database and gives it a URL — in one region or eighteen, for you or for the agent that wrote it.',
                    'דוחפים מאגר או Dockerfile, ו-Driftwood בונה אותו, מחברת לו מסד נתונים ונותנת לו כתובת — באזור אחד או בשמונה-עשר, בשבילכם או בשביל הסוכן שכתב אותו.',
                ),
                command: 'npx driftwood up',
                picture: {
                    kind: 'flow',
                    nodes: [
                        { id: 'web', label: 'web', note: tx('Next.js · 3 regions', 'Next.js · 3 אזורים') },
                        { id: 'api', label: 'api', note: tx('Go · autoscaling 2–12', 'Go · גדילה אוטומטית 2–12'), accent: true },
                        { id: 'postgres', label: 'postgres', note: tx('16 · 40 GB volume', '16 · נפח של 40 GB') },
                        { id: 'redis', label: 'redis', note: tx('Cache and queue', 'מטמון ותור') },
                        { id: 'worker', label: 'worker', note: tx('Jobs, every minute', 'משימות, כל דקה') },
                    ],
                },
                proof: [tx('$5 of free usage every month', 'שימוש של 5$ בחינם כל חודש'), tx('No credit card to start', 'בלי כרטיס אשראי כדי להתחיל')],
            },
            sections: [
                {
                    kind: 'logos',
                    id: 'trusted',
                    heading: tx('Running in production at', 'רץ בייצור אצל'),
                    names: ['Pebblepost', 'Kestrel AI', 'Ferngrove', 'Atlas Freight', 'Brightloom', 'Quillmate'],
                },
                {
                    kind: 'featureRows',
                    id: 'product',
                    heading: tx('Your whole product in one place', 'כל המוצר שלכם במקום אחד'),
                    intro: tx('Builds, networking, scaling and logs, without a single YAML file.', 'בנייה, רשת, גדילה ויומנים, בלי קובץ YAML אחד.'),
                    items: [
                        {
                            id: 'deploys',
                            title: tx('From git push to a URL in under a minute', 'מ-git push לכתובת בפחות מדקה'),
                            text: tx(
                                'Driftwood detects the framework, builds with a warm cache and rolls out with health checks. A bad deploy rolls itself back.',
                                'Driftwood מזהה את הפריימוורק, בונה עם מטמון חם ומשיקה עם בדיקות תקינות. פריסה גרועה חוזרת לאחור מעצמה.',
                            ),
                            points: [tx('A preview URL for every pull request', 'כתובת תצוגה מקדימה לכל pull request'), tx('Zero-downtime rollouts', 'השקות בלי זמן השבתה')],
                            picture: {
                                kind: 'pipeline',
                                title: 'api · deploy #1842 · main@4e1c9a2',
                                steps: [
                                    { name: tx('Clone', 'שכפול'), seconds: 2, state: 'passed' },
                                    { name: tx('Build image', 'בניית אימג׳'), seconds: 31, state: 'passed' },
                                    { name: tx('Migrate database', 'הגירת מסד הנתונים'), seconds: 4, state: 'passed' },
                                    { name: tx('Health checks', 'בדיקות תקינות'), seconds: 9, state: 'running' },
                                    { name: tx('Route traffic', 'ניתוב תעבורה'), seconds: 0, state: 'queued' },
                                ],
                            },
                        },
                        {
                            id: 'regions',
                            title: tx('Close to every user, by default', 'קרוב לכל משתמש, כברירת מחדל'),
                            text: tx(
                                'Pick regions from a list and Driftwood runs a copy in each, routing every request to the nearest healthy one over its own anycast network.',
                                'בוחרים אזורים מרשימה, ו-Driftwood מריצה עותק בכל אחד ומנתבת כל בקשה לקרוב ביותר שתקין, ברשת anycast משלה.',
                            ),
                            picture: {
                                kind: 'regions',
                                regions: [
                                    { code: 'sjc', x: 16, y: 29, ms: 18 },
                                    { code: 'iad', x: 29, y: 28, ms: 11 },
                                    { code: 'gru', x: 37, y: 63, ms: 34 },
                                    { code: 'lhr', x: 50, y: 21, ms: 9 },
                                    { code: 'fra', x: 53, y: 23, ms: 12 },
                                    { code: 'bom', x: 70, y: 40, ms: 27 },
                                    { code: 'sin', x: 79, y: 49, ms: 22 },
                                    { code: 'nrt', x: 89, y: 30, ms: 19 },
                                    { code: 'syd', x: 92, y: 69, ms: 31 },
                                ],
                            },
                        },
                        {
                            id: 'observe',
                            title: tx('Grow big without the growing pains', 'גדלים בלי כאבי גדילה'),
                            text: tx(
                                'CPU, memory and requests for every service, with logs, metrics and traces your agents can read as well as you can.',
                                'מעבד, זיכרון ובקשות לכל שירות, עם יומנים, מדדים ועקבות שהסוכנים שלכם קוראים בדיוק כמוכם.',
                            ),
                            picture: {
                                kind: 'dashboard',
                                title: 'api · production · last 24 h',
                                figures: [
                                    { label: tx('Requests', 'בקשות'), value: '18.4M' },
                                    { label: tx('CPU', 'מעבד'), value: '37%' },
                                    { label: tx('Replicas', 'עותקים'), value: '2 → 9' },
                                ],
                                series: [22, 20, 19, 24, 33, 48, 66, 71, 69, 58, 47, 39, 31, 26],
                            },
                        },
                    ],
                },
                {
                    kind: 'features',
                    id: 'use-cases',
                    heading: tx('Built for what you’re shipping', 'בנויה למה שאתם משחררים'),
                    items: [
                        { icon: 'globe', title: tx('Web apps', 'אפליקציות ווב'), text: tx('Next.js, Rails, Django or Phoenix, served from the edge with your database beside it.', 'Next.js,‏ Rails,‏ Django או Phoenix, מוגשות מקצה הרשת עם מסד הנתונים לידן.') },
                        { icon: 'api', title: tx('APIs', 'ממשקי API'), text: tx('Private networking between services, public only what you choose.', 'רשת פרטית בין שירותים, וציבורי רק מה שבוחרים.') },
                        { icon: 'terminal', title: tx('Agent sandboxes', 'ארגזי חול לסוכנים'), text: tx('A fresh machine per agent run, booted in 300 ms and gone when it’s done.', 'מכונה חדשה לכל ריצה של סוכן, עולה ב-300 אלפיות ונעלמת בסוף.') },
                        { icon: 'schedule', title: tx('Cron and workers', 'Cron ועובדי רקע'), text: tx('Scheduled jobs and queue consumers that scale to zero between runs.', 'משימות מתוזמנות וצרכני תורים שיורדים לאפס בין ריצות.') },
                        { icon: 'memory', title: tx('GPUs', 'מעבדים גרפיים'), text: tx('L4 and H100 machines by the second, for inference next to your app.', 'מכונות L4 ו-H100 לפי שנייה, להסקה ליד האפליקציה.') },
                        { icon: 'database', title: tx('Databases', 'מסדי נתונים'), text: tx('Postgres, Redis and volumes with daily backups and a one-click restore.', 'Postgres,‏ Redis ונפחי אחסון עם גיבוי יומי ושחזור בלחיצה.') },
                    ],
                },
                {
                    kind: 'stats',
                    id: 'numbers',
                    heading: tx('Trusted by teams building with agents', 'צוותים שבונים עם סוכנים סומכים עליה'),
                    figures: [
                        { id: 'deploys', value: '14M+', label: tx('deploys a month, and counting', 'פריסות בחודש, וממשיכים לספור') },
                        { id: 'regions', value: '18', label: tx('regions on five continents', 'אזורים בחמש יבשות') },
                        { id: 'agents', value: '41%', label: tx('of deploys started by an agent', 'מהפריסות שהתחיל סוכן') },
                        { id: 'boot', value: '300 ms', label: tx('to boot a sandbox', 'להעלות ארגז חול') },
                    ],
                },
                {
                    kind: 'regions',
                    id: 'regions',
                    heading: tx('Eighteen regions, one command', 'שמונה-עשר אזורים, פקודה אחת'),
                    intro: tx('Median latency to the nearest region from users in each city.', 'זמן התגובה החציוני לאזור הקרוב ממשתמשים בכל עיר.'),
                    items: [
                        { code: 'iad', city: tx('Ashburn', 'אשברן'), ms: 11 },
                        { code: 'sjc', city: tx('San Jose', 'סן חוזה'), ms: 18 },
                        { code: 'yyz', city: tx('Toronto', 'טורונטו'), ms: 14 },
                        { code: 'gru', city: tx('São Paulo', 'סאו פאולו'), ms: 34 },
                        { code: 'lhr', city: tx('London', 'לונדון'), ms: 9 },
                        { code: 'fra', city: tx('Frankfurt', 'פרנקפורט'), ms: 12 },
                        { code: 'tlv', city: tx('Tel Aviv', 'תל אביב'), ms: 16 },
                        { code: 'bom', city: tx('Mumbai', 'מומבאי'), ms: 27 },
                        { code: 'sin', city: tx('Singapore', 'סינגפור'), ms: 22 },
                        { code: 'nrt', city: tx('Tokyo', 'טוקיו'), ms: 19 },
                        { code: 'syd', city: tx('Sydney', 'סידני'), ms: 31 },
                        { code: 'jnb', city: tx('Johannesburg', 'יוהנסבורג'), ms: 29 },
                    ],
                },
                {
                    kind: 'quotes',
                    id: 'quotes',
                    heading: tx('…and loved by developers', '…ומפתחים אוהבים אותה'),
                    items: [
                        {
                            quote: tx('We moved off three cloud consoles in a weekend. Our bill went down and our deploys went from twelve minutes to forty seconds.', 'עזבנו שלוש קונסולות ענן בסוף שבוע. החשבון ירד, והפריסות ירדו משתים-עשרה דקות לארבעים שניות.'),
                            name: 'Hamid Rezaei',
                            role: tx('CTO, Atlas Freight', 'CTO, ‏Atlas Freight'),
                        },
                        {
                            quote: tx('Our coding agent opens a pull request, Driftwood gives it a preview, and a human clicks the link. That loop is the whole company.', 'סוכן התכנות פותח pull request, ‏Driftwood נותנת לו תצוגה מקדימה, ואדם לוחץ על הקישור. הלולאה הזו היא כל החברה.'),
                            name: 'Elena Sokolova',
                            role: tx('Founder, Kestrel AI', 'מייסדת, Kestrel AI'),
                        },
                        {
                            quote: tx('Sydney users used to wait 280 ms. Now there’s a copy of the app in Sydney.', 'משתמשים בסידני חיכו פעם 280 אלפיות. עכשיו יש עותק של האפליקציה בסידני.'),
                            name: 'Sione Taufa',
                            role: tx('Lead engineer, Brightloom', 'מהנדס מוביל, Brightloom'),
                        },
                    ],
                },
                {
                    kind: 'cta',
                    id: 'start',
                    heading: tx('Ship your app. Then let it run everywhere.', 'משחררים את האפליקציה. ונותנים לה לרוץ בכל מקום.'),
                    text: tx('Your first deploy is one command away, and the first $5 a month is on us.', 'הפריסה הראשונה במרחק פקודה אחת, ו-5$ הראשונים בכל חודש עלינו.'),
                },
            ],
        },
        {
            id: 'customers',
            nav: tx('Customers', 'לקוחות'),
            hero: {
                layout: 'page',
                eyebrow: tx('Customers', 'לקוחות'),
                title: tx('Loved by developers', 'מפתחים אוהבים אותה'),
                accent: tx('from garages to the Fortune 500.', 'מהמוסך ועד Fortune 500.'),
                text: tx('How teams of two and teams of two thousand run on Driftwood.', 'איך צוותים של שניים וצוותים של אלפיים רצים על Driftwood.'),
                noActions: true,
            },
            sections: [
                {
                    kind: 'quote',
                    id: 'featured',
                    eyebrow: tx('Featured story · Pebblepost', 'סיפור נבחר · Pebblepost'),
                    heading: tx('Black Friday on autopilot', 'בלאק פריידי על טייס אוטומטי'),
                    quote: tx(
                        'Last November we went from 40 to 1,900 requests a second in an hour and nobody on the team was paged. Driftwood added replicas in six regions and took them away by Monday.',
                        'בנובמבר שעבר עלינו מ-40 ל-1,900 בקשות בשנייה בתוך שעה, ואף אחד בצוות לא הוקפץ. Driftwood הוסיפה עותקים בשישה אזורים והורידה אותם עד יום שני.',
                    ),
                    name: 'Grace Okafor',
                    role: tx('VP Engineering, Pebblepost', 'סמנכ״לית הנדסה, Pebblepost'),
                },
                {
                    kind: 'customers',
                    id: 'stories',
                    heading: tx('Stories from production', 'סיפורים מהייצור'),
                    stories: [
                        { company: 'Atlas Freight', industry: tx('Logistics', 'לוגיסטיקה'), text: tx('Moved 64 services off Kubernetes and gave the platform team its weekends back.', 'העבירו 64 שירותים מ-Kubernetes והחזירו לצוות הפלטפורמה את סופי השבוע.'), figure: '−58%', figureLabel: tx('infrastructure bill', 'חשבון התשתית') },
                        { company: 'Kestrel AI', industry: tx('Developer tools', 'כלי פיתוח'), text: tx('Runs every coding agent’s task in its own sandbox, nine million of them last month.', 'מריצים כל משימה של סוכן תכנות בארגז חול משלה, תשעה מיליון בחודש שעבר.'), figure: '9M', figureLabel: tx('sandboxes a month', 'ארגזי חול בחודש') },
                        { company: 'Brightloom', industry: tx('Education', 'חינוך'), text: tx('Serves students on four continents from the region nearest each classroom.', 'משרתים תלמידים בארבע יבשות מהאזור הקרוב לכל כיתה.'), figure: '6×', figureLabel: tx('faster first page', 'דף ראשון מהיר יותר') },
                        { company: 'Quillmate', industry: tx('Productivity', 'פרודוקטיביות'), text: tx('Ships forty times a day with a preview for every pull request.', 'משחררים ארבעים פעמים ביום עם תצוגה מקדימה לכל pull request.'), figure: '40', figureLabel: tx('deploys a day', 'פריסות ביום') },
                        { company: 'Ferngrove', industry: tx('Retail', 'קמעונאות'), text: tx('Runs inference on L4 GPUs next to the shop, not across an ocean.', 'מריצים הסקה על L4 ליד החנות, לא מעבר לאוקיינוס.'), figure: '120 ms', figureLabel: tx('recommendations, p95', 'המלצות, p95') },
                        { company: 'Harbor & Co', industry: tx('Finance', 'פיננסים'), text: tx('Keeps EU customers’ data in Frankfurt with one line of config.', 'שומרים את נתוני לקוחות האיחוד האירופי בפרנקפורט עם שורת הגדרה אחת.'), figure: '0', figureLabel: tx('audit findings', 'ממצאי ביקורת') },
                    ],
                },
                {
                    kind: 'logos',
                    id: 'logos',
                    heading: tx('More teams on Driftwood', 'עוד צוותים על Driftwood'),
                    grid: true,
                    names: ['Pebblepost', 'Kestrel AI', 'Ferngrove', 'Atlas Freight', 'Brightloom', 'Quillmate', 'Harbor & Co', 'Northwind', 'Saltmarsh', 'Orchard Labs', 'Tinbox', 'Lumen'],
                },
                {
                    kind: 'stats',
                    id: 'numbers',
                    heading: tx('Driftwood in numbers', 'Driftwood במספרים'),
                    figures: [
                        { id: 'teams', value: '260K', label: tx('teams deploying', 'צוותים שפורסים') },
                        { id: 'f500', value: '31%', label: tx('of the Fortune 500', 'מחברות Fortune 500') },
                        { id: 'services', value: '2.1M', label: tx('services running', 'שירותים שרצים') },
                        { id: 'uptime', value: '99.99%', label: tx('uptime, last year', 'זמינות בשנה האחרונה') },
                    ],
                },
            ],
        },
        {
            id: 'pricing',
            nav: tx('Pricing', 'מחירים'),
            hero: {
                layout: 'page',
                eyebrow: tx('Pricing', 'מחירים'),
                title: tx('Pay for what runs,', 'משלמים על מה שרץ,'),
                accent: tx('by the second.', 'לפי שנייה.'),
                text: tx('A small plan fee, then CPU, memory and egress as you use them. Idle services sleep for free.', 'דמי תוכנית קטנים, ואחר כך מעבד, זיכרון ותעבורה יוצאת לפי שימוש. שירותים במנוחה ישנים בחינם.'),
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
                            description: tx('For side projects and learning.', 'לפרויקטים צדדיים וללמידה.'),
                            features: [tx('$5 of usage a month', 'שימוש של 5$ בחודש'), tx('2 regions', '2 אזורים'), tx('Community support', 'תמיכת קהילה')],
                            action: tx('Deploy now', 'פורסים עכשיו'),
                        },
                        {
                            id: 'pro',
                            name: tx('Pro', 'Pro'),
                            monthly: 20,
                            description: tx('For apps with real traffic.', 'לאפליקציות עם תעבורה אמיתית.'),
                            features: [tx('$20 of usage included', 'שימוש של 20$ כלול'), tx('All 18 regions', 'כל 18 האזורים'), tx('Preview environments', 'סביבות תצוגה מקדימה'), tx('GPUs by the second', 'מעבדים גרפיים לפי שנייה')],
                            recommended: true,
                            action: tx('Start Pro', 'מתחילים Pro'),
                        },
                        {
                            id: 'team',
                            name: tx('Team', 'צוות'),
                            monthly: 100,
                            yearly: 84,
                            description: tx('For companies with many services.', 'לחברות עם שירותים רבים.'),
                            features: [tx('$100 of usage included', 'שימוש של 100$ כלול'), tx('Roles and audit log', 'תפקידים ויומן ביקורת'), tx('SSO', 'SSO'), tx('Priority support', 'תמיכה בעדיפות')],
                            action: tx('Start Team', 'מתחילים צוות'),
                        },
                        {
                            id: 'enterprise',
                            name: tx('Enterprise', 'ארגוני'),
                            monthly: null,
                            description: tx('For committed spend and your own terms.', 'להתחייבות הוצאה ולתנאים משלכם.'),
                            features: [tx('Dedicated hosts', 'שרתים ייעודיים'), tx('99.99% SLA', 'SLA של 99.99%'), tx('Private networking to your cloud', 'רשת פרטית לענן שלכם'), tx('A named engineer', 'מהנדס צמוד')],
                            action: tx('Talk to an engineer', 'שיחה עם מהנדס'),
                        },
                    ],
                    note: tx('Prices in US dollars. Usage past what a plan includes is billed at the rates below.', 'המחירים בדולרים. שימוש מעבר למה שהתוכנית כוללת מחויב בתעריפים שלמטה.'),
                },
                {
                    kind: 'calculator',
                    id: 'estimate',
                    heading: tx('Estimate a month', 'הערכת חודש'),
                    intro: tx('On Pro: 1,000 vCPU hours, 2,000 GB RAM hours and 100 GB of egress included.', 'בתוכנית Pro: ‏1,000 שעות vCPU,‏ 2,000 שעות GB של זיכרון ו-100 GB תעבורה יוצאת כלולים.'),
                    base: 20,
                    meters: [
                        { id: 'cpu', label: tx('vCPU hours', 'שעות vCPU'), unit: tx('vCPU hours', 'שעות vCPU'), min: 0, max: 20000, step: 100, start: 2900, included: 1000, per: 100, price: 2 },
                        { id: 'ram', label: tx('GB RAM hours', 'שעות GB של זיכרון'), unit: tx('GB hours', 'שעות GB'), min: 0, max: 40000, step: 100, start: 5800, included: 2000, per: 100, price: 1 },
                        { id: 'egress', label: tx('Egress', 'תעבורה יוצאת'), unit: tx('GB', 'GB'), min: 0, max: 5000, step: 50, start: 300, included: 100, per: 100, price: 5 },
                    ],
                },
                {
                    kind: 'faq',
                    id: 'faq',
                    heading: tx('Questions', 'שאלות'),
                    items: [
                        { id: 'sleep', q: tx('Do idle services cost anything?', 'שירות במנוחה עולה משהו?'), a: tx('No. Services with no traffic for 10 minutes sleep, and wake on the next request in about 300 ms.', 'לא. שירות בלי תעבורה במשך 10 דקות נרדם, ומתעורר בבקשה הבאה בתוך כ-300 אלפיות.') },
                        { id: 'cap', q: tx('Can I cap my bill?', 'אפשר להגביל את החשבון?'), a: tx('Set a hard limit per project. We email you at 75% and stop scaling up at 100%.', 'מגדירים תקרה לכל פרויקט. אנחנו שולחים מייל ב-75% ומפסיקים להגדיל ב-100%.') },
                        { id: 'regions', q: tx('Do more regions cost more?', 'יותר אזורים עולים יותר?'), a: tx('Each copy is billed for what it uses. Traffic between your regions is free.', 'כל עותק מחויב על מה שהוא צורך. תעבורה בין האזורים שלכם חינם.') },
                        { id: 'agents', q: tx('How are agents’ deploys billed?', 'איך מחויבות פריסות של סוכנים?'), a: tx('Like anyone else’s, to the project their token belongs to. Give each agent its own spending limit.', 'כמו של כל אחד אחר, לפרויקט שהטוקן שלהם שייך אליו. נותנים לכל סוכן תקרת הוצאה משלו.') },
                    ],
                },
            ],
        },
    ],
};
