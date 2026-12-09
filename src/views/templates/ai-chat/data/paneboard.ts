import type { Answer, ChatApp } from '../chatTypes';
import { tx } from './text';

/*
  Paneboard — a desktop control room that runs several coding agents at
  once, after AgentVera (the dark front page with a huge tight headline,
  "Today / With …" cards, the desk of terminal panes each with its status
  dot, branch and tokens, a permission to allow, its own composer, and the
  usage meters at the foot), Open WebUI's terminal (tool calls as single
  lines) and Kimi's task centre. Its assistant, Foreman, sees every pane
  and answers questions about running them.
*/

/** Machine text — a tool call, a count, a command — the same in both languages. */
const same = (text: string) => tx(text, text);

const splitAnswer: Answer = {
    thought: {
        seconds: 8,
        lines: [
            tx('Three agents on one branch will collide in session.ts; give each its own branch and one owner per folder.', 'שלושה סוכנים על ענף אחד יתנגשו ב-session.ts; לכל אחד ענף משלו ובעלים אחד לכל תיקייה.'),
            tx('The tests have to follow the code, not race it — make the Tester wait for the Implementer.', 'הבדיקות צריכות לבוא אחרי הקוד, לא להתחרות בו — שה-Tester יחכה ל-Implementer.'),
            tx('The cheapest model is fine for docs; the expensive one only where design decisions are made.', 'המודל הזול מספיק לתיעוד; היקר — רק במקום שבו מתקבלות החלטות עיצוב.'),
        ],
    },
    text: tx(
        `Here's a split that keeps them out of each other's way. One owner per folder, one branch each, merged in order:

| Pane | CLI | Owns | Branch | Starts |
| --- | --- | --- | --- | --- |
| Architect | \`claude\` | The plan, \`src/auth/README.md\` | \`auth-plan\` | Now |
| Implementer | \`codex\` | \`src/auth/**\` | \`auth-refactor\` | When the plan is done |
| Tester | \`gemini\` | \`tests/auth/**\` | \`auth-tests\` | When the Implementer is done |

**Why this order:** the Architect writes the plan to a file, so the Implementer reads it instead of guessing; the Tester runs against real code, so its failures mean something.

I can turn this into a **flow** so each pane starts on its own when the one before finishes.`,
        `הנה חלוקה שתשאיר אותם אחד מחוץ לדרכו של השני. בעלים אחד לכל תיקייה, ענף לכל אחד, ומיזוג לפי הסדר:

| חלונית | CLI | אחראי על | ענף | מתחיל |
| --- | --- | --- | --- | --- |
| Architect | \`claude\` | התוכנית, \`src/auth/README.md\` | \`auth-plan\` | עכשיו |
| Implementer | \`codex\` | \`src/auth/**\` | \`auth-refactor\` | כשהתוכנית מוכנה |
| Tester | \`gemini\` | \`tests/auth/**\` | \`auth-tests\` | כשה-Implementer מסיים |

**למה בסדר הזה:** ה-Architect כותב את התוכנית לקובץ, כך שה-Implementer קורא אותה במקום לנחש; ה-Tester רץ מול קוד אמיתי, כך שלכישלונות שלו יש משמעות.

אפשר להפוך את זה ל**זרימה**, כך שכל חלונית תתחיל לבד כשהקודמת מסיימת.`,
    ),
    followUps: [tx('Make it a flow', 'להפוך את זה לזרימה'), tx('Add a reviewer at the end', 'להוסיף בודק קוד בסוף')],
};

const flowFile = `# paneboard.flow.yaml — each step starts when the one before it finishes.
name: auth-refactor
project: acme-web

steps:
  - id: plan
    agent: Architect
    cli: claude
    branch: auth-plan
    prompt: >
      Read src/auth/ and write a plan to src/auth/README.md:
      what moves, what is deleted, and the order.

  - id: build
    agent: Implementer
    cli: codex
    branch: auth-refactor
    after: plan
    prompt: Follow src/auth/README.md step by step. Commit after each step.

  - id: test
    agent: Tester
    cli: gemini
    branch: auth-tests
    after: build
    prompt: Write tests for every public function in src/auth/. Run them.
    on_fail: build        # hand the failures back to the Implementer

  - id: review
    agent: Reviewer
    cli: cursor-agent
    after: test
    review_only: true
    prompt: Review the diff of auth-refactor against main. List problems; change nothing.

limits:
  switch_account_at: 95%  # move to the next account before a limit stops the work
  ask_before: [shell, network, migrations]
`;

const flowAnswer: Answer = {
    steps: [
        { id: 'panes', icon: 'terminal', label: tx('Read the open panes', 'קריאת החלוניות הפתוחות'), detail: 'desk acme-web · 6 panes', result: tx('Architect, Implementer, Tester and Reviewer are free.', 'Architect, Implementer, Tester ו-Reviewer פנויים.') },
        { id: 'write', icon: 'code', label: tx('Wrote the flow', 'כתיבת הזרימה'), detail: 'paneboard.flow.yaml' },
    ],
    text: tx(
        `Here's the flow — open beside the chat. Four steps, each starting when the last one finishes:

1. **plan** — Architect writes the plan to a file.
2. **build** — Implementer follows it, a commit per step.
3. **test** — Tester writes and runs the tests; if they fail, the failures go back to **build**.
4. **review** — Reviewer reads the diff and changes nothing.

It asks you before any shell command, network call or migration. Save it in the project's root and press **Run flow** on the desk.`,
        `הנה הזרימה — פתוחה ליד הצ'אט. ארבעה שלבים, כל אחד מתחיל כשהקודם מסיים:

1. **plan** — ה-Architect כותב את התוכנית לקובץ.
2. **build** — ה-Implementer מבצע אותה, commit לכל שלב.
3. **test** — ה-Tester כותב ומריץ בדיקות; אם הן נכשלות, הכישלונות חוזרים ל-**build**.
4. **review** — ה-Reviewer קורא את השינויים ולא משנה כלום.

היא שואלת אותך לפני כל פקודת shell, קריאה לרשת או מיגרציה. שמרו אותה בתיקיית השורש של הפרויקט ולחצו **הרצת זרימה** בשולחן העבודה.`,
    ),
    artifact: { id: 'flow', kind: 'code', title: tx('Auth refactor flow', 'זרימת ה-refactor של האימות'), language: 'yaml', file: 'paneboard.flow.yaml', body: flowFile },
    followUps: [tx('Run it now', 'להריץ עכשיו'), tx('Use aider for the docs as a fifth step', 'להוסיף את aider לתיעוד כשלב חמישי')],
};

