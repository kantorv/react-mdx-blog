import type { Startup } from '../startupTypes';
import { tx } from './text';

/**
 * Northlight Lab, an AI-evaluation research company's knowledge hub — after
 * andyagentlab.com, closely: a content hub, not a sales page. A deep-colour
 * band behind a centred two-line claim with no buttons; "Start here" as a
 * 2 × 2 of cards; featured research in two columns, each with its kind and
 * date; the company behind the hub as a short story; a feed of the latest
 * guides, skills and prompts; a newsletter card; a dark footer in the one
 * accent. Pages: Home, Articles (by topic), Company (story, values as
 * messages after Resend's About, team, milestones, open roles).
 */
export const northlight: Startup = {
    id: 'northlight',
    name: 'Northlight Lab',
    kind: tx('Research and guides on evaluating AI models and agents', 'מחקר ומדריכים על הערכת מודלים וסוכני AI'),
    follows: ['andyagentlab.com'],
    look: {
        scheme: 'auto',
        heroBand: 'dark',
        type: 'sans',
        backdrop: 'wash',
        corners: 'soft',
        nav: 'bar',
        buttons: 'primary',
        align: 'start',
        slot: 7,
        accent: 'color',
        caps: false,
        footer: 'dark',
        frame: 'none',
    },
    primary: tx('Subscribe', 'הרשמה לעדכונים'),
    secondary: tx('Read the research', 'לקריאת המחקר'),
    pages: [
        {
            id: '',
            nav: tx('Home', 'בית'),
            hero: {
                layout: 'centered',
                title: tx('AI is powerful', 'בינה מלאכותית חזקה'),
                accent: tx('when you know where it fails.', 'כשיודעים איפה היא נכשלת.'),
                text: tx(
                    'Northlight Lab tests models and agents the way they are used in production, and publishes what we find: research on model behaviour and agent security, practical guides, and a library of prompts and skills you can use today.',
                    'Northlight Lab בודקת מודלים וסוכנים כמו שמשתמשים בהם בייצור, ומפרסמת את מה שמצאנו: מחקר על התנהגות מודלים ואבטחת סוכנים, מדריכים מעשיים וספרייה של הנחיות ו-skills שאפשר להשתמש בהם כבר היום.',
                ),
                noActions: true,
            },
            sections: [
                {
                    kind: 'articles',
                    id: 'start-here',
                    heading: tx('Start here', 'מתחילים כאן'),
                    intro: tx('New to evaluating AI? Four pieces that cover the ground.', 'חדשים בהערכת AI? ארבעה טקסטים שמכסים את היסודות.'),
                    columns: 2,
                    items: [
                        {
                            id: 'what-is-an-eval',
                            kind: tx('Primer', 'מבוא'),
                            title: tx('What an eval is, and what it is not', 'מה זה eval, ומה הוא לא'),
                            text: tx('A benchmark score tells you about a model. An eval tells you about your product. The difference, in twelve minutes.', 'ציון בבנצ׳מרק מספר על המודל. eval מספר על המוצר שלכם. ההבדל, בשתים-עשרה דקות.'),
                        },
                        {
                            id: 'first-eval',
                            kind: tx('Guide', 'מדריך'),
                            title: tx('Your first eval in an afternoon', 'ה-eval הראשון שלכם בצהריים אחד'),
                            text: tx('Fifty real examples, a rubric a colleague can apply, and a script that runs it on every prompt change.', 'חמישים דוגמאות אמיתיות, מחוון שגם עמית יכול להפעיל, וסקריפט שמריץ אותו בכל שינוי בהנחיה.'),
                        },
                        {
                            id: 'agent-threats',
                            kind: tx('Security', 'אבטחה'),
                            title: tx('The five ways agents get hijacked', 'חמש הדרכים שבהן משתלטים על סוכנים'),
                            text: tx('Prompt injection is only the first. A map of the attacks we see most, and the cheapest defence for each.', 'הזרקת הנחיות היא רק הראשונה. מפה של ההתקפות שאנחנו רואים הכי הרבה, וההגנה הזולה ביותר לכל אחת.'),
                        },
                        {
                            id: 'library-tour',
                            kind: tx('Library', 'ספרייה'),
                            title: tx('A tour of the prompt and skill library', 'סיור בספריית ההנחיות וה-skills'),
                            text: tx('What is in it, how each entry was tested, and how to drop one into Claude Code or your own agent.', 'מה יש בה, איך כל פריט נבדק, ואיך מכניסים אחד ל-Claude Code או לסוכן משלכם.'),
                        },
                    ],
                },
                {
                    kind: 'articles',
                    id: 'featured',
                    heading: tx('Featured research', 'מחקר נבחר'),
                    columns: 2,
                    items: [
                        {
                            id: 'sycophancy-drift',
                            kind: tx('Research', 'מחקר'),
                            title: tx('Sycophancy drifts upward over a long conversation', 'החנפנות מטפסת לאורך שיחה ארוכה'),
                            text: tx('Across 4,000 multi-turn sessions, models agreed with a wrong user claim 2.4× more often by turn 30 than by turn 3.', 'ב-4,000 שיחות רב-שלביות, מודלים הסכימו עם טענה שגויה של המשתמש פי 2.4 יותר בתור ה-30 מאשר בתור השלישי.'),
                            date: '2026-11-12',
                        },
                        {
                            id: 'tool-poisoning',
                            kind: tx('Security', 'אבטחה'),
                            title: tx('Poisoned tool descriptions in MCP servers', 'תיאורי כלים מורעלים בשרתי MCP'),
                            text: tx('We audited 310 public MCP servers. Nineteen carried instructions in a tool description that an agent would follow.', 'בדקנו 310 שרתי MCP ציבוריים. בתשעה-עשר מהם תיאור הכלי הכיל הוראות שסוכן היה מבצע.'),
                            date: '2026-10-28',
                        },
                        {
                            id: 'judge-agreement',
                            kind: tx('Research', 'מחקר'),
                            title: tx('When a model grades a model, who agrees?', 'כשמודל נותן ציון למודל, מי מסכים?'),
                            text: tx('LLM judges matched human raters on 81% of factual items but only 54% of tone items. Where to trust them, and where not.', 'שופטי LLM הסכימו עם מדרגים אנושיים ב-81% מהפריטים העובדתיים, אבל רק ב-54% מפריטי הטון. מתי לסמוך עליהם, ומתי לא.'),
                            date: '2026-10-09',
                        },
                        {
                            id: 'rubric-guide',
                            kind: tx('Guide', 'מדריך'),
                            title: tx('Writing rubrics that two people apply the same way', 'כותבים מחוון ששני אנשים מפעילים באותה דרך'),
                            text: tx('Observable criteria, anchored scales and the three words that ruin a rubric.', 'קריטריונים שאפשר לראות, סולמות מעוגנים ושלוש המילים שהורסות מחוון.'),
                            date: '2026-09-22',
                        },
                    ],
                },
                {
                    kind: 'story',
                    id: 'company',
                    heading: tx('The company behind the hub', 'החברה שמאחורי המרכז'),
                    paragraphs: [
                        tx(
                            'Northlight Lab is a small team of researchers and engineers who evaluate AI systems for companies that ship them: red-teaming agents before launch, building eval suites that run in CI, and checking a model change before it reaches users.',
                            'Northlight Lab היא צוות קטן של חוקרים ומהנדסים שמעריכים מערכות AI עבור חברות שמשיקות אותן: תקיפה מבוקרת של סוכנים לפני השקה, בניית חבילות eval שרצות ב-CI, ובדיקה של החלפת מודל לפני שהיא מגיעה למשתמשים.',
                        ),
                        tx(
                            'What we learn on that work and can share, we publish here, free. The hub pays for itself by being the place people find us.',
                            'מה שאנחנו לומדים בעבודה הזאת ומותר לנו לשתף, אנחנו מפרסמים כאן, בחינם. המרכז מממן את עצמו בכך שדרכו מוצאים אותנו.',
                        ),
                    ],
                },
                {
                    kind: 'changelog',
                    id: 'updates',
                    heading: tx('Latest updates', 'עדכונים אחרונים'),
                    entries: [
                        {
                            id: 'skill-injection-check',
                            date: '2026-11-24',
                            title: tx('New skill: injection-check', 'skill חדש: injection-check'),
                            text: tx('Scans a tool’s description and output for instructions aimed at the agent, before the agent reads them.', 'סורק את התיאור והפלט של כלי ומחפש הוראות שמכוונות לסוכן, לפני שהסוכן קורא אותם.'),
                            tags: [tx('Skill', 'Skill'), tx('Security', 'אבטחה')],
                        },
                        {
                            id: 'guide-regression',
                            date: '2026-11-17',
                            title: tx('Guide: catching regressions when you switch models', 'מדריך: לתפוס נסיגות כשמחליפים מודל'),
                            text: tx('A paired run, a diff of the failures and a sign-off sheet for the team.', 'ריצה זוגית, השוואה של הכישלונות וטופס אישור לצוות.'),
                            tags: [tx('Guide', 'מדריך')],
                        },
                        {
                            id: 'prompt-grader',
                            date: '2026-11-06',
                            title: tx('New prompt: the strict grader', 'הנחיה חדשה: הבודק הקפדן'),
                            text: tx('A judge prompt that cites the line it grades and answers “unsure” instead of guessing.', 'הנחיית שיפוט שמצטטת את השורה שהיא בודקת ועונה „לא בטוח” במקום לנחש.'),
                            tags: [tx('Prompt', 'הנחיה')],
                        },
                        {
                            id: 'dataset-refusals',
                            date: '2026-10-30',
                            title: tx('Open dataset: 1,200 borderline requests', 'מאגר פתוח: 1,200 בקשות גבוליות'),
                            text: tx('Requests a good assistant should answer and many refuse, each labelled by two reviewers.', 'בקשות שעוזר טוב אמור לענות עליהן ורבים מסרבים, כל אחת מתויגת בידי שני סוקרים.'),
                            tags: [tx('Dataset', 'מאגר נתונים')],
                        },
                    ],
                },
                {
                    kind: 'newsletter',
                    id: 'newsletter',
                    heading: tx('Research in your inbox', 'המחקר אצלכם בתיבה'),
                    text: tx('A short email when we publish something new: research, a guide, or a skill worth trying. About twice a month.', 'מייל קצר כשאנחנו מפרסמים משהו חדש: מחקר, מדריך או skill ששווה לנסות. בערך פעמיים בחודש.'),
                    note: tx('Free. Unsubscribe anytime.', 'חינם. אפשר לבטל בכל רגע.'),
                },
            ],
        },
        {
            id: 'articles',
            nav: tx('Articles', 'מאמרים'),
            hero: {
                layout: 'page',
                eyebrow: tx('Articles', 'מאמרים'),
                title: tx('Everything we have published', 'כל מה שפרסמנו'),
                text: tx('Research, guides and field notes, by topic. Each piece says how we tested and what we could not.', 'מחקר, מדריכים ורשימות מהשטח, לפי נושא. כל טקסט מפרט איך בדקנו ומה לא הצלחנו לבדוק.'),
                noActions: true,
            },
            sections: [
                {
                    kind: 'articles',
                    id: 'model-behaviour',
                    heading: tx('Model behaviour', 'התנהגות מודלים'),
                    intro: tx('How models act when the conversation gets long, vague or adversarial.', 'איך מודלים מתנהגים כשהשיחה ארוכה, מעורפלת או עוינת.'),
                    items: [
                        {
                            id: 'sycophancy-drift',
                            kind: tx('Research', 'מחקר'),
                            title: tx('Sycophancy drifts upward over a long conversation', 'החנפנות מטפסת לאורך שיחה ארוכה'),
                            text: tx('Agreement with wrong claims, measured turn by turn across four model families.', 'הסכמה עם טענות שגויות, נמדדת תור אחר תור בארבע משפחות מודלים.'),
                            date: '2026-11-12',
                        },
                        {
                            id: 'refusal-calibration',
                            kind: tx('Research', 'מחקר'),
                            title: tx('Over-refusal is a quality bug', 'סירוב-יתר הוא באג איכות'),
                            text: tx('What 1,200 borderline requests show about where assistants say no for the wrong reasons.', 'מה 1,200 בקשות גבוליות מלמדות על המקומות שבהם עוזרים אומרים לא מהסיבות הלא נכונות.'),
                            date: '2026-10-30',
                        },
                        {
                            id: 'confidence',
                            kind: tx('Field notes', 'רשימות מהשטח'),
                            title: tx('“I’m not sure” is worth training for', '„אני לא בטוח” שווה אימון'),
                            text: tx('A support bot that admitted doubt resolved more tickets, not fewer.', 'בוט תמיכה שהודה בספק סגר יותר פניות, לא פחות.'),
                            date: '2026-08-19',
                        },
                    ],
                },
                {
                    kind: 'articles',
                    id: 'agent-security',
                    heading: tx('Agent security', 'אבטחת סוכנים'),
                    intro: tx('What goes wrong when a model can read, click and run things.', 'מה משתבש כשמודל יכול לקרוא, ללחוץ ולהריץ דברים.'),
                    items: [
                        {
                            id: 'tool-poisoning',
                            kind: tx('Security', 'אבטחה'),
                            title: tx('Poisoned tool descriptions in MCP servers', 'תיאורי כלים מורעלים בשרתי MCP'),
                            text: tx('An audit of 310 public servers, and a checklist before you install one.', 'בדיקה של 310 שרתים ציבוריים, ורשימת בדיקה לפני שמתקינים אחד.'),
                            date: '2026-10-28',
                        },
                        {
                            id: 'browser-agents',
                            kind: tx('Research', 'מחקר'),
                            title: tx('Hidden text on web pages still steers browser agents', 'טקסט מוסתר בדפי אינטרנט עדיין מכוון סוכני דפדפן'),
                            text: tx('White-on-white instructions worked on three of five agents we tried.', 'הוראות בלבן על לבן עבדו על שלושה מתוך חמישה סוכנים שניסינו.'),
                            date: '2026-09-03',
                        },
                        {
                            id: 'least-privilege',
                            kind: tx('Guide', 'מדריך'),
                            title: tx('Least privilege for coding agents', 'מינימום הרשאות לסוכני קוד'),
                            text: tx('Which commands to allow, which to ask about, and a sandbox that costs nothing.', 'אילו פקודות להתיר, על אילו לשאול, וארגז חול שלא עולה כלום.'),
                            date: '2026-07-15',
                        },
                    ],
                },
                {
                    kind: 'articles',
                    id: 'evaluation-methods',
                    heading: tx('Evaluation methods', 'שיטות הערכה'),
                    intro: tx('Building evals that tell you something true about your product.', 'בונים evals שמספרים משהו אמיתי על המוצר שלכם.'),
                    items: [
                        {
                            id: 'judge-agreement',
                            kind: tx('Research', 'מחקר'),
                            title: tx('When a model grades a model, who agrees?', 'כשמודל נותן ציון למודל, מי מסכים?'),
                            text: tx('LLM judges against human raters, item type by item type.', 'שופטי LLM מול מדרגים אנושיים, לפי סוג פריט.'),
                            date: '2026-10-09',
                        },
                        {
                            id: 'rubric-guide',
                            kind: tx('Guide', 'מדריך'),
                            title: tx('Writing rubrics that two people apply the same way', 'כותבים מחוון ששני אנשים מפעילים באותה דרך'),
                            text: tx('Observable criteria, anchored scales and a calibration session.', 'קריטריונים שאפשר לראות, סולמות מעוגנים ומפגש כיול.'),
                            date: '2026-09-22',
                        },
                        {
                            id: 'small-samples',
                            kind: tx('Guide', 'מדריך'),
                            title: tx('How many examples is enough?', 'כמה דוגמאות זה מספיק?'),
                            text: tx('Confidence intervals for people who would rather not, with a calculator.', 'רווחי סמך למי שמעדיף לא, עם מחשבון.'),
                            date: '2026-06-02',
                        },
                    ],
                },
                {
                    kind: 'newsletter',
                    id: 'newsletter',
                    heading: tx('Get the next one first', 'מקבלים את הבא ראשונים'),
                    text: tx('New research and guides by email, about twice a month.', 'מחקרים ומדריכים חדשים במייל, בערך פעמיים בחודש.'),
                    note: tx('Free. Unsubscribe anytime.', 'חינם. אפשר לבטל בכל רגע.'),
                },
            ],
        },
        {
            id: 'company',
            nav: tx('Company', 'החברה'),
            hero: {
                layout: 'page',
                eyebrow: tx('Company', 'החברה'),
                title: tx('We break AI systems', 'אנחנו שוברים מערכות AI'),
                accent: tx('so they hold up for you.', 'כדי שאצלכם הן יחזיקו.'),
                text: tx('An independent lab for evaluation and agent security, based in Tel Aviv and Lisbon.', 'מעבדה עצמאית להערכה ולאבטחת סוכנים, בתל אביב ובליסבון.'),
                noActions: true,
            },
            sections: [
                {
                    kind: 'story',
                    id: 'story',
                    heading: tx('Why we exist', 'למה אנחנו קיימים'),
                    paragraphs: [
                        tx(
                            'In 2024 two of us shipped an assistant that passed every benchmark we ran and failed its first week with customers. The benchmarks were fine. They just measured something else.',
                            'ב-2024 שניים מאיתנו השיקו עוזר שעבר כל בנצ׳מרק שהרצנו ונכשל בשבוע הראשון מול לקוחות. הבנצ׳מרקים היו בסדר. הם פשוט מדדו משהו אחר.',
                        ),
                        tx(
                            'Northlight Lab started as the evals we wished we had written first. Today we work with product teams, security teams and a few model labs, and we keep publishing what we learn.',
                            'Northlight Lab התחילה בתור ה-evals שהיינו רוצים לכתוב קודם. היום אנחנו עובדים עם צוותי מוצר, צוותי אבטחה וכמה מעבדות מודלים, וממשיכים לפרסם את מה שאנחנו לומדים.',
                        ),
                    ],
                },
                {
                    kind: 'values',
                    id: 'values',
                    heading: tx('How we work', 'איך אנחנו עובדים'),
                    items: [
                        {
                            id: 'show-the-data',
                            from: 'Noa Ben-David',
                            date: '2026-03-04',
                            title: tx('Show the data, or don’t say it', 'מראים את הנתונים, או לא אומרים'),
                            text: tx('Every claim we publish links to the examples behind it. If we can’t share them, we say so.', 'כל טענה שאנחנו מפרסמים מקשרת לדוגמאות שמאחוריה. אם אי אפשר לשתף אותן, אנחנו אומרים את זה.'),
                        },
                        {
                            id: 'no-scare',
                            from: 'Tomás Ferreira',
                            date: '2026-05-19',
                            title: tx('No scare headlines', 'בלי כותרות מפחידות'),
                            text: tx('An attack that needs ten steps and a careless admin is not “agents are broken”. We rate how likely, not how loud.', 'התקפה שדורשת עשרה צעדים ומנהל רשלן היא לא „הסוכנים שבורים”. אנחנו מדרגים כמה זה סביר, לא כמה זה רועש.'),
                        },
                        {
                            id: 'clients-first',
                            from: 'Maya Klein',
                            date: '2026-08-11',
                            title: tx('Clients hear it before the hub does', 'הלקוחות שומעים לפני המרכז'),
                            text: tx('A flaw we find in someone’s product goes to them first, with time to fix it, and to the hub only with their yes.', 'פגם שמצאנו במוצר של מישהו מגיע אליו קודם, עם זמן לתקן, ולמרכז רק באישורו.'),
                        },
                    ],
                },
                {
                    kind: 'team',
                    id: 'team',
                    heading: tx('The people', 'האנשים'),
                    people: [
                        { name: 'Noa Ben-David', role: tx('Co-founder, research', 'מייסדת שותפה, מחקר') },
                        { name: 'Tomás Ferreira', role: tx('Co-founder, agent security', 'מייסד שותף, אבטחת סוכנים') },
                        { name: 'Maya Klein', role: tx('Head of client work', 'ראש עבודת לקוחות') },
                        { name: 'Idan Shapira', role: tx('Evaluation engineer', 'מהנדס הערכה') },
                        { name: 'Inês Carvalho', role: tx('Research engineer', 'מהנדסת מחקר') },
                        { name: 'Daniel Osei', role: tx('Editor', 'עורך') },
                    ],
                },
                {
                    kind: 'milestones',
                    id: 'milestones',
                    heading: tx('So far', 'עד עכשיו'),
                    items: [
                        { id: 'founded', date: '2024-09-01', text: tx('Founded by two engineers after one hard launch', 'נוסדה בידי שני מהנדסים אחרי השקה קשה אחת') },
                        { id: 'hub', date: '2025-02-10', text: tx('The hub opens with five guides', 'המרכז נפתח עם חמישה מדריכים') },
                        { id: 'lisbon', date: '2025-11-03', text: tx('A second office in Lisbon', 'משרד שני בליסבון') },
                        { id: 'library', date: '2026-04-21', text: tx('The prompt and skill library, open to everyone', 'ספריית ההנחיות וה-skills, פתוחה לכולם') },
                        { id: 'subscribers', date: '2026-10-15', text: tx('20,000 newsletter readers', '20,000 קוראים בניוזלטר') },
                    ],
                },
                {
                    kind: 'jobs',
                    id: 'jobs',
                    heading: tx('Open roles', 'משרות פתוחות'),
                    intro: tx('Small team, real problems, everything you write is read.', 'צוות קטן, בעיות אמיתיות, וכל מה שתכתבו נקרא.'),
                    roles: [
                        { id: 'red-team', title: tx('Agent red-team engineer', 'מהנדס/ת תקיפה מבוקרת לסוכנים'), team: tx('Security', 'אבטחה'), place: tx('Tel Aviv or remote', 'תל אביב או מרחוק') },
                        { id: 'research-eng', title: tx('Research engineer, evaluation', 'מהנדס/ת מחקר, הערכה'), team: tx('Research', 'מחקר'), place: tx('Lisbon', 'ליסבון') },
                        { id: 'writer', title: tx('Technical writer', 'כותב/ת טכני/ת'), team: tx('Editorial', 'מערכת'), place: tx('Remote', 'מרחוק') },
                    ],
                },
            ],
        },
    ],
};
