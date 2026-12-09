import type { Library } from '../libraryTypes';
import { managers, tx } from './text';

/** Facet, accessible React primitives — after Tailwind's, Radix's and shadcn's sites: code beside the thing it renders in the hero, features, quotes, the ecosystem. */
export const facet: Library = {
    id: 'facet',
    name: 'Facet',
    kind: tx('Accessible React components', 'רכיבי React נגישים'),
    follows: ['Tailwind', 'Radix', 'shadcn/ui'],
    version: '3.0.2',
    license: 'MIT',
    stars: 27_300,
    weeklyDownloads: 5_600_000,
    sizeKb: 18.5,
    maintainers: 'the Facet team',
    install: managers('facet'),
    hero: {
        layout: 'split',
        announcement: tx('Facet 3: themes from one file', 'Facet 3: ערכות נושא מקובץ אחד'),
        title: tx('Components you write once', 'רכיבים שכותבים פעם אחת'),
        accent: tx('and never fix for a screen reader', 'ולא מתקנים בשביל קורא מסך'),
        text: tx(
            'Facet is a set of React components with the keyboard, focus and announcements already right, and a look you set with tokens instead of overrides.',
            'Facet היא ערכת רכיבי React שהמקלדת, המיקוד וההכרזות בה כבר נכונים, ועם מראה שקובעים בטוקנים ולא בדריסות.',
        ),
        picture: { kind: 'demo', demo: 'facet' },
    },
    sections: [
        {
            kind: 'features',
            id: 'built-in',
            nav: tx('Built in', 'מובנה'),
            heading: tx('What every component already does', 'מה כל רכיב כבר עושה'),
            items: [
                { icon: 'keyboard', title: tx('Keyboard first', 'מקלדת קודם'), text: tx('Arrow keys, Home and End, typeahead and Escape, as the ARIA patterns describe.', 'מקשי חצים, Home ו-End, הקלדה מקדימה ו-Escape, כפי שתבניות ARIA מתארות.') },
                { icon: 'accessibility', title: tx('Named and announced', 'בעלי שם ומוכרזים'), text: tx('Labels are required props, so an unnamed control is a type error.', 'תוויות הן props חובה, ולכן פקד בלי שם הוא שגיאת טיפוס.') },
                { icon: 'palette', title: tx('Themed by tokens', 'עיצוב בטוקנים'), text: tx('Colours, radii and type come from one file, light and dark included.', 'צבעים, פינות וגופנים מגיעים מקובץ אחד, כולל בהיר וכהה.') },
                { icon: 'public', title: tx('Right to left', 'מימין לשמאל'), text: tx('Every component mirrors under dir="rtl" with logical properties.', 'כל רכיב מתהפך תחת dir="rtl" בעזרת מאפיינים לוגיים.') },
                { icon: 'layers', title: tx('Composable', 'מורכבים'), text: tx('Each part is its own component, so you can wrap, reorder or replace one.', 'כל חלק הוא רכיב משלו, כך שאפשר לעטוף, לסדר מחדש או להחליף אחד.') },
                { icon: 'compress', title: tx('Only what you import', 'רק מה שמייבאים'), text: tx('Tree-shaken per component; a dialog costs 4 kB, not the library.', 'ניעור לפי רכיב; חלון דו-שיח עולה 4 kB, לא את כל הספרייה.') },
            ],
        },
        {
            kind: 'quotes',
            id: 'quotes',
            heading: tx('From teams that ship with it', 'מצוותים שעובדים איתה'),
            items: [
                { quote: tx('Our accessibility audit went from forty findings to three, and the three were ours.', 'בדיקת הנגישות שלנו ירדה מארבעים ממצאים לשלושה, והשלושה היו שלנו.'), name: 'Priya Raman', role: tx('Design systems, Verity Health', 'מערכות עיצוב, Verity Health') },
                { quote: tx('Tokens instead of overrides means a rebrand is a pull request, not a project.', 'טוקנים במקום דריסות אומרים שמיתוג מחדש הוא pull request, לא פרויקט.'), name: 'Jonas Weber', role: tx('Frontend, Cobalt Rail', 'פרונטאנד, Cobalt Rail') },
            ],
        },
        {
            kind: 'ecosystem',
            id: 'works-with',
            nav: tx('Works with', 'עובדת עם'),
            heading: tx('Works with your stack', 'עובדת עם הכלים שלכם'),
            items: [
                { name: 'facet-forms', text: tx('Fields wired to any form library.', 'שדות שמחוברים לכל ספריית טפסים.') },
                { name: 'facet-charts', text: tx('Charts with tables for screen readers.', 'גרפים עם טבלאות לקוראי מסך.') },
                { name: 'facet-icons', text: tx('1,400 icons, each with a title.', '1,400 סמלים, לכל אחד כותרת.') },
                { name: 'facet-figma', text: tx('The same tokens in your design files.', 'אותם טוקנים בקובצי העיצוב.') },
            ],
        },
        {
            kind: 'cta',
            id: 'get-started',
            heading: tx('Build the next screen with Facet', 'בונים את המסך הבא עם Facet'),
            text: tx('Install it, import a component, and the keyboard already works.', 'מתקינים, מייבאים רכיב, והמקלדת כבר עובדת.'),
        },
    ],
};