const limitAnswer: Answer = {
    steps: [
        { id: 'usage', icon: 'insights', label: tx('Read the usage meters', 'קריאת מדי השימוש'), detail: 'accounts: team 12% · week 40% · personal 96%', result: tx('Your personal account is nearly at its limit.', 'החשבון האישי שלך כמעט במגבלה.') },
        { id: 'docs', icon: 'doc', label: tx('Read the docs', 'קריאת התיעוד'), detail: 'docs.paneboard.example/limits', result: tx('Switching keeps the conversation and the branch.', 'המעבר שומר את השיחה ואת הענף.') },
    ],
    sources: [
        { id: 's1', title: tx('When an agent hits its limit', 'כשסוכן מגיע למגבלה'), site: 'docs.paneboard.example' },
        { id: 's2', title: tx('Adding a second account to an agent', 'הוספת חשבון שני לסוכן'), site: 'docs.paneboard.example' },
        { id: 's3', title: tx('How we carry context across accounts', 'איך אנחנו מעבירים הקשר בין חשבונות'), site: 'blog.paneboard.example' },
    ],
    text: tx(
        `Nothing stops. Your personal account is at **96%**, so when the Architect hits the limit, Paneboard does this [1]:

1. Pauses the pane at the end of its current step — never mid-edit.
2. Moves it to the next account you've added for \`claude\` (your team account, at 12%) [2].
3. Hands over a summary of the conversation, the plan file and the branch, so it picks up where it left off [3].

You'll see a toast when it happens. If no other account is free, the pane goes to **Waiting for you** instead of failing.`,
        `שום דבר לא נעצר. החשבון האישי שלך ב-**96%**, אז כשה-Architect יגיע למגבלה, Paneboard יעשה כך [1]:

1. יעצור את החלונית בסוף הצעד הנוכחי — אף פעם לא באמצע עריכה.
2. יעביר אותה לחשבון הבא שהוספת ל-\`claude\` (חשבון הצוות, ב-12%) [2].
3. יעביר סיכום של השיחה, את קובץ התוכנית ואת הענף, כך שהיא תמשיך מאיפה שהפסיקה [3].

כשזה יקרה תופיע הודעה קופצת. אם אין חשבון פנוי אחר, החלונית תעבור ל**ממתין לך** במקום להיכשל.`,
    ),
    followUps: [tx('Add another account', 'להוסיף חשבון נוסף')],
};

const agentsMd = tx(
    `# AGENTS.md — acme-web

Read this before you change anything. Every agent on this desk reads it at the start of a task.

## The project
- A Next-style web app in TypeScript; the API is in \`src/server/\`, the pages in \`src/app/\`.
- Package manager: **pnpm**. Never commit a \`package-lock.json\`.

## Commands
| What | Command |
| --- | --- |
| Install | \`pnpm install\` |
| Dev server | \`pnpm dev\` (port 3000) |
| Tests | \`pnpm test\` |
| Types and lint | \`pnpm check\` |

## Rules
- One branch per task, named after it. Never push to \`main\`.
- Run \`pnpm check\` and \`pnpm test\` before you say you are done.
- Ask before database migrations, new dependencies, or deleting files.
- Keep each commit to one change, with a message that says why.

## Who owns what
- \`src/auth/\` — the Implementer, until the refactor is merged.
- \`tests/\` — the Tester.
- \`docs/\` — the Docs agent.`,
    `# AGENTS.md — acme-web

קראו את זה לפני שאתם משנים משהו. כל סוכן בשולחן הזה קורא את הקובץ בתחילת משימה.

## הפרויקט
- אפליקציית ווב בסגנון Next ב-TypeScript; ה-API ב-\`src/server/\`, הדפים ב-\`src/app/\`.
- מנהל החבילות: **pnpm**. לעולם לא לעשות commit ל-\`package-lock.json\`.

## פקודות
| מה | פקודה |
| --- | --- |
| התקנה | \`pnpm install\` |
| שרת פיתוח | \`pnpm dev\` (פורט 3000) |
| בדיקות | \`pnpm test\` |
| טיפוסים ו-lint | \`pnpm check\` |

## כללים
- ענף לכל משימה, בשם שלה. לעולם לא לדחוף ל-\`main\`.
- להריץ \`pnpm check\` ו-\`pnpm test\` לפני שאומרים שסיימתם.
- לשאול לפני מיגרציות של מסד הנתונים, תלויות חדשות או מחיקת קבצים.
- כל commit — שינוי אחד, עם הודעה שאומרת למה.

## מי אחראי על מה
- \`src/auth/\` — ה-Implementer, עד שה-refactor ממוזג.
- \`tests/\` — ה-Tester.
- \`docs/\` — סוכן התיעוד.`,
);

const agentsMdAnswer: Answer = {
    steps: [
        { id: 'pkg', icon: 'doc', label: tx('Read package.json', 'קריאת package.json'), detail: 'Read(package.json)', result: tx('pnpm, with dev, test and check scripts.', 'pnpm, עם הסקריפטים dev, test ו-check.') },
        { id: 'tree', icon: 'folder', label: tx('Listed the source tree', 'רשימת עץ הקבצים'), detail: 'Glob(src/**)', result: tx('src/app, src/server, src/auth.', 'src/app, src/server, src/auth.') },
    ],
    text: tx(
        `I wrote an \`AGENTS.md\` for acme-web from your scripts and folders — it's open beside the chat. Every CLI on the desk reads it at the start of a task, so the rules live in one place instead of six prompts.

The part that saves the most trouble is **Who owns what**: two agents never edit the same folder at once.`,
        `כתבתי \`AGENTS.md\` ל-acme-web מתוך הסקריפטים והתיקיות שלך — הוא פתוח ליד הצ'אט. כל CLI בשולחן קורא אותו בתחילת משימה, כך שהכללים נמצאים במקום אחד במקום בשש הנחיות.

החלק שחוסך הכי הרבה צרות הוא **מי אחראי על מה**: שני סוכנים אף פעם לא עורכים את אותה תיקייה בו־זמנית.`,
    ),
    artifact: { id: 'agents-md', kind: 'document', title: same('AGENTS.md — acme-web'), file: 'AGENTS.md', body: agentsMd },
    followUps: [tx('Add our commit message style', 'להוסיף את סגנון הודעות ה-commit שלנו')],
};

