import type { Library } from '../libraryTypes';
import { managers, tx } from './text';

/** Mend, immutable updates by mutation — after Immer's introduction: before and after code, how it works in steps, figures, quotes, questions. */
export const mend: Library = {
    id: 'mend',
    name: 'Mend',
    kind: tx('Immutable state, written as mutations', 'מצב בלתי משתנה, נכתב כשינויים'),
    follows: ['Immer'],
    version: '10.2.0',
    license: 'MIT',
    stars: 28_100,
    weeklyDownloads: 15_400_000,
    sizeKb: 3.1,
    maintainers: 'Tomás Ibarra and contributors',
    install: managers('mend'),
    hero: {
        layout: 'centered',
        title: tx('Change it like a mutable object.', 'משנים כמו אובייקט רגיל.'),
        accent: tx('Get an immutable one back.', 'מקבלים אחד בלתי משתנה.'),
        text: tx(
            'Mend gives you a draft of your state to edit with plain assignments and array methods, then hands back a new, frozen copy that shares everything you didn’t touch.',
            'Mend נותנת טיוטה של המצב לעריכה בהשמות רגילות ובמתודות של מערכים, ואז מחזירה עותק חדש וקפוא שחולק את כל מה שלא נגעתם בו.',
        ),
    },
    sections: [
        {
            kind: 'compare',
            id: 'compare',
            nav: tx('Compare', 'השוואה'),
            heading: tx('A quick example', 'דוגמה קצרה'),
            intro: tx('Mark one todo done and add another, without and with Mend.', 'מסמנים משימה אחת כבוצעה ומוסיפים אחרת, בלי Mend ועם Mend.'),
            language: 'ts',
            before: {
                label: tx('Without Mend', 'בלי Mend'),
                code: `const next = {
  ...state,
  todos: [
    ...state.todos.map((todo, i) =>
      i === 1 ? { ...todo, done: true } : todo,
    ),
    { title: 'Write tests', done: false },
  ],
};`,
            },
            after: {
                label: tx('With Mend', 'עם Mend'),
                code: `import { mend } from 'mend';

const next = mend(state, (draft) => {
  draft.todos[1].done = true;
  draft.todos.push({ title: 'Write tests', done: false });
});`,
            },
        },
        {
            kind: 'steps',
            id: 'how',
            nav: tx('How it works', 'איך זה עובד'),
            heading: tx('How Mend works', 'איך Mend עובדת'),
            items: [
                { title: tx('A draft', 'טיוטה'), text: tx('Your function gets a proxy of the state, not the state itself.', 'הפונקציה מקבלת proxy של המצב, לא את המצב עצמו.') },
                { title: tx('A record', 'רישום'), text: tx('Every write to the draft is recorded, path by path.', 'כל כתיבה לטיוטה נרשמת, נתיב אחרי נתיב.') },
                { title: tx('A new state', 'מצב חדש'), text: tx('Only the paths you changed are copied; the rest is shared and frozen.', 'רק הנתיבים ששיניתם מועתקים; השאר משותף וקפוא.') },
            ],
        },
        {
            kind: 'stats',
            id: 'small',
            heading: tx('Small, and out of the way', 'קטנה, ולא מפריעה'),
            figures: [
                { id: 'size', value: 3.1, unit: 'kb', label: tx('Minified and gzipped', 'אחרי הקטנה ו-gzip') },
                { id: 'deps', value: 0, unit: 'whole', label: tx('Dependencies', 'תלויות') },
                { id: 'downloads', value: 15_400_000, unit: 'compact', label: tx('Weekly downloads', 'הורדות בשבוע') },
            ],
        },
        {
            kind: 'quotes',
            id: 'quotes',
            heading: tx('What people say', 'מה אומרים עליה'),
            items: [
                { quote: tx('Our reducers lost two thirds of their lines and none of their meaning.', 'ה-reducers שלנו איבדו שני שלישים מהשורות ושום דבר מהמשמעות.'), name: 'Sam Carter', role: tx('Maintainer of a state library', 'מתחזק ספריית מצב') },
                { quote: tx('New people read Mend code on their first day. Nobody read our spread chains.', 'אנשים חדשים קוראים קוד Mend ביום הראשון. אף אחד לא קרא את שרשראות ה-spread שלנו.'), name: 'Aiko Tanaka', role: tx('Tech lead, Orbitkit', 'ראש צוות טכני, Orbitkit') },
            ],
        },
        {
            kind: 'faq',
            id: 'faq',
            nav: tx('FAQ', 'שאלות'),
            heading: tx('Questions', 'שאלות'),
            items: [
                { id: 'slow', q: tx('Is a proxy slower than spreading?', 'proxy איטי יותר מ-spread?'), a: tx('For a few changes it is within a few percent; for many, it is faster, because it copies less.', 'לכמה שינויים ההבדל הוא אחוזים בודדים; להרבה שינויים היא מהירה יותר, כי היא מעתיקה פחות.') },
                { id: 'classes', q: tx('Does it work with Maps, Sets and classes?', 'זה עובד עם Map,‏ Set ומחלקות?'), a: tx('Maps and Sets yes; class instances when they opt in with a marker.', 'Map ו-Set כן; מופעי מחלקות כשהן מסומנות לכך.') },
                { id: 'frozen', q: tx('Why is the result frozen?', 'למה התוצאה קפואה?'), a: tx('So an accidental write throws in development instead of corrupting state.', 'כדי שכתיבה בטעות תיזרק בפיתוח במקום להשחית את המצב.') },
            ],
        },
        {
            kind: 'cta',
            id: 'get-started',
            heading: tx('Write the update you meant', 'כותבים את העדכון שהתכוונתם אליו'),
            text: tx('Install it and wrap your next reducer in mend().', 'מתקינים ועוטפים את ה-reducer הבא ב-mend()‎.'),
        },
    ],
};
