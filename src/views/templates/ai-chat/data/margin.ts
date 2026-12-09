import type { Answer, ChatApp } from '../chatTypes';
import { tx } from './text';

/*
  Quill & Margin — a document writer, the chat beside the page, after
  ChatGPT's canvas (a document that opens beside the conversation and is
  revised in place, edits asked for in the chat) and Claude's artifacts
  (a piece of writing as its own thing, to copy or download, versions
  moved through). Serif throughout, a bar across the top, the assistant
  called Quill: it writes the page, the reader decides.
*/

const newsletter = tx(
    `# Crumb & Co. — November

**The ovens are warm again.** After three weeks of builders, dust and one very patient landlord, the new deck oven is in. It holds twice the loaves, so the 7 a.m. queue should move faster — and the rye is back every day, not just on Fridays.

## What’s new on the counter

- **Chestnut and rosemary sourdough**, Thursdays to Sundays, until the chestnuts run out.
- **Date and tahini rugelach**, from a recipe our baker Yael brought from her grandmother’s kitchen.
- **Half loaves** of everything, for households of one.

## Holiday orders

Order cakes and challah for the holidays by **12 December**, at the counter or by reply to this letter. We bake to order, so nothing is wasted.

## A thank-you

To everyone who bought coffee from the folding table on the pavement while the shop was closed: you kept us going. The first slice this Friday is on us.

*Crumb & Co., 14 Orchard Street. Open Tuesday to Sunday, 7 a.m. to 3 p.m.*`,
    `# Crumb & Co. — נובמבר

**התנורים שוב חמים.** אחרי שלושה שבועות של פועלים, אבק ובעל בית אחד סבלני מאוד, תנור האבן החדש הותקן. הוא מכיל פי שניים כיכרות, כך שהתור של שבע בבוקר אמור לזוז מהר יותר — ולחם השיפון חוזר כל יום, לא רק בימי שישי.

## מה חדש על הדלפק

- **מחמצת ערמונים ורוזמרין**, מחמישי עד ראשון, עד שייגמרו הערמונים.
- **רוגלך תמרים וטחינה**, ממתכון שהאופה שלנו יעל הביאה מהמטבח של סבתא שלה.
- **חצאי כיכרות** מכל סוג, למשקי בית של אדם אחד.

## הזמנות לחגים

הזמינו עוגות וחלות לחגים עד **12 בדצמבר**, בדלפק או בתשובה למכתב הזה. אנחנו אופים לפי הזמנה, כך ששום דבר לא הולך לפח.

## תודה

לכל מי שקנה קפה מהשולחן המתקפל על המדרכה בזמן שהחנות הייתה סגורה: החזקתם אותנו. הפרוסה הראשונה ביום שישי הזה עלינו.

*Crumb & Co., רחוב הפרדס 14. פתוח שלישי עד ראשון, 7:00–15:00.*`,
);

const newsletterAnswer: Answer = {
    steps: [{ id: 'read', icon: 'doc', label: tx('Read your notes', 'קריאת ההערות שלך'), detail: 'november-notes.txt · 1 page', result: tx('The oven, three new bakes, the holiday deadline, a thank-you.', 'התנור, שלושה מאפים חדשים, מועד ההזמנות לחגים, תודה.') }],
    text: tx(
        `I've drafted November's letter from your notes. It opens with the oven, because that's the news your regulars will feel first, then the new bakes, the holiday deadline, and ends on the thank-you.

It's on the page beside us — about 220 words, a two-minute read. Tell me what to change, or select a line on the page and ask about just that.`,
        `ניסחתי את המכתב של נובמבר מתוך ההערות שלך. הוא נפתח בתנור, כי זו החדשה שהלקוחות הקבועים ירגישו ראשונה, ממשיך במאפים החדשים ובמועד ההזמנות לחגים, ונגמר בתודה.

הוא על הדף שלידנו — בערך 220 מילים, קריאה של שתי דקות. כתבי לי מה לשנות, או סמני שורה בדף ושאלי רק עליה.`,
    ),
    artifact: { id: 'newsletter-nov', kind: 'document', title: tx('Crumb & Co. — November newsletter', 'Crumb & Co. — מכתב החדשות של נובמבר'), file: 'crumb-november.md', body: newsletter },
    followUps: [tx('Write a subject line, three ways', 'לכתוב שורת נושא, בשלוש גרסאות'), tx('Make it half as long', 'לקצר לחצי'), tx('Add a line about the new opening hours', 'להוסיף שורה על שעות הפתיחה החדשות')],
};

const toastDraft = tx(
    `# A toast for Shira and Daniel

Good evening, everyone. I’m Tamar, Shira’s big sister — which means I’ve known her longest, and I have the photographs to prove it.

When we were kids, Shira made a list for everything. Birthday wishes, holiday plans, the order we’d eat our sweets. So when she met Daniel, I wasn’t surprised that she made a list about him too. I *was* surprised that it was so short. It said: *kind, funny, makes good coffee.*

Over these four years I’ve watched Daniel live up to every word — the coffee most of all. I’ve watched the two of you build a home that is calm and full of people, and I’ve watched my sister become braver, because someone believed she could.

Daniel, welcome to a family that talks over each other and loves you already.

Please raise your glasses — to Shira and Daniel, and to all the lists still to come.`,
    `# הרמת כוסית לשירה ולדניאל

ערב טוב לכולם. אני תמר, האחות הגדולה של שירה — כלומר אני מכירה אותה הכי הרבה זמן, ויש לי תמונות שיוכיחו את זה.

כשהיינו קטנות, שירה הכינה רשימה לכל דבר. משאלות ליום הולדת, תוכניות לחופש, הסדר שבו נאכל את הממתקים. אז כשהיא פגשה את דניאל, לא הופתעתי שהיא הכינה גם עליו רשימה. כן הופתעתי שהיא הייתה כל כך קצרה. היה כתוב בה: *טוב לב, מצחיק, מכין קפה טוב.*

בארבע השנים האלה ראיתי את דניאל עומד בכל מילה — בעיקר בקפה. ראיתי את שניכם בונים בית רגוע ומלא אנשים, וראיתי את אחותי נעשית אמיצה יותר, כי מישהו האמין שהיא יכולה.

דניאל, ברוך הבא למשפחה שמדברת אחד מעל השני וכבר אוהבת אותך.

הרימו בבקשה את הכוסות — לשירה ולדניאל, ולכל הרשימות שעוד יבואו.`,
);

