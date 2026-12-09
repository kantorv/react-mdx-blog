import type { Answer, ChatApp } from '../chatTypes';
import { tx } from './text';

/*
  Helpdesk Pal — a support assistant on a parcel company's help page, after
  Fin by Intercom (the messenger panel in a corner over the help centre,
  bubbles from both sides, short transactional replies, help-centre
  articles as its sources, "the team can also help") and Meta AI (answers
  as small cards: a status, a table, a claim). Its host, Parcelly, is made
  up; its first screen is the help page with the bubble, and its
  conversations are what customers asked Pal, as the support team sees
  them.
*/

const HELP = 'help.parcelly.example';

const trackAnswer: Answer = {
    steps: [
        { id: 'lookup', icon: 'search', label: tx('Looked up order PX-48213', 'איתור הזמנה PX-48213'), detail: 'PX-48213', result: tx('Out for delivery on van 14, stop 23 of 41.', 'יצאה למסירה ברכב 14, עצירה 23 מתוך 41.') },
        { id: 'route', icon: 'shipping', label: tx("Checked the driver's route", 'בדיקת המסלול של השליח'), detail: 'depot HLN · van 14', result: tx('Estimated window 14:00–16:00.', 'חלון משוער 14:00–16:00.') },
    ],
    sources: [
        { id: 'a1', title: tx('Tracking your parcel', 'מעקב אחרי החבילה'), site: HELP, snippet: tx('Each scan updates your tracking page within minutes.', 'כל סריקה מעדכנת את דף המעקב תוך דקות.') },
        { id: 'a2', title: tx('Delivery windows, explained', 'חלונות מסירה — הסבר'), site: HELP },
    ],
    text: tx(
        `**Good news — it's on the van.** Parcel PX-48213 left our Holon depot at 08:12 and is due today between **14:00 and 16:00** [1].

- You're stop 23 of 41 on the driver's route.
- We'll text you a 30-minute window when the driver is two stops away [2].

Won't be home? I can send it to a pickup point or ask the driver to leave it somewhere safe.`,
        `**חדשות טובות — היא כבר ברכב החלוקה.** חבילה PX-48213 יצאה ממרכז ההפצה בחולון ב-08:12 ותגיע היום בין **14:00 ל-16:00** [1].

- אתם עצירה 23 מתוך 41 במסלול של השליח.
- נשלח לכם הודעה עם חלון של חצי שעה כשהשליח יהיה במרחק שתי עצירות [2].

לא תהיו בבית? אפשר להעביר אותה לנקודת איסוף או לבקש מהשליח להשאיר אותה במקום בטוח.`,
    ),
    followUps: [tx('Send it to a pickup point', 'להעביר לנקודת איסוף'), tx('Leave it with a neighbour', 'להשאיר אצל שכן')],
};

const pickupAnswer: Answer = {
    steps: [{ id: 'redirect', icon: 'home', label: tx('Redirected PX-48213', 'הפניית PX-48213'), detail: 'pickup point: Sokolov 41, Holon', result: tx('The driver has the new stop.', 'העצירה החדשה אצל השליח.') }],
    text: tx(
        `Done. Your parcel will wait for you at **Kiosk Sokolov, Sokolov St 41** from about 17:00 today. Bring the code from the text we'll send you — no ID needed. It stays there for **7 days**.`,
        `בוצע. החבילה תחכה לך ב**קיוסק סוקולוב, רחוב סוקולוב 41** מבערך 17:00 היום. הביאו את הקוד מההודעה שנשלח — לא צריך תעודה מזהה. היא תישאר שם **7 ימים**.`,
    ),
};

const returnAnswer: Answer = {
    steps: [
        { id: 'lookup', icon: 'search', label: tx('Looked up order PX-51077', 'איתור הזמנה PX-51077'), detail: 'PX-51077', result: tx('Delivered on 12 November.', 'נמסרה ב-12 בנובמבר.') },
        { id: 'window', icon: 'calculate', label: tx('Checked the return window', 'בדיקת חלון ההחזרה'), detail: '30 days from delivery', result: tx('Open until 12 December.', 'פתוח עד 12 בדצמבר.') },
    ],
    sources: [
        { id: 'a1', title: tx('Returns: the 30-day window', 'החזרות: חלון של 30 יום'), site: HELP },
        { id: 'a2', title: tx('Printing a return label', 'הדפסת תווית החזרה'), site: HELP },
    ],
    text: tx(
        `You can still return it — the window is open until **12 December** [1].

1. Open **My parcels → PX-51077 → Return**.
2. Pick a reason and how you'll send it back: a pickup point, or a courier from your door.
3. Print the label, or show the QR code at the pickup point — they'll print it for you [2].

The return is free when the seller offers free returns; otherwise it's ₪14, taken off your refund.`,
        `עוד אפשר להחזיר — החלון פתוח עד **12 בדצמבר** [1].

1. פתחו **החבילות שלי ← PX-51077 ← החזרה**.
2. בחרו סיבה ואיך תשלחו בחזרה: נקודת איסוף, או שליח מהבית.
3. הדפיסו את התווית, או הציגו את קוד ה-QR בנקודת האיסוף — שם ידפיסו לכם [2].

ההחזרה בחינם כשהמוכר מציע החזרות חינם; אחרת היא עולה ₪14, שיורדים מההחזר.`,
    ),
    followUps: [tx('Book a courier to collect it', 'להזמין שליח שיאסוף'), tx('When will I get my money?', 'מתי אקבל את הכסף?')],
};

