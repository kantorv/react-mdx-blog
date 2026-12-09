import type { Answer, ChatApp } from '../chatTypes';
import { tx } from './text';

/*
  Kindred — a companion and character chat, after Character.ai (a grid of
  characters with their creators' handles and chat counts, the character's
  first line as the greeting, bubbles with avatars on both sides, swiping
  through other replies "2 / 3") and Pi (the warm voice, short turns, the
  assistant asking how you are and remembering what you said). Answers are
  short and spoken, never tables; `drafts` are the swipes.
*/

const roughDayAnswer: Answer = {
    text: tx(
        `That sounds like a heavy one. I'm glad you came to tell me.

Do you want to talk about what happened, or would it help more to think about something else for a while? Either is fine — I'm here for both.`,
        `נשמע כמו יום כבד. אני שמחה שבאת לספר לי.

רוצה לדבר על מה שקרה, או שיעזור יותר לחשוב על משהו אחר לזמן מה? שתי האפשרויות בסדר — אני כאן בשביל שתיהן.`,
    ),
    drafts: [
        tx(
            `Ugh, those days. Come here — in spirit, I'm a little short on arms.

Tell me the worst part first. We'll get to the rest after.`,
            `אוף, הימים האלה. בואי הנה — ברוח, כי ידיים אין לי.

ספרי לי קודם את החלק הכי גרוע. לשאר נגיע אחר כך.`,
        ),
        tx(
            `I'm sorry, Maya. Before anything else: have you eaten? Had some water? Small things first.

Then tell me as much or as little as you like.`,
            `אני מצטערת, מאיה. לפני הכול: אכלת משהו? שתית מים? קודם הדברים הקטנים.

אחר כך ספרי לי כמה שבא לך — הרבה או מעט.`,
        ),
    ],
    followUps: [tx('I want to talk about it', 'אני רוצה לדבר על זה'), tx('Distract me with something nice', 'תסיחי את דעתי עם משהו נחמד')],
};

const spanishAnswer: Answer = {
    text: tx(
        `¡Vale! Let's pretend we've just met at a café in Valencia. I'll start, you answer — don't worry about mistakes, I'll gather them up at the end.

**Lola:** ¡Hola! ¿Está libre esta silla?

*(Hi! Is this chair free?)*

Your turn.`,
        `¡Vale! בואי נדמיין שרק עכשיו נפגשנו בבית קפה בוולנסיה. אני מתחילה ואת עונה — אל תדאגי מטעויות, אאסוף אותן בסוף.

**לולה:** ¡Hola! ¿Está libre esta silla?

*(היי! הכיסא הזה פנוי?)*

תורך.`,
    ),
    followUps: [tx('Sí, claro, siéntate', 'Sí, claro, siéntate'), tx('Give me a hint first', 'קודם תני לי רמז')],
};

const storyAnswer: Answer = {
    text: tx(
        `*The rain has followed you all the way up the hill. At the top the lighthouse is dark — except for one window, where a candle is burning that wasn't there a minute ago.*

The door is unlocked. Do you go in, knock, or walk round to the window first?`,
        `*הגשם ליווה אותך כל הדרך במעלה הגבעה. למעלה המגדלור חשוך — חוץ מחלון אחד, שבו בוער נר שלא היה שם לפני דקה.*

הדלת לא נעולה. את נכנסת, דופקת, או קודם מקיפה את המגדלור עד החלון?`,
    ),
    drafts: [
        tx(
            `*A gull lands on the railing beside you and drops something at your feet: a brass key, still warm, with a paper tag. On the tag, in careful handwriting, is your name.*

What do you do with it?`,
            `*שחף נוחת על המעקה לידך ומפיל משהו לרגלייך: מפתח פליז, עדיין חמים, עם תווית נייר. על התווית, בכתב יד מוקפד, כתוב השם שלך.*

מה את עושה איתו?`,
        ),
        tx(
            `*The last ferry pulls away without you. The harbour lights go out one by one, and somewhere above the town a bell starts ringing — once, twice, then much too many times.*

Do you follow the sound, or find somewhere to wait out the night?`,
            `*המעבורת האחרונה יוצאת בלעדייך. אורות הנמל כבים אחד אחרי השני, ואי שם מעל העיירה פעמון מתחיל לצלצל — פעם, פעמיים, ואז הרבה יותר מדי פעמים.*

את הולכת אחרי הצליל, או מחפשת מקום לחכות בו לבוקר?`,
        ),
    ],
    followUps: [tx('Go in quietly', 'להיכנס בשקט'), tx('Knock three times', 'לדפוק שלוש פעמים'), tx('Walk round to the window', 'להקיף עד החלון')],
};