const reviewAnswer: Answer = {
    text: tx(
        `A prompt for the Reviewer pane:

> Review the diff of \`auth-refactor\` against \`main\`. Don't change any file. List what you find as **must fix**, **should fix** and **nit**, each with the file and line. Look hardest at session expiry, error handling and anything that logs a token.

It names the branch, forbids edits, and asks for a list you can hand straight back to the Implementer.`,
        `הנחיה לחלונית ה-Reviewer:

> בדוק את השינויים ב-\`auth-refactor\` מול \`main\`. אל תשנה אף קובץ. רשום את מה שתמצא כ-**חובה לתקן**, **כדאי לתקן** ו-**הערה קטנה**, כל אחד עם הקובץ והשורה. שים לב במיוחד לתפוגת סשנים, לטיפול בשגיאות ולכל מקום שרושם טוקן ללוג.

היא נותנת את שם הענף, אוסרת עריכה, ומבקשת רשימה שאפשר להחזיר ישר ל-Implementer.`,
    ),
    drafts: [
        tx(
            `A shorter one:

> Read-only review of \`auth-refactor\` vs \`main\`. Output: must fix / should fix / nit, with file:line. Focus on sessions and tokens.`,
            `גרסה קצרה יותר:

> בדיקה לקריאה בלבד של \`auth-refactor\` מול \`main\`. פלט: חובה / כדאי / הערה, עם קובץ:שורה. התמקד בסשנים ובטוקנים.`,
        ),
        tx(
            `One that asks for a second opinion, not a list:

> You're the second pair of eyes on \`auth-refactor\`. Don't edit. Tell me the one thing you'd block the merge for, and why — then anything else in a line each.`,
            `גרסה שמבקשת דעה שנייה, לא רשימה:

> אתה זוג העיניים השני על \`auth-refactor\`. אל תערוך. תגיד לי את הדבר האחד שבגללו היית חוסם את המיזוג, ולמה — ואחר כך כל השאר, שורה לכל דבר.`,
        ),
    ],
    followUps: [tx('Send it to the Reviewer pane', 'לשלוח לחלונית ה-Reviewer')],
};

const tokensAnswer: Answer = {
    steps: [
        { id: 'log', icon: 'doc', label: tx("Read the Tester's log", 'קריאת הלוג של ה-Tester'), detail: 'pane tester · 61.2k tokens', result: tx('Four full test runs, each pasted back whole.', 'ארבע הרצות בדיקה מלאות, כל אחת הודבקה בחזרה במלואה.') },
        { id: 'sum', icon: 'calculate', label: tx('Added up where it went', 'סיכום לאן זה הלך'), detail: 'test output 41k · files read 14k · replies 6k' },
    ],
    text: tx(
        `Two-thirds of it was **test output**. The Tester ran the whole suite four times and read every line back each time — 41k tokens of passing tests.

- Tell it to run only the failing file: \`pnpm test tests/auth --reporter=dot\`.
- Or add to \`AGENTS.md\`: *"Show only failures from test runs."*

Either should bring a run like this under 20k.`,
        `שני שלישים מזה היו **פלט של בדיקות**. ה-Tester הריץ את כל הבדיקות ארבע פעמים וקרא כל שורה בחזרה בכל פעם — 41k טוקנים של בדיקות שעברו.

- אמרו לו להריץ רק את הקובץ שנכשל: \`pnpm test tests/auth --reporter=dot\`.
- או הוסיפו ל-\`AGENTS.md\`: *"להציג רק כישלונות מהרצות בדיקה."*

כל אחת מהדרכים אמורה להוריד הרצה כזו מתחת ל-20k.`,
    ),
};

const phoneAnswer: Answer = {
    text: tx(
        `Yes. Connect the desk to a chat app on your phone in **Settings → Remote**, and every **Waiting for you** comes to you as a message with three buttons: *Allow once*, *Allow always* and *Reject*.

You can also write to a pane from there — the message lands in its composer as if you'd typed it at the desk. Your code stays on your machine; only the question and your answer travel.`,
        `כן. חברו את שולחן העבודה לאפליקציית צ'אט בטלפון ב**הגדרות ← שליטה מרחוק**, וכל **ממתין לך** יגיע אליכם כהודעה עם שלושה כפתורים: *לאשר פעם אחת*, *לאשר תמיד* ו*לדחות*.

אפשר גם לכתוב לחלונית משם — ההודעה נוחתת בתיבת הכתיבה שלה כאילו הקלדתם אותה בשולחן. הקוד נשאר על המחשב שלכם; רק השאלה והתשובה שלכם עוברות.`,
    ),
    followUps: [tx('Which steps should always ask?', 'אילו צעדים צריכים תמיד לשאול?')],
};

const fallback: Answer = {
    text: tx(
        `Foreman here — but this desk is a template, so I can't really read your message, and the panes are playing back a script.

In the real app I'd look at every pane, their branches and their limits, and answer from that. Try a suggestion, or write to one of the agents on the Workspace.`,
        `כאן Foreman — אבל שולחן העבודה הזה הוא תבנית, ולכן אני לא באמת יכול לקרוא את ההודעה שלך, והחלוניות מריצות תסריט.

באפליקציה האמיתית הייתי מסתכל על כל החלוניות, הענפים והמגבלות שלהן, ועונה מתוך זה. נסו אחת ההצעות, או כתבו לאחד הסוכנים בשולחן העבודה.`,
    ),
};