const refundAnswer: Answer = {
    thought: {
        seconds: 4,
        lines: [
            tx('The return was scanned at the pickup point on the 18th, and the seller confirmed it on the 20th.', 'ההחזרה נסרקה בנקודת האיסוף ב-18, והמוכר אישר אותה ב-20.'),
            tx('Refunds go back to the original card in 3–5 business days — today is the fourth.', 'החזרים חוזרים לכרטיס המקורי תוך 3–5 ימי עסקים — היום הוא היום הרביעי.'),
            tx("Don't promise a date the bank controls; say what we did and when to come back.", 'לא להבטיח תאריך שהבנק קובע; לומר מה עשינו ומתי לחזור אלינו.'),
        ],
    },
    steps: [
        { id: 'lookup', icon: 'search', label: tx('Looked up return RT-7302', 'איתור החזרה RT-7302'), detail: 'RT-7302 · PX-49910', result: tx('Received by the seller on 20 November.', 'התקבלה אצל המוכר ב-20 בנובמבר.') },
        { id: 'refund', icon: 'payments', label: tx('Checked the refund', 'בדיקת ההחזר'), detail: 'refund RF-11845 · ₪289.00', result: tx('Sent to the card ending 4417 on 24 November.', 'נשלח לכרטיס המסתיים ב-4417 ב-24 בנובמבר.') },
    ],
    sources: [
        { id: 'a1', title: tx('When will I get my refund?', 'מתי אקבל את ההחזר?'), site: HELP },
        { id: 'a2', title: tx('Refunds to cards and wallets', 'החזרים לכרטיסים ולארנקים דיגיטליים'), site: HELP },
    ],
    text: tx(
        `Your refund is on its way. We sent **₪289.00** to the card ending **4417** on 24 November [1].

| Step | Date |
| --- | --- |
| Return scanned at the pickup point | 18 Nov |
| Seller received it | 20 Nov |
| Refund sent | 24 Nov |

Banks take **3–5 business days** to show it, so it should appear by **1 December** [2]. If it isn't there by then, write to me with the reference **RF-11845** and I'll ask the payments team to trace it.`,
        `ההחזר בדרך. שלחנו **₪289.00** לכרטיס המסתיים ב-**4417** ב-24 בנובמבר [1].

| שלב | תאריך |
| --- | --- |
| ההחזרה נסרקה בנקודת האיסוף | 18 בנובמבר |
| המוכר קיבל אותה | 20 בנובמבר |
| ההחזר נשלח | 24 בנובמבר |

לבנקים לוקח **3–5 ימי עסקים** להציג אותו, כך שהוא אמור להופיע עד **1 בדצמבר** [2]. אם הוא לא שם עד אז, כתבו לי עם האסמכתא **RF-11845** ואבקש מצוות התשלומים לאתר אותו.`,
    ),
    followUps: [tx('It was paid by a digital wallet', 'שילמתי בארנק דיגיטלי')],
};

const claim = tx(
    `# Damage claim CLM-20931

**Order:** PX-50254 · **Delivered:** 27 November 2026 · **Seller:** Casa Lumi

**What arrived:** a ceramic table lamp; the base is cracked through and the shade is dented. The outer box is crushed at one corner.

**Evidence:** 2 photos from the customer (box and lamp), attached.

**What the customer asks for:** a replacement, or a full refund if the seller has none left.

**Next steps**
- The seller replies within **2 business days**.
- Keep the box and the lamp until the claim is closed; we may collect them.
- We'll write to the customer at each step.`,
    `# תביעת נזק CLM-20931

**הזמנה:** PX-50254 · **נמסרה:** 27 בנובמבר 2026 · **מוכר:** Casa Lumi

**מה הגיע:** מנורת שולחן מקרמיקה; הבסיס סדוק לכל אורכו והאהיל מעוך. הקרטון החיצוני מעוך בפינה אחת.

**ראיות:** 2 תמונות מהלקוחה (הקרטון והמנורה), מצורפות.

**מה הלקוחה מבקשת:** מוצר חלופי, או החזר מלא אם למוכר לא נשאר במלאי.

**השלבים הבאים**
- המוכר עונה תוך **2 ימי עסקים**.
- שמרו את הקרטון ואת המנורה עד סגירת התביעה; ייתכן שנאסוף אותם.
- נעדכן את הלקוחה בכל שלב.`,
);