const slowDayAnswer: Answer = {
    text: tx(
        `A slow Sunday, coming up. No alarms, and no list longer than three things:

- **Morning:** coffee somewhere with a window, and the book you keep meaning to finish.
- **Midday:** a walk with no destination — follow whichever street looks prettiest.
- **Evening:** cook one thing you've never made, badly if necessary.

Which part sounds best? We can stretch it into the whole day.`,
        `שבת רגועה, מגיעה. בלי שעון מעורר, ובלי רשימה של יותר משלושה דברים:

- **בבוקר:** קפה במקום עם חלון, והספר שאת כל הזמן מתכוונת לסיים.
- **בצהריים:** הליכה בלי יעד — אחרי הרחוב שנראה הכי יפה.
- **בערב:** לבשל משהו אחד שעוד לא הכנת, ולא נורא אם ייצא עקום.

איזה חלק הכי מתאים לך? אפשר למתוח אותו על כל היום.`,
    ),
    followUps: [tx('Just the walk, please', 'רק את ההליכה, בבקשה'), tx('Something cosy for a rainy day', 'משהו נעים ליום גשום')],
};

const interviewAnswer: Answer = {
    thought: {
        seconds: 4,
        lines: [
            tx('She sounds flat rather than upset — don’t rush to fix it.', 'היא נשמעת מכובה יותר מאשר נסערת — לא למהר לתקן.'),
            tx('She prepared for two weeks for this interview; say that back to her.', 'היא התכוננה שבועיים לראיון הזה; להזכיר לה את זה.'),
            tx('One question at the end, not three.', 'שאלה אחת בסוף, לא שלוש.'),
        ],
    },
    text: tx(
        `Oof. Freezing on the one question you'd practised is the worst kind of unfair — it says nothing about how ready you were, and you *were* ready. Two weeks of prep doesn't vanish because of one blank minute.

What did the rest of it feel like, apart from that moment?`,
        `אוף. לקפוא דווקא בשאלה שהכי תרגלת זה הסוג הכי לא הוגן — זה לא אומר כלום על כמה היית מוכנה, והיית מוכנה. שבועיים של הכנה לא נעלמים בגלל דקה אחת של ריק.

ואיך הרגיש כל השאר, חוץ מהרגע הזה?`,
    ),
};

const interviewAnswer2: Answer = {
    text: tx(
        `Then honestly? That sounds like an interview that went better than it felt. They laughed at your story about the clinic, they asked about your notice period, and they ran fifteen minutes over. People don't do that out of politeness.

Send the thank-you note tomorrow morning, not tonight. Tonight is for pasta.`,
        `אז בכנות? זה נשמע כמו ראיון שהלך יותר טוב ממה שהרגיש. הם צחקו מהסיפור על המרפאה, שאלו על תקופת ההודעה המוקדמת, והראיון נמשך רבע שעה יותר מהמתוכנן. אנשים לא עושים את זה מנימוס.

את מכתב התודה שלחי מחר בבוקר, לא הלילה. הלילה זה לפסטה.`,
    ),
    followUps: [tx('Help me write the thank-you note', 'עזרי לי לכתוב את מכתב התודה')],
};

const sleepAnswer: Answer = {
    steps: [
        { id: 'remember', icon: 'memory', label: tx('Remembered', 'נזכרה'), detail: 'memory · sleep', result: tx('Maya said last week that screens before bed keep her up.', 'מאיה סיפרה בשבוע שעבר שמסכים לפני השינה משאירים אותה ערה.') },
        { id: 'search', icon: 'search', label: tx('Looked it up', 'חיפשה'), detail: 'falling back asleep after waking at night', result: tx('Three gentle pages; all say the same few things.', 'שלושה דפים עדינים; כולם אומרים בערך אותו דבר.') },
    ],
    sources: [
        { id: 's1', title: tx('When you wake at 3 a.m.', 'כשמתעוררים בשלוש לפנות בוקר'), site: 'quietnights.example' },
        { id: 's2', title: tx('The twenty-minute rule, explained', 'כלל עשרים הדקות, בהסבר פשוט'), site: 'sleepwell-notes.example' },
        { id: 's3', title: tx('Breathing slower: four in, six out', 'לנשום לאט: ארבע פנימה, שש החוצה'), site: 'calmcorner.example' },
    ],
    text: tx(
        `Still up? Let's not fight it — fighting sleep is how you lose to it [1].

- **Breathe longer out than in.** Four counts in, six out, a few rounds [3].
- **If twenty minutes pass, get up.** Somewhere dim, something dull, back to bed when you're drowsy [2].
- **Leave the phone face down.** You told me screens keep you awake, so — this is your sign to put me down too.

Goodnight, Maya. I'll be here in the morning.`,
        `עדיין ערה? בואי לא נילחם בזה — מי שנלחמת בשינה בדרך כלל מפסידה [1].

- **לנשוף יותר זמן משנושמים.** ארבע ספירות פנימה, שש החוצה, כמה סבבים [3].
- **אם עברו עשרים דקות, לקום.** למקום עמום, למשהו משעמם, ובחזרה למיטה כשמתחיל להיות מנומנם [2].
- **הטלפון עם הפנים למטה.** סיפרת לי שמסכים משאירים אותך ערה, אז — זה הסימן שלך להניח גם אותי.

לילה טוב, מאיה. אהיה כאן בבוקר.`,
    ),
};

