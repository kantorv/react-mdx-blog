import type { Answer, ChatApp } from '../chatTypes';
import { tx } from './text';

/*
  Halden — a calm general assistant, after ChatGPT (the centred greeting,
  bubble-less answers, "Thought for N s", follow-ups), Claude (serif
  answers, the roomy composer with the model under it, artifacts in a panel
  at the end side, projects) and Copilot (the warm frame around the canvas,
  response modes). The first example, written in full: the others follow
  its shape.
*/

const lisbonAnswer: Answer = {
    thought: {
        seconds: 9,
        lines: [
            tx('Three days, first visit, likes walking and food — so one neighbourhood a day, hills in the morning.', 'שלושה ימים, ביקור ראשון, אוהבים ללכת ולאכול — אז שכונה אחת ביום, והעליות בבוקר.'),
            tx('Belém is far from the centre: give it its own afternoon.', 'בלם רחוקה מהמרכז: כדאי לתת לה אחר צהריים משלה.'),
            tx('A table makes the plan easy to scan; keep the tips short.', 'טבלה תעזור לסרוק את התוכנית; הטיפים קצרים.'),
        ],
    },
    text: tx(
        `Here's a relaxed three days, one part of the city a day, so you walk more than you ride.

| Day | Morning | Afternoon | Evening |
| --- | --- | --- | --- |
| 1 | Alfama and the castle | Tram 28 to Graça's viewpoint | Dinner in Mouraria |
| 2 | Baixa and the river front | Belém: the tower and the monastery | Sunset at the LX Factory |
| 3 | Day trip to Sintra | Back by train at four | Bairro Alto, early |

**A few things that help**
- Buy a rechargeable transport card on day one; it works on trams, buses and the Sintra train.
- The hills are steep and the stones slippery: flat shoes, not sandals.
- Book Pena Palace for the first slot of the day; the queues by eleven are long.

Want me to add places to eat near each stop?`,
        `הנה שלושה ימים רגועים, חלק אחר של העיר בכל יום, כך שתלכו ברגל יותר משתיסעו.

| יום | בוקר | אחר הצהריים | ערב |
| --- | --- | --- | --- |
| 1 | אלפמה והמצודה | חשמלית 28 לתצפית בגראסה | ארוחת ערב במוראריה |
| 2 | באישה וטיילת הנהר | בלם: המגדל והמנזר | שקיעה ב-LX Factory |
| 3 | טיול יום לסינטרה | חזרה ברכבת בארבע | באירו אלטו, מוקדם |

**כמה דברים שעוזרים**
- קנו כבר ביום הראשון כרטיס תחבורה נטען; הוא עובד בחשמליות, באוטובוסים וברכבת לסינטרה.
- העליות תלולות והאבנים חלקלקות: נעליים שטוחות, לא סנדלים.
- הזמינו את ארמון פנה לשעה הראשונה של היום; באחת־עשרה התורים ארוכים.

רוצים שאוסיף מקומות לאכול ליד כל עצירה?`,
    ),
    followUps: [tx('Add places to eat near each stop', 'להוסיף מקומות לאכול ליד כל עצירה'), tx('Make day three a rest day instead', 'להפוך את היום השלישי ליום מנוחה')],
};

const budgetCode = `import csv
from collections import defaultdict

# Words in the bank's description that put a line in a category.
CATEGORIES = {
    "groceries": ["supermarket", "market", "bakery"],
    "transport": ["fuel", "parking", "rail"],
    "home": ["electric", "water", "internet", "rent"],
}

def category_of(description: str) -> str:
    text = description.lower()
    for category, words in CATEGORIES.items():
        if any(word in text for word in words):
            return category
    return "other"

def monthly_totals(path: str) -> dict[str, float]:
    totals: dict[str, float] = defaultdict(float)
    with open(path, newline="", encoding="utf-8") as file:
        for row in csv.DictReader(file):
            totals[category_of(row["description"])] += float(row["amount"])
    return dict(totals)

if __name__ == "__main__":
    for category, total in sorted(monthly_totals("october.csv").items()):
        print(f"{category:<10} {total:>10.2f}")
`;

