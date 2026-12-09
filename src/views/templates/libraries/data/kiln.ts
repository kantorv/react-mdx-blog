import type { Library } from '../libraryTypes';
import { create, tx } from './text';

/** Kiln, a build tool — after Vite's site: a centred hero with a create command per package manager, a logo row, a feature grid, figures and quotes, sponsors. */
export const kiln: Library = {
    id: 'kiln',
    name: 'Kiln',
    kind: tx('A build tool for the web', 'כלי בנייה לרשת'),
    follows: ['Vite'],
    version: '6.2.0',
    license: 'MIT',
    stars: 61_400,
    weeklyDownloads: 24_300_000,
    maintainers: 'Kiln contributors',
    install: create('kiln'),
    hero: {
        layout: 'centered',
        announcement: tx('Kiln 6.2 is out: builds 30% faster on large apps', 'Kiln 6.2 יצאה: בנייה מהירה ב-30% באפליקציות גדולות'),
        title: tx('Builds that finish', 'בנייה שמסתיימת'),
        accent: tx('before you look up', 'לפני שמרימים את הראש'),
        text: tx(
            'Kiln is a zero-config bundler for web apps: a dev server that starts in under 100 ms, hot updates that keep your state, and production builds split by route.',
            'Kiln היא כלי אריזה לאפליקציות רשת בלי הגדרות: שרת פיתוח שעולה בפחות מ-100 אלפיות שנייה, עדכונים חמים ששומרים את המצב, ובנייה לייצור שמחולקת לפי נתיבים.',
        ),
    },
    sections: [
        {
            kind: 'logos',
            id: 'trusted',
            heading: tx('Trusted by teams at', 'צוותים שסומכים עליה'),
            names: ['Northwind Labs', 'Bramble', 'Ostrava Cloud', 'Quillmate', 'Tessellate', 'Harborline'],
        },
        {
            kind: 'features',
            id: 'why',
            nav: tx('Why Kiln', 'למה Kiln'),
            heading: tx('Why Kiln', 'למה Kiln'),
            intro: tx('Everything a web app needs on day one, and nothing to configure until you want to.', 'כל מה שאפליקציית רשת צריכה ביום הראשון, ושום דבר להגדיר עד שרוצים.'),
            items: [
                { icon: 'bolt', title: tx('Instant start', 'עלייה מיידית'), text: tx('The dev server serves source files as the browser asks for them, so it starts in milliseconds whatever the app’s size.', 'שרת הפיתוח מגיש קבצי מקור כשהדפדפן מבקש אותם, ולכן הוא עולה באלפיות שנייה בכל גודל של אפליקציה.') },
                { icon: 'refresh', title: tx('Hot updates that keep state', 'עדכונים חמים ששומרים מצב'), text: tx('Edit a component and only that module reloads: the form you were filling in stays filled.', 'משנים רכיב ורק המודול שלו נטען מחדש: הטופס שמילאתם נשאר מלא.') },
                { icon: 'code', title: tx('TypeScript and JSX built in', 'TypeScript ו-JSX מובנים'), text: tx('No loaders to install: TypeScript, TSX, CSS modules and JSON just work.', 'בלי טוענים להתקין: TypeScript,‏ TSX, מודולי CSS ו-JSON פשוט עובדים.') },
                { icon: 'route', title: tx('Routes become chunks', 'נתיבים הופכים לחלקים'), text: tx('Every lazy route is its own file in the build, preloaded when a link to it comes into view.', 'כל נתיב עצל הוא קובץ משלו בבנייה, ונטען מראש כשקישור אליו נכנס לתצוגה.') },
                { icon: 'extension', title: tx('Plugins in one function', 'תוספים בפונקציה אחת'), text: tx('A plugin is an object with hooks. Write one in ten lines, or pick from over 900.', 'תוסף הוא אובייקט עם hooks. כותבים אחד בעשר שורות, או בוחרים מתוך יותר מ-900.') },
                { icon: 'tune', title: tx('One config for dev and build', 'הגדרה אחת לפיתוח ולבנייה'), text: tx('The same file drives the dev server and the production build, so what you test is what ships.', 'אותו קובץ מפעיל את שרת הפיתוח ואת הבנייה לייצור, כך שמה שבודקים הוא מה שיוצא.') },
            ],
        },
        {
            kind: 'stats',
            id: 'community',
            nav: tx('Community', 'קהילה'),
            heading: tx('Loved by the community', 'הקהילה אוהבת אותה'),
            figures: [
                { id: 'stars', value: 61_400, unit: 'compact', label: tx('GitHub stars', 'כוכבים ב-GitHub') },
                { id: 'downloads', value: 24_300_000, unit: 'compact', label: tx('Weekly downloads', 'הורדות בשבוע') },
                { id: 'contributors', value: 1_240, unit: 'whole', label: tx('Contributors', 'תורמים') },
                { id: 'plugins', value: 910, unit: 'whole', label: tx('Plugins', 'תוספים') },
            ],
        },
        {
            kind: 'quotes',
            id: 'quotes',
            heading: tx('What people say', 'מה אומרים עליה'),
            items: [
                { quote: tx('We moved a 4,000-module app to Kiln on a Friday. On Monday nobody remembered the old build.', 'העברנו אפליקציה של 4,000 מודולים ל-Kiln ביום שישי. ביום שני אף אחד כבר לא זכר את הבנייה הישנה.'), name: 'Mira Lindqvist', role: tx('Staff engineer, Bramble', 'מהנדסת בכירה, Bramble') },
                { quote: tx('Hot updates that keep my state changed how I build forms.', 'עדכונים חמים ששומרים את המצב שינו את הדרך שבה אני בונה טפסים.'), name: 'Daniel Okafor', role: tx('Frontend lead, Quillmate', 'ראש צוות פרונטאנד, Quillmate') },
                { quote: tx('The plugin API is small enough to read in one sitting.', 'ה-API של התוספים קטן מספיק כדי לקרוא אותו בישיבה אחת.'), name: 'Aiko Tanaka', role: tx('Maintainer of kiln-plugin-svg', 'מתחזקת kiln-plugin-svg') },
            ],
        },
        {
            kind: 'sponsors',
            id: 'sponsors',
            heading: tx('Free and open source, thanks to our sponsors', 'חופשית ובקוד פתוח, בזכות נותני החסות'),
            tiers: [
                { tier: 'platinum', names: ['Ostrava Cloud'] },
                { tier: 'gold', names: ['Harborline', 'Tessellate', 'Arcwell'] },
                { tier: 'silver', names: ['Copperleaf', 'Fieldnote', 'Pinecrest', 'Saltmarsh', 'Juniper Grid'] },
            ],
        },
        {
            kind: 'cta',
            id: 'get-started',
            heading: tx('Start building with Kiln', 'מתחילים לבנות עם Kiln'),
            text: tx('One command makes a project with a dev server, TypeScript and a production build ready to go.', 'פקודה אחת יוצרת פרויקט עם שרת פיתוח, TypeScript ובנייה לייצור מוכנים.'),
        },
    ],
};