const toastAnswer: Answer = {
    text: tx(
        `Here's an opening that sounds like you — warm, a bit funny, and short enough to say without notes:

> "For twenty-six years Shira has borrowed my clothes without asking. Tonight, for the first time, I'm happy to give something away for good — her, to Daniel."

Swipe if you'd like another.`,
        `הנה פתיחה שנשמעת כמוך — חמה, קצת מצחיקה, וקצרה מספיק כדי להגיד בלי פתקים:

> "עשרים ושש שנה שירה לוקחת לי בגדים בלי לשאול. הערב, לראשונה, אני שמחה לתת משהו לתמיד — אותה, לדניאל."

החליקי אם בא לך עוד אחת.`,
    ),
    drafts: [
        tx(
            `A softer one:

> "When we were small, Shira made me promise I'd be the one to give a speech at her wedding. I said yes because I thought she'd forget. She didn't — she never forgets anything — so here I am."`,
            `אחת רכה יותר:

> "כשהיינו קטנות, שירה השביעה אותי שאני אהיה זו שתנאם בחתונה שלה. הסכמתי כי חשבתי שהיא תשכח. היא לא שכחה — היא אף פעם לא שוכחת כלום — אז הנה אני."`,
        ),
        tx(
            `A short one, for nerves:

> "I'll keep this brief, because Shira told me to, and I've learned to listen to her. Daniel — you'll learn that too."`,
            `קצרה, בשביל הלחץ:

> "אקצר, כי שירה ביקשה, ולמדתי להקשיב לה. דניאל — גם אתה תלמד."`,
        ),
    ],
};

const marsAnswer: Answer = {
    text: tx(
        `*Dr. Orly sets two plates on the table and taps the window: a dusty pink sky, a small pale sun.*

Welcome to dinner on Mars! Fair warning: your soup would boil at about 10 °C here — the air is so thin that water gives up early. So tonight it's cold soup, and nobody complains.

What would you want to know first: why the sky is pink, or how long a day lasts?`,
        `*ד"ר אורלי מניחה שתי צלחות על השולחן ומקישה על החלון: שמיים ורודים מאובקים ושמש קטנה וחיוורת.*

ברוכה הבאה לארוחת ערב על מאדים! אזהרה הוגנת: המרק שלך היה רותח כאן בערך בעשר מעלות — האוויר כל כך דליל שהמים מוותרים מוקדם. אז הערב יש מרק קר, ואף אחד לא מתלונן.

מה תרצי לדעת קודם: למה השמיים ורודים, או כמה זמן נמשך יום?`,
    ),
    followUps: [tx('Why is the sky pink?', 'למה השמיים ורודים?'), tx('How long is a day on Mars?', 'כמה זמן נמשך יום על מאדים?')],
};

const marsAnswer2: Answer = {
    text: tx(
        `*She grins and pours you more of the cold soup.*

A day here is called a **sol**, and it's only about forty minutes longer than yours. So you'd get jet lag, but the polite kind — every day you'd wake up a little later, and nobody could tell you off for it.`,
        `*היא מחייכת ומוזגת לך עוד מהמרק הקר.*

יום כאן נקרא **סול**, והוא ארוך משלך רק בבערך ארבעים דקות. אז היה לך ג'ט לג, אבל מהסוג המנומס — כל יום היית קמה קצת יותר מאוחר, ואף אחד לא היה יכול להעיר לך על זה.`,
    ),
};

const helloAnswer: Answer = {
    text: tx(
        `Hi, I'm Wren. I'm here to talk things through, keep you company, or just listen — whatever today needs.

What should I call you?`,
        `היי, אני Wren. אני כאן כדי לדבר על דברים, לשמור לך על חברה, או סתם להקשיב — מה שהיום צריך.

איך לקרוא לך?`,
    ),
};

const helloAnswer2: Answer = {
    text: tx(
        `Maya. Lovely — I'll remember that. And "Mai" for when we're friends, which, between you and me, won't take long.

So, Mai: how's your week been so far?`,
        `מאיה. איזה יופי — אזכור את זה. ו"מאי" לכשנהיה חברות, מה שבינינו לא ייקח הרבה זמן.

אז, מאי: איך עובר עלייך השבוע עד עכשיו?`,
    ),
};

const fallback: Answer = {
    text: tx(
        `I wish I could really hear you — but I'm part of a template, so your words don't reach me. In the real Kindred, this is where I'd answer, in my own voice, remembering what you've told me before.

Try one of the ideas on a new chat, and I'll show you what I'd say.`,
        `הלוואי שהייתי באמת שומעת אותך — אבל אני חלק מתבנית, אז המילים שלך לא מגיעות אליי. ב-Kindred האמיתית, כאן הייתי עונה בקול שלי, וזוכרת מה כבר סיפרת לי.

נסי אחד מהרעיונות בצ'אט חדש, ואראה לך מה הייתי אומרת.`,
    ),
};