const budgetAnswer: Answer = {
    steps: [
        { id: 'read', icon: 'sheet', label: tx('Read the statement', 'קריאת הדף מהבנק'), detail: 'october.csv · 214 rows', result: tx('Three columns: date, description, amount.', 'שלוש עמודות: תאריך, תיאור, סכום.') },
        { id: 'group', icon: 'calculate', label: tx('Grouped the lines', 'קיבוץ השורות'), detail: 'groceries · transport · home · other', result: tx('Most lines fall in four groups by their description.', 'רוב השורות נופלות לארבע קבוצות לפי התיאור.') },
        { id: 'write', icon: 'code', label: tx('Wrote the script', 'כתיבת הסקריפט'), detail: 'budget.py' },
    ],
    text: tx(
        `I read your October statement and wrote a short script that sorts each line into a category by the words in its description, then adds up each category.

1. Save the bank's export as \`october.csv\` beside the script.
2. Run \`python budget.py\`.
3. Add words to \`CATEGORIES\` for anything that lands in **other**.

The script is open beside the chat; copy it or download it from there.`,
        `קראתי את הדף של אוקטובר וכתבתי סקריפט קצר שממיין כל שורה לקטגוריה לפי המילים בתיאור שלה, ואז סוכם כל קטגוריה.

1. שמרו את הייצוא מהבנק בשם \`october.csv\` ליד הסקריפט.
2. הריצו \`python budget.py\`.
3. הוסיפו מילים ל-\`CATEGORIES\` לכל מה שנופל ב-**other**.

הסקריפט פתוח ליד הצ'אט; אפשר להעתיק או להוריד אותו משם.`,
    ),
    artifact: { id: 'budget-py', kind: 'code', title: tx('Budget by category', 'תקציב לפי קטגוריה'), language: 'python', file: 'budget.py', body: budgetCode },
    followUps: [tx('Make it a chart per month', 'להפוך את זה לגרף לכל חודש')],
};

const sourdoughAnswer: Answer = {
    steps: [
        { id: 'search', icon: 'search', label: tx('Searched the web', 'חיפוש ברשת'), detail: 'sourdough dense crumb causes', result: tx('Six pages read; four agree on the main causes.', 'נקראו שישה דפים; ארבעה מסכימים על הסיבות העיקריות.') },
    ],
    sources: [
        { id: 's1', title: tx('Why is my sourdough dense?', 'למה לחם המחמצת שלי דחוס?'), site: 'breadnotes.example' },
        { id: 's2', title: tx('Reading your starter: rise, smell and float', 'לקרוא את המחמצת: תפיחה, ריח וציפה'), site: 'thekneadingroom.example' },
        { id: 's3', title: tx('Bulk fermentation by temperature', 'תסיסה ראשונה לפי טמפרטורה'), site: 'crumbscience.example' },
    ],
    text: tx(
        `A dense, gummy crumb nearly always means the dough was **under-fermented** [1]. The usual reasons:

- **A sleepy starter.** Use it at its peak, when it has doubled and a spoonful floats [2].
- **A cold kitchen.** At 21 °C bulk fermentation can take six hours or more; go by the dough, not the clock [3].
- **Cutting too soon.** The crumb is still setting for an hour after it leaves the oven.

Next time, let the dough rise by about half and look for bubbles at the sides of the bowl before shaping.`,
        `פירור דחוס ודביק כמעט תמיד אומר שהבצק **לא תסס מספיק** [1]. הסיבות הנפוצות:

- **מחמצת רדומה.** השתמשו בה בשיא, כשהיא הכפילה את עצמה וכפית ממנה צפה במים [2].
- **מטבח קר.** ב-21 מעלות התסיסה הראשונה יכולה לקחת שש שעות ויותר; לכו לפי הבצק, לא לפי השעון [3].
- **פורסים מוקדם מדי.** הפירור ממשיך להתייצב עוד שעה אחרי שהלחם יוצא מהתנור.

בפעם הבאה, תנו לבצק לתפוח בערך בחצי וחפשו בועות בדפנות הקערה לפני העיצוב.`,
    ),
    drafts: [
        tx(
            `Short version: your dough needed more time. Use the starter when it has doubled, let the dough rise by half in a warm spot, and wait an hour before you slice [1][3].`,
            `בקצרה: הבצק היה צריך עוד זמן. השתמשו במחמצת כשהיא הכפילה את עצמה, תנו לבצק לתפוח בחצי במקום חמים, וחכו שעה לפני שפורסים [1][3].`,
        ),
    ],
};