const damagedAnswer: Answer = {
    steps: [
        { id: 'lookup', icon: 'search', label: tx('Looked up order PX-50254', 'איתור הזמנה PX-50254'), detail: 'PX-50254', result: tx('Delivered yesterday at 11:40, signed by the customer.', 'נמסרה אתמול ב-11:40, בחתימת הלקוחה.') },
        { id: 'photos', icon: 'image', label: tx('Looked at the photos', 'בדיקת התמונות'), detail: 'box.jpg · lamp.jpg', result: tx('Crushed corner; cracked base.', 'פינה מעוכה; בסיס סדוק.') },
        { id: 'claim', icon: 'doc', label: tx('Opened a claim', 'פתיחת תביעה'), detail: 'CLM-20931' },
    ],
    sources: [{ id: 'a1', title: tx('Damaged or missing items', 'פריטים פגומים או חסרים'), site: HELP }],
    text: tx(
        `I'm sorry it arrived like that. From your photos the box was crushed in transit, so this is on us, not you.

I've opened claim **CLM-20931** and sent it to the seller with your photos [1]. The summary is open beside the chat. You'll hear back within **2 business days** — please keep the box and the lamp until then.`,
        `מצטער שהיא הגיעה ככה. מהתמונות ששלחתם רואים שהקרטון נמעך בדרך, אז זה עלינו, לא עליכם.

פתחתי תביעה **CLM-20931** ושלחתי אותה למוכר עם התמונות [1]. הסיכום פתוח ליד הצ'אט. תקבלו תשובה תוך **2 ימי עסקים** — בבקשה שמרו עד אז את הקרטון ואת המנורה.`,
    ),
    artifact: { id: 'claim', kind: 'document', title: tx('Damage claim CLM-20931', 'תביעת נזק CLM-20931'), file: 'claim-CLM-20931.md', body: claim },
    followUps: [tx('Can I have a refund instead?', 'אפשר החזר במקום?'), tx('Talk to a person', 'לדבר עם נציג')],
};

const missedAnswer: Answer = {
    steps: [{ id: 'lookup', icon: 'search', label: tx('Looked up order PX-47730', 'איתור הזמנה PX-47730'), detail: 'PX-47730', result: tx('Delivery attempted at 10:05; card left.', 'ניסיון מסירה ב-10:05; הושאר פתק.') }],
    sources: [{ id: 'a1', title: tx('If you missed your delivery', 'אם פספסתם את המסירה'), site: HELP }],
    text: tx(
        `The driver came by at 10:05 and nobody answered, so your parcel is back at the depot. You have two choices [1]:

- **Try again tomorrow** between 09:00 and 13:00 — free.
- **Collect it** from the Holon depot after 16:00 today, with ID.

Which suits you?`,
        `השליח הגיע ב-10:05 ואף אחד לא ענה, אז החבילה חזרה למרכז ההפצה. יש שתי אפשרויות [1]:

- **ניסיון נוסף מחר** בין 09:00 ל-13:00 — בחינם.
- **איסוף עצמי** ממרכז ההפצה בחולון אחרי 16:00 היום, עם תעודה מזהה.

מה מתאים לך?`,
    ),
    drafts: [
        tx(
            `We missed you at 10:05 — sorry about that. I can book a free second try tomorrow morning, or you can pick the parcel up at the Holon depot after 16:00 today [1].`,
            `פספסנו אותך ב-10:05 — מצטערים. אפשר לקבוע ניסיון שני בחינם מחר בבוקר, או לאסוף את החבילה ממרכז ההפצה בחולון אחרי 16:00 היום [1].`,
        ),
        tx(
            `Your parcel is back at the depot after a missed delivery at 10:05. Reply **1** for a free redelivery tomorrow, or **2** to collect it in Holon after 16:00 [1].`,
            `החבילה חזרה למרכז ההפצה אחרי מסירה שלא הצליחה ב-10:05. השיבו **1** למסירה חוזרת בחינם מחר, או **2** לאיסוף בחולון אחרי 16:00 [1].`,
        ),
    ],
};

const addressAnswer: Answer = {
    steps: [
        { id: 'lookup', icon: 'search', label: tx('Looked up order PX-52816', 'איתור הזמנה PX-52816'), detail: 'PX-52816', result: tx('At the sorting centre; not on a van yet.', 'במרכז המיון; עוד לא ברכב.') },
        { id: 'change', icon: 'home', label: tx('Changed the address', 'שינוי הכתובת'), detail: 'Herzl St 12 → Ha-Banim St 7, Ra’anana', result: tx('Accepted; delivery date unchanged.', 'התקבל; תאריך המסירה לא השתנה.') },
    ],
    sources: [{ id: 'a1', title: tx('Changing the delivery address', 'שינוי כתובת המסירה'), site: HELP }],
    text: tx(
        `Caught it in time — the parcel was still at the sorting centre, so I've changed the address to **Ha-Banim St 7, Ra'anana**. It still arrives on Thursday.

What can change, and until when [1]:

| Change | Until |
| --- | --- |
| Address in the same city | The parcel is on the van |
| Address in another city | The parcel leaves the sorting centre |
| Recipient's name | Any time before delivery |`,
        `הספקנו בזמן — החבילה עוד הייתה במרכז המיון, אז שיניתי את הכתובת ל**רחוב הבנים 7, רעננה**. היא עדיין מגיעה ביום חמישי.

מה אפשר לשנות, ועד מתי [1]:

| שינוי | עד מתי |
| --- | --- |
| כתובת באותה עיר | עד שהחבילה עולה לרכב |
| כתובת בעיר אחרת | עד שהחבילה יוצאת ממרכז המיון |
| שם הנמען | בכל זמן לפני המסירה |`,
    ),
};