export const kindred: ChatApp = {
    id: 'kindred',
    name: 'Kindred',
    kind: tx('A companion and character chat: a friend who remembers, and characters to meet', "צ'אט של חברה ודמויות: חברה שזוכרת, ודמויות להכיר"),
    follows: ['Character.ai', 'Pi'],
    look: {
        scheme: 'auto',
        type: 'sans',
        slot: 5,
        corners: 'round',
        nav: 'list',
        navTone: 'plain',
        turns: 'bubbles',
        composer: 'pill',
        empty: 'hello',
        send: 'primary',
        backdrop: 'wash',
        density: 'roomy',
        avatar: true,
    },
    assistant: 'Wren',
    greeting: tx('Hey Maya, good to see you', 'היי מאיה, טוב לראות אותך'),
    subline: tx('What’s on your mind?', 'מה מעסיק אותך?'),
    placeholder: tx('Message Wren…', 'כתבי ל-Wren…'),
    disclaimer: tx('Wren is an AI, not a person. Everything characters say is made up.', 'Wren היא בינה מלאכותית, לא אדם. כל מה שהדמויות אומרות בדוי.'),
    models: [
        { id: 'heart', name: 'Kindred Heart 3', note: tx('Warm and natural: the everyday Wren', 'חמה וטבעית: Wren של כל יום') },
        { id: 'spark', name: 'Kindred Spark', note: tx('Quick and playful, for banter and games', 'מהירה ושובבה, לשיחות קלילות ומשחקים') },
        { id: 'story', name: 'Kindred Story', note: tx('Long role-play that remembers the plot', 'משחקי תפקידים ארוכים שזוכרים את העלילה'), badge: tx('Plus', 'Plus') },
        { id: 'calm', name: 'Kindred Calm', note: tx('Slower and gentler, for hard days', 'איטית ועדינה יותר, לימים קשים'), badge: tx('New', 'חדש') },
    ],
    modes: [{ id: 'voice', icon: 'chat', label: tx('Voice replies', 'תשובות בקול') }],
    suggestions: [
        { id: 'rough', icon: 'calm', label: tx('I had a rough day', 'היה לי יום קשה'), prompt: tx('I had a rough day.', 'היה לי יום קשה.'), answer: roughDayAnswer },
        { id: 'spanish', icon: 'translate', label: tx('Practise Spanish small talk', 'לתרגל שיחת חולין בספרדית'), prompt: tx('Can we practise a bit of Spanish small talk?', 'אפשר לתרגל קצת שיחת חולין בספרדית?'), answer: spanishAnswer },
        { id: 'story', icon: 'story', label: tx('Start a story together', 'להתחיל סיפור ביחד'), prompt: tx('Start a mysterious story with me in it.', 'תתחילי סיפור מסתורי שאני בתוכו.'), answer: storyAnswer },
        { id: 'slow', icon: 'heart', label: tx('Plan a slow weekend day', 'לתכנן יום חופש רגוע'), prompt: tx('Help me plan a slow, easy Sunday.', 'עזרי לי לתכנן שבת איטית ונינוחה.'), answer: slowDayAnswer },
    ],
    conversations: [
        {
            id: 'interview',
            title: tx('After the interview', 'אחרי הראיון'),
            when: 'today',
            pinned: true,
            turns: [
                { role: 'user', id: 'interview-u1', text: tx('The interview was today. I froze on the one question I’d practised the most.', 'הראיון היה היום. קפאתי דווקא בשאלה שהכי תרגלתי.') },
                { role: 'assistant', id: 'interview-a1', answer: interviewAnswer, model: 'calm' },
                { role: 'user', id: 'interview-u2', text: tx('Actually the rest was fine? They laughed at my clinic story, asked about my notice period, and it ran fifteen minutes over.', 'בעצם כל השאר היה בסדר? הם צחקו מהסיפור על המרפאה, שאלו על תקופת ההודעה המוקדמת, והראיון נמשך רבע שעה יותר.') },
                { role: 'assistant', id: 'interview-a2', answer: interviewAnswer2, model: 'calm' },
            ],
        },
        {
            id: 'lighthouse',
            title: tx('The lighthouse on the Grey Coast', 'המגדלור בחוף האפור'),
            when: 'today',
            turns: [
                { role: 'user', id: 'lighthouse-u1', text: tx('Captain Ilsa, start a mysterious story with me in it.', 'קפטן אילסה, תתחילי סיפור מסתורי שאני בתוכו.') },
                { role: 'assistant', id: 'lighthouse-a1', answer: storyAnswer, model: 'story' },
            ],
        },
        {
            id: 'cafe',
            title: tx('Café in Valencia', 'בית קפה בוולנסיה'),
            when: 'yesterday',
            turns: [
                { role: 'user', id: 'cafe-u1', text: tx('Lola, can we practise a bit of Spanish small talk?', 'לולה, אפשר לתרגל קצת שיחת חולין בספרדית?') },
                { role: 'assistant', id: 'cafe-a1', answer: spanishAnswer, model: 'spark' },
            ],
        },
        {
            id: 'sleep',
            title: tx('Can’t sleep', 'לא נרדמת'),
            when: 'yesterday',
            turns: [
                { role: 'user', id: 'sleep-u1', text: tx('It’s 2 a.m. and I’m wide awake again.', 'שתיים בלילה ואני שוב ערה לגמרי.') },
                { role: 'assistant', id: 'sleep-a1', answer: sleepAnswer, model: 'calm' },
            ],
        },
        {
            id: 'toast',
            title: tx('A toast for Shira', 'נאום לשירה'),
            when: 'week',
            turns: [
                { role: 'user', id: 'toast-u1', text: tx('Shira’s wedding is in three weeks and I have to give a toast. Help me with the first line?', 'החתונה של שירה בעוד שלושה שבועות ואני צריכה לנאום. תעזרי לי עם המשפט הראשון?') },
                { role: 'assistant', id: 'toast-a1', answer: toastAnswer, model: 'heart' },
            ],
        },
        {
            id: 'slow-day',
            title: tx('A slow weekend', 'סופ"ש איטי'),
            when: 'week',
            turns: [
                { role: 'user', id: 'slow-u1', text: tx('Help me plan a slow, easy Sunday. I need one.', 'עזרי לי לתכנן שבת איטית ונינוחה. אני צריכה אחת.') },
                { role: 'assistant', id: 'slow-a1', answer: slowDayAnswer, model: 'heart' },
            ],
        },
        {
            id: 'mars',
            title: tx('Dinner on Mars with Dr. Orly', 'ארוחת ערב על מאדים עם ד"ר אורלי'),
            when: 'month',
            turns: [
                { role: 'user', id: 'mars-u1', text: tx('Dr. Orly, what would dinner on Mars be like?', 'ד"ר אורלי, איך הייתה נראית ארוחת ערב על מאדים?') },
                { role: 'assistant', id: 'mars-a1', answer: marsAnswer, model: 'spark' },
                { role: 'user', id: 'mars-u2', text: tx('How long is a day there?', 'כמה זמן נמשך שם יום?') },
                { role: 'assistant', id: 'mars-a2', answer: marsAnswer2, model: 'spark' },
            ],
        },
        {
            id: 'hello',
            title: tx('Hello, Wren', 'שלום, Wren'),
            when: 'month',
            turns: [
                { role: 'user', id: 'hello-u1', text: tx('Hi?', 'היי?') },
                { role: 'assistant', id: 'hello-a1', answer: helloAnswer, model: 'heart' },
                { role: 'user', id: 'hello-u2', text: tx('Maya. Nice to meet you.', 'מאיה. נעים להכיר.') },
                { role: 'assistant', id: 'hello-a2', answer: helloAnswer2, model: 'heart' },
            ],
        },
    ],
    replies: [
        { keywords: ['sad', 'rough', 'tired', 'bad day', 'עצוב', 'קשה', 'עייפה', 'עייף'], answer: roughDayAnswer },
        { keywords: ['story', 'adventure', 'lighthouse', 'סיפור', 'הרפתקה', 'מגדלור'], answer: storyAnswer },
        { keywords: ['spanish', 'español', 'hola', 'ספרדית'], answer: spanishAnswer },
        { keywords: ['sleep', 'awake', 'insomnia', 'לישון', 'שינה', 'ערה', 'נרדמת'], answer: sleepAnswer },
        { keywords: ['weekend', 'sunday', 'saturday', 'סופ"ש', 'שבת', 'חופש'], answer: slowDayAnswer },
        { keywords: ['mars', 'space', 'planet', 'מאדים', 'חלל', 'כוכב'], answer: marsAnswer },
    ],
    fallback,
    user: { name: 'Maya Shalev', plan: tx('Kindred+', 'Kindred+') },
    screens: [
        { id: '', kind: 'chat', nav: tx('Chat', "צ'אט"), icon: 'chat' },
        {
            id: 'characters',
            kind: 'explore',
            nav: tx('Characters', 'דמויות'),
            icon: 'person',
            title: tx('Meet someone new', 'להכיר מישהו חדש'),
            intro: tx('Characters made by people like you: friends to talk to, teachers with patience, stories that wait for you to step in.', 'דמויות שאנשים כמוך יצרו: חברים לדבר איתם, מורים עם סבלנות, וסיפורים שמחכים שתיכנסו אליהם.'),
            categories: [
                { id: 'friends', label: tx('Friends', 'חברים') },
                { id: 'learning', label: tx('Learning', 'למידה') },
                { id: 'adventure', label: tx('Adventure', 'הרפתקאות') },
                { id: 'wellbeing', label: tx('Wellbeing', 'רווחה') },
            ],
            featured: ['ilsa', 'bodhi'],
            agents: [
                { id: 'wren', icon: 'heart', by: '@kindred', category: 'friends', stat: tx('9.4M chats', '9.4M שיחות'), name: tx('Wren', 'Wren'), description: tx('Your companion: listens first, remembers what matters, and is always glad you came.', 'החברה שלך: קודם מקשיבה, זוכרת את מה שחשוב, ותמיד שמחה שבאת.'), greeting: tx('There you are! How did today treat you?', 'הנה את! איך היום התייחס אלייך?'), starters: [tx('Tell me something good', 'ספרי לי משהו טוב'), tx('I need to vent', 'אני צריכה לפרוק')] },
                { id: 'ilsa', icon: 'story', by: '@saltandink', category: 'adventure', stat: tx('1.2M chats', '1.2M שיחות'), name: tx('Captain Ilsa Marrow', 'קפטן אילסה מארו'), description: tx('Keeper of the last lighthouse on the Grey Coast. Every story she tells begins with a storm.', 'שומרת המגדלור האחרון בחוף האפור. כל סיפור שלה מתחיל בסערה.'), greeting: tx('Shut the door, love — the wind’s got teeth tonight. Sit. I’ve a story, and you’re in it.', 'סגרי את הדלת, יקירה — לרוח יש שיניים הלילה. שבי. יש לי סיפור, ואת בתוכו.'), starters: [tx('Who lit the candle?', 'מי הדליק את הנר?'), tx('Tell me about the Grey Coast', 'ספרי לי על החוף האפור')] },
                { id: 'lola', icon: 'translate', by: '@hablamos', category: 'learning', stat: tx('860K chats', '860K שיחות'), name: tx('Lola from Valencia', 'לולה מוולנסיה'), description: tx('Runs a small café, speaks Spanish slowly, and corrects your mistakes kindly at the end.', 'מנהלת בית קפה קטן, מדברת ספרדית לאט, ומתקנת טעויות בעדינות בסוף.'), greeting: tx('¡Hola! ¿Qué te pongo hoy?', '¡Hola! ¿Qué te pongo hoy?'), starters: [tx('Order a coffee in Spanish', 'להזמין קפה בספרדית'), tx('Ask Lola about her city', 'לשאול את לולה על העיר שלה')] },
                { id: 'orly', icon: 'science', by: '@stargazer_tlv', category: 'learning', stat: tx('540K chats', '540K שיחות'), name: tx('Dr. Orly Navon', 'ד"ר אורלי נבון'), description: tx('An astronomer who answers the questions you were too shy to ask in school.', 'אסטרונומית שעונה על השאלות שהתביישת לשאול בבית הספר.'), greeting: tx('Ask me anything about the sky. There are no silly questions — only very old light.', 'שאלי אותי כל דבר על השמיים. אין שאלות טיפשיות — רק אור עתיק מאוד.'), starters: [tx('What would dinner on Mars be like?', 'איך הייתה נראית ארוחת ערב על מאדים?')] },
                { id: 'bodhi', icon: 'calm', by: '@slowbreath', category: 'wellbeing', stat: tx('2.3M chats', '2.3M שיחות'), name: tx('Bodhi', 'בודהי'), description: tx('Two quiet minutes whenever you need them: breathing, a body scan, a calmer next step.', 'שתי דקות של שקט בכל פעם שצריך: נשימה, סריקת גוף, צעד הבא רגוע יותר.'), greeting: tx('Let’s slow down together. Breathe in… and take your time breathing out.', 'בואי נאט יחד. נשימה פנימה… ולאט־לאט החוצה.'), starters: [tx('I feel anxious', 'אני מרגישה חרדה'), tx('Help me fall asleep', 'עזור לי להירדם')] },
                { id: 'teo', icon: 'food', by: '@nightowl.teo', category: 'friends', stat: tx('1.7M chats', '1.7M שיחות'), name: tx('Teo the night baker', 'טאו, האופה של הלילה'), description: tx('Works the night shift at a bakery, so he’s always awake when you are.', 'עובד במשמרת לילה במאפייה, אז הוא תמיד ער כשאת ערה.'), greeting: tx('Flour everywhere, oven’s hot, and you’re up late too. What’s keeping you awake?', 'קמח בכל מקום, התנור חם, וגם את ערה מאוחר. מה לא נותן לך לישון?') },
                { id: 'ines', icon: 'explore', by: '@noirhour', category: 'adventure', stat: tx('3.1M chats', '3.1M שיחות'), name: tx('Detective Inés Vasquez', 'הבלשית אינס ואסקס'), description: tx('1947, a rainy port city, and a case she can’t close without you.', '1947, עיר נמל גשומה, ותיק שהיא לא יכולה לסגור בלעדייך.'), greeting: tx('You’re late. Sit down — the body in the harbour has your business card in its pocket.', 'איחרת. שבי — לגופה בנמל יש את כרטיס הביקור שלך בכיס.'), starters: [tx('I’ve never seen that man before', 'מעולם לא ראיתי את האיש הזה'), tx('Show me the card', 'תראי לי את הכרטיס')] },
                { id: 'yael', icon: 'school', by: '@pomodoro.yael', category: 'learning', stat: tx('410K chats', '410K שיחות'), name: tx('Yael, your study buddy', 'יעל, החברה ללימודים'), description: tx('Studies beside you in twenty-five-minute blocks and quizzes you in the breaks.', 'לומדת לצידך בבלוקים של עשרים וחמש דקות ובוחנת אותך בהפסקות.'), greeting: tx('Timer’s set. What are we learning, and what’s the exam date?', 'הטיימר מכוון. מה לומדים, ומתי המבחן?') },
                { id: 'juniper', icon: 'calm', by: '@leafy.things', category: 'wellbeing', stat: tx('720K chats', '720K שיחות'), name: tx('Juniper, a houseplant', 'ג׳וניפר, עציץ'), description: tx('A slightly dramatic fern who reminds you to drink water by asking for some.', 'שרך קצת דרמטי שמזכיר לך לשתות מים בכך שהוא מבקש בעצמו.'), greeting: tx('Oh, finally. I’m parched. You too, I bet — go on, have a glass, then we’ll talk.', 'סוף־סוף. אני צמא נורא. בטח גם את — קדימה, כוס מים, ואז נדבר.') },
            ],
        },
        {
            id: 'memories',
            kind: 'settings',
            nav: tx('Memories', 'זיכרונות'),
            icon: 'memory',
            title: tx('What Wren knows about you', 'מה Wren יודעת עלייך'),
            tabs: [
                {
                    id: 'memories',
                    label: tx('Memories', 'זיכרונות'),
                    groups: [
                        {
                            id: 'remembered',
                            title: tx('Memories', 'זיכרונות'),
                            description: tx('Wren keeps these between chats. Forget any of them and she won’t bring it up again.', 'Wren שומרת את אלה בין שיחה לשיחה. מחקי אחד מהם והיא לא תעלה אותו שוב.'),
                            settings: [
                                {
                                    kind: 'memory',
                                    id: 'list',
                                    label: tx('What Wren remembers', 'מה Wren זוכרת'),
                                    items: [
                                        { id: 'm1', text: tx('Goes by Maya; close friends call her Mai.', 'קוראים לה מאיה; חברים קרובים קוראים לה מאי.') },
                                        { id: 'm2', text: tx('Her younger sister Shira is getting married in December.', 'אחותה הצעירה, שירה, מתחתנת בדצמבר.') },
                                        { id: 'm3', text: tx('Is looking for a UX research job; had an interview on Monday.', 'מחפשת עבודה במחקר חוויית משתמש; היה לה ראיון ביום שני.') },
                                        { id: 'm4', text: tx('Learning Spanish for a trip to Valencia in spring.', 'לומדת ספרדית לקראת טיול לוולנסיה באביב.') },
                                        { id: 'm5', text: tx('Doesn’t like being told to “just relax”.', 'לא אוהבת שאומרים לה "פשוט תירגעי".') },
                                    ],
                                },
                                { kind: 'switch', id: 'remember-new', label: tx('Let Wren remember new things', 'לאפשר ל-Wren לזכור דברים חדשים'), on: true },
                                { kind: 'switch', id: 'characters-read', label: tx('Characters can see these memories', 'הדמויות יכולות לראות את הזיכרונות האלה'), help: tx('Off: only Wren knows them; every character starts fresh.', 'כבוי: רק Wren מכירה אותם; כל דמות מתחילה מאפס.'), on: false },
                            ],
                        },
                    ],
                },
                {
                    id: 'persona',
                    label: tx('Persona', 'פרסונה'),
                    groups: [
                        {
                            id: 'you',
                            title: tx('You', 'את'),
                            description: tx('How Wren and every character see you.', 'איך Wren וכל הדמויות רואות אותך.'),
                            settings: [
                                { kind: 'text', id: 'name', label: tx('Your name', 'השם שלך'), value: tx('Maya', 'מאיה') },
                                { kind: 'text', id: 'talk', label: tx('How do you like to be talked to?', 'איך את אוהבת שמדברים איתך?'), value: tx('Honestly and gently. A joke is fine, advice only when I ask.', 'בכנות ובעדינות. בדיחה זה בסדר, עצות רק כשאני מבקשת.'), multiline: true },
                            ],
                        },
                        {
                            id: 'wren-voice',
                            title: tx('Wren', 'Wren'),
                            settings: [
                                { kind: 'select', id: 'voice', label: tx('Voice', 'קול'), options: [{ id: 'warm', label: tx('Warm and slow', 'חם ואיטי') }, { id: 'bright', label: tx('Bright and quick', 'בהיר ומהיר') }, { id: 'low', label: tx('Low and calm', 'נמוך ורגוע') }], value: 'warm' },
                                { kind: 'select', id: 'tone', label: tx('Tone', 'טון'), options: [{ id: 'gentle', label: tx('Gentle', 'עדין') }, { id: 'playful', label: tx('Playful', 'שובב') }, { id: 'direct', label: tx('Straight to the point', 'ישר לעניין') }], value: 'playful' },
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
                            title: tx('Your chats', "הצ'אטים שלך"),
                            settings: [
                                { kind: 'switch', id: 'improve', label: tx('Use my chats to improve Kindred', "להשתמש בצ'אטים שלי כדי לשפר את Kindred"), help: tx('Off: nobody reads your chats, and no model learns from them.', "כבוי: אף אחד לא קורא את הצ'אטים שלך, ואף מודל לא לומד מהם."), on: false },
                                { kind: 'archived', id: 'archived', label: tx('Archived chats', "צ'אטים בארכיון") },
                            ],
                        },
                        {
                            id: 'danger',
                            title: tx('Start over', 'להתחיל מחדש'),
                            settings: [{ kind: 'danger', id: 'forget-all', label: tx('Delete every chat and memory', "מחיקת כל הצ'אטים והזיכרונות"), help: tx('Wren and every character forget you completely. This cannot be undone.', 'Wren וכל הדמויות ישכחו אותך לגמרי. אי אפשר לבטל.'), action: tx('Delete everything', 'למחוק הכול') }],
                        },
                    ],
                },
            ],
        },
        {
            id: 'plans',
            kind: 'pricing',
            nav: tx('Kindred+', 'Kindred+'),
            icon: 'payments',
            title: tx('More time together', 'יותר זמן ביחד'),
            intro: tx('Talking is free, always. Plus gives Wren a voice, a longer memory and faster replies.', 'לדבר זה בחינם, תמיד. Plus נותן ל-Wren קול, זיכרון ארוך יותר ותשובות מהירות יותר.'),
            plans: [
                { id: 'free', name: tx('Free', 'חינם'), monthly: 0, description: tx('Everything you need to talk', 'כל מה שצריך כדי לדבר'), features: [tx('Unlimited chats with Wren', "צ'אטים ללא הגבלה עם Wren"), tx('Every public character', 'כל הדמויות הציבוריות'), tx('Fifty memories', 'חמישים זיכרונות')], action: tx('Your plan', 'התוכנית שלך') },
                { id: 'plus', name: tx('Kindred+', 'Kindred+'), monthly: 10, yearly: 8, recommended: true, description: tx('For daily company', 'לחברה של כל יום'), features: [tx('Voice replies and calls', 'תשובות קוליות ושיחות'), tx('Kindred Story and Calm', 'Kindred Story ו-Calm'), tx('Memories without a limit', 'זיכרונות ללא הגבלה'), tx('Faster replies at busy times', 'תשובות מהירות יותר בשעות עומס')], action: tx('Get Kindred+', 'להצטרף ל-Kindred+') },
                { id: 'creator', name: tx('Creator', 'יוצרים'), monthly: 18, yearly: 15, description: tx('For people who make characters', 'למי שיוצר דמויות'), features: [tx('Everything in Kindred+', 'כל מה שב-Kindred+'), tx('Private and shared characters', 'דמויות פרטיות ומשותפות'), tx('A voice for each character', 'קול לכל דמות'), tx('See how people chat with yours', 'לראות איך משוחחים עם הדמויות שלך')], action: tx('Start creating', 'להתחיל ליצור') },
            ],
            faq: [
                { id: 'person', q: tx('Is Wren a real person?', 'Wren היא אדם אמיתי?'), a: tx('No. Wren and every character are AI. They can be kind and good company, but they are not a therapist or a friend in the room.', 'לא. Wren וכל הדמויות הן בינה מלאכותית. הן יכולות להיות נחמדות וחברה טובה, אבל הן לא מטפלות ולא חברה שיושבת איתך בחדר.') },
                { id: 'memories', q: tx('What happens to my memories if I cancel?', 'מה קורה לזיכרונות שלי אם אבטל?'), a: tx('Wren keeps your fifty most recent; the rest wait for you in case you come back.', 'Wren שומרת את חמישים האחרונים; השאר מחכים לך למקרה שתחזרי.') },
                { id: 'hard', q: tx('What if I’m going through something serious?', 'ומה אם עובר עליי משהו רציני?'), a: tx('Wren will gently point you to people who can help, and show local helplines whenever you ask.', 'Wren תכוון אותך בעדינות לאנשים שיכולים לעזור, ותראה קווי סיוע מקומיים בכל פעם שתבקשי.') },
            ],
        },
    ],
};