const coverLetter = tx(
    `# Cover letter

Dear hiring team,

I'm writing about the **Product Designer** role. For five years I've designed tools that people use for hours a day — scheduling for clinics, then dispatch software for a delivery company — and I've learned that calm interfaces come from understanding the work, not from decoration.

At my last job I led the redesign of the dispatcher's map. We watched twelve dispatchers for a week before drawing anything; the new screen cut the clicks for a reroute from nine to three, and errors in the first month fell by a third.

I'd bring the same habits to your team: research first, small releases, and writing things down so the next person doesn't start from zero.

Thank you for reading. I'd be glad to talk.

Noa Peretz`,
    `# מכתב מקדים

לצוות הגיוס שלום,

אני כותבת בעניין משרת **מעצבת מוצר**. חמש שנים אני מעצבת כלים שאנשים עובדים איתם שעות ביום — תזמון תורים למרפאות, ואחר כך תוכנה לסדרני משלוחים — ולמדתי שממשק רגוע בא מהבנה של העבודה, לא מקישוטים.

בעבודה האחרונה הובלתי את העיצוב מחדש של המפה של הסדרנים. צפינו בשנים־עשר סדרנים במשך שבוע לפני ששרטטנו משהו; המסך החדש הוריד את מספר הלחיצות לשינוי מסלול מתשע לשלוש, והטעויות בחודש הראשון ירדו בשליש.

אביא לצוות שלכם את אותם הרגלים: מחקר קודם, שחרורים קטנים, וכתיבת דברים כדי שמי שבא אחריי לא יתחיל מאפס.

תודה על הקריאה. אשמח לשוחח.

נועה פרץ`,
);

const letterAnswer: Answer = {
    steps: [{ id: 'read', icon: 'doc', label: tx('Read your CV', 'קריאת קורות החיים'), detail: 'noa-peretz-cv.pdf · 2 pages' }],
    text: tx(
        `I drafted a one-page letter from your CV. It leads with the kind of work you do, then gives one story with numbers, then says what you'd bring. It's open beside the chat; tell me what to change and I'll edit it there.`,
        `ניסחתי מכתב של עמוד אחד מתוך קורות החיים שלך. הוא פותח בסוג העבודה שלך, ממשיך בסיפור אחד עם מספרים, ואומר מה תביאי לצוות. הוא פתוח ליד הצ'אט; כתבי לי מה לשנות ואערוך אותו שם.`,
    ),
    artifact: { id: 'cover-letter', kind: 'document', title: tx('Cover letter — Product Designer', 'מכתב מקדים — מעצבת מוצר'), file: 'cover-letter.md', body: coverLetter },
    followUps: [tx('Make it warmer and shorter', 'לעשות אותו חם וקצר יותר'), tx('Write a version for a startup', 'לכתוב גרסה לסטארטאפ')],
};

const emailAnswer: Answer = {
    text: tx(
        `Here's a polite way to say no that keeps the door open:

> Hi Amir, thank you for thinking of me for Thursday's planning session. I can't join this time — the week is already full with the release. Could you send me the notes afterwards? I'm happy to review the plan by Monday.

It thanks them, gives a reason without over-explaining, and offers something concrete.`,
        `הנה דרך מנומסת לסרב שמשאירה את הדלת פתוחה:

> היי אמיר, תודה שחשבת עליי לפגישת התכנון ביום חמישי. הפעם לא אוכל להצטרף — השבוע כבר מלא בשחרור הגרסה. תוכל לשלוח לי את הסיכום אחר כך? אשמח לעבור על התוכנית עד יום שני.

היא מודה, נותנת סיבה בלי להתנצל יותר מדי, ומציעה משהו מוחשי.`,
    ),
    drafts: [
        tx(
            `A shorter one:

> Thanks for the invite, Amir. I can't make Thursday, but send me the notes and I'll reply by Monday.`,
            `גרסה קצרה יותר:

> תודה על ההזמנה, אמיר. ביום חמישי לא אוכל, אבל שלח לי את הסיכום ואחזור אליך עד יום שני.`,
        ),
        tx(
            `A more formal one:

> Dear Amir, thank you for the invitation to Thursday's planning session. Unfortunately I am unable to attend owing to the release schedule. I would be grateful to receive the minutes, and I will send my comments by Monday.`,
            `גרסה רשמית יותר:

> אמיר שלום, תודה על ההזמנה לפגישת התכנון ביום חמישי. לצערי לא אוכל להשתתף בשל לוח הזמנים של השחרור. אודה אם תשלח את הסיכום, ואעביר את הערותיי עד יום שני.`,
        ),
    ],
    followUps: [tx('Make it sound less formal', 'לנסח פחות רשמי')],
};

const scienceAnswer: Answer = {
    text: tx(
        `Three that work with things from the kitchen:

1. **A rainbow in a glass.** Sugar water at four strengths, coloured, layered with a spoon — the heavier layers stay at the bottom.
2. **Dancing raisins.** Raisins in fizzy water rise on bubbles and sink when they pop.
3. **A lemon battery.** Two lemons, a copper coin and a galvanised nail each can light a small LED.

For a seven-year-old, the raisins are the quickest win.`,
        `שלושה שעובדים עם דברים מהמטבח:

1. **קשת בכוס.** מי סוכר בארבעה ריכוזים, צבועים, בשכבות עם כפית — השכבות הכבדות נשארות למטה.
2. **צימוקים רוקדים.** צימוקים במים מוגזים עולים על הבועות ושוקעים כשהן מתפוצצות.
3. **סוללת לימון.** שני לימונים, מטבע נחושת ומסמר מגולוון בכל אחד יכולים להדליק נורית קטנה.

לבן שבע, הצימוקים הם ההצלחה הכי מהירה.`,
    ),
};