const toastAnswer: Answer = {
    thought: {
        seconds: 8,
        lines: [
            tx('Two minutes spoken is about 250 words; keep it under that, people speak slower when they are nervous.', 'שתי דקות דיבור הן בערך 250 מילים; להישאר מתחת, אנשים מדברים לאט יותר כשהם לחוצים.'),
            tx('One image to carry it: her lists. Open with it, pay it off in the last line.', 'דימוי אחד שיישא את הכול: הרשימות שלה. לפתוח בו, ולסגור אותו בשורה האחרונה.'),
            tx('Speak to Daniel once, directly; end on the glasses.', 'לפנות לדניאל פעם אחת, ישירות; לסיים בהרמת הכוסות.'),
        ],
    },
    text: tx(
        `Here's a first version, about 200 words — a little under two minutes at a calm pace. It hangs on one thing you told me: **Shira's lists**. It opens with them and comes back to them in the toast itself, so the ending lands.

Read it aloud once; anything you stumble on, mark it and I'll smooth it.`,
        `הנה גרסה ראשונה, בערך 200 מילים — קצת פחות משתי דקות בקצב רגוע. היא תלויה בדבר אחד שסיפרת לי: **הרשימות של שירה**. היא נפתחת בהן וחוזרת אליהן בהרמת הכוסית עצמה, כך שהסוף נוחת.

קראי אותה פעם אחת בקול; כל מקום שבו את מועדת, סמני אותו ואחליק אותו.`,
    ),
    artifact: { id: 'toast', kind: 'document', title: tx('A toast for Shira and Daniel', 'הרמת כוסית לשירה ולדניאל'), file: 'toast-shira-daniel.md', body: toastDraft },
    followUps: [tx('Add the camping story', 'להוסיף את הסיפור מהקמפינג'), tx('Make it shorter', 'לקצר')],
};

const toastRevised = tx(
    `# A toast for Shira and Daniel

Good evening, everyone. I’m Tamar, Shira’s big sister.

Shira makes a list for everything. So when she met Daniel, of course she made one about him. It said: *kind, funny, makes good coffee.*

Then came their first camping trip. Shira’s packing list had forty-one items. It did not have *tent poles*. Daniel didn’t say a word — he tied the tent to two trees with his shoelaces, made coffee on a camping stove, and they slept beautifully. Shira added a line to the list that night: *calm when things go wrong.*

Daniel, welcome to a family that talks over each other and loves you already.

To Shira and Daniel — and to all the lists still to come.`,
    `# הרמת כוסית לשירה ולדניאל

ערב טוב לכולם. אני תמר, האחות הגדולה של שירה.

שירה מכינה רשימה לכל דבר. אז כשהיא פגשה את דניאל, ברור שהיא הכינה גם עליו רשימה. היה כתוב בה: *טוב לב, מצחיק, מכין קפה טוב.*

ואז הגיע הקמפינג הראשון שלהם. ברשימת הציוד של שירה היו ארבעים ואחד פריטים. *מוטות לאוהל* לא היו בה. דניאל לא אמר מילה — הוא קשר את האוהל לשני עצים עם השרוכים שלו, הכין קפה על גזייה, והם ישנו נהדר. באותו לילה שירה הוסיפה שורה לרשימה: *רגוע כשמשהו משתבש.*

דניאל, ברוך הבא למשפחה שמדברת אחד מעל השני וכבר אוהבת אותך.

לשירה ולדניאל — ולכל הרשימות שעוד יבואו.`,
);

const toastRevisedAnswer: Answer = {
    text: tx(
        `Done: shorter, and the camping trip is now the heart of it. I cut the paragraph about the four years and let the story do that work — **it ends with Shira adding a line to her list**, which sets up the toast.

About 160 words now, so you have room to pause for the laugh at the shoelaces.`,
        `סיימתי: קצר יותר, והקמפינג הוא עכשיו הלב שלו. הורדתי את הפסקה על ארבע השנים ונתתי לסיפור לעשות את העבודה הזו — **הוא נגמר בשירה שמוסיפה שורה לרשימה**, וזה מכין את הרמת הכוסית.

עכשיו בערך 160 מילים, כך שיש מקום לעצור בשביל הצחוק על השרוכים.`,
    ),
    artifact: { id: 'toast-v2', kind: 'document', title: tx('A toast for Shira and Daniel — version 2', 'הרמת כוסית לשירה ולדניאל — גרסה 2'), file: 'toast-shira-daniel-v2.md', body: toastRevised },
    followUps: [tx('Give me cue cards for it', 'להכין לי כרטיסי תזכורת'), tx('Put the first version’s ending back', 'להחזיר את הסוף של הגרסה הראשונה')],
};

