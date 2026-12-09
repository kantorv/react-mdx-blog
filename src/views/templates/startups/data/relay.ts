import type { Startup } from '../startupTypes';
import { tx } from './text';

const WORKFLOW = `import { relay } from "./client";

export const onboardUser = relay.createFunction(
  { id: "onboard-user", retries: 5 },
  { event: "user/signed.up" },
  async ({ event, step }) => {
    const account = await step.run("create-account", () =>
      billing.createAccount(event.data.userId),
    );

    // Fails? Relay retries this step alone.
    await step.run("send-welcome", () =>
      email.send("welcome", { to: event.data.email, account }),
    );

    await step.sleep("wait-a-day", "1d");

    const project = await step.waitForEvent("first-project", {
      event: "project/created",
      match: "data.userId",
      timeout: "7d",
    });

    if (!project) {
      await step.run("nudge", () => email.send("nudge", { to: event.data.email }));
    }
  },
);`;

/**
 * Relay, durable workflows and background jobs — after Inngest (a warm,
 * near-black page; a split hero with a huge uppercase claim whose last word
 * is outlined, the install command as a button beside "Start free", code
 * with the step that fails and retries; "Know what…" chapters beside
 * dashboards; quotes from production; the use cases as a list; a frank
 * "what your security team needs to see"), with Neon's numbered chapters
 * (01, 02… in the eyebrows) and Neon's docs landing (an agent prompt to
 * copy, then start cards). Pages: Home, Pricing, Docs.
 */