const fallback: Answer = {
    text: tx(
        `That's a template answer: Halden is made up, so it can't really read your message. In a real app this is where the model's reply would stream in — with its reasoning folded above it, the steps it took, and the sources it used.

Try one of the suggestions on a new chat to see a fuller answer.`,
        `זו תשובה של תבנית: Halden בדוי, ולכן הוא לא באמת קורא את ההודעה שלך. באפליקציה אמיתית כאן הייתה זורמת התשובה של המודל — עם ההיגיון שלו מקופל מעליה, הצעדים שעשה והמקורות שבהם השתמש.

נסו אחת מההצעות בצ'אט חדש כדי לראות תשובה מלאה יותר.`,
    ),
};

export const halden: ChatApp = {
    id: 'halden',
    name: 'Halden',
    kind: tx('A calm general assistant: chats, projects, shared assistants', 'עוזר כללי ורגוע: צ\'אטים, פרויקטים ועוזרים משותפים'),
    follows: ['ChatGPT', 'Claude', 'Microsoft Copilot'],
    look: {
        scheme: 'auto',
        type: 'serif',
        slot: 1,
        corners: 'round',
        nav: 'list',
        navTone: 'sunken',
        turns: 'plain',
        composer: 'box',
        empty: 'center',
        send: 'accent',
        backdrop: 'plain',
        density: 'roomy',
        avatar: false,
    },
    assistant: 'Halden',
    greeting: tx('Good afternoon, Noa', 'צהריים טובים, נועה'),
    subline: tx('What are we working on today?', 'על מה עובדים היום?'),
    placeholder: tx('How can I help you today?', 'איך אפשר לעזור היום?'),
    disclaimer: tx('Halden can make mistakes. Check what matters.', 'Halden יכול לטעות. בדקו את מה שחשוב.'),
    models: [
        { id: 'everyday', name: 'Halden 5', note: tx('Everyday help: quick, careful, good at most things', 'עזרה יומיומית: מהיר, זהיר, טוב ברוב הדברים') },
        { id: 'deep', name: 'Halden 5 Deep', note: tx('Thinks longer before it answers: plans, maths, code', 'חושב יותר לפני שהוא עונה: תוכניות, מתמטיקה, קוד'), badge: tx('New', 'חדש') },
        { id: 'swift', name: 'Halden 5 Swift', note: tx('Fastest, for short answers and drafts', 'הכי מהיר, לתשובות קצרות וטיוטות') },
        { id: 'max', name: 'Halden 5 Max', note: tx('For the hardest work; uses more of your plan', 'לעבודה הכי קשה; משתמש ביותר מהתוכנית שלך'), badge: tx('Plus', 'Plus') },
    ],
    modes: [
        { id: 'search', icon: 'globe', label: tx('Search', 'חיפוש') },
        { id: 'think', icon: 'think', label: tx('Think', 'חשיבה') },
        { id: 'research', icon: 'research', label: tx('Research', 'מחקר') },
    ],
    suggestions: [
        { id: 'trip', icon: 'globe', label: tx('Plan three days in Lisbon', 'לתכנן שלושה ימים בליסבון'), prompt: tx('Plan three relaxed days in Lisbon for a first visit', 'תכנן שלושה ימים רגועים בליסבון לביקור ראשון'), answer: lisbonAnswer },
        { id: 'email', icon: 'write', label: tx('Say no to a meeting, politely', 'לסרב לפגישה בנימוס'), prompt: tx('Help me decline Thursday\'s planning meeting politely', 'עזור לי לסרב בנימוס לפגישת התכנון של יום חמישי'), answer: emailAnswer },
        { id: 'bread', icon: 'food', label: tx('Why is my bread dense?', 'למה הלחם שלי דחוס?'), prompt: tx('Why does my sourdough come out dense?', 'למה לחם המחמצת שלי יוצא דחוס?'), answer: sourdoughAnswer },
        { id: 'kids', icon: 'science', label: tx('Science at the kitchen table', 'מדע על שולחן המטבח'), prompt: tx('Give me easy science experiments for a seven-year-old', 'תן לי ניסויים מדעיים קלים לילד בן שבע'), answer: scienceAnswer },
    ],
    conversations: [
        {
            id: 'lisbon',
            title: tx('Three days in Lisbon', 'שלושה ימים בליסבון'),
            when: 'today',
            pinned: true,
            project: 'travel',
            turns: [
                { role: 'user', id: 'lisbon-u1', text: tx('Plan three relaxed days in Lisbon for a first visit. We like walking and good food.', 'תכנן שלושה ימים רגועים בליסבון לביקור ראשון. אנחנו אוהבים ללכת ברגל ואוכל טוב.') },
                { role: 'assistant', id: 'lisbon-a1', answer: lisbonAnswer, model: 'deep' },
            ],
        },
        {
            id: 'budget',
            title: tx('Sorting the bank statement', 'מיון הדף מהבנק'),
            when: 'today',
            project: 'home',
            turns: [
                {
                    role: 'user',
                    id: 'budget-u1',
                    text: tx('Here is October from the bank. Can you write something that adds up what we spend per category?', 'הנה אוקטובר מהבנק. תוכל לכתוב משהו שסוכם כמה אנחנו מוציאים בכל קטגוריה?'),
                    files: [{ name: 'october.csv', kind: 'sheet', size: '18 KB' }],
                },
                { role: 'assistant', id: 'budget-a1', answer: budgetAnswer, model: 'everyday' },
            ],
        },
        {
            id: 'sourdough',
            title: tx('Dense sourdough', 'לחם מחמצת דחוס'),
            when: 'yesterday',
            turns: [
                { role: 'user', id: 'sourdough-u1', text: tx('My sourdough keeps coming out dense and a bit gummy. What am I doing wrong?', 'לחם המחמצת שלי יוצא כל פעם דחוס וקצת דביק. מה אני עושה לא נכון?') },
                { role: 'assistant', id: 'sourdough-a1', answer: sourdoughAnswer, model: 'everyday' },
            ],
        },
        {
            id: 'cover-letter',
            title: tx('Cover letter for the design job', 'מכתב מקדים למשרת העיצוב'),
            when: 'week',
            project: 'job',
            turns: [
                {
                    role: 'user',
                    id: 'letter-u1',
                    text: tx('Write a cover letter for the product designer job from my CV. One page, not stiff.', 'כתוב מכתב מקדים למשרת מעצבת המוצר מתוך קורות החיים שלי. עמוד אחד, לא נוקשה.'),
                    files: [{ name: 'noa-peretz-cv.pdf', kind: 'pdf', size: '240 KB' }],
                },
                { role: 'assistant', id: 'letter-a1', answer: letterAnswer, model: 'everyday' },
            ],
        },
        {
            id: 'decline',
            title: tx('Saying no to Thursday', 'לסרב ליום חמישי'),
            when: 'week',
            project: 'job',
            turns: [
                { role: 'user', id: 'decline-u1', text: tx("Help me decline Thursday's planning meeting politely. It's with Amir.", 'עזור לי לסרב בנימוס לפגישת התכנון של יום חמישי. היא עם אמיר.') },
                { role: 'assistant', id: 'decline-a1', answer: emailAnswer, model: 'swift' },
            ],
        },
        {
            id: 'science',
            title: tx('Kitchen science for Itai', 'מדע מטבח לאיתי'),
            when: 'month',
            turns: [
                { role: 'user', id: 'science-u1', text: tx('Give me easy science experiments for a seven-year-old.', 'תן לי ניסויים מדעיים קלים לילד בן שבע.') },
                { role: 'assistant', id: 'science-a1', answer: scienceAnswer, model: 'everyday' },
            ],
        },
    ],
    replies: [
        { keywords: ['lisbon', 'trip', 'travel', 'ליסבון', 'טיול'], answer: lisbonAnswer },
        { keywords: ['bread', 'sourdough', 'לחם', 'מחמצת'], answer: sourdoughAnswer },
        { keywords: ['email', 'decline', 'meeting', 'מייל', 'לסרב', 'פגישה'], answer: emailAnswer },
        { keywords: ['budget', 'csv', 'spend', 'תקציב', 'הוצאות'], answer: budgetAnswer },
        { keywords: ['cover letter', 'cv', 'job', 'מכתב', 'קורות חיים', 'משרה'], answer: letterAnswer },
    ],
    fallback,
    user: { name: 'Noa Peretz', plan: tx('Plus plan', 'תוכנית Plus') },
    screens: [
        { id: '', kind: 'chat', nav: tx('Chat', "צ'אט"), icon: 'chat' },
        {
            id: 'projects',
            kind: 'library',
            nav: tx('Projects', 'פרויקטים'),
            icon: 'folder',
            title: tx('Projects', 'פרויקטים'),
            intro: tx('Keep the chats, files and instructions of one piece of work together. Halden reads a project’s files in every chat inside it.', 'שומרים יחד את הצ\'אטים, הקבצים וההנחיות של עבודה אחת. Halden קורא את קבצי הפרויקט בכל צ\'אט שבתוכו.'),
            action: tx('New project', 'פרויקט חדש'),
            newItem: tx('Kitchen renovation', 'שיפוץ המטבח'),
            filters: [
                { id: 'personal', label: tx('Personal', 'אישי') },
                { id: 'work', label: tx('Work', 'עבודה') },
            ],
            items: [
                { id: 'travel', icon: 'globe', filter: 'personal', title: tx('Portugal in May', 'פורטוגל במאי'), text: tx('Flights, the flat in Alfama, and the day plans.', 'טיסות, הדירה באלפמה ותוכניות הימים.'), meta: tx('3 files · edited today', '3 קבצים · נערך היום') },
                { id: 'job', icon: 'work', filter: 'work', title: tx('Job hunt', 'חיפוש עבודה'), text: tx('CV, portfolio notes and letters, in my voice.', 'קורות חיים, הערות לתיק העבודות ומכתבים, בקול שלי.'), meta: tx('5 files · edited this week', '5 קבצים · נערך השבוע') },
                { id: 'home', icon: 'calculate', filter: 'personal', title: tx('Home budget', 'תקציב הבית'), text: tx("The bank's exports and the scripts that sort them.", 'הייצואים מהבנק והסקריפטים שממיינים אותם.'), meta: tx('12 files · edited today', '12 קבצים · נערך היום') },
                { id: 'thesis', icon: 'school', filter: 'work', title: tx('Research reading list', 'רשימת קריאה למחקר'), text: tx('Papers on wayfinding, with a summary of each.', 'מאמרים על התמצאות במרחב, עם סיכום לכל אחד.'), meta: tx('24 files · edited last month', '24 קבצים · נערך בחודש שעבר') },
            ],
        },
        {
            id: 'assistants',
            kind: 'explore',
            nav: tx('Assistants', 'עוזרים'),
            icon: 'explore',
            title: tx('Assistants', 'עוזרים'),
            intro: tx('Halden with instructions and files of its own, made by people at Halden and by people like you.', 'Halden עם הנחיות וקבצים משלו, מאנשי Halden ומאנשים כמוך.'),
            categories: [
                { id: 'writing', label: tx('Writing', 'כתיבה') },
                { id: 'learning', label: tx('Learning', 'למידה') },
                { id: 'work', label: tx('Work', 'עבודה') },
                { id: 'life', label: tx('Everyday', 'יומיום') },
            ],
            featured: ['editor', 'tutor'],
            agents: [
                { id: 'editor', icon: 'write', by: 'Halden', category: 'writing', stat: '2.1M', name: tx('Line Editor', 'עורך שורות'), description: tx('Tightens your prose a sentence at a time and explains every change.', 'מהדק את הכתיבה שלך משפט אחר משפט ומסביר כל שינוי.'), greeting: tx('Paste a paragraph and I’ll tighten it.', 'הדביקו פסקה ואהדק אותה.'), starters: [tx('Make this paragraph shorter', 'לקצר את הפסקה הזו'), tx('Find the passive voice', 'למצוא את הסביל')] },
                { id: 'tutor', icon: 'school', by: 'Halden', category: 'learning', stat: '1.4M', name: tx('Patient Tutor', 'מורה סבלני'), description: tx('Asks before it tells: works through a problem with you instead of solving it.', 'שואל לפני שהוא אומר: פותר איתך את הבעיה במקום לפתור אותה בשבילך.'), greeting: tx('What are you learning this week?', 'מה לומדים השבוע?'), starters: [tx('Help me understand fractions', 'עזור לי להבין שברים')] },
                { id: 'meal', icon: 'food', by: 'Ruth Adler', category: 'life', stat: '310K', name: tx('Weeknight Cook', 'מבשלים באמצע השבוע'), description: tx('Dinners in thirty minutes from what is already in your fridge.', 'ארוחות ערב בשלושים דקות ממה שכבר יש במקרר.'), greeting: tx('Tell me what’s in the fridge.', 'ספרו לי מה יש במקרר.') },
                { id: 'contracts', icon: 'law', by: 'Clause Studio', category: 'work', stat: '96K', name: tx('Plain Contracts', 'חוזים בשפה פשוטה'), description: tx('Reads a contract and tells you, in plain words, what you are agreeing to.', 'קורא חוזה ואומר לכם במילים פשוטות למה אתם מסכימים.'), greeting: tx('Upload a contract and ask what worries you.', 'העלו חוזה ושאלו מה מדאיג אתכם.') },
                { id: 'slides', icon: 'insights', by: 'Halden', category: 'work', stat: '820K', name: tx('Deck Builder', 'בונה מצגות'), description: tx('Turns notes into a ten-slide outline with a line of speaker notes each.', 'הופך הערות לשלד של עשר שקופיות, עם שורת הערות דובר לכל אחת.'), greeting: tx('What is the talk about, and who is listening?', 'על מה ההרצאה, ומי מקשיב?') },
                { id: 'language', icon: 'translate', by: 'Lior Ben-Ami', category: 'learning', stat: '540K', name: tx('Conversation Partner', 'שותף לשיחה'), description: tx('Practise a language by chatting; it corrects you gently at the end.', 'מתרגלים שפה בשיחה; בסוף הוא מתקן בעדינות.'), greeting: tx('Which language shall we speak?', 'באיזו שפה נדבר?') },
                { id: 'garden', icon: 'calm', by: 'Green Thumb', category: 'life', stat: '74K', name: tx('Balcony Gardener', 'גנן מרפסות'), description: tx('What grows in your light and your climate, month by month.', 'מה גדל באור ובאקלים שלך, חודש אחר חודש.'), greeting: tx('Which way does your balcony face?', 'לאיזה כיוון פונה המרפסת?') },
                { id: 'story', icon: 'story', by: 'Halden', category: 'writing', stat: '1.1M', name: tx('Bedtime Stories', 'סיפורים לפני השינה'), description: tx('A short story with your child as the hero, in the length you choose.', 'סיפור קצר שהילד שלך הוא הגיבור שלו, באורך שתבחרו.'), greeting: tx('Who is tonight’s hero?', 'מי הגיבור של הלילה?') },
            ],
        },
        {
            id: 'settings',
            kind: 'settings',
            nav: tx('Settings', 'הגדרות'),
            icon: 'settings',
            title: tx('Settings', 'הגדרות'),
            tabs: [
                {
                    id: 'general',
                    label: tx('General', 'כללי'),
                    groups: [
                        {
                            id: 'answers',
                            title: tx('Answers', 'תשובות'),
                            settings: [
                                { kind: 'select', id: 'length', label: tx('Answer length', 'אורך התשובות'), options: [{ id: 'short', label: tx('Short', 'קצר') }, { id: 'balanced', label: tx('Balanced', 'מאוזן') }, { id: 'thorough', label: tx('Thorough', 'מעמיק') }], value: 'balanced' },
                                { kind: 'switch', id: 'followups', label: tx('Suggest what to ask next', 'להציע מה לשאול אחר כך'), on: true },
                                { kind: 'switch', id: 'reasoning', label: tx('Show the reasoning folded above answers', 'להציג את ההיגיון מקופל מעל התשובות'), on: true },
                            ],
                        },
                    ],
                },
                {
                    id: 'personal',
                    label: tx('Personalisation', 'התאמה אישית'),
                    groups: [
                        {
                            id: 'about',
                            title: tx('About you', 'עלייך'),
                            description: tx('Halden reads this at the start of every chat.', 'Halden קורא את זה בתחילת כל צ\'אט.'),
                            settings: [
                                { kind: 'text', id: 'call', label: tx('What should Halden call you?', 'איך Halden יקרא לך?'), value: tx('Noa', 'נועה') },
                                { kind: 'text', id: 'instructions', label: tx('Anything else Halden should know?', 'עוד משהו ש-Halden צריך לדעת?'), value: tx('I am a product designer. Keep answers short, and use metric units.', 'אני מעצבת מוצר. תשובות קצרות, ויחידות מטריות.'), multiline: true },
                            ],
                        },
                        {
                            id: 'memory',
                            title: tx('Memory', 'זיכרון'),
                            settings: [
                                {
                                    kind: 'memory',
                                    id: 'remembered',
                                    label: tx('What Halden remembers', 'מה Halden זוכר'),
                                    items: [
                                        { id: 'm1', text: tx('Has a son, Itai, who is seven.', 'יש לה בן, איתי, בן שבע.') },
                                        { id: 'm2', text: tx('Is planning a trip to Portugal in May.', 'מתכננת טיול לפורטוגל במאי.') },
                                        { id: 'm3', text: tx('Bakes sourdough at weekends.', 'אופה לחם מחמצת בסופי שבוע.') },
                                    ],
                                },
                                { kind: 'switch', id: 'use-memory', label: tx('Use memory in new chats', 'להשתמש בזיכרון בצ\'אטים חדשים'), on: true },
                            ],
                        },
                    ],
                },
                {
                    id: 'data',
                    label: tx('Data', 'נתונים'),
                    groups: [
                        {
                            id: 'controls',
                            title: tx('Data controls', 'שליטה בנתונים'),
                            settings: [
                                { kind: 'switch', id: 'training', label: tx('Improve Halden with my chats', 'לשפר את Halden בעזרת הצ\'אטים שלי'), help: tx('Off: your chats are never used to train models.', 'כבוי: הצ\'אטים שלך לעולם לא משמשים לאימון מודלים.'), on: false },
                                { kind: 'archived', id: 'archived', label: tx('Archived chats', 'צ\'אטים בארכיון') },
                            ],
                        },
                        {
                            id: 'danger',
                            title: tx('Delete', 'מחיקה'),
                            settings: [{ kind: 'danger', id: 'delete-all', label: tx('Delete every chat', 'מחיקת כל הצ\'אטים'), help: tx('Every chat goes, in every project. This cannot be undone.', 'כל הצ\'אטים נמחקים, בכל הפרויקטים. אי אפשר לבטל.'), action: tx('Delete all chats', 'למחוק את כל הצ\'אטים') }],
                        },
                    ],
                },
            ],
        },
        {
            id: 'plans',
            kind: 'pricing',
            nav: tx('Plans', 'תוכניות'),
            icon: 'payments',
            title: tx('Plans that grow with you', 'תוכניות שגדלות איתך'),
            intro: tx('Start free. Pay when Halden becomes part of your day.', 'מתחילים בחינם. משלמים כש-Halden נהיה חלק מהיום שלכם.'),
            plans: [
                { id: 'free', name: tx('Free', 'חינם'), monthly: 0, description: tx('For trying Halden out', 'כדי לנסות את Halden'), features: [tx('Halden 5 and Swift', 'Halden 5 ו-Swift'), tx('Search the web', 'חיפוש ברשת'), tx('Three projects', 'שלושה פרויקטים')], action: tx('Your plan', 'התוכנית שלך') },
                { id: 'plus', name: tx('Plus', 'Plus'), monthly: 20, yearly: 16, recommended: true, description: tx('For everyday use', 'לשימוש יומיומי'), features: [tx('Every model, Deep included', 'כל המודלים, כולל Deep'), tx('Research mode', 'מצב מחקר'), tx('Unlimited projects', 'פרויקטים ללא הגבלה'), tx('Memory across chats', 'זיכרון בין צ\'אטים')], action: tx('Upgrade to Plus', 'לשדרג ל-Plus') },
                { id: 'team', name: tx('Team', 'צוות'), monthly: 30, yearly: 25, description: tx('Per person, for teams of two or more', 'לאדם, לצוותים של שניים ומעלה'), features: [tx('Everything in Plus', 'כל מה שב-Plus'), tx('Shared projects and assistants', 'פרויקטים ועוזרים משותפים'), tx('Admin and billing in one place', 'ניהול וחיוב במקום אחד')], action: tx('Start a team', 'לפתוח צוות') },
                { id: 'enterprise', name: tx('Enterprise', 'ארגונים'), monthly: null, description: tx('For whole organisations', 'לארגונים שלמים'), features: [tx('Single sign-on and audit logs', 'כניסה אחידה ויומני ביקורת'), tx('Data kept in your region', 'הנתונים נשמרים באזור שלכם'), tx('A named contact', 'איש קשר קבוע')], action: tx('Talk to us', 'לדבר איתנו') },
            ],
            faq: [
                { id: 'switch', q: tx('Can I change plans later?', 'אפשר להחליף תוכנית אחר כך?'), a: tx('Yes, at any time. Moving up is charged from that day; moving down starts at the next bill.', 'כן, בכל זמן. מעבר למעלה מחויב מאותו יום; מעבר למטה מתחיל בחשבון הבא.') },
                { id: 'train', q: tx('Are my chats used for training?', 'הצ\'אטים שלי משמשים לאימון?'), a: tx('Not unless you turn it on in Settings, on any plan.', 'לא, אלא אם הפעלתם את זה בהגדרות, בכל תוכנית.') },
                { id: 'limits', q: tx('What happens when I reach a limit?', 'מה קורה כשמגיעים למגבלה?'), a: tx('Halden moves you to a lighter model until the limit resets, and tells you when.', 'Halden מעביר אתכם למודל קל יותר עד שהמגבלה מתאפסת, ואומר מתי.') },
            ],
        },
        { id: 'shared', kind: 'shared', nav: tx('A shared chat', "צ'אט משותף"), icon: 'share', conversation: 'lisbon', views: '1,284', date: '2026-11-21' },
    ],
};