const boilerLetter = tx(
    `# Repair request: the boiler at 6 Hazel Court, flat 3

Dear Mr Lerner,

I am writing about the boiler in flat 3, which has not produced hot water reliably since **3 November**. I reported it by phone on 4 November and by text on 10 November, and it has not yet been repaired.

Without hot water we are heating water on the stove to wash, which is not safe with a young child in the flat.

Under our tenancy agreement, the landlord is responsible for keeping the heating and hot water in working order. I would ask you to:

1. arrange for a qualified engineer to inspect the boiler by **28 November**, and
2. let me know the date and time, so that I can make sure someone is home.

I have kept a record of the dates above, with photographs of the boiler’s error code.

Thank you for dealing with this promptly. I would much prefer to settle it between us.

Yours sincerely,

Tamar Golan`,
    `# בקשה לתיקון: הדוד בסמטת האלון 6, דירה 3

מר לרנר שלום,

אני כותבת בעניין הדוד בדירה 3, שלא מספק מים חמים באופן סדיר מאז **3 בנובמבר**. דיווחתי על כך בטלפון ב־4 בנובמבר ובהודעה ב־10 בנובמבר, והדוד עדיין לא תוקן.

בלי מים חמים אנחנו מחממים מים על הכיריים כדי להתרחץ, וזה לא בטוח כשיש ילד קטן בדירה.

לפי הסכם השכירות שלנו, המשכיר אחראי לשמור על החימום והמים החמים תקינים. אבקש ממך:

1. לדאוג לבדיקה של הדוד על ידי טכנאי מוסמך עד **28 בנובמבר**, וכן
2. לעדכן אותי בתאריך ובשעה, כדי שאוודא שמישהו יהיה בבית.

שמרתי תיעוד של התאריכים שלמעלה, עם צילומים של קוד השגיאה של הדוד.

תודה על הטיפול המהיר. אני מעדיפה מאוד שנסדר את זה בינינו.

בכבוד רב,

תמר גולן`,
);

const boilerAnswer: Answer = {
    text: tx(
        `Here's a letter that is **firm without being hostile**: the facts and dates first, why it matters, what the agreement says, then two clear requests with a deadline. The last line keeps the door open, which tends to get things fixed faster than a threat.

It's on the page. Before you send it, check the dates against your phone and attach the photos of the error code.`,
        `הנה מכתב **תקיף בלי להיות עוין**: קודם העובדות והתאריכים, למה זה חשוב, מה ההסכם אומר, ואז שתי בקשות ברורות עם מועד. השורה האחרונה משאירה את הדלת פתוחה, ובדרך כלל זה מביא לתיקון מהר יותר מאיום.

הוא על הדף. לפני שליחה, בדקי את התאריכים מול הטלפון וצרפי את הצילומים של קוד השגיאה.`,
    ),
    drafts: [
        tx(
            `A shorter, friendlier version would fit a landlord you get on with — but you've asked twice already, so I'd keep this one: it puts the dates on record, and that is what you'll need if it goes further.`,
            `גרסה קצרה וידידותית יותר הייתה מתאימה לבעל בית שיש לך איתו יחסים טובים — אבל כבר ביקשת פעמיים, אז הייתי נשארת עם זו: היא רושמת את התאריכים, וזה מה שתצטרכי אם העניין יתקדם.`,
        ),
    ],
    artifact: { id: 'boiler-letter', kind: 'document', title: tx('Repair request: the boiler', 'בקשה לתיקון: הדוד'), file: 'boiler-repair-request.md', body: boilerLetter },
    followUps: [tx('Write the text message to go with it', 'לכתוב את ההודעה שתצא איתו'), tx('What if he doesn’t answer by the 28th?', 'ומה אם הוא לא יענה עד ה־28?')],
};

const libraryEssay = tx(
    `# The last free room in town

Every town has rooms you can enter only by buying something: a café, a cinema, a shop with a bench by the window. The public library is the last room where nobody asks what you are there to spend.

That is easy to forget when the argument is about books. Fewer people borrow them than a generation ago, and the shelves are thinner [1]. But visits have not fallen the way loans have [2]. People come for the warmth in winter and the air conditioning in August, for the printer, the Wi-Fi, the help filling in a form, the story hour that gives a parent forty minutes to breathe.

## A room that asks nothing

What a library offers is not information, which is everywhere now, but **permission**: to sit, to stay, to be a teenager doing homework away from a crowded flat, or an old man reading the paper because the house is too quiet. Researchers who sat in branch libraries for a year found that a third of visitors never touched the catalogue at all [3].

## What we lose when one closes

When a branch closes, the books move to another building. The room does not. The people who used it most — those without a car, a desk, or a quiet corner — are the ones least able to follow it across town [4].

So the case for the library is not nostalgia for paper. It is that a town needs at least one warm, lit, free room with its door open to everyone. We have one. We should keep it.

---

*Sources: [1] lending figures, publiclibrarydata.example; [2] visits survey, civicspaces.example; [3] “A Year in the Branch”, urbanethnography.example; [4] branch closures study, localgovreview.example.*`,
    `# החדר החינמי האחרון בעיר

בכל עיר יש חדרים שנכנסים אליהם רק אם קונים משהו: בית קפה, קולנוע, חנות עם ספסל ליד החלון. הספרייה הציבורית היא החדר האחרון שבו אף אחד לא שואל מה באת לקנות.

קל לשכוח את זה כשהוויכוח הוא על ספרים. פחות אנשים שואלים אותם מאשר לפני דור, והמדפים דלילים יותר [1]. אבל מספר הביקורים לא ירד כמו מספר ההשאלות [2]. אנשים באים בשביל החום בחורף והמזגן באוגוסט, בשביל המדפסת, ה־Wi-Fi, העזרה במילוי טופס, שעת הסיפור שנותנת להורה ארבעים דקות לנשום.

## חדר שלא מבקש כלום

מה שספרייה מציעה הוא לא מידע, שנמצא היום בכל מקום, אלא **רשות**: לשבת, להישאר, להיות נער שמכין שיעורים הרחק מדירה צפופה, או איש מבוגר שקורא עיתון כי בבית שקט מדי. חוקרים שישבו שנה שלמה בסניפי ספריות מצאו ששליש מהמבקרים לא נגעו בקטלוג בכלל [3].

## מה מאבדים כשסניף נסגר

כשסניף נסגר, הספרים עוברים לבניין אחר. החדר לא עובר. האנשים שהשתמשו בו הכי הרבה — אלה שאין להם רכב, שולחן או פינה שקטה — הם אלה שהכי פחות יכולים ללכת אחריו לצד השני של העיר [4].

אז הטיעון בעד הספרייה הוא לא געגועים לנייר. הוא שעיר צריכה לפחות חדר אחד חמים, מואר וחינמי, שהדלת שלו פתוחה לכולם. יש לנו אחד כזה. כדאי שנשמור עליו.

---

*מקורות: [1] נתוני השאלה, publiclibrarydata.example; ‏[2] סקר ביקורים, civicspaces.example; ‏[3] "שנה בסניף", urbanethnography.example; ‏[4] מחקר על סגירת סניפים, localgovreview.example.*`,
);

