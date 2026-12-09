import type { Library } from '../libraryTypes';
import { managers, tx } from './text';

/** Ferrule, typed effects — after Effect's site: install tabs in a centred hero, logos, features, the one-type idea in code, a prompt for agents, quotes, questions, install again at the end. */
export const ferrule: Library = {
    id: 'ferrule',
    name: 'Ferrule',
    kind: tx('Typed effects for TypeScript', 'אפקטים עם טיפוסים ל-TypeScript'),
    follows: ['Effect'],
    version: '3.8.0',
    license: 'MIT',
    stars: 12_600,
    weeklyDownloads: 2_200_000,
    sizeKb: 15.6,
    maintainers: 'Ferrule Labs',
    install: managers('ferrule'),
    hero: {
        layout: 'centered',
        announcement: tx('FerruleConf 2027 · Lisbon, 14–15 April', 'FerruleConf 2027 · ליסבון, 14–15 באפריל'),
        title: tx('Reliable TypeScript', 'TypeScript אמין'),
        accent: tx('for work that takes a while', 'לעבודה שלוקחת זמן'),
        text: tx(
            'Ferrule puts errors, retries, timeouts and dependencies in the type of every step, so a long-running job says what can go wrong before it runs.',
            'Ferrule מכניסה שגיאות, ניסיונות חוזרים, מגבלות זמן ותלויות לטיפוס של כל צעד, כך שעבודה ארוכה אומרת מה יכול להשתבש עוד לפני שהיא רצה.',
        ),
    },
    sections: [
        {
            kind: 'logos',
            id: 'production',
            heading: tx('In production at', 'בייצור אצל'),
            names: ['Cobalt Rail', 'Kestrel Pay', 'Larchmont', 'Verity Health', 'Driftwood'],
        },
        {
            kind: 'features',
            id: 'solves',
            nav: tx('What it solves', 'מה היא פותרת'),
            heading: tx('Built-in answers to the hard parts', 'תשובות מובנות לחלקים הקשים'),
            items: [
                { icon: 'bug', title: tx('Typed errors', 'שגיאות עם טיפוס'), text: tx('Every failure a step can have is in its type, and the compiler checks you handled it.', 'כל כישלון אפשרי של צעד נמצא בטיפוס שלו, והמהדר בודק שטיפלתם בו.') },
                { icon: 'hub', title: tx('Dependencies', 'תלויות'), text: tx('Ask for a service in the type; provide it once at the edge; swap it in tests.', 'מבקשים שירות בטיפוס; מספקים אותו פעם אחת בקצה; מחליפים אותו בבדיקות.') },
                { icon: 'sync', title: tx('Structured concurrency', 'מקביליות מובנית'), text: tx('Run steps in parallel; when one fails, the rest are interrupted and cleaned up.', 'מריצים צעדים במקביל; כשאחד נכשל, האחרים נעצרים ומנוקים.') },
                { icon: 'schedule', title: tx('Retries and schedules', 'ניסיונות חוזרים ותזמונים'), text: tx('Back off, jitter and give up after a time, written as values you can reuse.', 'המתנה גדלה, פיזור ויתור אחרי זמן, כתובים כערכים שאפשר לשתף.') },
                { icon: 'timeline', title: tx('Tracing', 'מעקב'), text: tx('Every step is a span; send them to the collector you already have.', 'כל צעד הוא span; שולחים אותם לאוסף שכבר יש לכם.') },
                { icon: 'shield', title: tx('Resources', 'משאבים'), text: tx('Connections and files close themselves, even when a step is interrupted.', 'חיבורים וקבצים נסגרים מעצמם, גם כשצעד נעצר.') },
            ],
        },
        {
            kind: 'featureCode',
            id: 'one-type',
            heading: tx('Success, errors and needs in one type', 'הצלחה, שגיאות וצרכים בטיפוס אחד'),
            items: [
                {
                    title: tx('Read the signature, know the job', 'קוראים את החתימה, מבינים את העבודה'),
                    text: tx('This step returns an invoice, can fail in two named ways, and needs a database and a mailer. Nothing is hidden in a throw.', 'הצעד הזה מחזיר חשבונית, יכול להיכשל בשתי דרכים בעלות שם, וצריך מסד נתונים ושולח דואר. שום דבר לא מוסתר ב-throw.'),
                    language: 'ts',
                    code: `const sendInvoice = (id: OrderId): Step<
  Invoice,
  OrderNotFound | MailRejected,
  Database | Mailer
> =>
  step(function* () {
    const order = yield* findOrder(id);
    const invoice = yield* render(order);
    yield* mail(order.email, invoice).pipe(retry(backoff('1s', 5)));
    return invoice;
  });`,
                },
            ],
        },
        {
            kind: 'agents',
            id: 'agents',
            nav: tx('With agents', 'עם סוכנים'),
            heading: tx('Write Ferrule with your agent', 'כותבים Ferrule עם הסוכן'),
            points: [
                tx('Point it at the plain-text guide, written for models.', 'מכוונים אותו למדריך בטקסט רגיל, שנכתב בשביל מודלים.'),
                tx('Ask for a step and its type first; the code follows the type.', 'מבקשים קודם צעד והטיפוס שלו; הקוד בא אחרי הטיפוס.'),
                tx('Let the compiler review it: unhandled errors don’t build.', 'נותנים למהדר לבדוק: שגיאות שלא טופלו לא נבנות.'),
            ],
            prompt: 'You write TypeScript with Ferrule. Read https://ferrule.example/llms.txt. Model each operation as a Step with its error and dependency types; use retry schedules instead of loops; never throw.',
        },
        {
            kind: 'quotes',
            id: 'quotes',
            heading: tx('What developers say', 'מה מפתחים אומרים'),
            items: [
                { quote: tx('The payment job used to fail in ways we found in the logs. Now we find them in the types.', 'עבודת התשלומים נהגה להיכשל בדרכים שגילינו ביומנים. עכשיו אנחנו מגלים אותן בטיפוסים.'), name: 'Daniel Okafor', role: tx('Platform, Kestrel Pay', 'פלטפורמה, Kestrel Pay') },
                { quote: tx('Interrupting a batch and having every connection close felt like magic the first time.', 'לעצור אצווה ולראות כל חיבור נסגר הרגיש כמו קסם בפעם הראשונה.'), name: 'Leila Haddad', role: tx('Backend, Cobalt Rail', 'בקאנד, Cobalt Rail') },
                { quote: tx('We adopted it one job at a time. Nothing else had to change.', 'אימצנו אותה עבודה אחת בכל פעם. שום דבר אחר לא היה צריך להשתנות.'), name: 'Jonas Weber', role: tx('CTO, Larchmont', 'CTO, Larchmont') },
            ],
        },
        {
            kind: 'faq',
            id: 'faq',
            nav: tx('FAQ', 'שאלות'),
            heading: tx('Questions we get asked a lot', 'שאלות שחוזרות הרבה'),
            items: [
                { id: 'learn', q: tx('How long does it take to learn?', 'כמה זמן לוקח ללמוד?'), a: tx('A day to write steps, a week to be comfortable with dependencies.', 'יום לכתוב צעדים, שבוע כדי להרגיש בנוח עם תלויות.') },
                { id: 'adopt', q: tx('Do I have to rewrite my app?', 'צריך לשכתב את האפליקציה?'), a: tx('No: wrap one function, run it at the edge with run(), and leave the rest as it is.', 'לא: עוטפים פונקציה אחת, מריצים אותה בקצה עם run()‎, ומשאירים את השאר כמו שהוא.') },
                { id: 'fast', q: tx('What does it cost at run time?', 'כמה זה עולה בזמן ריצה?'), a: tx('A step adds microseconds; the requests it makes take milliseconds.', 'צעד מוסיף מיקרו-שניות; הבקשות שהוא שולח לוקחות אלפיות שנייה.') },
            ],
        },
        {
            kind: 'cta',
            id: 'get-started',
            heading: tx('Stop installing a package for every problem', 'מפסיקים להתקין חבילה לכל בעיה'),
            text: tx('Errors, retries, concurrency and tracing, in one library you adopt a step at a time.', 'שגיאות, ניסיונות חוזרים, מקביליות ומעקב, בספרייה אחת שמאמצים צעד אחר צעד.'),
        },
    ],
};