export const relay: Startup = {
    id: 'relay',
    name: 'Relay',
    kind: tx('Durable workflows and background jobs for TypeScript and Python', 'תהליכים עמידים ומשימות רקע ל-TypeScript ול-Python'),
    follows: ['Inngest', 'Neon'],
    look: {
        scheme: 'dark',
        heroBand: 'none',
        type: 'sans',
        backdrop: 'grid',
        corners: 'sharp',
        nav: 'bar',
        buttons: 'primary',
        align: 'start',
        slot: 4,
        accent: 'outline',
        caps: true,
        footer: 'plain',
        frame: 'none',
    },
    primary: tx('Start free', 'מתחילים בחינם'),
    secondary: tx('Read the docs', 'לתיעוד'),
    pages: [
        {
            id: '',
            nav: tx('Home', 'בית'),
            hero: {
                layout: 'split',
                announcement: tx('Relay Connect: a week of talks on durable agents, Dec 8–12', 'Relay Connect: שבוע הרצאות על סוכנים עמידים, 8–12 בדצמבר'),
                eyebrow: tx('Open-source durable execution', 'הרצה עמידה, בקוד פתוח'),
                title: tx('Make every backend', 'הופכים כל צד שרת'),
                accent: tx('unbreakable', 'לבלתי שביר'),
                text: tx(
                    'Write steps in plain TypeScript or Python. Relay runs them, retries the one that fails, sleeps for a day or waits for an event — and never runs a finished step twice. No queues, no workers, no state machine to keep.',
                    'כותבים צעדים ב-TypeScript או ב-Python רגילים. Relay מריצה אותם, מנסה שוב רק את הצעד שנכשל, ישנה יום שלם או מחכה לאירוע — ולעולם לא מריצה פעמיים צעד שכבר הסתיים. בלי תורים, בלי עובדים ובלי מכונת מצבים לתחזק.',
                ),
                command: 'npx relay-cli dev',
                picture: { kind: 'code', title: 'functions/onboard-user.ts', language: 'typescript', code: WORKFLOW },
                proof: [tx('Open source, Apache 2.0', 'קוד פתוח, Apache 2.0'), tx('Free up to 50,000 runs a month', 'חינם עד 50,000 ריצות בחודש')],
            },
            sections: [
                {
                    kind: 'logos',
                    id: 'trusted',
                    heading: tx('Running in production at', 'רץ בייצור אצל'),
                    names: ['Fernhill', 'Outpost', 'Brightline AI', 'Cargo & Co', 'Tessellate', 'Mapleleaf Health', 'Ondo'],
                },
                {
                    kind: 'statement',
                    id: 'durable',
                    eyebrow: tx('01 — Durable execution', '01 — הרצה עמידה'),
                    heading: tx('Write the happy path.', 'כותבים את המסלול התקין.'),
                    dim: tx(
                        'Relay checkpoints every step, so a crash, a deploy or a three-day sleep picks up exactly where it stopped — with the results of the steps before it.',
                        'Relay שומרת נקודת ביניים אחרי כל צעד, כך שקריסה, פריסה או שינה של שלושה ימים ממשיכות בדיוק מאיפה שעצרו — עם התוצאות של הצעדים שלפניהן.',
                    ),
                },
                {
                    kind: 'featureRows',
                    id: 'know',
                    eyebrow: tx('02 — Everything queues can’t do', '02 — כל מה שתורים לא יודעים לעשות'),
                    heading: tx('Know what your code is doing', 'יודעים מה הקוד שלכם עושה'),
                    intro: tx('Every run is recorded step by step, from the event that started it to the value it returned.', 'כל ריצה נרשמת צעד אחר צעד, מהאירוע שהתחיל אותה ועד הערך שהיא החזירה.'),
                    items: [
                        {
                            id: 'happened',
                            title: tx('Know what happened', 'יודעים מה קרה'),
                            text: tx(
                                'A run is a list of steps with their inputs, outputs and attempts. The step that failed is the one that ran again — and only that one.',
                                'ריצה היא רשימת צעדים עם הקלט, הפלט והניסיונות של כל אחד. הצעד שנכשל הוא זה שרץ שוב — והוא בלבד.',
                            ),
                            points: [tx('Retries per step, with backoff', 'ניסיונות חוזרים לכל צעד, עם השהיה גוברת'), tx('Replay a failed run after the fix', 'מריצים מחדש ריצה שנכשלה אחרי התיקון')],
                            picture: {
                                kind: 'pipeline',
                                title: 'onboard-user · run 01JD4…Q7',
                                steps: [
                                    { name: tx('create-account', 'create-account'), seconds: 1, state: 'passed' },
                                    { name: tx('send-welcome · attempt 1', 'send-welcome · ניסיון 1'), seconds: 30, state: 'failed' },
                                    { name: tx('send-welcome · attempt 2', 'send-welcome · ניסיון 2'), seconds: 2, state: 'passed' },
                                    { name: tx('wait-a-day', 'wait-a-day'), seconds: 5400, state: 'running' },
                                    { name: tx('first-project', 'first-project'), seconds: 0, state: 'queued' },
                                ],
                            },
                        },
                        {
                            id: 'ran',
                            title: tx('Know what ran, and for how long', 'יודעים מה רץ, וכמה זמן'),
                            text: tx(
                                'Each step is a span on one waterfall, with the sleeps and waits drawn between them. Send the traces on to the tools you already use.',
                                'כל צעד הוא קטע על מפל אחד, והשינות וההמתנות מצוירות ביניהם. את המעקבים אפשר לשלוח הלאה לכלים שכבר עובדים איתם.',
                            ),
                            picture: {
                                kind: 'traces',
                                title: 'summarize-ticket · run 01JD5…2M',
                                spans: [
                                    { name: 'summarize-ticket', start: 0, length: 4200, depth: 0 },
                                    { name: 'step.run load-thread', start: 20, length: 180, depth: 1 },
                                    { name: 'step.ai.infer summarize', start: 220, length: 2900, depth: 1 },
                                    { name: 'step.run classify', start: 3140, length: 640, depth: 1, error: true },
                                    { name: 'step.run classify (retry)', start: 3800, length: 310, depth: 1 },
                                ],
                            },
                        },
                        {
                            id: 'healthy',
                            title: tx('Know what works', 'יודעים מה עובד'),
                            text: tx(
                                'Throughput, failures and backlog per function, with an alert when a function starts failing more than it did last week.',
                                'תפוקה, כשלים וצבר לכל פונקציה, עם התראה כשפונקציה מתחילה להיכשל יותר מאשר בשבוע שעבר.',
                            ),
                            picture: {
                                kind: 'dashboard',
                                title: 'Functions · production · last 24 h',
                                figures: [
                                    { label: tx('Runs', 'ריצות'), value: '2.81M' },
                                    { label: tx('Failed after retries', 'נכשלו אחרי ניסיונות'), value: '0.02%' },
                                    { label: tx('Backlog', 'צבר'), value: '312' },
                                ],
                                series: [62, 58, 55, 60, 71, 88, 94, 90, 84, 79, 82, 76, 70, 66],
                            },
                        },
                        {
                            id: 'safe',
                            title: tx('Know what’s safe to run', 'יודעים מה בטוח להריץ'),
                            text: tx(
                                'Concurrency per customer, throttles in front of a rate-limited API, debounce and priority — set in one line of config and changed without a deploy.',
                                'מקביליות לכל לקוח, ויסות מול API עם מגבלת קצב, השהיית כפילויות ועדיפות — מוגדרים בשורת הגדרה אחת ומשתנים בלי פריסה.',
                            ),
                            points: [tx('Flow control without a second queue', 'בקרת זרימה בלי תור נוסף')],
                            picture: {
                                kind: 'flags',
                                title: 'Flow control · process-upload',
                                flags: [
                                    { key: 'concurrency: 10 per account', on: true, rollout: 100 },
                                    { key: 'throttle: openai 500/min', on: true, rollout: 100 },
                                    { key: 'debounce: 30s per document', on: true, rollout: 60 },
                                    { key: 'priority: enterprise first', on: false, rollout: 0 },
                                ],
                            },
                        },
                    ],
                },
                {
                    kind: 'quotes',
                    id: 'stories',
                    eyebrow: tx('03 — Stories from production', '03 — סיפורים מהייצור'),
                    heading: tx('Teams that deleted their queue', 'צוותים שמחקו את התור שלהם'),
                    items: [
                        {
                            quote: tx('We replaced four SQS queues, two cron boxes and a status table with forty lines of Relay.', 'החלפנו ארבעה תורי SQS, שני שרתי cron וטבלת סטטוסים בארבעים שורות של Relay.'),
                            name: 'Dana Whitfield',
                            role: tx('CTO, Cargo & Co', 'CTO, Cargo & Co'),
                        },
                        {
                            quote: tx('Our agent waits on a human for days. With Relay it’s one line: waitForEvent.', 'הסוכן שלנו מחכה לאדם במשך ימים. עם Relay זו שורה אחת: waitForEvent.'),
                            name: 'Kenji Watanabe',
                            role: tx('Founding engineer, Brightline AI', 'מהנדס מייסד, Brightline AI'),
                        },
                        {
                            quote: tx('Billing runs never double-charge any more. A step that finished is finished.', 'ריצות החיוב כבר לא מחייבות פעמיים. צעד שהסתיים — הסתיים.'),
                            name: 'Marta Kowalski',
                            role: tx('Staff engineer, Tessellate', 'מהנדסת בכירה, Tessellate'),
                        },
                    ],
                },
                {
                    kind: 'features',
                    id: 'use-cases',
                    eyebrow: tx('04 — Use cases', '04 — שימושים'),
                    heading: tx('Make any code durable', 'כל קוד יכול להיות עמיד'),
                    items: [
                        { icon: 'bolt', title: tx('Background jobs', 'משימות רקע'), text: tx('Move slow work out of the request: send it an event and answer the user now.', 'מוציאים עבודה איטית מהבקשה: שולחים אירוע ועונים למשתמש מיד.') },
                        { icon: 'sync', title: tx('Queues', 'תורים'), text: tx('Fan out to thousands of runs, with concurrency and throttling per key.', 'מתפצלים לאלפי ריצות, עם מקביליות וּוויסות לכל מפתח.') },
                        { icon: 'branch', title: tx('Workflows', 'תהליכים'), text: tx('Steps that sleep, branch and wait for each other, for minutes or for months.', 'צעדים שישנים, מתפצלים ומחכים זה לזה, דקות או חודשים.') },
                        { icon: 'schedule', title: tx('Cron', 'משימות מתוזמנות'), text: tx('Schedules in code, with a time zone, and every run on record.', 'תזמונים בקוד, עם אזור זמן, וכל ריצה מתועדת.') },
                        { icon: 'api', title: tx('Webhooks', 'Webhooks'), text: tx('Take Stripe’s or GitHub’s webhook, answer 200 at once and process it safely.', 'מקבלים webhook של Stripe או GitHub, עונים 200 מיד ומעבדים אותו בבטחה.') },
                        { icon: 'ai', title: tx('AI agents', 'סוכני AI'), text: tx('Every model and tool call a step: retried alone, cached once it succeeds.', 'כל קריאה למודל או לכלי היא צעד: נוסה שוב לבד, ונשמר ברגע שהצליח.') },
                    ],
                },
                {
                    kind: 'security',
                    id: 'security',
                    eyebrow: tx('05 — Security', '05 — אבטחה'),
                    heading: tx('What your security team needs to see', 'מה צוות האבטחה שלכם צריך לראות'),
                    intro: tx('No animations here. Just the facts.', 'בלי אנימציות. רק העובדות.'),
                    badges: ['SOC 2 Type II', 'HIPAA', 'GDPR', 'ISO 27001'],
                    items: [
                        { icon: 'lock', title: tx('End-to-end encryption', 'הצפנה מקצה לקצה'), text: tx('Step inputs and outputs are encrypted in your SDK with your key. We store ciphertext.', 'הקלט והפלט של כל צעד מוצפנים ב-SDK במפתח שלכם. אצלנו נשמר רק מידע מוצפן.') },
                        { icon: 'key', title: tx('SSO and SAML', 'SSO ו-SAML'), text: tx('Okta, Entra ID or Google, with SCIM to add and remove people.', 'Okta, ‏Entra ID או Google, עם SCIM להוספה ולהסרה של אנשים.') },
                        { icon: 'server', title: tx('Your cloud, if you want', 'הענן שלכם, אם רוצים'), text: tx('Self-host the open-source server, or keep data in the EU or the US.', 'מארחים בעצמכם את השרת בקוד הפתוח, או שומרים את הנתונים באיחוד האירופי או בארה״ב.') },
                    ],
                },
                {
                    kind: 'cta',
                    id: 'start',
                    heading: tx('Ship the job you’ve been afraid to touch.', 'משחררים את המשימה שפחדתם לגעת בה.'),
                    text: tx('Run the dev server, write one step, watch it retry. Free for your first 50,000 runs every month.', 'מריצים את שרת הפיתוח, כותבים צעד אחד ורואים אותו מנסה שוב. חינם ל-50,000 הריצות הראשונות בכל חודש.'),
                },
            ],
        },
        {
            id: 'pricing',
            nav: tx('Pricing', 'מחירים'),
            hero: {
                layout: 'page',
                eyebrow: tx('Pricing', 'מחירים'),
                title: tx('Pay per run.', 'משלמים לפי ריצה.'),
                accent: tx('Not per server.', 'לא לפי שרת.'),
                text: tx('A run is one function, however many steps, sleeps and retries it takes.', 'ריצה היא פונקציה אחת, לא משנה כמה צעדים, שינות וניסיונות חוזרים יש בה.'),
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
                            description: tx('For side projects and trying it out.', 'לפרויקטים צדדיים ולניסיון ראשון.'),
                            features: [tx('50,000 runs a month', '50,000 ריצות בחודש'), tx('5 concurrent steps', '5 צעדים במקביל'), tx('3 days of history', 'היסטוריה של 3 ימים')],
                            action: tx('Start free', 'מתחילים בחינם'),
                        },
                        {
                            id: 'pro',
                            name: tx('Pro', 'Pro'),
                            monthly: 75,
                            yearly: 60,
                            description: tx('For production apps with a team behind them.', 'לאפליקציות בייצור עם צוות מאחוריהן.'),
                            features: [tx('1M runs included, then $50 per million', 'מיליון ריצות כלולות, ואז 50$ לכל מיליון'), tx('100 concurrent steps', '100 צעדים במקביל'), tx('14 days of history', 'היסטוריה של 14 ימים'), tx('Alerts to Slack and PagerDuty', 'התראות ל-Slack ול-PagerDuty')],
                            recommended: true,
                            action: tx('Start a trial', 'מתחילים ניסיון'),
                        },
                        {
                            id: 'enterprise',
                            name: tx('Enterprise', 'ארגוני'),
                            monthly: null,
                            description: tx('For volume, compliance and your own limits.', 'לנפחים גדולים, לרגולציה ולמגבלות משלכם.'),
                            features: [tx('Custom concurrency', 'מקביליות לפי הצורך'), tx('90 days of history', 'היסטוריה של 90 ימים'), tx('SSO, SCIM and audit log', 'SSO, ‏SCIM ויומן ביקורת'), tx('HIPAA BAA', 'הסכם HIPAA BAA')],
                            action: tx('Talk to us', 'מדברים איתנו'),
                        },
                    ],
                    note: tx('Prices in US dollars. Yearly prices are per month, billed once a year. Steps, sleeps and retries inside a run are never billed.', 'המחירים בדולרים. המחירים השנתיים הם לחודש, בחיוב אחד בשנה. צעדים, שינות וניסיונות חוזרים בתוך ריצה אף פעם לא מחויבים.'),
                },
                {
                    kind: 'compare',
                    id: 'compare',
                    heading: tx('Compare the plans', 'השוואת התוכניות'),
                    columns: [tx('Hobby', 'תחביב'), tx('Pro', 'Pro'), tx('Enterprise', 'ארגוני')],
                    groups: [
                        {
                            title: tx('Execution', 'הרצה'),
                            rows: [
                                { feature: tx('Runs a month', 'ריצות בחודש'), values: [tx('50,000', '50,000'), tx('1M + usage', 'מיליון + שימוש'), tx('Custom', 'לפי הסכם')] },
                                { feature: tx('Concurrent steps', 'צעדים במקביל'), values: [tx('5', '5'), tx('100', '100'), tx('Custom', 'לפי הסכם')] },
                                { feature: tx('Longest sleep', 'השינה הארוכה ביותר'), values: [tx('7 days', '7 ימים'), tx('1 year', 'שנה'), tx('1 year', 'שנה')] },
                                { feature: tx('Throttle, debounce, priority', 'ויסות, השהיית כפילויות, עדיפות'), values: [true, true, true] },
                            ],
                        },
                        {
                            title: tx('Observability', 'תצפיתיות'),
                            rows: [
                                { feature: tx('History kept', 'היסטוריה נשמרת'), values: [tx('3 days', '3 ימים'), tx('14 days', '14 ימים'), tx('90 days', '90 ימים')] },
                                { feature: tx('Replay failed runs', 'הרצה מחדש של ריצות שנכשלו'), values: [false, true, true] },
                                { feature: tx('OpenTelemetry export', 'ייצוא OpenTelemetry'), values: [false, true, true] },
                            ],
                        },
                        {
                            title: tx('Security', 'אבטחה'),
                            rows: [
                                { feature: tx('End-to-end encryption', 'הצפנה מקצה לקצה'), values: [false, true, true] },
                                { feature: tx('SSO and SCIM', 'SSO ו-SCIM'), values: [false, false, true] },
                                { feature: tx('HIPAA BAA', 'הסכם HIPAA BAA'), values: [false, false, true] },
                            ],
                        },
                    ],
                },
                {
                    kind: 'faq',
                    id: 'faq',
                    heading: tx('Questions', 'שאלות'),
                    items: [
                        { id: 'run', q: tx('What counts as a run?', 'מה נחשב ריצה?'), a: tx('One call of a function, from its event to its return. Its steps, sleeps and retries are part of the same run.', 'הפעלה אחת של פונקציה, מהאירוע ועד שהיא מחזירה ערך. הצעדים, השינות והניסיונות החוזרים שלה הם חלק מאותה ריצה.') },
                        { id: 'compute', q: tx('Do you run my code?', 'אתם מריצים את הקוד שלי?'), a: tx('No. Your code stays on your servers or your serverless host; Relay calls it over HTTP and keeps the state.', 'לא. הקוד נשאר בשרתים שלכם או אצל ספק ה-serverless שלכם; Relay קוראת לו ב-HTTP ושומרת את המצב.') },
                        { id: 'self-host', q: tx('Can I self-host?', 'אפשר לארח בעצמנו?'), a: tx('Yes. The server is open source and runs as a single binary with Postgres.', 'כן. השרת בקוד פתוח ורץ כקובץ הרצה יחיד עם Postgres.') },
                        { id: 'limit', q: tx('What happens past my plan?', 'מה קורה מעבר לתוכנית?'), a: tx('On Hobby, new runs wait until next month. On Pro, we bill the extra and email you at 80%.', 'בתוכנית תחביב, ריצות חדשות ממתינות לחודש הבא. ב-Pro, אנחנו מחייבים על התוספת ושולחים מייל כשמגיעים ל-80%.') },
                    ],
                },
            ],
        },
        {
            id: 'docs',
            nav: tx('Docs', 'תיעוד'),
            hero: {
                layout: 'page',
                eyebrow: tx('Documentation', 'תיעוד'),
                title: tx('Relay docs', 'התיעוד של Relay'),
                text: tx('From an empty folder to a function that retries, in about five minutes.', 'מתיקייה ריקה לפונקציה שמנסה שוב, בתוך חמש דקות בערך.'),
                noActions: true,
            },
            sections: [
                {
                    kind: 'agentPrompt',
                    id: 'agent',
                    heading: tx('Set it up with your coding agent', 'מתקינים עם סוכן הקוד שלכם'),
                    intro: tx('Paste this into Claude Code, Cursor or Codex in your project.', 'מדביקים את זה ב-Claude Code, ב-Cursor או ב-Codex בתוך הפרויקט.'),
                    prompt: `Add Relay (durable workflows) to this project.
1. Install relay-sdk with the project's package manager.
2. Create src/relay/client.ts exporting new Relay({ id: "<app name>" }).
3. Find the framework's router and serve the functions at /api/relay.
4. Move the slowest work in a request handler into a Relay function,
   each external call wrapped in step.run with a stable id.
5. Run \`npx relay-cli dev\` and send one test event.
Read https://relay.example/llms.txt before you start.`,
                    points: [
                        tx('Installs the SDK and a client', 'מתקין את ה-SDK ולקוח'),
                        tx('Serves functions from your existing router', 'מגיש את הפונקציות מהנתב הקיים שלכם'),
                        tx('Turns one slow handler into steps', 'הופך מטפל איטי אחד לצעדים'),
                    ],
                },
                {
                    kind: 'steps',
                    id: 'quickstart',
                    heading: tx('Quick start', 'התחלה מהירה'),
                    items: [
                        { title: tx('Install the SDK', 'מתקינים את ה-SDK'), text: tx('One package, no infrastructure.', 'חבילה אחת, בלי תשתית.'), code: 'npm install relay-sdk' },
                        {
                            title: tx('Define a function', 'מגדירים פונקציה'),
                            text: tx('Give each step an id: it is how Relay knows the step already ran.', 'נותנים לכל צעד מזהה: כך Relay יודעת שהצעד כבר רץ.'),
                            code: `export const hello = relay.createFunction(
  { id: "hello" },
  { event: "demo/hello" },
  async ({ step }) => {
    await step.sleep("pause", "10s");
    return step.run("greet", () => "Hello from a durable step");
  },
);`,
                        },
                        { title: tx('Serve it', 'מגישים אותה'), text: tx('Relay calls your app over HTTP at one route.', 'Relay קוראת לאפליקציה ב-HTTP בנתיב אחד.'), code: 'app.use("/api/relay", serve({ client: relay, functions: [hello] }));' },
                        { title: tx('Run it', 'מריצים'), text: tx('The dev server finds your functions and opens a dashboard on port 8288.', 'שרת הפיתוח מוצא את הפונקציות ופותח לוח בקרה בפורט 8288.'), code: 'npx relay-cli dev -u http://localhost:3000/api/relay' },
                    ],
                },
                {
                    kind: 'code',
                    id: 'sdks',
                    heading: tx('The same function in every SDK', 'אותה פונקציה בכל SDK'),
                    tabs: [
                        {
                            id: 'ts',
                            label: 'TypeScript',
                            language: 'typescript',
                            code: `export const resizeImage = relay.createFunction(
  { id: "resize-image", concurrency: { limit: 10, key: "event.data.accountId" } },
  { event: "image/uploaded" },
  async ({ event, step }) => {
    const sizes = await step.run("resize", () => resize(event.data.url));
    await step.run("save", () => db.images.update(event.data.id, sizes));
  },
);`,
                        },
                        {
                            id: 'python',
                            label: 'Python',
                            language: 'python',
                            code: `@client.create_function(
    fn_id="resize-image",
    trigger=relay.TriggerEvent(event="image/uploaded"),
    concurrency=[relay.Concurrency(limit=10, key="event.data.account_id")],
)
async def resize_image(ctx: relay.Context, step: relay.Step) -> None:
    sizes = await step.run("resize", lambda: resize(ctx.event.data["url"]))
    await step.run("save", lambda: db.images.update(ctx.event.data["id"], sizes))`,
                        },
                        {
                            id: 'go',
                            label: 'Go',
                            language: 'go',
                            code: `relaygo.CreateFunction(client,
	relaygo.FunctionOpts{ID: "resize-image"},
	relaygo.EventTrigger("image/uploaded"),
	func(ctx context.Context, in relaygo.Input[ImageUploaded]) (any, error) {
		sizes, err := step.Run(ctx, "resize", func(ctx context.Context) ([]Size, error) {
			return resize(in.Event.Data.URL)
		})
		if err != nil {
			return nil, err
		}
		return step.Run(ctx, "save", func(ctx context.Context) (bool, error) {
			return true, db.SaveSizes(in.Event.Data.ID, sizes)
		})
	})`,
                        },
                    ],
                },
                {
                    kind: 'articles',
                    id: 'guides',
                    heading: tx('Start building', 'מתחילים לבנות'),
                    items: [
                        { id: 'steps', kind: tx('Concept', 'מושג'), title: tx('Steps and how they retry', 'צעדים ואיך הם מנסים שוב'), text: tx('What a step is, why its id matters, and what runs again after a failure.', 'מה זה צעד, למה המזהה שלו חשוב ומה רץ שוב אחרי כישלון.') },
                        { id: 'wait', kind: tx('Guide', 'מדריך'), title: tx('Wait for an event', 'מחכים לאירוע'), text: tx('Pause a run until a user replies, a payment clears or a timeout passes.', 'עוצרים ריצה עד שמשתמש עונה, תשלום עובר או שהזמן נגמר.') },
                        { id: 'flow', kind: tx('Guide', 'מדריך'), title: tx('Concurrency and throttling', 'מקביליות וּוויסות'), text: tx('Keep one customer from starving the rest, and stay under an API’s limits.', 'מונעים מלקוח אחד להרעיב את השאר, ונשארים מתחת למגבלות של API.') },
                        { id: 'agents', kind: tx('Example', 'דוגמה'), title: tx('A durable AI agent', 'סוכן AI עמיד'), text: tx('Model and tool calls as steps, with a human approval in the middle.', 'קריאות למודל ולכלים כצעדים, עם אישור אנושי באמצע.') },
                        { id: 'deploy', kind: tx('Platform', 'פלטפורמה'), title: tx('Deploy to Vercel, Fly or AWS', 'פריסה ל-Vercel, ל-Fly או ל-AWS'), text: tx('Sync your functions on every deploy, from any host.', 'מסנכרנים את הפונקציות בכל פריסה, מכל ספק.') },
                        { id: 'reference', kind: tx('Reference', 'עיון'), title: tx('SDK reference', 'מדריך עיון ל-SDK'), text: tx('Every option of createFunction, step and the client.', 'כל האפשרויות של createFunction, של step ושל הלקוח.') },
                    ],
                },
            ],
        },
    ],
};