const essayAnswer: Answer = {
    steps: [
        { id: 'search', icon: 'search', label: tx('Searched for figures', 'חיפוש נתונים'), detail: 'public library visits vs loans trend', result: tx('Loans down, visits roughly level: two surveys agree.', 'השאלות בירידה, ביקורים בערך יציבים: שני סקרים מסכימים.') },
        { id: 'read', icon: 'book', label: tx('Read 4 sources', 'נקראו 4 מקורות'), detail: 'civicspaces.example · urbanethnography.example · +2', result: tx('One year-long study of who uses branch libraries, and why.', 'מחקר של שנה שלמה על מי משתמש בסניפי ספריות, ולמה.') },
        { id: 'outline', icon: 'write', label: tx('Outlined the argument', 'שלד הטיעון'), detail: 'claim · concession · two sections · close' },
        { id: 'write', icon: 'doc', label: tx('Wrote the essay', 'כתיבת החיבור'), detail: 'last-free-room.md · 420 words' },
    ],
    sources: [
        { id: 'l1', title: tx('Lending in public libraries, twenty years of figures', 'השאלות בספריות ציבוריות, עשרים שנה של נתונים'), site: 'publiclibrarydata.example', snippet: tx('Loans per person have fallen by about a third since 2006.', 'מספר ההשאלות לאדם ירד בערך בשליש מאז 2006.') },
        { id: 'l2', title: tx('Who still walks in: a survey of library visits', 'מי עוד נכנס: סקר ביקורים בספריות'), site: 'civicspaces.example', snippet: tx('Visits held steady, driven by study space, internet access and children’s events.', 'הביקורים נשארו יציבים, בזכות מקום ללמוד, גישה לאינטרנט ואירועים לילדים.') },
        { id: 'l3', title: tx('A year in the branch', 'שנה בסניף'), site: 'urbanethnography.example', snippet: tx('Many visitors came for the room itself, never for the catalogue.', 'מבקרים רבים באו בשביל החדר עצמו, ולא בשביל הקטלוג.') },
        { id: 'l4', title: tx('When the branch closes', 'כשהסניף נסגר'), site: 'localgovreview.example', snippet: tx('Users without cars were the least likely to move to the central library.', 'משתמשים בלי רכב היו הכי פחות סבירים לעבור לספרייה המרכזית.') },
    ],
    text: tx(
        `The essay is on the page: **“The last free room in town”**, about 420 words for the paper's opinion column.

- **The turn:** it concedes early that fewer people borrow books [1], then argues the library was never only about books [2][3].
- **Two short sections**, a room that asks nothing, and what goes when a branch closes [4].
- **The close** comes back to the opening image, the free room.

The four sources are listed at the foot, in the paper's style.`,
        `החיבור על הדף: **"החדר החינמי האחרון בעיר"**, בערך 420 מילים לטור הדעות של העיתון.

- **התפנית:** הוא מודה כבר בהתחלה שפחות אנשים שואלים ספרים [1], ואז טוען שהספרייה אף פעם לא הייתה רק ספרים [2][3].
- **שני חלקים קצרים**, חדר שלא מבקש כלום, ומה הולך כשסניף נסגר [4].
- **הסיום** חוזר לדימוי של הפתיחה, החדר החינמי.

ארבעת המקורות רשומים בתחתית, בסגנון של העיתון.`,
    ),
    artifact: { id: 'library-essay', kind: 'document', title: tx('The last free room in town', 'החדר החינמי האחרון בעיר'), file: 'last-free-room.md', body: libraryEssay },
    followUps: [tx('Write three headlines for it', 'לכתוב לו שלוש כותרות'), tx('Cut it to 300 words', 'לקצר ל־300 מילים')],
};