export const paneboard: ChatApp = {
    id: 'paneboard',
    name: 'Paneboard',
    kind: tx('A desktop control room running several coding agents at once', 'חדר בקרה שולחני שמריץ כמה סוכני קוד בבת אחת'),
    follows: ['AgentVera', 'Open WebUI', 'Kimi'],
    look: {
        scheme: 'dark',
        type: 'sans',
        slot: 6,
        corners: 'soft',
        nav: 'rail',
        navTone: 'plain',
        turns: 'rows',
        composer: 'box',
        empty: 'cards',
        send: 'primary',
        backdrop: 'glow',
        density: 'compact',
        avatar: true,
    },
    assistant: 'Foreman',
    greeting: tx('What should the desk do next?', 'מה השולחן עושה עכשיו?'),
    subline: tx('Foreman sees every pane: ask it to split the work, hand off, or explain what an agent did.', 'Foreman רואה כל חלונית: בקשו ממנו לחלק את העבודה, להעביר הלאה, או להסביר מה סוכן עשה.'),
    placeholder: tx('Ask about your agents, or tell them what to do…', 'שאלו על הסוכנים שלכם, או אמרו להם מה לעשות…'),
    disclaimer: tx('Foreman can be wrong. Agents act only on what you allow.', 'Foreman יכול לטעות. הסוכנים פועלים רק במה שאישרתם.'),
    models: [
        { id: 'foreman', name: 'Foreman 2', note: tx('Quick answers about your desk', 'תשובות מהירות על שולחן העבודה שלך') },
        { id: 'foreman-deep', name: 'Foreman 2 Deep', note: tx('Plans a split, writes flows, reads long logs', 'מתכנן חלוקה, כותב זרימות, קורא לוגים ארוכים'), badge: tx('Pro', 'Pro') },
        { id: 'foreman-local', name: 'Foreman Local', note: tx('Runs on your machine; nothing leaves it', 'רץ על המחשב שלך; שום דבר לא יוצא ממנו') },
    ],
    modes: [
        { id: 'plan', icon: 'think', label: tx('Plan first', 'קודם לתכנן') },
        { id: 'flow', icon: 'bolt', label: tx('Build a flow', 'לבנות זרימה') },
    ],
    suggestions: [
        { id: 'split', icon: 'work', label: tx('Split a refactor across three agents', 'לחלק refactor בין שלושה סוכנים'), prompt: tx('Split the auth refactor across three agents so they don’t collide', 'חלק את ה-refactor של האימות בין שלושה סוכנים כך שלא יתנגשו'), answer: splitAnswer },
        { id: 'flow', icon: 'bolt', label: tx('Chain build → test → review', 'לשרשר בנייה ← בדיקה ← סקירה'), prompt: tx('Make a flow: plan, build, test, then review', 'בנה זרימה: תכנון, בנייה, בדיקה ואז סקירה'), answer: flowAnswer },
        { id: 'limit', icon: 'insights', label: tx('What if an agent hits its limit?', 'מה אם סוכן מגיע למגבלה?'), prompt: tx('What happens when the Architect hits its usage limit?', 'מה קורה כשה-Architect מגיע למגבלת השימוש?'), answer: limitAnswer },
        { id: 'agents-md', icon: 'doc', label: tx('Write AGENTS.md for this repo', 'לכתוב AGENTS.md למאגר'), prompt: tx('Write an AGENTS.md for acme-web that every agent will follow', 'כתוב AGENTS.md ל-acme-web שכל הסוכנים יפעלו לפיו'), answer: agentsMdAnswer },
    ],
    conversations: [
        {
            id: 'split',
            title: tx('Splitting the auth refactor', 'חלוקת ה-refactor של האימות'),
            when: 'today',
            pinned: true,
            turns: [
                { role: 'user', id: 'split-u1', text: tx("I want three agents on the auth refactor without them stepping on each other. How do I split it?", 'אני רוצה שלושה סוכנים על ה-refactor של האימות בלי שידרכו אחד לשני על הרגליים. איך לחלק?') },
                { role: 'assistant', id: 'split-a1', answer: splitAnswer, model: 'foreman-deep' },
                { role: 'user', id: 'split-u2', text: tx('Good. Make it a flow, with a reviewer at the end.', 'טוב. תהפוך את זה לזרימה, עם בודק בסוף.') },
                { role: 'assistant', id: 'split-a2', answer: flowAnswer, model: 'foreman-deep' },
            ],
        },
        {
            id: 'limit',
            title: tx('Architect at 96%', 'ה-Architect ב-96%'),
            when: 'today',
            turns: [
                { role: 'user', id: 'limit-u1', text: tx("The Architect's account is at 96%. Will it just stop mid-task?", 'החשבון של ה-Architect ב-96%. הוא פשוט ייעצר באמצע המשימה?') },
                { role: 'assistant', id: 'limit-a1', answer: limitAnswer, model: 'foreman' },
            ],
        },
        {
            id: 'tokens',
            title: tx('Where the Tester’s tokens went', 'לאן הלכו הטוקנים של ה-Tester'),
            when: 'yesterday',
            turns: [
                { role: 'user', id: 'tokens-u1', text: tx('Why did the Tester burn 61k tokens on one task?', 'למה ה-Tester שרף 61k טוקנים על משימה אחת?') },
                { role: 'assistant', id: 'tokens-a1', answer: tokensAnswer, model: 'foreman' },
            ],
        },
        {
            id: 'agents-md',
            title: tx('AGENTS.md for acme-web', 'AGENTS.md ל-acme-web'),
            when: 'week',
            turns: [
                { role: 'user', id: 'agents-md-u1', text: tx('Write an AGENTS.md for acme-web. Every agent keeps forgetting we use pnpm.', 'כתוב AGENTS.md ל-acme-web. כל הסוכנים שוכחים כל הזמן שאנחנו משתמשים ב-pnpm.'), files: [{ name: 'package.json', kind: 'code', size: '3 KB' }] },
                { role: 'assistant', id: 'agents-md-a1', answer: agentsMdAnswer, model: 'foreman-deep' },
            ],
        },
        {
            id: 'review',
            title: tx('A prompt for the Reviewer', 'הנחיה ל-Reviewer'),
            when: 'week',
            turns: [
                { role: 'user', id: 'review-u1', text: tx('Write me a prompt for the Reviewer pane — it keeps rewriting code instead of reviewing it.', 'כתוב לי הנחיה לחלונית ה-Reviewer — הוא כל הזמן משכתב קוד במקום לבדוק אותו.') },
                { role: 'assistant', id: 'review-a1', answer: reviewAnswer, model: 'foreman' },
            ],
        },
        {
            id: 'phone',
            title: tx('Approving from my phone', 'אישור מהטלפון'),
            when: 'month',
            turns: [
                { role: 'user', id: 'phone-u1', text: tx('Can I answer "Waiting for you" from my phone when I’m away from the desk?', 'אפשר לענות ל"ממתין לך" מהטלפון כשאני לא ליד המחשב?') },
                { role: 'assistant', id: 'phone-a1', answer: phoneAnswer, model: 'foreman-local' },
            ],
        },
    ],
    replies: [
        { keywords: ['split', 'parallel', 'three agents', 'לחלק', 'במקביל'], answer: splitAnswer },
        { keywords: ['flow', 'chain', 'pipeline', 'זרימה', 'לשרשר'], answer: flowAnswer },
        { keywords: ['limit', 'quota', 'account', 'מגבלה', 'חשבון'], answer: limitAnswer },
        { keywords: ['agents.md', 'rules', 'conventions', 'כללים'], answer: agentsMdAnswer },
        { keywords: ['review', 'reviewer', 'סקירה', 'בודק'], answer: reviewAnswer },
        { keywords: ['token', 'cost', 'טוקנים', 'עלות'], answer: tokensAnswer },
    ],
    fallback,
    user: { name: 'Ido Ben-David', plan: tx('Pro · 3 seats', 'Pro · 3 מושבים') },
    screens: [
        {
            id: '',
            kind: 'landing',
            nav: tx('Home', 'בית'),
            icon: 'home',
            eyebrow: tx('New: flows that hand one agent’s work to the next', 'חדש: זרימות שמעבירות את העבודה מסוכן לסוכן'),
            title: tx('Every coding agent you run,', 'כל סוכן קוד שאתם מריצים,'),
            accent: tx('on one desk.', 'על שולחן אחד.'),
            text: tx(
                'Paneboard opens your agents side by side, a real terminal each, per project. See who is working and who is waiting for you, hand work from one to the next, and keep going when a limit hits.',
                'Paneboard פותח את הסוכנים שלכם זה לצד זה, טרמינל אמיתי לכל אחד, לפי פרויקט. רואים מי עובד ומי מחכה לכם, מעבירים עבודה מאחד לשני, וממשיכים גם כשמגיעים למגבלה.',
            ),
            sections: [
                {
                    kind: 'features',
                    id: 'features',
                    heading: tx('Agents write the code. Paneboard handles everything around it.', 'הסוכנים כותבים את הקוד. Paneboard מטפל בכל מה שמסביב.'),
                    items: [
                        { id: 'panes', icon: 'terminal', title: tx('A pane per agent', 'חלונית לכל סוכן'), text: tx('Real terminals in a grid · a status dot each · its branch and tokens in the header', 'טרמינלים אמיתיים ברשת · נקודת מצב לכל אחד · הענף והטוקנים בכותרת') },
                        { id: 'flows', icon: 'bolt', title: tx('Flows', 'זרימות'), text: tx('One agent finishes, the next starts · failures go back automatically', 'סוכן אחד מסיים, הבא מתחיל · כישלונות חוזרים אוטומטית') },
                        { id: 'limits', icon: 'insights', title: tx('Limits don’t stop the work', 'מגבלות לא עוצרות את העבודה'), text: tx('Switches account at the end of a step · carries the context across', 'מחליף חשבון בסוף צעד · מעביר את ההקשר הלאה') },
                        { id: 'review', icon: 'compare', title: tx('A second model reviews', 'מודל שני בודק'), text: tx('Read-only review of every branch · findings sent back to the author', 'סקירה לקריאה בלבד של כל ענף · הממצאים חוזרים לכותב') },
                        { id: 'permissions', icon: 'shield', title: tx('Permissions in one place', 'הרשאות במקום אחד'), text: tx('Allow once, always, or reject · from the desk or your phone', 'לאשר פעם אחת, תמיד, או לדחות · מהשולחן או מהטלפון') },
                        { id: 'local', icon: 'lock', title: tx('Your code stays home', 'הקוד נשאר בבית'), text: tx('Runs on your machine · no code passes through our servers', 'רץ על המחשב שלכם · שום קוד לא עובר דרך השרתים שלנו') },
                    ],
                },
                {
                    kind: 'steps',
                    id: 'steps',
                    heading: tx('Up and running in three steps', 'מוכנים לעבודה בשלושה צעדים'),
                    items: [
                        { id: 'open', title: tx('Open a project', 'פותחים פרויקט'), text: tx('Point Paneboard at a folder. It finds the CLIs you already have installed.', 'מכוונים את Paneboard לתיקייה. הוא מוצא את ה-CLI שכבר מותקנים אצלכם.') },
                        { id: 'add', title: tx('Add your agents', 'מוסיפים סוכנים'), text: tx('Give each a name, a role and a branch. Drag them into the grid.', 'נותנים לכל אחד שם, תפקיד וענף. גוררים אותם לרשת.') },
                        { id: 'write', title: tx('Write to any of them', 'כותבים לכל אחד מהם'), text: tx('Each pane has its own composer — or ask Foreman to split the task for you.', 'לכל חלונית תיבת כתיבה משלה — או שמבקשים מ-Foreman לחלק את המשימה בשבילכם.') },
                    ],
                },
                {
                    kind: 'stats',
                    id: 'stats',
                    heading: tx('In numbers', 'במספרים'),
                    items: [
                        { id: 'clis', value: '20+', label: tx('coding CLIs supported', 'כלי CLI לקוד שנתמכים') },
                        { id: 'panes', value: '9', label: tx('panes on one desk', 'חלוניות בשולחן אחד') },
                        { id: 'context', value: '−48%', label: tx('context on a handed-off task', 'הקשר במשימה שהועברה') },
                        { id: 'trial', value: '14', label: tx('days of Pro, free', 'ימי Pro בחינם') },
                    ],
                },
                {
                    kind: 'beforeAfter',
                    id: 'day',
                    heading: tx('What changes in your day', 'מה משתנה ביום שלכם'),
                    beforeLabel: tx('Today', 'היום'),
                    afterLabel: tx('With Paneboard', 'עם Paneboard'),
                    items: [
                        { id: 'tabs', before: tx('Six terminal tabs, and you lose track of which one is waiting for an answer.', 'שש לשוניות טרמינל, ואתם מאבדים את הקשר איזו מהן מחכה לתשובה.'), after: tx('One grid. A dot shows who is waiting, and a toast tells you when.', 'רשת אחת. נקודה מראה מי מחכה, והודעה קופצת אומרת מתי.') },
                        { id: 'handoff', before: tx('You copy one agent’s summary and paste it into the next.', 'אתם מעתיקים את הסיכום של סוכן אחד ומדביקים אותו בבא.'), after: tx('A flow hands it over the moment the first one finishes.', 'זרימה מעבירה אותו ברגע שהראשון מסיים.') },
                        { id: 'limit', before: tx('A limit hits at 4 pm and the work waits until tomorrow.', 'מגיעים למגבלה בארבע אחר הצהריים והעבודה מחכה למחר.'), after: tx('The pane moves to your next account and carries on.', 'החלונית עוברת לחשבון הבא שלכם וממשיכה.') },
                        { id: 'review', before: tx('You review every diff yourself, late.', 'אתם בודקים כל שינוי בעצמכם, באיחור.'), after: tx('A second model reads it first and sends the findings back.', 'מודל שני קורא אותו קודם ומחזיר את הממצאים.') },
                    ],
                },
                {
                    kind: 'quotes',
                    id: 'quotes',
                    heading: tx('From people who run more than one agent', 'מאנשים שמריצים יותר מסוכן אחד'),
                    items: [
                        { id: 'tamar', name: 'Tamar Golan', role: tx('Staff engineer, a payments startup', 'מהנדסת בכירה, סטארטאפ תשלומים'), quote: tx('I stopped babysitting terminals. I look at the dots, answer the one that’s waiting, and get back to my own work.', 'הפסקתי לשמור על טרמינלים. אני מסתכלת על הנקודות, עונה למי שמחכה, וחוזרת לעבודה שלי.') },
                        { id: 'rafael', name: 'Rafael Ortiz', role: tx('Solo founder', 'מייסד יחיד'), quote: tx('The flow from build to test to review is the whole product for me. I write the task once and come back to a reviewed branch.', 'הזרימה מבנייה לבדיקה לסקירה היא כל המוצר מבחינתי. אני כותב את המשימה פעם אחת וחוזר לענף שכבר נבדק.') },
                        { id: 'mei', name: 'Mei Chen', role: tx('Tech lead, an agency of nine', 'ראש צוות טכני, סוכנות של תשעה'), quote: tx('Account switching alone paid for the team plan in the first week.', 'רק המעבר בין חשבונות החזיר את המחיר של תוכנית הצוות בשבוע הראשון.') },
                    ],
                },
                {
                    kind: 'faq',
                    id: 'faq',
                    heading: tx('Questions', 'שאלות'),
                    items: [
                        { id: 'which', q: tx('Which agents does it run?', 'אילו סוכנים הוא מריץ?'), a: tx('Any coding CLI you can start in a terminal: claude, codex, gemini, cursor-agent, aider and more, or your own command.', 'כל CLI לקוד שאפשר להפעיל בטרמינל: claude, codex, gemini, cursor-agent, aider ועוד, או פקודה משלכם.') },
                        { id: 'keys', q: tx('Do I need new API keys?', 'צריך מפתחות API חדשים?'), a: tx('No. Each CLI keeps its own sign-in; Paneboard only starts it and reads what it prints.', 'לא. כל CLI שומר על ההתחברות שלו; Paneboard רק מפעיל אותו וקורא מה שהוא מדפיס.') },
                        { id: 'code', q: tx('Does my code leave my machine?', 'הקוד שלי יוצא מהמחשב?'), a: tx('Only to the agents you run, as they already would. Paneboard itself sends no code anywhere.', 'רק לסוכנים שאתם מריצים, כמו שהם עושים ממילא. Paneboard עצמו לא שולח קוד לשום מקום.') },
                        { id: 'os', q: tx('Which systems does it run on?', 'על אילו מערכות הוא רץ?'), a: tx('macOS, Windows and Linux.', 'macOS,‏ Windows ו-Linux.') },
                    ],
                },
                { kind: 'cta', id: 'cta', heading: tx('Bring your agents to one desk.', 'הביאו את הסוכנים שלכם לשולחן אחד.'), text: tx('Free for one project and three agents. No card needed.', 'חינם לפרויקט אחד ושלושה סוכנים. בלי כרטיס אשראי.') },
            ],
        },
        {
            id: 'workspace',
            kind: 'desk',
            nav: tx('Workspace', 'שולחן עבודה'),
            icon: 'terminal',
            title: tx('Workspace', 'שולחן עבודה'),
            project: 'acme-web',
            branch: 'main',
            panes: [
                {
                    id: 'architect',
                    name: tx('Architect', 'Architect'),
                    cli: 'claude',
                    icon: 'sparkle',
                    slot: 1,
                    status: 'working',
                    branch: 'auth-plan',
                    tokens: '18k',
                    lines: [
                        { kind: 'user', text: tx('Plan the move from cookies to signed sessions. Write it to src/auth/README.md.', 'תכנן את המעבר מעוגיות לסשנים חתומים. כתוב את זה ל-src/auth/README.md.') },
                        { kind: 'tool', text: same('Read(src/auth/session.ts)') },
                        { kind: 'tool', text: same('Read(src/auth/middleware.ts)') },
                        { kind: 'tool', text: same('Grep("getSession", src/)') },
                        { kind: 'text', text: tx('14 call sites use getSession. I’ll group them by route and move them in three steps.', '14 מקומות קוראים ל-getSession. אקבץ אותם לפי נתיב ואעביר אותם בשלושה שלבים.') },
                        { kind: 'tool', text: same('Write(src/auth/README.md)') },
                    ],
                    reply: [
                        { kind: 'text', text: tx('Got it — adding that to the plan.', 'הבנתי — מוסיף את זה לתוכנית.') },
                        { kind: 'tool', text: same('Update(src/auth/README.md)') },
                        { kind: 'diff', text: same('+9 −2 src/auth/README.md') },
                        { kind: 'text', text: tx('The plan now has four steps. The Implementer can start.', 'בתוכנית יש עכשיו ארבעה שלבים. ה-Implementer יכול להתחיל.') },
                    ],
                },
                {
                    id: 'implementer',
                    name: tx('Implementer', 'Implementer'),
                    cli: 'codex',
                    icon: 'code',
                    slot: 0,
                    status: 'waiting',
                    branch: 'auth-refactor',
                    tokens: '24k',
                    permission: tx('Run `pnpm prisma migrate dev --name sessions`', 'להריץ `pnpm prisma migrate dev --name sessions`'),
                    lines: [
                        { kind: 'tool', text: same('Read(src/auth/README.md)') },
                        { kind: 'tool', text: same('Update(src/auth/session.ts)') },
                        { kind: 'diff', text: same('+48 −31 src/auth/session.ts') },
                        { kind: 'tool', text: same('Update(prisma/schema.prisma)') },
                        { kind: 'diff', text: same('+12 −0 prisma/schema.prisma') },
                        { kind: 'text', text: tx('The schema needs a Session table. I need to run a migration.', 'הסכמה צריכה טבלת Session. אני צריך להריץ מיגרציה.') },
                    ],
                    reply: [
                        { kind: 'tool', text: same('Bash(pnpm prisma migrate dev --name sessions)') },
                        { kind: 'ok', text: same('Migration 20261130_sessions applied') },
                        { kind: 'tool', text: same('Update(src/auth/middleware.ts)') },
                        { kind: 'diff', text: same('+22 −17 src/auth/middleware.ts') },
                        { kind: 'text', text: tx('Step two of four done. Moving on to the API routes.', 'שלב שניים מתוך ארבעה הושלם. עובר לנתיבי ה-API.') },
                    ],
                },
                {
                    id: 'tester',
                    name: tx('Tester', 'Tester'),
                    cli: 'gemini',
                    icon: 'science',
                    slot: 3,
                    status: 'done',
                    branch: 'auth-tests',
                    tokens: '61k',
                    lines: [
                        { kind: 'tool', text: same('Write(tests/auth/session.test.ts)') },
                        { kind: 'tool', text: same('Bash(pnpm test tests/auth)') },
                        { kind: 'ok', text: same('40 passed') },
                        { kind: 'text', text: tx('All session tests pass, expiry and refresh included.', 'כל בדיקות הסשן עוברות, כולל תפוגה ורענון.') },
                    ],
                    reply: [
                        { kind: 'text', text: tx('Running only the failing file this time.', 'הפעם מריץ רק את הקובץ שנכשל.') },
                        { kind: 'tool', text: same('Bash(pnpm test tests/auth/middleware.test.ts --reporter=dot)') },
                        { kind: 'ok', text: same('12 passed') },
                    ],
                },
                {
                    id: 'reviewer',
                    name: tx('Reviewer', 'Reviewer'),
                    cli: 'cursor-agent',
                    icon: 'compare',
                    slot: 4,
                    status: 'idle',
                    branch: 'auth-refactor',
                    tokens: '3k',
                    lines: [{ kind: 'text', text: tx('Waiting for the Tester. I’ll review auth-refactor against main, read-only.', 'מחכה ל-Tester. אבדוק את auth-refactor מול main, לקריאה בלבד.') }],
                    reply: [
                        { kind: 'tool', text: same('Bash(git diff main...auth-refactor --stat)') },
                        { kind: 'diff', text: same('+131 −62 across 7 files') },
                        { kind: 'text', text: tx('Must fix: middleware.ts logs the session token on line 41.', 'חובה לתקן: middleware.ts רושם את טוקן הסשן ללוג בשורה 41.') },
                        { kind: 'text', text: tx('Should fix: no test for an expired session on a POST.', 'כדאי לתקן: אין בדיקה לסשן שפג בבקשת POST.') },
                    ],
                },
                {
                    id: 'docs',
                    name: tx('Docs', 'תיעוד'),
                    cli: 'aider',
                    icon: 'write',
                    slot: 5,
                    status: 'working',
                    branch: 'auth-docs',
                    tokens: '7k',
                    lines: [
                        { kind: 'tool', text: same('Read(docs/auth.md)') },
                        { kind: 'text', text: tx('The sign-in page still describes cookies. Rewriting the "How sessions work" section.', 'דף ההתחברות עדיין מתאר עוגיות. כותב מחדש את הסעיף "איך סשנים עובדים".') },
                        { kind: 'tool', text: same('Edit(docs/auth.md)') },
                        { kind: 'diff', text: same('+26 −19 docs/auth.md') },
                    ],
                    reply: [
                        { kind: 'text', text: tx('Adding a short migration note for existing users.', 'מוסיף הערת מעבר קצרה למשתמשים קיימים.') },
                        { kind: 'tool', text: same('Edit(docs/upgrading.md)') },
                        { kind: 'diff', text: same('+11 −0 docs/upgrading.md') },
                    ],
                },
                {
                    id: 'dev-server',
                    name: tx('Dev server', 'שרת פיתוח'),
                    cli: 'pnpm dev',
                    icon: 'terminal',
                    slot: 6,
                    status: 'working',
                    branch: 'main',
                    tokens: '—',
                    lines: [
                        { kind: 'text', text: same('▲ ready on http://localhost:3000') },
                        { kind: 'ok', text: same('compiled /login in 412 ms') },
                        { kind: 'ok', text: same('compiled /api/session in 96 ms') },
                    ],
                    reply: [
                        { kind: 'text', text: same('↻ restarting…') },
                        { kind: 'ok', text: same('ready on http://localhost:3000') },
                        { kind: 'ok', text: same('compiled / in 588 ms') },
                    ],
                },
            ],
            usage: [
                { id: 'team', label: tx('Team', 'צוות'), value: 12 },
                { id: 'week', label: tx('This week', 'השבוע'), value: 40 },
                { id: 'personal', label: tx('Personal', 'אישי'), value: 96 },
            ],
        },
        { id: 'assistant', kind: 'chat', nav: tx('Assistant', 'עוזר'), icon: 'chat' },
        {
            id: 'agents',
            kind: 'explore',
            nav: tx('Agents', 'סוכנים'),
            icon: 'explore',
            title: tx('Agents that run on Paneboard', 'סוכנים שרצים ב-Paneboard'),
            intro: tx('Any coding CLI you can start in a terminal gets a pane. These are the ones Paneboard knows best: it reads their tool calls, their permission prompts and their limits.', 'כל CLI לקוד שאפשר להפעיל בטרמינל מקבל חלונית. אלה המוכרים ל-Paneboard הכי טוב: הוא קורא את הקריאות לכלים, בקשות ההרשאה והמגבלות שלהם.'),
            categories: [
                { id: 'labs', label: tx('From model makers', 'מיצרני מודלים') },
                { id: 'editors', label: tx('From editors', 'מעורכי קוד') },
                { id: 'open', label: tx('Open source', 'קוד פתוח') },
                { id: 'yours', label: tx('Your own', 'משלכם') },
            ],
            featured: ['claude', 'codex'],
            agents: [
                { id: 'claude', icon: 'sparkle', by: 'Anthropic', category: 'labs', stat: '$ claude', name: same('Claude Code'), description: tx('An agent in the terminal that reads, edits and runs your code. Paneboard shows its tool calls and its permission prompts in the pane.', 'סוכן בטרמינל שקורא, עורך ומריץ את הקוד שלכם. Paneboard מציג בחלונית את הקריאות לכלים ואת בקשות ההרשאה שלו.'), greeting: tx('A new Claude Code pane. What’s the task?', 'חלונית Claude Code חדשה. מה המשימה?'), starters: [tx('Plan a refactor and write it to a file', 'לתכנן refactor ולכתוב אותו לקובץ')] },
                { id: 'codex', icon: 'code', by: 'OpenAI', category: 'labs', stat: '$ codex', name: same('Codex CLI'), description: tx('A coding agent that works through a task step by step and asks before it runs commands.', 'סוכן קוד שמתקדם במשימה צעד אחר צעד ושואל לפני שהוא מריץ פקודות.'), greeting: tx('A new Codex pane. What should it build?', 'חלונית Codex חדשה. מה לבנות?'), starters: [tx('Implement the plan in README.md', 'לממש את התוכנית שב-README.md')] },
                { id: 'gemini', icon: 'idea', by: 'Google', category: 'labs', stat: '$ gemini', name: same('Gemini CLI'), description: tx('A terminal agent with a long context — good for reading a whole test suite at once.', 'סוכן טרמינל עם הקשר ארוך — טוב לקריאת כל חבילת הבדיקות בבת אחת.'), greeting: tx('A new Gemini pane. What should it look at?', 'חלונית Gemini חדשה. על מה להסתכל?') },
                { id: 'cursor-agent', icon: 'compare', by: 'Cursor', category: 'editors', stat: '$ cursor-agent', name: same('Cursor Agent'), description: tx('The editor’s agent, from the command line — handy as a read-only reviewer.', 'הסוכן של העורך, משורת הפקודה — שימושי כבודק לקריאה בלבד.'), greeting: tx('A new Cursor Agent pane. Review or write?', 'חלונית Cursor Agent חדשה. לבדוק או לכתוב?') },
                { id: 'aider', icon: 'write', by: 'Aider', category: 'open', stat: '$ aider', name: same('Aider'), description: tx('Pair programming in the terminal; commits each change with a message. Works with many models.', 'תכנות בזוג בטרמינל; עושה commit לכל שינוי עם הודעה. עובד עם הרבה מודלים.'), greeting: tx('A new Aider pane. Which files should it open?', 'חלונית Aider חדשה. אילו קבצים לפתוח?') },
                { id: 'dev-server', icon: 'terminal', by: 'Paneboard', category: 'yours', stat: '$ pnpm dev', name: tx('Dev server', 'שרת פיתוח'), description: tx('Not an agent: your dev server in a pane, so agents can read its errors.', 'לא סוכן: שרת הפיתוח שלכם בחלונית, כדי שהסוכנים יוכלו לקרוא את השגיאות שלו.'), greeting: tx('Which command starts your dev server?', 'איזו פקודה מפעילה את שרת הפיתוח שלכם?') },
                { id: 'custom', icon: 'tune', by: 'Paneboard', category: 'yours', stat: '$ …', name: tx('Any command', 'כל פקודה'), description: tx('Give a pane any command line, a name and a role. Paneboard reads what it prints.', 'תנו לחלונית שורת פקודה כלשהי, שם ותפקיד. Paneboard קורא מה שהיא מדפיסה.'), greeting: tx('Name it, give it a role, and the command to start it.', 'תנו לה שם, תפקיד, ואת הפקודה שמפעילה אותה.') },
            ],
        },
        {
            id: 'pricing',
            kind: 'pricing',
            nav: tx('Pricing', 'מחירים'),
            icon: 'payments',
            title: tx('Start free, grow with your team', 'מתחילים בחינם, גדלים עם הצוות'),
            intro: tx('Your agents’ own plans stay yours. Paneboard charges for the desk, not the tokens.', 'התוכניות של הסוכנים נשארות שלכם. Paneboard גובה על שולחן העבודה, לא על הטוקנים.'),
            plans: [
                { id: 'free', name: tx('Free', 'חינם'), monthly: 0, description: tx('For trying it on one project', 'כדי לנסות על פרויקט אחד'), features: [tx('One project', 'פרויקט אחד'), tx('Three agents at once', 'שלושה סוכנים בבת אחת'), tx('Permissions from the desk', 'הרשאות מהשולחן')], action: tx('Download', 'להורדה') },
                { id: 'pro', name: tx('Pro', 'Pro'), monthly: 12, yearly: 10, recommended: true, description: tx('For one developer, every project', 'למפתח אחד, כל הפרויקטים'), features: [tx('Unlimited projects and agents', 'פרויקטים וסוכנים ללא הגבלה'), tx('Flows and second-model review', 'זרימות וסקירה במודל שני'), tx('Account switching at a limit', 'מעבר חשבון במגבלה'), tx('Approve from your phone', 'אישור מהטלפון')], action: tx('Try Pro for 14 days', 'לנסות Pro ל-14 יום') },
                { id: 'team', name: tx('Team', 'צוות'), monthly: 18, yearly: 15, description: tx('Per seat, for two or more', 'למושב, לשניים ומעלה'), features: [tx('Everything in Pro', 'כל מה שב-Pro'), tx('Shared flows and AGENTS.md', 'זרימות ו-AGENTS.md משותפים'), tx('A team view of every desk', 'תצוגת צוות של כל השולחנות'), tx('One bill', 'חשבון אחד')], action: tx('Start a team', 'לפתוח צוות') },
            ],
            faq: [
                { id: 'tokens', q: tx('Do you charge for tokens?', 'אתם גובים על טוקנים?'), a: tx('No. Each agent uses its own account and plan; Paneboard never sees the bill.', 'לא. כל סוכן משתמש בחשבון ובתוכנית שלו; Paneboard לא רואה את החשבון.') },
                { id: 'seats', q: tx('What is a seat?', 'מה זה מושב?'), a: tx('A person who signs in. Their agents, however many, are included.', 'אדם שמתחבר. הסוכנים שלו, כמה שיהיו, כלולים.') },
                { id: 'cancel', q: tx('Can I cancel any time?', 'אפשר לבטל בכל זמן?'), a: tx('Yes. You keep Pro until the end of the period, then drop to Free with your projects intact.', 'כן. Pro נשאר עד סוף התקופה, ואז עוברים לחינם והפרויקטים נשמרים.') },
            ],
        },
    ],
};