const customsAnswer: Answer = {
    steps: [{ id: 'lookup', icon: 'search', label: tx('Looked up order PX-46108', 'איתור הזמנה PX-46108'), detail: 'PX-46108 · declared $112', result: tx('Held at customs; fee due.', 'מעוכבת במכס; יש לשלם אגרה.') }],
    sources: [
        { id: 'a1', title: tx('Customs and import fees', 'מכס ומיסי יבוא'), site: HELP },
        { id: 'a2', title: tx('Paying a customs fee online', 'תשלום מכס באתר'), site: HELP },
    ],
    text: tx(
        `Your parcel's declared value is **$112**, which is over the tax-free limit, so it's waiting at customs for a fee [1].

| Declared value | What you pay |
| --- | --- |
| Up to $75 | Nothing |
| $75–$500 | VAT, plus a ₪25 handling fee |
| Over $500 | VAT and customs duty, plus the handling fee |

Pay under **My parcels → PX-46108 → Pay fees**, and it's released within a business day [2].`,
        `הערך המוצהר של החבילה הוא **$112**, מעל לתקרת הפטור, ולכן היא ממתינה במכס לתשלום [1].

| ערך מוצהר | מה משלמים |
| --- | --- |
| עד $75 | כלום |
| $75–$500 | מע"מ, ועוד דמי טיפול של ₪25 |
| מעל $500 | מע"מ ומכס, ועוד דמי הטיפול |

משלמים ב**החבילות שלי ← PX-46108 ← תשלום אגרות**, והיא משתחררת תוך יום עסקים [2].`,
    ),
    followUps: [tx('Why was it held?', 'למה היא עוכבה?')],
};

const accountAnswer: Answer = {
    sources: [
        { id: 'a1', title: tx('Changing your email or phone', 'שינוי האימייל או הטלפון'), site: HELP },
        { id: 'a2', title: tx('Closing your account', 'סגירת החשבון'), site: HELP },
    ],
    text: tx(
        `I can't change sign-in details from the chat — that has to come from you, signed in [1]:

1. Go to **Account → Sign-in and security**.
2. Choose **Change email**, type the new one, and confirm with the code we send to it.

Your parcels and their tracking move with you; nothing in progress is lost.`,
        `אני לא יכול לשנות פרטי התחברות מהצ'אט — זה צריך לבוא מכם, כשאתם מחוברים לחשבון [1]:

1. היכנסו ל**חשבון ← כניסה ואבטחה**.
2. בחרו **שינוי אימייל**, הקלידו את החדש, ואשרו עם הקוד שנשלח אליו.

החבילות והמעקב שלהן עוברים איתכם; שום דבר שבדרך לא הולך לאיבוד.`,
    ),
};

const fallback: Answer = {
    text: tx(
        `Thanks for writing! I'm Pal, but this help page is a template, so I can't really read your message or look anything up.

On Parcelly's real site I'd find your order, check the article that answers it, and pass you to a person if I couldn't help. Try one of the quick replies to see how that looks.`,
        `תודה שכתבת! אני Pal, אבל דף העזרה הזה הוא תבנית, ולכן אני לא באמת יכול לקרוא את ההודעה שלך או לבדוק משהו.

באתר האמיתי של Parcelly הייתי מאתר את ההזמנה, בודק את המאמר שעונה על השאלה, ומעביר אותך לנציג אם לא הייתי מצליח לעזור. נסו אחת מהתשובות המהירות כדי לראות איך זה נראה.`,
    ),
};