const openingAnswer: Answer = {
    text: tx(
        `Here's your opening, tightened. It keeps your image of the café but gets to the library in the second sentence:

> Every town has rooms you can enter only by buying something: a café, a cinema, a shop with a bench by the window. The public library is the last room where nobody asks what you are there to spend.

Use the arrows under this answer to see two other ways in.`,
        `הנה הפתיחה שלך, מהודקת. היא שומרת על הדימוי של בית הקפה אבל מגיעה לספרייה כבר במשפט השני:

> בכל עיר יש חדרים שנכנסים אליהם רק אם קונים משהו: בית קפה, קולנוע, חנות עם ספסל ליד החלון. הספרייה הציבורית היא החדר האחרון שבו אף אחד לא שואל מה באת לקנות.

השתמשי בחיצים מתחת לתשובה כדי לראות עוד שתי דרכים להיכנס.`,
    ),
    drafts: [
        tx(
            `**Starting with a person:**

> At ten past nine, before the doors are fully open, the same man is already waiting with his newspaper. He has not borrowed a book in years. He comes for the chair by the radiator, and for the hour in which nobody expects him to buy anything.

Slower, but it puts a face on the argument before you make it.`,
            `**פתיחה באדם:**

> בתשע ועשרה, לפני שהדלתות נפתחות עד הסוף, אותו איש כבר מחכה עם העיתון שלו. הוא לא שאל ספר כבר שנים. הוא בא בשביל הכיסא ליד הרדיאטור, ובשביל השעה שבה אף אחד לא מצפה שיקנה משהו.

איטי יותר, אבל נותן פנים לטיעון לפני שמציגים אותו.`,
        ),
        tx(
            `**Starting with the claim:**

> We keep asking whether the public library still matters, and we keep asking the wrong question. Fewer people borrow books. More people than ever need a warm, free room — and the library is the only one left.

The most direct; good if the editor wants the point in the first lines.`,
            `**פתיחה בטענה:**

> אנחנו ממשיכים לשאול אם הספרייה הציבורית עוד חשובה, וממשיכים לשאול את השאלה הלא נכונה. פחות אנשים שואלים ספרים. יותר אנשים מאי פעם צריכים חדר חמים וחינמי — והספרייה היא היחידה שנשארה.

הכי ישירה; טובה אם העורך רוצה את הנקודה כבר בשורות הראשונות.`,
        ),
    ],
    followUps: [tx('Use the second one in the essay', 'להכניס את השנייה לחיבור')],
};

const resignation = tx(
    `# Resignation

Dear Ofer,

I’m writing to let you know that I’ve decided to leave the studio. My last day will be **Thursday, 31 December**, which gives us the full month’s notice and time to hand over the Ashdod project properly.

This wasn’t an easy decision. I’ve learned more in my three years here than in any job before it — about drawing, about clients, and about how to run a room so that everyone in it is heard. Much of that I learned from watching you.

I’ve been offered a role that lets me teach part-time, which is something I’ve wanted for a long time, and I didn’t feel I could turn it down.

Over the next weeks I’ll write up everything I hold on the Ashdod drawings and the supplier contacts, and I’m very happy to brief whoever takes them on.

Thank you for the trust, the patience, and the Friday lunches. I hope we’ll keep in touch.

Warmly,

Tamar`,
    `# התפטרות

עופר שלום,

אני כותבת כדי לעדכן שהחלטתי לעזוב את הסטודיו. היום האחרון שלי יהיה **יום חמישי, 31 בדצמבר**, וכך יהיו לנו חודש הודעה מוקדמת מלא וזמן להעביר את פרויקט אשדוד כמו שצריך.

זו לא הייתה החלטה קלה. בשלוש השנים שלי כאן למדתי יותר מבכל עבודה לפניה — על שרטוט, על לקוחות, ועל איך לנהל חדר כך שכל מי שבו יישמע. הרבה מזה למדתי מלראות אותך.

הציעו לי תפקיד שמאפשר לי ללמד במשרה חלקית, משהו שרציתי הרבה זמן, ולא הרגשתי שאני יכולה לוותר עליו.

בשבועות הקרובים אכתוב את כל מה שנמצא אצלי על השרטוטים של אשדוד ועל אנשי הקשר אצל הספקים, ואשמח מאוד לתדרך את מי שימשיך אותם.

תודה על האמון, על הסבלנות ועל ארוחות הצהריים של שישי. אני מקווה שנשמור על קשר.

בחום,

תמר`,
);

const resignationAnswer: Answer = {
    steps: [{ id: 'read', icon: 'doc', label: tx('Read your draft', 'קריאת הטיוטה שלך'), detail: 'resignation-draft.docx · 1 page', result: tx('Clear and correct, but it reads as a notice, not a goodbye.', 'ברורה ונכונה, אבל נקראת כהודעה, לא כפרידה.') }],
    text: tx(
        `I kept every fact in your draft — the date, the notice, the handover — and changed the **temperature**:

- It thanks Ofer for something specific, not "the opportunity".
- It gives the reason in one honest line, so he doesn't have to wonder.
- It offers the handover before he has to ask.

The revised letter is on the page; your original is a version back if you want to compare.`,
        `שמרתי כל עובדה מהטיוטה שלך — התאריך, ההודעה המוקדמת, החפיפה — ושיניתי את **הטמפרטורה**:

- הוא מודה לעופר על משהו מסוים, לא על "ההזדמנות".
- הוא נותן את הסיבה בשורה כנה אחת, כדי שלא יצטרך לתהות.
- הוא מציע את החפיפה לפני שיצטרכו לבקש.

המכתב המתוקן על הדף; המקורי שלך נמצא גרסה אחת אחורה אם תרצי להשוות.`,
    ),
    artifact: { id: 'resignation', kind: 'document', title: tx('Resignation letter, kinder', 'מכתב התפטרות, חם יותר'), file: 'resignation.md', body: resignation },
    followUps: [tx('Make it a little more formal', 'קצת יותר רשמי'), tx('Write what I’ll say when I tell him in person', 'לכתוב מה אגיד כשאספר לו פנים אל פנים')],
};

const fallback: Answer = {
    text: tx(
        `This page stays blank, I'm afraid: Quill & Margin is a template, and Quill can't really read your message. In a real app this is where Quill would answer and open a page beside the chat — a letter, an essay, a speech — to revise together, line by line.

Try one of the ideas on a new page, or ask for a **newsletter**, a **toast**, a **letter to a landlord** or an **essay**.`,
        `הדף הזה נשאר ריק, לצערי: Quill & Margin היא תבנית, ו־Quill לא באמת יכול לקרוא את ההודעה שלך. באפליקציה אמיתית כאן Quill היה עונה ופותח דף ליד הצ'אט — מכתב, חיבור, נאום — כדי לשכתב אותו יחד, שורה אחר שורה.

נסו אחד הרעיונות בדף חדש, או בקשו **מכתב חדשות**, **הרמת כוסית**, **מכתב לבעל הבית** או **חיבור**.`,
    ),
};

