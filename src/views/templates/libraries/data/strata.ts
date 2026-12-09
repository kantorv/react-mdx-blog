import type { Library } from '../libraryTypes';
import { tx } from './text';

/** Strata, schema validation — after Zod's documentation home: a docs hero with badges and one command, an introduction in code, features, requirements, ecosystem, sponsor tiers. */
export const strata: Library = {
    id: 'strata',
    name: 'Strata',
    kind: tx('TypeScript-first schema validation', 'בדיקת סכמות, TypeScript קודם'),
    follows: ['Zod'],
    version: '4.1.0',
    license: 'MIT',
    stars: 39_800,
    weeklyDownloads: 41_000_000,
    sizeKb: 2.3,
    maintainers: 'Noa Peretz and contributors',
    install: { kind: 'single', command: 'npm install strata' },
    hero: {
        layout: 'docs',
        announcement: tx('Strata 4.1: JSON Schema in both directions', 'Strata 4.1: JSON Schema לשני הכיוונים'),
        title: tx('Schemas that are', 'סכמות שהן'),
        accent: tx('also your types', 'גם הטיפוסים שלכם'),
        text: tx(
            'Declare a schema once and get a validator and a static type from it. Zero dependencies, a 2 kB core, and errors your users can read.',
            'מגדירים סכמה פעם אחת ומקבלים ממנה גם בודק וגם טיפוס סטטי. אפס תלויות, ליבה של 2 kB, ושגיאות שמשתמשים מבינים.',
        ),
    },
    sections: [
        {
            kind: 'featureCode',
            id: 'intro',
            nav: tx('Introduction', 'מבוא'),
            heading: tx('Introduction', 'מבוא'),
            items: [
                {
                    title: tx('Define it, then trust it', 'מגדירים, ואז סומכים'),
                    text: tx('parse returns a value typed as the schema says, or throws an error that lists every problem with its path.', 'parse מחזיר ערך בטיפוס שהסכמה קובעת, או זורק שגיאה שמונה כל בעיה עם הנתיב שלה.'),
                    language: 'ts',
                    code: `import { s } from 'strata';

const User = s.object({
  name: s.string().min(1),
  email: s.email(),
  age: s.number().int().optional(),
});

type User = s.infer<typeof User>;
const user = User.parse(await req.json());`,
                },
            ],
        },
        {
            kind: 'features',
            id: 'features',
            nav: tx('Features', 'יכולות'),
            heading: tx('Features', 'יכולות'),
            items: [
                { icon: 'compress', title: tx('Tiny', 'קטנה'), text: tx('A 2 kB core; each validator you use adds only itself.', 'ליבה של 2 kB; כל בודק שמשתמשים בו מוסיף רק את עצמו.') },
                { icon: 'lock', title: tx('Immutable', 'בלתי משתנה'), text: tx('Every method returns a new schema, so sharing one is safe.', 'כל מתודה מחזירה סכמה חדשה, ולכן בטוח לשתף אחת.') },
                { icon: 'data', title: tx('JSON Schema both ways', 'JSON Schema לשני הכיוונים'), text: tx('Export a schema for your API docs, or import one from them.', 'מייצאים סכמה לתיעוד ה-API, או מייבאים אחת ממנו.') },
                { icon: 'public', title: tx('Errors in any language', 'שגיאות בכל שפה'), text: tx('Messages come from a catalogue you can replace, with 40 languages shipped.', 'ההודעות מגיעות מקטלוג שאפשר להחליף, ו-40 שפות כבר כלולות.') },
            ],
        },
        {
            kind: 'requirements',
            id: 'requirements',
            heading: tx('Requirements', 'דרישות'),
            intro: tx('Strata needs strict mode, so that the types it infers are the ones you get.', 'Strata דורשת מצב strict, כדי שהטיפוסים שהיא מסיקה יהיו אלה שמתקבלים.'),
            items: [
                { label: tx('TypeScript', 'TypeScript'), value: '>= 5.5' },
                { label: tx('tsconfig', 'tsconfig'), value: '"strict": true' },
                { label: tx('Runtimes', 'סביבות ריצה'), value: 'Node 20+, Deno, Bun, browsers' },
            ],
        },
        {
            kind: 'ecosystem',
            id: 'ecosystem',
            nav: tx('Ecosystem', 'אקוסיסטם'),
            heading: tx('Ecosystem', 'אקוסיסטם'),
            intro: tx('Libraries that take a Strata schema where others take a type.', 'ספריות שמקבלות סכמת Strata במקום שבו אחרות מקבלות טיפוס.'),
            items: [
                { name: 'strata-forms', text: tx('Form state and field errors from a schema.', 'מצב טופס ושגיאות שדה מתוך סכמה.') },
                { name: 'strata-env', text: tx('Environment variables checked at start-up.', 'משתני סביבה שנבדקים בעלייה.') },
                { name: 'strata-openapi', text: tx('An OpenAPI document from your routes.', 'מסמך OpenAPI מתוך הנתיבים שלכם.') },
                { name: 'strata-mock', text: tx('Realistic sample data for any schema.', 'נתוני דוגמה מציאותיים לכל סכמה.') },
            ],
        },
        {
            kind: 'sponsors',
            id: 'sponsors',
            heading: tx('Sponsors', 'נותני חסות'),
            tiers: [
                { tier: 'platinum', names: ['Kestrel Pay'] },
                { tier: 'gold', names: ['Verity Health', 'Orbitkit'] },
                { tier: 'silver', names: ['Larchmont', 'Driftwood', 'Cobalt Rail', 'Marigold'] },
                { tier: 'bronze', names: ['Fieldnote', 'Saltmarsh', 'Pinecrest'] },
            ],
        },
        {
            kind: 'cta',
            id: 'get-started',
            heading: tx('Validate your first request', 'בודקים את הבקשה הראשונה'),
            text: tx('Install it, write a schema, and let the type follow.', 'מתקינים, כותבים סכמה, והטיפוס כבר בא אחריה.'),
        },
    ],
};
