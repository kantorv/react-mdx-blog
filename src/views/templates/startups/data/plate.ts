import type { Startup } from '../startupTypes';
import { tx } from './text';

/**
 * Plate, an agent skill and API that draws editorial diagrams — closely
 * after diagramdesign.dev (warm paper on a faint grid, black ink and one
 * accent; a spec strip over a serif headline whose last words are italic;
 * an exploded axonometric figure; "The model had the content. It was
 * missing the taste."; first pass against redrawn; principles; an italic
 * pull quote; install per agent; "Then just ask" beside a terminal; a
 * gallery of the diagram types), with Granola's large serif display.
 * Pages: Home, Gallery, Install.
 */
export const plate: Startup = {
    id: 'plate',
    name: 'Plate',
    kind: tx('An agent skill that draws editorial diagrams', 'מיומנות לסוכנים שמציירת תרשימים בסגנון עיתונאי'),
    follows: ['diagramdesign.dev', 'Granola'],
    look: {
        scheme: 'auto',
        heroBand: 'none',
        type: 'serif',
        backdrop: 'grid',
        corners: 'sharp',
        nav: 'bar',
        buttons: 'ink',
        align: 'start',
        slot: 1,
        accent: 'italic',
        caps: false,
        footer: 'plain',
        frame: 'none',
    },
    primary: tx('Install the skill', 'התקנת המיומנות'),
    secondary: tx('View on GitHub', 'לצפייה ב-GitHub'),
    pages: [
        {
            id: '',
            nav: tx('Home', 'בית'),
            hero: {
                layout: 'editorial',
                spec: [
                    { label: tx('Draws', 'מצייר'), value: 'Editorial diagrams' },
                    { label: tx('Runs in', 'רץ ב'), value: 'Claude Code · Codex · Cursor' },
                    { label: tx('Output', 'פלט'), value: 'SVG + HTML' },
                ],
                title: tx('Diagrams your designer', 'תרשימים שהמעצבת שלכם'),
                accent: tx('will sign off on.', 'תאשר בלי הערות.'),
                text: tx(
                    'Plate is a skill for coding agents. Ask for an architecture, a flow or a quadrant and get one self-contained SVG: one accent, real hierarchy, your fonts and colours — no build step, no library, nothing to host.',
                    'Plate היא מיומנות לסוכני קוד. מבקשים ארכיטקטורה, תהליך או מטריצה ומקבלים SVG אחד שעומד בפני עצמו: צבע הדגשה אחד, היררכיה אמיתית, הגופנים והצבעים שלכם — בלי שלב בנייה, בלי ספרייה ובלי שום דבר לארח.',
                ),
                picture: {
                    kind: 'layers',
                    caption: tx('Fig. 01 — What the agent reads before it draws', 'איור 01 — מה הסוכן קורא לפני שהוא מצייר'),
                    layers: [
                        { label: 'your prompt', note: tx('“Our checkout, as a flow”', '„התשלום שלנו, כתהליך”') },
                        { label: 'SKILL.md', note: tx('When to draw, and which type', 'מתי לצייר, ואיזה סוג') },
                        { label: 'types/flow.md', note: tx('The type’s grid, spacing and rules', 'הרשת, הריווח והכללים של הסוג') },
                        { label: 'brand.tokens.json', note: tx('Your fonts, ink and one accent', 'הגופנים, הדיו וצבע ההדגשה שלכם') },
                        { label: 'checkout-flow.svg', note: tx('One file, ready to paste', 'קובץ אחד, מוכן להדבקה'), accent: true },
                    ],
                },
                proof: [tx('48 diagram types', '48 סוגי תרשימים'), tx('0 build steps', '0 שלבי בנייה'), tx('MIT licensed', 'רישיון MIT')],
            },
            sections: [
                {
                    kind: 'statement',
                    id: 'taste',
                    eyebrow: tx('Fig. 00 — The problem', 'איור 00 — הבעיה'),
                    heading: tx('The model had the content.', 'למודל היה התוכן.'),
                    dim: tx(
                        'It was missing the taste: six colours where one would do, every box the same weight, arrows crossing for no reason. Plate gives it the rules a designer carries in their head.',
                        'מה שחסר לו היה טעם: שישה צבעים במקום שאחד מספיק, כל תיבה באותו משקל, חצים שחוצים זה את זה בלי סיבה. Plate נותנת לו את הכללים שמעצבת נושאת בראש.',
                    ),
                },
                {
                    kind: 'beforeAfter',
                    id: 'redrawn',
                    heading: tx('The same prompt, drawn twice', 'אותה בקשה, מצוירת פעמיים'),
                    intro: tx('“Draw our event pipeline from the API to the warehouse.”', '„צייר את צינור האירועים שלנו, מה-API ועד מחסן הנתונים.”'),
                    before: {
                        label: tx('First pass', 'ניסיון ראשון'),
                        points: [
                            tx('Seven colours, one per box', 'שבעה צבעים, אחד לכל תיבה'),
                            tx('Every label bold, so nothing is', 'כל התוויות מודגשות, אז שום דבר לא בולט'),
                            tx('Arrows crossing in the middle', 'חצים שנחתכים באמצע'),
                            tx('Mermaid’s default font, at 11 px', 'הגופן ברירת המחדל של Mermaid, ב-11 פיקסלים'),
                        ],
                    },
                    after: {
                        label: tx('With Plate', 'עם Plate'),
                        points: [
                            tx('Ink and grey, the queue in the one accent', 'דיו ואפור, והתור בצבע ההדגשה היחיד'),
                            tx('Three weights: stage, component, note', 'שלושה משקלים: שלב, רכיב, הערה'),
                            tx('Laid out left to right on an 8 px grid', 'פרוש משמאל לימין על רשת של 8 פיקסלים'),
                            tx('Your brand’s serif for the title, mono for the labels', 'הסריף של המותג לכותרת, מונו לתוויות'),
                        ],
                    },
                },
                {
                    kind: 'features',
                    id: 'principles',
                    heading: tx('What the skill knows', 'מה המיומנות יודעת'),
                    intro: tx('A few rules, applied every time, so you never have to say them.', 'כמה כללים שמוחלים בכל פעם, כדי שלא תצטרכו להגיד אותם.'),
                    items: [
                        { icon: 'palette', title: tx('One accent, not six', 'צבע הדגשה אחד, לא שישה'), text: tx('The accent marks the one thing the diagram is about. Everything else is ink.', 'צבע ההדגשה מסמן את הדבר האחד שהתרשים עוסק בו. כל השאר בדיו.') },
                        { icon: 'tune', title: tx('Real hierarchy', 'היררכיה אמיתית'), text: tx('A title, a level of groups, a level of parts, and notes that whisper.', 'כותרת, רמה של קבוצות, רמה של חלקים, והערות שלוחשות.') },
                        { icon: 'route', title: tx('Arrows that don’t cross', 'חצים שלא נחתכים'), text: tx('Each type has a direction and a grid, and the layout keeps to them.', 'לכל סוג יש כיוון ורשת, והפריסה נצמדת אליהם.') },
                        { icon: 'language', title: tx('Words over decoration', 'מילים לפני קישוט'), text: tx('No icons for their own sake, no gradients, no drop shadows. Labels you can read at a glance.', 'בלי אייקונים לשם הקישוט, בלי מעברי צבע ובלי צללים. תוויות שאפשר לקרוא במבט אחד.') },
                        { icon: 'code', title: tx('One file, no runtime', 'קובץ אחד, בלי זמן ריצה'), text: tx('Self-contained SVG with its fonts named, plus an HTML page that frames it.', 'SVG שעומד בפני עצמו עם הגופנים שלו, ועוד דף HTML שממסגר אותו.') },
                        { icon: 'visibility', title: tx('Readable by everyone', 'קריא לכולם'), text: tx('A title and description in the SVG, and contrast checked against AA.', 'כותרת ותיאור בתוך ה-SVG, וניגודיות שנבדקת מול AA.') },
                    ],
                },
                {
                    kind: 'quote',
                    id: 'quote',
                    heading: tx('From a reader', 'מפי קוראת'),
                    quote: tx('I stopped opening Figma for architecture diagrams. The agent’s first draft is now the one that ships in the doc.', 'הפסקתי לפתוח את Figma בשביל תרשימי ארכיטקטורה. הטיוטה הראשונה של הסוכן היא עכשיו זו שנכנסת למסמך.'),
                    name: 'Inès Moreau',
                    role: tx('Design lead, Fieldwork', 'מובילת עיצוב, Fieldwork'),
                },
                {
                    kind: 'code',
                    id: 'install',
                    heading: tx('Install it in your agent', 'מתקינים בסוכן שלכם'),
                    intro: tx('One command per agent. The skill is plain Markdown; read it before you install it.', 'פקודה אחת לכל סוכן. המיומנות היא Markdown פשוט; אפשר לקרוא אותה לפני ההתקנה.'),
                    tabs: [
                        { id: 'claude-code', label: 'Claude Code', language: 'bash', code: '/plugin marketplace add plate-dev/plate\n/plugin install plate@plate-dev' },
                        { id: 'codex', label: 'Codex', language: 'bash', code: 'git clone https://github.com/plate-dev/plate ~/.codex/skills/plate' },
                        { id: 'cursor', label: 'Cursor', language: 'bash', code: 'npx plate-skill init --agent cursor\n# writes .cursor/rules/plate.mdc and .plate/types/' },
                        { id: 'gemini', label: 'Gemini CLI', language: 'bash', code: 'gemini extensions install https://github.com/plate-dev/plate' },
                    ],
                },
                {
                    kind: 'prompts',
                    id: 'ask',
                    heading: tx('Then just ask', 'ואז פשוט מבקשים'),
                    asks: [
                        tx('Draw our checkout as a flow, the payment service in the accent.', 'צייר את התשלום שלנו כתהליך, ושירות התשלומים בצבע ההדגשה.'),
                        tx('An exploded stack of our platform, from the edge to the disks.', 'ערימה מפורקת של הפלטפורמה שלנו, מהקצה ועד הדיסקים.'),
                        tx('A 2×2 of this quarter’s bets: effort against impact.', 'מטריצה של 2×2 להימורים של הרבעון: מאמץ מול השפעה.'),
                        tx('Turn the table in README.md into a timeline.', 'הפוך את הטבלה ב-README.md לציר זמן.'),
                    ],
                    reply: {
                        kind: 'terminal',
                        title: 'claude · ~/acme/web',
                        text: `> Draw our checkout as a flow, the payment service in the accent.

● Skill(plate) · type: flow · tokens: brand.tokens.json
● Read src/services/ (7 files)
● Write diagrams/checkout-flow.svg  14.2 kB · 9 nodes · 1 accent
● Write diagrams/checkout-flow.html

  Contrast AA ✓  Crossings 0 ✓  Fonts: Source Serif 4, JetBrains Mono

  Open diagrams/checkout-flow.html to review.`,
                    },
                },
                {
                    kind: 'cta',
                    id: 'start',
                    heading: tx('Your next diagram, without the second round.', 'התרשים הבא שלכם, בלי סבב תיקונים.'),
                    text: tx('Free and open source. Install it in a minute and ask for the diagram you have been putting off.', 'חינמית ובקוד פתוח. מתקינים בדקה ומבקשים את התרשים שדחיתם.'),
                },
            ],
        },
        {
            id: 'gallery',
            nav: tx('Gallery', 'גלריה'),
            hero: {
                layout: 'page',
                eyebrow: tx('Gallery', 'גלריה'),
                title: tx('Forty-eight diagrams,', 'ארבעים ושמונה תרשימים,'),
                accent: tx('one system.', 'שיטה אחת.'),
                text: tx('Every type shares the same grid, type scale and single accent, so a doc full of them reads as one.', 'כל הסוגים חולקים אותה רשת, אותו סולם גופנים ואותו צבע הדגשה, כך שמסמך מלא בהם נקרא כיחידה אחת.'),
                noActions: true,
            },
            sections: [
                {
                    kind: 'bento',
                    id: 'types',
                    heading: tx('A few of the types', 'כמה מהסוגים'),
                    tiles: [
                        {
                            id: 'flow',
                            wide: true,
                            title: tx('Flow', 'תהליך'),
                            text: tx('Services and the calls between them, one direction, no crossings.', 'שירותים והקריאות ביניהם, בכיוון אחד, בלי הצטלבויות.'),
                            picture: {
                                kind: 'flow',
                                nodes: [
                                    { id: 'web', label: 'web', note: tx('Next.js', 'Next.js') },
                                    { id: 'api', label: 'api', note: tx('REST', 'REST') },
                                    { id: 'payments', label: 'payments', note: tx('the one that matters', 'זה שחשוב'), accent: true },
                                    { id: 'ledger', label: 'ledger', note: tx('Postgres', 'Postgres') },
                                ],
                            },
                        },
                        {
                            id: 'layers',
                            title: tx('Exploded stack', 'ערימה מפורקת'),
                            text: tx('An axonometric stack for a platform’s layers.', 'ערימה איזומטרית לשכבות של פלטפורמה.'),
                            picture: {
                                kind: 'layers',
                                caption: tx('Fig. 12 — Platform', 'איור 12 — פלטפורמה'),
                                layers: [
                                    { label: 'edge', note: tx('CDN and WAF', 'CDN ו-WAF') },
                                    { label: 'compute', note: tx('Containers', 'קונטיינרים'), accent: true },
                                    { label: 'storage', note: tx('Disks and buckets', 'דיסקים ודליים') },
                                ],
                            },
                        },
                        {
                            id: 'kpis',
                            title: tx('Figures over a line', 'נתונים מעל קו'),
                            text: tx('A small dashboard for a report: three numbers and their trend.', 'לוח קטן לדוח: שלושה מספרים והמגמה שלהם.'),
                            picture: {
                                kind: 'dashboard',
                                title: 'Q3 · signups',
                                figures: [
                                    { label: tx('Signups', 'הרשמות'), value: '18.4k' },
                                    { label: tx('Activated', 'הופעלו'), value: '61%' },
                                ],
                                series: [12, 14, 13, 17, 19, 18, 22, 25, 24, 28],
                            },
                        },
                        {
                            id: 'table',
                            title: tx('Comparison table', 'טבלת השוואה'),
                            text: tx('Options against criteria, the chosen row in the accent.', 'אפשרויות מול קריטריונים, והשורה שנבחרה בצבע ההדגשה.'),
                            picture: {
                                kind: 'table',
                                title: 'queues.svg',
                                query: '-- options, compared',
                                columns: ['option', 'ordering', 'cost'],
                                rows: [
                                    ['SQS', 'none', '$'],
                                    ['Kafka', 'per partition', '$$$'],
                                    ['Postgres', 'per key', '$'],
                                ],
                            },
                        },
                        {
                            id: 'pipeline',
                            wide: true,
                            title: tx('Pipeline', 'צינור'),
                            text: tx('Stages in order, with how long each took and the one that failed.', 'שלבים לפי הסדר, כמה זמן לקח כל אחד ואיזה נכשל.'),
                            picture: {
                                kind: 'pipeline',
                                title: 'release.svg',
                                steps: [
                                    { name: tx('Build', 'בנייה'), seconds: 84, state: 'passed' },
                                    { name: tx('Test', 'בדיקות'), seconds: 212, state: 'passed' },
                                    { name: tx('Migrate', 'הגירה'), seconds: 31, state: 'failed' },
                                    { name: tx('Deploy', 'פריסה'), seconds: 0, state: 'queued' },
                                ],
                            },
                        },
                        { id: 'quadrant', title: tx('Quadrant', 'מטריצה'), text: tx('Two axes, four boxes, and only the items worth naming.', 'שני צירים, ארבע תיבות, ורק הפריטים ששווה לתת להם שם.'), figure: '2×2' },
                        { id: 'timeline', title: tx('Timeline', 'ציר זמן'), text: tx('Milestones on one line, the next one in the accent.', 'אבני דרך על קו אחד, והבאה בתור בצבע ההדגשה.'), icon: 'timeline' },
                        { id: 'sequence', title: tx('Sequence', 'רצף'), text: tx('Who calls whom, in order, with the slow reply marked.', 'מי קורא למי, לפי הסדר, עם התשובה האיטית מסומנת.'), icon: 'sync' },
                    ],
                },
                {
                    kind: 'stats',
                    id: 'numbers',
                    heading: tx('By the numbers', 'במספרים'),
                    figures: [
                        { id: 'types', value: '48', label: tx('diagram types', 'סוגי תרשימים') },
                        { id: 'agents', value: '4', label: tx('agents supported', 'סוכנים נתמכים') },
                        { id: 'size', value: '16 kB', label: tx('median SVG', 'SVG חציוני') },
                        { id: 'stars', value: '9.2k', label: tx('stars on GitHub', 'כוכבים ב-GitHub') },
                    ],
                },
            ],
        },
        {
            id: 'install',
            nav: tx('Install', 'התקנה'),
            hero: {
                layout: 'page',
                eyebrow: tx('Install', 'התקנה'),
                title: tx('Three steps,', 'שלושה צעדים,'),
                accent: tx('then ask.', 'ואז מבקשים.'),
                text: tx('Install the skill, give it your brand, and ask for the first diagram.', 'מתקינים את המיומנות, נותנים לה את המותג שלכם ומבקשים את התרשים הראשון.'),
                noActions: true,
            },
            sections: [
                {
                    kind: 'steps',
                    id: 'steps',
                    heading: tx('Set it up', 'הגדרה'),
                    items: [
                        { title: tx('Install the skill', 'מתקינים את המיומנות'), text: tx('In Claude Code, from the plugin marketplace. Other agents: see the Home page.', 'ב-Claude Code, מחנות התוספים. לסוכנים אחרים — בדף הבית.'), code: '/plugin install plate@plate-dev' },
                        {
                            title: tx('Give it your brand', 'נותנים לה את המותג'),
                            text: tx('A small tokens file: your fonts, your ink and the one accent. Skip it to use Plate’s own.', 'קובץ אסימונים קטן: הגופנים, הדיו וצבע ההדגשה היחיד. בלעדיו — Plate משתמשת בשלה.'),
                            code: `{
  "font": { "title": "Source Serif 4", "label": "JetBrains Mono" },
  "ink": "#1c1917",
  "paper": "#faf7f2",
  "accent": "#c2410c"
}`,
                        },
                        { title: tx('Ask for a diagram', 'מבקשים תרשים'), text: tx('Name the type or let the skill pick one. It writes the SVG and an HTML page beside it.', 'מציינים סוג או נותנים למיומנות לבחור. היא כותבת את ה-SVG ודף HTML לצידו.'), code: '> Draw how a request reaches our database, as layers.' },
                    ],
                },
                {
                    kind: 'agentPrompt',
                    id: 'agent',
                    heading: tx('Or let your agent do it', 'או שהסוכן יעשה את זה'),
                    intro: tx('Paste this into your coding agent in the repository you want diagrams for.', 'מדביקים את זה בסוכן הקוד, במאגר שרוצים בשבילו תרשימים.'),
                    prompt: `Install the Plate diagram skill for this agent from https://github.com/plate-dev/plate.
Then read our brand colours and fonts from the design tokens in this repo
and write them to .plate/brand.tokens.json (one accent only).
Finally, draw docs/architecture.svg: a flow of our services from src/,
with the service that handles payments in the accent.`,
                    points: [tx('Installs the skill where your agent looks for it', 'מתקין את המיומנות במקום שהסוכן מחפש בו'), tx('Writes your brand tokens from the repo', 'כותב את אסימוני המותג מתוך המאגר'), tx('Draws a first architecture diagram', 'מצייר תרשים ארכיטקטורה ראשון')],
                },
                {
                    kind: 'faq',
                    id: 'faq',
                    heading: tx('Questions', 'שאלות'),
                    items: [
                        { id: 'cost', q: tx('Is it free?', 'זה בחינם?'), a: tx('The skill is MIT licensed. The hosted API, for drawing from your own backend, has a free tier of 500 diagrams a month.', 'המיומנות ברישיון MIT. ל-API המתארח, לציור מצד השרת שלכם, יש מסלול חינמי של 500 תרשימים בחודש.') },
                        { id: 'model', q: tx('Which models does it work with?', 'עם אילו מודלים זה עובד?'), a: tx('Any model your agent runs. The skill is instructions and references, not code.', 'כל מודל שהסוכן שלכם מריץ. המיומנות היא הוראות וחומרי עיון, לא קוד.') },
                        { id: 'edit', q: tx('Can I edit the SVG afterwards?', 'אפשר לערוך את ה-SVG אחר כך?'), a: tx('Yes. It is hand-readable SVG with named groups; open it in Figma or any editor.', 'כן. זה SVG קריא עם קבוצות בעלות שם; פותחים אותו ב-Figma או בכל עורך.') },
                        { id: 'rtl', q: tx('Does it handle right-to-left labels?', 'הוא מסתדר עם תוויות מימין לשמאל?'), a: tx('Yes. Ask in Hebrew or Arabic and the flow runs right to left, with the labels set accordingly.', 'כן. מבקשים בעברית או בערבית, והתהליך זורם מימין לשמאל, עם התוויות בהתאם.') },
                    ],
                },
            ],
        },
    ],
};