export const margin: ChatApp = {
    id: 'margin',
    name: 'Quill & Margin',
    kind: tx('A document writer: the chat beside the page', 'כותב מסמכים: הצ\'אט ליד הדף'),
    follows: ['ChatGPT canvas', 'Claude'],
    look: {
        scheme: 'auto',
        type: 'serif',
        slot: 7,
        corners: 'sharp',
        nav: 'top',
        navTone: 'plain',
        turns: 'plain',
        composer: 'bar',
        empty: 'hello',
        send: 'ink',
        backdrop: 'plain',
        density: 'roomy',
        avatar: false,
    },
    assistant: 'Quill',
    greeting: tx('Good morning, Tamar', 'בוקר טוב, תמר'),
    subline: tx('What shall we put on the page today?', 'מה נעלה על הדף היום?'),
    placeholder: tx('Describe what you want to write, or paste a draft…', 'תארו מה תרצו לכתוב, או הדביקו טיוטה…'),
    disclaimer: tx('Quill suggests; you decide. Check names, dates and facts before you send.', 'Quill מציע; אתם מחליטים. בדקו שמות, תאריכים ועובדות לפני ששולחים.'),
    models: [
        { id: 'prose', name: 'Margin 3', note: tx('Clear, warm prose for letters and everyday writing', 'פרוזה ברורה וחמה למכתבים ולכתיבה יומיומית') },
        { id: 'long', name: 'Margin 3 Long', note: tx('Essays, reports and anything over a page', 'חיבורים, דוחות וכל מה שארוך מעמוד'), badge: tx('New', 'חדש') },
        { id: 'swift', name: 'Margin 3 Swift', note: tx('Quick rewrites: shorter, warmer, plainer', 'שכתובים מהירים: קצר יותר, חם יותר, פשוט יותר') },
    ],
    modes: [{ id: 'voice', icon: 'tune', label: tx('Match my voice', 'בקול שלי') }],
    suggestions: [
        { id: 'newsletter', icon: 'write', label: tx('A newsletter from my notes', 'מכתב חדשות מתוך ההערות שלי'), prompt: tx("Write November's newsletter for the bakery from my notes", 'כתוב את מכתב החדשות של נובמבר למאפייה מתוך ההערות שלי'), answer: newsletterAnswer },
        { id: 'toast', icon: 'heart', label: tx('A two-minute wedding toast', 'הרמת כוסית של שתי דקות לחתונה'), prompt: tx("Write a two-minute toast for my sister's wedding", 'כתוב הרמת כוסית של שתי דקות לחתונה של אחותי'), answer: toastAnswer },
        { id: 'letter', icon: 'law', label: tx('A firm letter to a landlord', 'מכתב תקיף לבעל הבית'), prompt: tx('Write a firm but polite letter asking my landlord to fix the boiler', 'כתוב מכתב תקיף אבל מנומס שמבקש מבעל הבית לתקן את הדוד'), answer: boilerAnswer },
        { id: 'essay', icon: 'book', label: tx('An essay for the opinion page', 'חיבור לעמוד הדעות'), prompt: tx('Write an essay on why the public library still matters', 'כתוב חיבור על למה הספרייה הציבורית עדיין חשובה'), answer: essayAnswer },
    ],
    conversations: [
        {
            id: 'newsletter',
            title: tx('November newsletter', 'מכתב החדשות של נובמבר'),
            when: 'today',
            pinned: true,
            project: 'crumb-news',
            turns: [
                {
                    role: 'user',
                    id: 'news-u1',
                    text: tx("Write November's newsletter for the bakery from my notes. Friendly, not salesy.", 'כתוב את מכתב החדשות של נובמבר למאפייה מתוך ההערות שלי. ידידותי, לא מכירתי.'),
                    files: [{ name: 'november-notes.txt', kind: 'doc', size: '2 KB' }],
                },
                { role: 'assistant', id: 'news-a1', answer: newsletterAnswer, model: 'prose' },
            ],
        },
        {
            id: 'toast',
            title: tx('Toast for Shira’s wedding', 'הרמת כוסית לחתונה של שירה'),
            when: 'today',
            project: 'wedding',
            turns: [
                { role: 'user', id: 'toast-u1', text: tx("Write a two-minute toast for my sister Shira's wedding. She makes lists for everything. Her husband is Daniel.", 'כתוב הרמת כוסית של שתי דקות לחתונה של אחותי שירה. היא מכינה רשימות לכל דבר. בעלה הוא דניאל.') },
                { role: 'assistant', id: 'toast-a1', answer: toastAnswer, model: 'prose' },
                { role: 'user', id: 'toast-u2', text: tx('Shorter, please, and add the camping trip where she forgot the tent poles.', 'קצר יותר, בבקשה, ותוסיף את הקמפינג שבו היא שכחה את מוטות האוהל.') },
                { role: 'assistant', id: 'toast-a2', answer: toastRevisedAnswer, model: 'swift' },
            ],
        },
        {
            id: 'boiler',
            title: tx('Letter about the boiler', 'מכתב על הדוד'),
            when: 'yesterday',
            project: 'letters',
            turns: [
                { role: 'user', id: 'boiler-u1', text: tx("The boiler's been broken since 3 November and the landlord keeps saying next week. Write him a letter — firm, but I don't want a fight.", 'הדוד מקולקל מאז 3 בנובמבר ובעל הבית כל הזמן אומר "בשבוע הבא". תכתוב לו מכתב — תקיף, אבל אני לא רוצה ריב.') },
                { role: 'assistant', id: 'boiler-a1', answer: boilerAnswer, model: 'prose' },
            ],
        },
        {
            id: 'library-essay',
            title: tx('Why the library still matters', 'למה הספרייה עדיין חשובה'),
            when: 'week',
            project: 'essays',
            turns: [
                { role: 'user', id: 'essay-u1', text: tx('Write an essay for the local paper on why the public library still matters. About 400 words, with figures I can cite.', 'כתוב חיבור לעיתון המקומי על למה הספרייה הציבורית עדיין חשובה. בערך 400 מילים, עם נתונים שאפשר לצטט.') },
                { role: 'assistant', id: 'essay-a1', answer: essayAnswer, model: 'long' },
            ],
        },
        {
            id: 'opening',
            title: tx('Three ways into the essay', 'שלוש דרכים להיכנס לחיבור'),
            when: 'week',
            project: 'essays',
            turns: [
                { role: 'user', id: 'opening-u1', text: tx('My opening paragraph is flabby. Rewrite it — and show me other ways in.', 'פסקת הפתיחה שלי רופסת. תשכתב אותה — ותראה לי עוד דרכים להיכנס.') },
                { role: 'assistant', id: 'opening-a1', answer: openingAnswer, model: 'swift' },
            ],
        },
        {
            id: 'resignation',
            title: tx('A kinder resignation letter', 'מכתב התפטרות חם יותר'),
            when: 'month',
            project: 'letters',
            turns: [
                { role: 'user', id: 'resign-u1', text: tx("Here's my resignation letter. It's correct but it sounds cold. Ofer was a good boss — make it kinder.", 'הנה מכתב ההתפטרות שלי. הוא נכון אבל נשמע קר. עופר היה בוס טוב — תעשה אותו חם יותר.'), files: [{ name: 'resignation-draft.docx', kind: 'doc', size: '24 KB' }] },
                { role: 'assistant', id: 'resign-a1', answer: resignationAnswer, model: 'prose' },
            ],
        },
    ],
    replies: [
        { keywords: ['newsletter', 'bakery', 'mailing', 'ניוזלטר', 'מכתב חדשות', 'מאפייה'], answer: newsletterAnswer },
        { keywords: ['toast', 'wedding', 'speech', 'הרמת כוסית', 'חתונה', 'נאום'], answer: toastAnswer },
        { keywords: ['landlord', 'boiler', 'complaint', 'בעל הבית', 'דוד', 'תלונה'], answer: boilerAnswer },
        { keywords: ['essay', 'library', 'opinion', 'חיבור', 'ספרייה', 'מאמר'], answer: essayAnswer },
        { keywords: ['opening', 'paragraph', 'rewrite', 'פתיחה', 'פסקה', 'לשכתב'], answer: openingAnswer },
        { keywords: ['resign', 'quit', 'leaving', 'התפטרות', 'לעזוב'], answer: resignationAnswer },
    ],
    fallback,
    user: { name: 'Tamar Golan', plan: tx('Writer plan', 'תוכנית כותבים') },
    screens: [
        { id: '', kind: 'chat', nav: tx('Write', 'כתיבה'), icon: 'write' },
        {
            id: 'documents',
            kind: 'library',
            nav: tx('Documents', 'מסמכים'),
            icon: 'doc',
            title: tx('Documents', 'מסמכים'),
            intro: tx('Everything you and Quill have written, with every version kept. Open one to carry on where you stopped.', 'כל מה שכתבתם עם Quill, וכל גרסה נשמרת. פתחו מסמך כדי להמשיך מאיפה שעצרתם.'),
            action: tx('New document', 'מסמך חדש'),
            newItem: tx('Untitled document', 'מסמך ללא שם'),
            filters: [
                { id: 'drafts', label: tx('Drafts', 'טיוטות') },
                { id: 'published', label: tx('Published', 'פורסמו') },
            ],
            items: [
                { id: 'crumb-news', icon: 'write', filter: 'published', title: tx('Crumb & Co. newsletter', 'מכתב החדשות של Crumb & Co.'), text: tx('The bakery’s monthly letter to 1,400 regulars.', 'המכתב החודשי של המאפייה ל־1,400 לקוחות קבועים.'), meta: tx('11 issues · edited today', '11 גיליונות · נערך היום') },
                { id: 'wedding', icon: 'heart', filter: 'drafts', title: tx('Shira’s wedding', 'החתונה של שירה'), text: tx('The toast, two versions, and cue cards to come.', 'הרמת הכוסית, שתי גרסאות, וכרטיסי תזכורת בהמשך.'), meta: tx('2 versions · edited today', '2 גרסאות · נערך היום') },
                { id: 'letters', icon: 'law', filter: 'drafts', title: tx('Letters to send', 'מכתבים לשליחה'), text: tx('The landlord, the studio, and the council about the bins.', 'בעל הבית, הסטודיו, והעירייה בעניין הפחים.'), meta: tx('3 documents · edited yesterday', '3 מסמכים · נערך אתמול') },
                { id: 'essays', icon: 'book', filter: 'published', title: tx('Essays for the local paper', 'חיבורים לעיתון המקומי'), text: tx('A column every other week, around 400 words.', 'טור פעם בשבועיים, בערך 400 מילים.'), meta: tx('6 essays · edited this week', '6 חיבורים · נערך השבוע') },
                { id: 'garden-grant', icon: 'calm', filter: 'drafts', title: tx('Community garden grant', 'מענק לגינה הקהילתית'), text: tx('An application for raised beds and a water tank.', 'בקשה לערוגות מוגבהות ולמכל מים.'), meta: tx('Due 15 December · edited last week', 'להגשה עד 15 בדצמבר · נערך בשבוע שעבר') },
                { id: 'recipes', icon: 'food', filter: 'published', title: tx('Grandmother’s recipes', 'המתכונים של סבתא'), text: tx('Twenty recipes written up from her notebook, with her notes in the margins.', 'עשרים מתכונים מהמחברת שלה, עם ההערות שלה בשוליים.'), meta: tx('20 pages · edited last month', '20 עמודים · נערך בחודש שעבר') },
            ],
        },
        {
            id: 'templates',
            kind: 'explore',
            nav: tx('Templates', 'תבניות'),
            icon: 'story',
            title: tx('Start from a template', 'להתחיל מתבנית'),
            intro: tx('Each template is Quill with a form it knows well: it asks what it needs, then writes the first draft.', 'כל תבנית היא Quill עם צורה שהוא מכיר היטב: הוא שואל מה שהוא צריך, ואז כותב את הטיוטה הראשונה.'),
            categories: [
                { id: 'letters', label: tx('Letters', 'מכתבים') },
                { id: 'essays', label: tx('Essays', 'חיבורים') },
                { id: 'business', label: tx('Business', 'עסקים') },
                { id: 'personal', label: tx('Personal', 'אישי') },
            ],
            featured: ['complaint', 'op-ed'],
            agents: [
                { id: 'complaint', icon: 'law', by: 'Quill & Margin', category: 'letters', stat: tx('48K uses', '48K שימושים'), name: tx('A complaint that gets answered', 'תלונה שמקבלת תשובה'), description: tx('Facts, dates, what you want and by when — firm, never rude.', 'עובדות, תאריכים, מה אתם רוצים ועד מתי — תקיף, אף פעם לא גס.'), greeting: tx('Who are you writing to, and what went wrong?', 'למי אתם כותבים, ומה השתבש?'), starters: [tx('A refund that never arrived', 'החזר כספי שלא הגיע'), tx('Noise from the flat upstairs', 'רעש מהדירה למעלה')] },
                { id: 'reference', icon: 'person', by: 'Noam Shalev', category: 'letters', stat: tx('9.2K uses', '9.2K שימושים'), name: tx('A reference letter', 'מכתב המלצה'), description: tx('Three true stories about the person, not ten adjectives.', 'שלושה סיפורים אמיתיים על האדם, לא עשרה שמות תואר.'), greeting: tx('Who are you recommending, and for what?', 'את מי אתם ממליצים, ולמה?') },
                { id: 'op-ed', icon: 'write', by: 'Quill & Margin', category: 'essays', stat: tx('21K uses', '21K שימושים'), name: tx('An opinion piece', 'מאמר דעה'), description: tx('One claim, a fair concession, evidence, and a close that returns to the start.', 'טענה אחת, הודאה הוגנת, ראיות, וסיום שחוזר להתחלה.'), greeting: tx('What do you want readers to change their minds about?', 'על מה תרצו שהקוראים ישנו את דעתם?'), starters: [tx('Why our street needs a crossing', 'למה הרחוב שלנו צריך מעבר חצייה')] },
                { id: 'personal-essay', icon: 'story', by: 'Elena Varga', category: 'essays', stat: tx('14K uses', '14K שימושים'), name: tx('A personal essay', 'חיבור אישי'), description: tx('From one small scene to what it meant — for a contest, a column or yourself.', 'מסצנה קטנה אחת למה שהיא אמרה — לתחרות, לטור או לעצמכם.'), greeting: tx('Tell me about a moment you still think about.', 'ספרו לי על רגע שאתם עדיין חושבים עליו.') },
                { id: 'press', icon: 'globe', by: 'Quill & Margin', category: 'business', stat: tx('6.8K uses', '6.8K שימושים'), name: tx('A press release', 'הודעה לעיתונות'), description: tx('The news in the first line, a quote that sounds human, the details after.', 'החדשה בשורה הראשונה, ציטוט שנשמע אנושי, והפרטים אחר כך.'), greeting: tx('What happened, and who should care?', 'מה קרה, ולמי זה צריך להיות אכפת?') },
                { id: 'grant', icon: 'payments', by: 'Avi Rosen', category: 'business', stat: tx('3.1K uses', '3.1K שימושים'), name: tx('A grant application', 'בקשה למענק'), description: tx('Need, plan, budget and outcomes, in the order reviewers read them.', 'צורך, תוכנית, תקציב ותוצאות, בסדר שבו הבודקים קוראים.'), greeting: tx('Which fund, and what will the money change?', 'איזו קרן, ומה הכסף ישנה?') },
                { id: 'toast', icon: 'heart', by: 'Quill & Margin', category: 'personal', stat: tx('33K uses', '33K שימושים'), name: tx('A toast or a speech', 'הרמת כוסית או נאום'), description: tx('Timed to the minute, built on one story, written to be said aloud.', 'מתוזמן לדקה, בנוי על סיפור אחד, כתוב כדי להיאמר בקול.'), greeting: tx('Whose day is it, and how long do you have?', 'של מי היום הזה, וכמה זמן יש לכם?'), starters: [tx('A retirement speech for my father', 'נאום פרישה לאבא שלי')] },
                { id: 'thanks', icon: 'idea', by: 'Lior Ben-Ami', category: 'personal', stat: tx('12K uses', '12K שימושים'), name: tx('A thank-you note', 'מכתב תודה'), description: tx('Short, specific and handwritten-sounding.', 'קצר, מדויק, ונשמע כמו בכתב יד.'), greeting: tx('Who are you thanking, and for what exactly?', 'למי אתם מודים, ועל מה בדיוק?') },
            ],
        },
        { id: 'shared', kind: 'shared', nav: tx('A shared document', 'מסמך משותף'), icon: 'share', conversation: 'library-essay', views: '842', date: '2026-11-18' },
    ],
};
