import type { Library } from '../libraryTypes';
import { tx } from './text';

/** Shipwright, a release CLI — after Vitest's, Biome's and Bun's sites: a terminal in the hero, an install script per system, commands in tabs with what each replaces, before and after, releases. */
export const shipwright: Library = {
    id: 'shipwright',
    name: 'Shipwright',
    kind: tx('Releases from your commits', 'גרסאות מתוך ה-commits'),
    follows: ['Vitest', 'Biome', 'Bun'],
    version: '0.18.0',
    license: 'Apache-2.0',
    stars: 7_400,
    weeklyDownloads: 640_000,
    maintainers: 'the Shipwright crew',
    install: { kind: 'os', unix: 'curl -fsSL https://shipwright.example/install | sh', windows: 'irm https://shipwright.example/install.ps1 | iex' },
    hero: {
        layout: 'split',
        title: tx('Release notes', 'הערות גרסה'),
        accent: tx('nobody has to write', 'שאף אחד לא צריך לכתוב'),
        text: tx(
            'Shipwright reads your conventional commits, picks the next version, writes the changelog, tags the release and publishes it, in one binary with no runtime to install.',
            'Shipwright קוראת את ה-commits הקונבנציונליים, בוחרת את הגרסה הבאה, כותבת את יומן השינויים, מתייגת את הגרסה ומפרסמת אותה, בקובץ הרצה אחד בלי סביבת ריצה להתקין.',
        ),
        picture: {
            kind: 'terminal',
            title: '~/acme-ui — ship',
            text: `$ ship
  ✔ 14 commits since v2.3.1
    feat      3   →  minor
    fix       9
    docs      2
  ✔ next version  v2.4.0
  ✔ CHANGELOG.md  +38 lines
  ✔ tag v2.4.0    signed
  ✔ published     npm, GitHub release
  Done in 2.1s`,
        },
    },
    sections: [
        {
            kind: 'tools',
            id: 'commands',
            nav: tx('Commands', 'פקודות'),
            heading: tx('One binary, four commands', 'קובץ הרצה אחד, ארבע פקודות'),
            intro: tx('Use the one you need, or ship to run them all in order.', 'משתמשים במה שצריך, או ב-ship כדי להריץ את כולן לפי הסדר.'),
            items: [
                {
                    id: 'plan',
                    command: 'ship plan',
                    text: tx('Reads the commits since the last tag and says what the next version will be, and why, without changing anything.', 'קוראת את ה-commits מאז התגית האחרונה ואומרת מה תהיה הגרסה הבאה, ולמה, בלי לשנות דבר.'),
                    replaces: ['semver-bump', 'git describe'],
                    output: `$ ship plan
next: v2.4.0 (minor)
  feat(table): sticky header          → minor
  feat(menu): typeahead               → minor
  fix(dialog): focus returns on close`,
                },
                {
                    id: 'notes',
                    command: 'ship notes',
                    text: tx('Writes the changelog entry, grouped by kind, with links to each commit and its author.', 'כותבת את רשומת יומן השינויים, מקובצת לפי סוג, עם קישור לכל commit ולמחבר שלו.'),
                    replaces: ['changelog generators', 'hand-written notes'],
                    output: `## v2.4.0 — 2026-11-29
### Features
- table: sticky header (#812)
- menu: typeahead (#806)
### Fixes
- dialog: focus returns on close (#809)`,
                },
                {
                    id: 'tag',
                    command: 'ship tag',
                    text: tx('Creates a signed tag and pushes it, refusing to run on a dirty tree or the wrong branch.', 'יוצרת תגית חתומה ודוחפת אותה, ומסרבת לרוץ על עץ מלוכלך או על הענף הלא נכון.'),
                    replaces: ['git tag -s', 'release scripts'],
                    output: `$ ship tag
✔ tree clean, on main
✔ tag v2.4.0 signed with key 4F2A…
✔ pushed to origin`,
                },
                {
                    id: 'publish',
                    command: 'ship publish',
                    text: tx('Publishes to npm with provenance and opens the GitHub release with the notes it wrote.', 'מפרסמת ל-npm עם provenance ופותחת את הגרסה ב-GitHub עם ההערות שכתבה.'),
                    replaces: ['npm publish', 'release actions'],
                    output: `$ ship publish
✔ npm  acme-ui@2.4.0 (provenance)
✔ GitHub release v2.4.0
  https://github.com/acme/ui/releases/v2.4.0`,
                },
            ],
        },
        {
            kind: 'compare',
            id: 'in-out',
            nav: tx('In and out', 'נכנס ויוצא'),
            heading: tx('Commits in, changelog out', 'commits נכנסים, יומן שינויים יוצא'),
            language: 'md',
            before: {
                label: tx('Your commits', 'ה-commits שלכם'),
                code: `feat(table): sticky header
feat(menu): typeahead
fix(dialog): focus returns on close
fix(table): sort keeps selection
docs: theming guide`,
            },
            after: {
                label: tx('Its changelog', 'יומן השינויים שלה'),
                code: `## v2.4.0
### Features
- table: sticky header
- menu: typeahead
### Fixes
- dialog: focus returns on close
- table: sort keeps selection`,
            },
        },
        {
            kind: 'releases',
            id: 'releases',
            nav: tx('Releases', 'גרסאות'),
            heading: tx('Shipped with Shipwright', 'שוחררו עם Shipwright'),
            items: [
                { version: 'v0.18.0', date: '2026-11-20', notes: [tx('Monorepos: one version per package, or one for all.', 'מונו-ריפו: גרסה לכל חבילה, או אחת לכולן.'), tx('Notes in any language, from a template.', 'הערות בכל שפה, מתוך תבנית.')] },
                { version: 'v0.17.2', date: '2026-10-31', notes: [tx('Signed tags with SSH keys.', 'תגיות חתומות במפתחות SSH.')] },
                { version: 'v0.17.0', date: '2026-10-02', notes: [tx('ship plan explains each bump.', 'ship plan מסבירה כל קפיצה.'), tx('Windows installer.', 'מתקין ל-Windows.')] },
            ],
        },
        {
            kind: 'cta',
            id: 'get-started',
            heading: tx('Ship the next release in one command', 'משחררים את הגרסה הבאה בפקודה אחת'),
            text: tx('Install the binary, run ship plan in your repository, and see what it would do.', 'מתקינים את הקובץ, מריצים ship plan במאגר, ורואים מה היא הייתה עושה.'),
        },
    ],
};
