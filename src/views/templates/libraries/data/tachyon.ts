import type { Bench, Library } from '../libraryTypes';
import { managers, tx } from './text';

const PARSE: Bench = {
    id: 'parse',
    label: tx('Parsing a 10 MB file', 'פענוח קובץ של 10 MB'),
    unit: tx('milliseconds', 'אלפיות שנייה'),
    lowerIsBetter: true,
    rows: [
        { name: 'tachyon', value: 19 },
        { name: 'swiftparse', value: 41 },
        { name: 'jsonkit', value: 58 },
        { name: 'JSON.parse', value: 68 },
    ],
};

/** Tachyon, a JSON parser — after Bun's site: a split hero whose picture is a benchmark, more benchmarks in tabs, a comparison table, code beside words. */
export const tachyon: Library = {
    id: 'tachyon',
    name: 'Tachyon',
    kind: tx('A JSON parser and serialiser', 'מפענח ומסדר JSON'),
    follows: ['Bun'],
    version: '2.4.1',
    license: 'MIT',
    stars: 18_900,
    weeklyDownloads: 3_100_000,
    sizeKb: 11.8,
    maintainers: 'the Tachyon authors',
    install: managers('tachyon'),
    hero: {
        layout: 'split',
        title: tx('JSON at the speed', 'JSON במהירות'),
        accent: tx('of memory', 'של הזיכרון'),
        text: tx(
            'Tachyon parses and serialises JSON with SIMD in WebAssembly, falls back to plain JavaScript where it can’t, and gives you the same parse and stringify you already call.',
            'Tachyon מפענחת ומסדרת JSON עם SIMD ב-WebAssembly, חוזרת ל-JavaScript רגיל איפה שאי אפשר, ונותנת את אותם parse ו-stringify שכבר קוראים להם.',
        ),
        picture: { kind: 'bench', bench: PARSE },
    },
    sections: [
        {
            kind: 'benchmark',
            id: 'benchmarks',
            nav: tx('Benchmarks', 'מדידות'),
            heading: tx('Measured, not promised', 'נמדד, לא מובטח'),
            intro: tx('Four everyday jobs, each against the parsers people use most.', 'ארבע משימות יומיומיות, כל אחת מול המפענחים הנפוצים.'),
            benches: [
                PARSE,
                {
                    id: 'stringify',
                    label: tx('Serialising API responses', 'סידור תשובות API'),
                    unit: tx('megabytes per second', 'מגה-בייט בשנייה'),
                    lowerIsBetter: false,
                    rows: [
                        { name: 'tachyon', value: 2140 },
                        { name: 'jsonkit', value: 890 },
                        { name: 'JSON.stringify', value: 610 },
                        { name: 'swiftparse', value: 540 },
                    ],
                },
                {
                    id: 'stream',
                    label: tx('Streaming a 1 GB log', 'הזרמת יומן של 1 GB'),
                    unit: tx('seconds', 'שניות'),
                    lowerIsBetter: true,
                    rows: [
                        { name: 'tachyon', value: 1.6 },
                        { name: 'swiftparse', value: 4.9 },
                        { name: 'jsonkit', value: 7.2 },
                    ],
                },
                {
                    id: 'validate',
                    label: tx('Parse and validate', 'פענוח ובדיקה'),
                    unit: tx('documents per second', 'מסמכים בשנייה'),
                    lowerIsBetter: false,
                    rows: [
                        { name: 'tachyon', value: 412_000 },
                        { name: 'jsonkit', value: 131_000 },
                        { name: 'swiftparse', value: 97_000 },
                    ],
                },
            ],
            note: tx('Median of 50 runs on a 2025 laptop under Node 24. Reproduce with npx tachyon-bench.', 'חציון של 50 הרצות במחשב נייד משנת 2025 עם Node 24. אפשר לשחזר עם npx tachyon-bench.'),
        },
        {
            kind: 'featureCode',
            id: 'api',
            nav: tx('API', 'API'),
            heading: tx('The API you already know', 'ה-API שכבר מכירים'),
            items: [
                {
                    title: tx('A drop-in import', 'החלפה בשורת import'),
                    text: tx('parse and stringify take the same arguments as JSON’s, reviver and replacer included. Change one import and measure.', 'parse ו-stringify מקבלים את אותם ארגומנטים כמו של JSON, כולל reviver ו-replacer. משנים import אחד ומודדים.'),
                    language: 'ts',
                    code: `import { parse, stringify } from 'tachyon';

const order = parse(body, (key, value) =>
  key === 'placedAt' ? new Date(value) : value,
);
res.end(stringify(order));`,
                },
                {
                    title: tx('Streams without the memory', 'זרמים בלי הזיכרון'),
                    text: tx('Read a file of any size one value at a time; memory stays flat, and errors name the line and column.', 'קוראים קובץ בכל גודל ערך אחד בכל פעם; הזיכרון נשאר שטוח, ושגיאות מציינות שורה ועמודה.'),
                    language: 'ts',
                    code: `import { parseStream } from 'tachyon';

for await (const event of parseStream(file.stream())) {
  if (event.level === 'error') errors.push(event);
}`,
                },
            ],
        },
        {
            kind: 'table',
            id: 'compare',
            nav: tx('Compare', 'השוואה'),
            heading: tx('Drop-in, with more', 'מחליפה, ומוסיפה'),
            columns: ['Tachyon', 'JSON', 'swiftparse'],
            rows: [
                { feature: tx('Same API as JSON', 'אותו API כמו JSON'), values: ['yes', 'yes', 'no'] },
                { feature: tx('Streaming parse', 'פענוח בזרם'), values: ['yes', 'no', 'yes'] },
                { feature: tx('Line and column in errors', 'שורה ועמודה בשגיאות'), values: ['yes', 'no', 'partial'] },
                { feature: tx('Big numbers kept exact', 'מספרים גדולים נשמרים במדויק'), values: ['yes', 'no', 'no'] },
                { feature: tx('Runs in browsers', 'רצה בדפדפנים'), values: ['yes', 'yes', 'no'] },
            ],
        },
        {
            kind: 'cta',
            id: 'get-started',
            heading: tx('Try it on the slowest endpoint you have', 'נסו אותה על נקודת הקצה האיטית ביותר שלכם'),
            text: tx('Install it, change one import, and run your benchmarks again.', 'מתקינים, משנים import אחד, ומריצים שוב את המדידות.'),
        },
    ],
};