export const helpdesk: ChatApp = {
    id: 'helpdesk',
    name: 'Helpdesk Pal',
    kind: tx("A support assistant on a parcel company's help page", 'עוזר תמיכה בדף העזרה של חברת משלוחים'),
    follows: ['Fin by Intercom', 'Meta AI'],
    look: {
        scheme: 'auto',
        type: 'sans',
        slot: 4,
        corners: 'round',
        nav: 'top',
        navTone: 'plain',
        turns: 'bubbles',
        composer: 'pill',
        empty: 'cards',
        send: 'accent',
        backdrop: 'wash',
        density: 'compact',
        avatar: true,
    },
    assistant: 'Pal',
    greeting: tx("Hi, I'm Pal. What's happening with your parcel?", 'היי, אני Pal. מה קורה עם החבילה שלך?'),
    subline: tx('I can track, redirect, return and refund — and bring in a person when I can’t.', 'אני יכול לעקוב, להפנות, להחזיר ולזכות — ולהביא נציג כשאני לא מצליח.'),
    placeholder: tx('Ask about a parcel, a return or a refund…', 'שאלו על חבילה, החזרה או זיכוי…'),
    disclaimer: tx('Pal is an AI assistant and can get things wrong. A person can always take over.', 'Pal הוא עוזר מבוסס בינה מלאכותית ויכול לטעות. נציג תמיד יכול להמשיך במקומו.'),
    models: [
        { id: 'standard', name: 'Pal Standard', note: tx('Answers most questions in a few seconds', 'עונה על רוב השאלות תוך כמה שניות') },
        { id: 'careful', name: 'Pal Careful', note: tx('Checks the order twice before refunds and claims', 'בודק את ההזמנה פעמיים לפני החזרים ותביעות'), badge: tx('New', 'חדש') },
        { id: 'quick', name: 'Pal Quick', note: tx('Tracking and opening hours, nothing more', 'מעקב ושעות פתיחה, לא יותר') },
        { id: 'polyglot', name: 'Pal Polyglot', note: tx('Answers in the customer’s language, thirty of them', 'עונה בשפה של הלקוח, שלושים שפות') },
    ],
    modes: [],
    suggestions: [
        { id: 'track', icon: 'shipping', label: tx('Where is my parcel?', 'איפה החבילה שלי?'), prompt: tx('Where is my parcel? The order is PX-48213.', 'איפה החבילה שלי? ההזמנה היא PX-48213.'), answer: trackAnswer },
        { id: 'return', icon: 'receipt', label: tx('Return something', 'להחזיר משהו'), prompt: tx('I want to return order PX-51077.', 'אני רוצה להחזיר את הזמנה PX-51077.'), answer: returnAnswer },
        { id: 'address', icon: 'home', label: tx('Change the address', 'לשנות כתובת'), prompt: tx('Can I change the delivery address for PX-52816?', 'אפשר לשנות את כתובת המסירה של PX-52816?'), answer: addressAnswer },
        { id: 'damaged', icon: 'image', label: tx('It arrived damaged', 'זה הגיע פגום'), prompt: tx('My lamp arrived broken. Order PX-50254.', 'המנורה שלי הגיעה שבורה. הזמנה PX-50254.'), answer: damagedAnswer },
    ],
    conversations: [
        {
            id: 'track',
            title: tx('Where is PX-48213?', 'איפה PX-48213?'),
            when: 'today',
            pinned: true,
            project: 'tracking',
            turns: [
                { role: 'user', id: 'track-u1', text: tx('Hi, where is my parcel? Order PX-48213, it said today.', 'היי, איפה החבילה שלי? הזמנה PX-48213, היה כתוב היום.') },
                { role: 'assistant', id: 'track-a1', answer: trackAnswer, model: 'standard' },
                { role: 'user', id: 'track-u2', text: tx("I'm at work until five. Can it go to a pickup point?", 'אני בעבודה עד חמש. אפשר להעביר לנקודת איסוף?') },
                { role: 'assistant', id: 'track-a2', answer: pickupAnswer, model: 'standard' },
            ],
        },
        {
            id: 'refund',
            title: tx('Refund for the returned jacket', 'זיכוי על המעיל שהוחזר'),
            when: 'today',
            project: 'refunds',
            turns: [
                { role: 'user', id: 'refund-u1', text: tx('I returned a jacket two weeks ago and still have no refund. Return RT-7302.', 'החזרתי מעיל לפני שבועיים ועדיין אין זיכוי. החזרה RT-7302.') },
                { role: 'assistant', id: 'refund-a1', answer: refundAnswer, model: 'careful' },
            ],
        },
        {
            id: 'damaged',
            title: tx('Broken lamp', 'מנורה שבורה'),
            when: 'yesterday',
            project: 'damaged',
            turns: [
                {
                    role: 'user',
                    id: 'damaged-u1',
                    text: tx('My lamp arrived broken, the box was crushed. Order PX-50254. Photos attached.', 'המנורה שלי הגיעה שבורה, הקרטון היה מעוך. הזמנה PX-50254. מצרפת תמונות.'),
                    files: [
                        { name: 'box.jpg', kind: 'image', size: '1.8 MB' },
                        { name: 'lamp.jpg', kind: 'image', size: '2.1 MB' },
                    ],
                },
                { role: 'assistant', id: 'damaged-a1', answer: damagedAnswer, model: 'careful' },
            ],
        },
        {
            id: 'missed',
            title: tx('Missed the driver', 'פספסתי את השליח'),
            when: 'yesterday',
            project: 'delivery-windows',
            turns: [
                { role: 'user', id: 'missed-u1', text: tx('I got a card saying you came by. I was in the shower! PX-47730', 'קיבלתי פתק שהייתם פה. הייתי במקלחת! PX-47730') },
                { role: 'assistant', id: 'missed-a1', answer: missedAnswer, model: 'standard' },
            ],
        },
        {
            id: 'address',
            title: tx('New address in Ra’anana', 'כתובת חדשה ברעננה'),
            when: 'week',
            project: 'address-change',
            turns: [
                { role: 'user', id: 'address-u1', text: tx('We just moved. Can PX-52816 go to Ha-Banim 7, Ra’anana instead of Herzl 12?', 'הרגע עברנו דירה. אפשר לשלוח את PX-52816 להבנים 7, רעננה במקום הרצל 12?') },
                { role: 'assistant', id: 'address-a1', answer: addressAnswer, model: 'standard' },
            ],
        },
        {
            id: 'return',
            title: tx('Returning the shoes', 'החזרת הנעליים'),
            when: 'week',
            project: 'returns',
            turns: [
                { role: 'user', id: 'return-u1', text: tx('The shoes are too small. How do I send them back? PX-51077', 'הנעליים קטנות מדי. איך שולחים אותן בחזרה? PX-51077') },
                { role: 'assistant', id: 'return-a1', answer: returnAnswer, model: 'quick' },
            ],
        },
        {
            id: 'customs',
            title: tx('Held at customs', 'מעוכבת במכס'),
            when: 'month',
            project: 'customs',
            turns: [
                { role: 'user', id: 'customs-u1', text: tx('Tracking says "held at customs". What do I need to do?', 'במעקב כתוב "מעוכב במכס". מה אני צריך לעשות?') },
                { role: 'assistant', id: 'customs-a1', answer: customsAnswer, model: 'standard' },
            ],
        },
        {
            id: 'account',
            title: tx('Changing my email', 'שינוי האימייל'),
            when: 'month',
            project: 'account-email',
            turns: [
                { role: 'user', id: 'account-u1', text: tx('Please change my email to the new one, I lost the old account.', 'בבקשה תחליפו לי את האימייל לחדש, איבדתי את הגישה לישן.') },
                { role: 'assistant', id: 'account-a1', answer: accountAnswer, model: 'polyglot' },
            ],
        },
    ],
    replies: [
        { keywords: ['where', 'track', 'tracking', 'איפה', 'מעקב'], answer: trackAnswer },
        { keywords: ['refund', 'money back', 'זיכוי', 'החזר כספי', 'הכסף'], answer: refundAnswer },
        { keywords: ['return', 'send back', 'להחזיר', 'החזרה'], answer: returnAnswer },
        { keywords: ['broken', 'damaged', 'crushed', 'שבור', 'פגום', 'מעוך'], answer: damagedAnswer },
        { keywords: ['address', 'moved', 'כתובת', 'עברנו'], answer: addressAnswer },
        { keywords: ['customs', 'fee', 'מכס', 'אגרה'], answer: customsAnswer },
    ],
    fallback,
    user: { name: 'Yael Shapiro', plan: tx('Support lead · Parcelly', 'ראש צוות תמיכה · Parcelly') },
    screens: [
        {
            id: '',
            kind: 'widget',
            nav: tx('Help centre', 'מרכז העזרה'),
            icon: 'support',
            host: {
                name: 'Parcelly',
                title: tx('How can we help?', 'איך אפשר לעזור?'),
                text: tx('Search the help centre, or ask Pal — it can look up your parcel while you wait.', 'חפשו במרכז העזרה, או שאלו את Pal — הוא יכול לבדוק את החבילה שלכם בזמן שאתם מחכים.'),
                topics: [
                    { id: 'tracking', icon: 'shipping', title: tx('Tracking', 'מעקב'), text: tx('Where your parcel is, and when it arrives.', 'איפה החבילה, ומתי היא מגיעה.') },
                    { id: 'delivery', icon: 'home', title: tx('Delivery and addresses', 'מסירה וכתובות'), text: tx('Missed deliveries, pickup points, a new address.', 'מסירות שפוספסו, נקודות איסוף, כתובת חדשה.') },
                    { id: 'returns', icon: 'receipt', title: tx('Returns', 'החזרות'), text: tx('Labels, the 30-day window, couriers from your door.', 'תוויות, חלון של 30 יום, שליח מהבית.') },
                    { id: 'refunds', icon: 'payments', title: tx('Refunds', 'זיכויים'), text: tx('When the money comes back, and where to.', 'מתי הכסף חוזר, ולאן.') },
                    { id: 'customs', icon: 'globe', title: tx('Customs and abroad', 'מכס וחו"ל'), text: tx('Import fees and parcels from other countries.', 'מסי יבוא וחבילות מארצות אחרות.') },
                    { id: 'account', icon: 'person', title: tx('Your account', 'החשבון שלך'), text: tx('Sign-in, notifications, and closing an account.', 'התחברות, התראות וסגירת חשבון.') },
                ],
            },
            welcome: tx("Hi there! I'm Pal, Parcelly's assistant. Ask me anything about a parcel — I'll look it up.", 'שלום! אני Pal, העוזר של Parcelly. שאלו אותי כל דבר על חבילה — אני אבדוק.'),
            quickReplies: [
                { id: 'q-track', icon: 'shipping', label: tx('Track my parcel', 'מעקב אחרי החבילה'), prompt: tx('Track my parcel PX-48213', 'מעקב אחרי החבילה PX-48213'), answer: trackAnswer },
                { id: 'q-refund', icon: 'payments', label: tx('Where is my refund?', 'איפה הזיכוי שלי?'), prompt: tx('Where is my refund for return RT-7302?', 'איפה הזיכוי שלי על החזרה RT-7302?'), answer: refundAnswer },
                { id: 'q-missed', icon: 'home', label: tx('I missed the delivery', 'פספסתי את המסירה'), prompt: tx('I missed the delivery of PX-47730', 'פספסתי את המסירה של PX-47730'), answer: missedAnswer },
                { id: 'q-customs', icon: 'globe', label: tx('It’s held at customs', 'היא מעוכבת במכס'), prompt: tx('My parcel PX-46108 is held at customs', 'החבילה שלי PX-46108 מעוכבת במכס'), answer: customsAnswer },
            ],
        },
        { id: 'chat', kind: 'chat', nav: tx('Conversations', 'שיחות'), icon: 'chat' },
        {
            id: 'articles',
            kind: 'library',
            nav: tx('Articles', 'מאמרים'),
            icon: 'book',
            title: tx('Help articles', 'מאמרי עזרה'),
            intro: tx('What Pal answers from. Each article lists the conversations it was cited in, so you can see where it helps and where it falls short.', 'מכאן Pal עונה. כל מאמר מציג את השיחות שבהן צוטט, כדי שתראו איפה הוא עוזר ואיפה הוא לא מספיק.'),
            action: tx('New article', 'מאמר חדש'),
            newItem: tx('Delivering to a parcel locker', 'מסירה ללוקר חבילות'),
            filters: [
                { id: 'delivery', label: tx('Delivery', 'מסירה') },
                { id: 'returns', label: tx('Returns', 'החזרות') },
                { id: 'account', label: tx('Account', 'חשבון') },
            ],
            items: [
                { id: 'tracking', icon: 'shipping', filter: 'delivery', title: tx('Tracking your parcel', 'מעקב אחרי החבילה'), text: tx('What each scan means, and when the page updates.', 'מה כל סריקה אומרת, ומתי הדף מתעדכן.'), meta: tx('Cited 1,204 times · updated 3 Nov', 'צוטט 1,204 פעמים · עודכן ב-3 בנובמבר') },
                { id: 'delivery-windows', icon: 'calm', filter: 'delivery', title: tx('If you missed your delivery', 'אם פספסתם את המסירה'), text: tx('A second try, the depot, or a pickup point.', 'ניסיון שני, מרכז ההפצה או נקודת איסוף.'), meta: tx('Cited 688 times · updated 14 Oct', 'צוטט 688 פעמים · עודכן ב-14 באוקטובר') },
                { id: 'address-change', icon: 'home', filter: 'delivery', title: tx('Changing the delivery address', 'שינוי כתובת המסירה'), text: tx('What can change, and until when.', 'מה אפשר לשנות, ועד מתי.'), meta: tx('Cited 402 times · updated 20 Sep', 'צוטט 402 פעמים · עודכן ב-20 בספטמבר') },
                { id: 'customs', icon: 'globe', filter: 'delivery', title: tx('Customs and import fees', 'מכס ומיסי יבוא'), text: tx('The tax-free limit, VAT and paying online.', 'תקרת הפטור, מע"מ ותשלום באתר.'), meta: tx('Cited 315 times · updated 2 Nov', 'צוטט 315 פעמים · עודכן ב-2 בנובמבר') },
                { id: 'returns', icon: 'receipt', filter: 'returns', title: tx('Returns: the 30-day window', 'החזרות: חלון של 30 יום'), text: tx('Starting a return, labels and QR codes.', 'פתיחת החזרה, תוויות וקודי QR.'), meta: tx('Cited 951 times · updated 28 Oct', 'צוטט 951 פעמים · עודכן ב-28 באוקטובר') },
                { id: 'refunds', icon: 'payments', filter: 'returns', title: tx('When will I get my refund?', 'מתי אקבל את ההחזר?'), text: tx('From the seller’s check to your bank.', 'מהבדיקה של המוכר ועד הבנק שלך.'), meta: tx('Cited 870 times · updated 9 Nov', 'צוטט 870 פעמים · עודכן ב-9 בנובמבר') },
                { id: 'damaged', icon: 'shield', filter: 'returns', title: tx('Damaged or missing items', 'פריטים פגומים או חסרים'), text: tx('Photos, claims and what to keep.', 'תמונות, תביעות ומה לשמור.'), meta: tx('Cited 227 times · updated 1 Nov', 'צוטט 227 פעמים · עודכן ב-1 בנובמבר') },
                { id: 'account-email', icon: 'lock', filter: 'account', title: tx('Changing your email or phone', 'שינוי האימייל או הטלפון'), text: tx('Sign-in details, changed safely.', 'פרטי התחברות, בשינוי בטוח.'), meta: tx('Cited 143 times · updated 5 Aug', 'צוטט 143 פעמים · עודכן ב-5 באוגוסט') },
                { id: 'close-account', icon: 'person', filter: 'account', title: tx('Closing your account', 'סגירת החשבון'), text: tx('What is deleted, and what we must keep.', 'מה נמחק, ומה אנחנו חייבים לשמור.'), meta: tx('Cited 38 times · updated 17 Jun', 'צוטט 38 פעמים · עודכן ב-17 ביוני') },
            ],
        },
        {
            id: 'settings',
            kind: 'settings',
            nav: tx('Settings', 'הגדרות'),
            icon: 'settings',
            title: tx('Pal’s settings', 'ההגדרות של Pal'),
            tabs: [
                {
                    id: 'behaviour',
                    label: tx('Behaviour', 'התנהגות'),
                    groups: [
                        {
                            id: 'voice',
                            title: tx('How Pal talks', 'איך Pal מדבר'),
                            settings: [
                                {
                                    kind: 'select',
                                    id: 'tone',
                                    label: tx('Tone', 'טון'),
                                    options: [
                                        { id: 'friendly', label: tx('Friendly', 'ידידותי') },
                                        { id: 'neutral', label: tx('Neutral', 'ניטרלי') },
                                        { id: 'brief', label: tx('Brief', 'תמציתי') },
                                    ],
                                    value: 'friendly',
                                },
                                { kind: 'text', id: 'greeting', label: tx('Greeting', 'ברכת פתיחה'), help: tx('The first thing a customer reads when the chat opens.', 'הדבר הראשון שלקוח קורא כשהצ\'אט נפתח.'), value: tx("Hi there! I'm Pal, Parcelly's assistant. Ask me anything about a parcel — I'll look it up.", 'שלום! אני Pal, העוזר של Parcelly. שאלו אותי כל דבר על חבילה — אני אבדוק.'), multiline: true },
                            ],
                        },
                        {
                            id: 'handoff',
                            title: tx('Handing off', 'העברה לנציג'),
                            description: tx('When a person takes over, they see the whole conversation.', 'כשנציג ממשיך, הוא רואה את כל השיחה.'),
                            settings: [
                                { kind: 'switch', id: 'unsure', label: tx('Hand off to a person when Pal is unsure', 'להעביר לנציג כש-Pal לא בטוח'), on: true },
                                { kind: 'switch', id: 'refunds', label: tx('Ask a person before refunds over ₪500', 'לשאול נציג לפני זיכוי מעל ₪500'), on: true },
                                { kind: 'switch', id: 'helpful', label: tx('Ask if the answer helped', 'לשאול אם התשובה עזרה'), on: true },
                                { kind: 'switch', id: 'sources', label: tx('Show the articles under each answer', 'להציג את המאמרים מתחת לכל תשובה'), on: false },
                            ],
                        },
                    ],
                },
                {
                    id: 'knowledge',
                    label: tx('Knowledge', 'ידע'),
                    groups: [
                        {
                            id: 'facts',
                            title: tx('Facts Pal uses', 'עובדות ש-Pal משתמש בהן'),
                            description: tx('Short rules Pal reads before every answer, on top of the help articles.', 'כללים קצרים ש-Pal קורא לפני כל תשובה, מעבר למאמרי העזרה.'),
                            settings: [
                                {
                                    kind: 'memory',
                                    id: 'facts',
                                    label: tx('Facts', 'עובדות'),
                                    items: [
                                        { id: 'f1', text: tx('Returns are open for 30 days from delivery.', 'אפשר להחזיר עד 30 יום מהמסירה.') },
                                        { id: 'f2', text: tx('Refunds reach the card in 3–5 business days after the seller confirms.', 'זיכויים מגיעים לכרטיס תוך 3–5 ימי עסקים אחרי אישור המוכר.') },
                                        { id: 'f3', text: tx('Parcels up to $75 enter without import fees.', 'חבילות עד $75 נכנסות בלי מסי יבוא.') },
                                        { id: 'f4', text: tx('Drivers cannot take cash or collect payment.', 'שליחים לא מקבלים מזומן ולא גובים תשלום.') },
                                        { id: 'f5', text: tx('Pickup points keep a parcel for 7 days.', 'נקודות איסוף שומרות חבילה 7 ימים.') },
                                        { id: 'f6', text: tx('Saturday delivery only in the Tel Aviv area.', 'מסירה בשבת רק באזור תל אביב.') },
                                    ],
                                },
                                { kind: 'switch', id: 'learn', label: tx('Suggest new facts from resolved conversations', 'להציע עובדות חדשות משיחות שנפתרו'), help: tx('A person approves each one before Pal uses it.', 'נציג מאשר כל אחת לפני ש-Pal משתמש בה.'), on: true },
                            ],
                        },
                    ],
                },
                {
                    id: 'data',
                    label: tx('Data', 'נתונים'),
                    groups: [
                        {
                            id: 'keep',
                            title: tx('Conversations', 'שיחות'),
                            settings: [
                                { kind: 'switch', id: 'retention', label: tx('Delete transcripts after 90 days', 'למחוק תמלילים אחרי 90 יום'), on: true },
                                { kind: 'archived', id: 'archived', label: tx('Archived conversations', 'שיחות בארכיון') },
                            ],
                        },
                        {
                            id: 'danger',
                            title: tx('Delete', 'מחיקה'),
                            settings: [{ kind: 'danger', id: 'delete-all', label: tx('Delete every conversation', 'מחיקת כל השיחות'), help: tx('Every customer’s conversation with Pal goes, and the claims they opened keep only their numbers. This cannot be undone.', 'כל השיחות של לקוחות עם Pal נמחקות, ומהתביעות שנפתחו בהן נשארים רק המספרים. אי אפשר לבטל.'), action: tx('Delete all conversations', 'למחוק את כל השיחות') }],
                        },
                    ],
                },
            ],
        },
    ],
};
