import type { Answer, ChatApp } from '../chatTypes';
import { tx } from './text';

/*
  Fieldnote — a research agent, after ChatGPT's and Gemini's deep research
  (scope questions first, then a plan, a long run of visible steps and a
  cited report that opens beside the chat), Perplexity (numbered citations,
  the sources under every answer) and Kimi's task centre (tasks queued,
  running and done). A task's answer is short; the work is in its steps and
  its report.
*/

const heatPumpReport = tx(
    `# Heat pump or a new gas boiler?

*A 1960s semi-detached house, 110 m², a mild climate. Prepared by Fieldnote, 27 November 2026.*

## In short

A heat pump costs about **€4,600 more** to put in than a new gas boiler, even after the grant, and saves about **€530 a year** to run. It pays for itself in **about nine years** and lasts fifteen or more [1][3]. Insulating the loft first makes it a little better still.

## The three options over fifteen years

| Option | Upfront, after grant | Running, a year | Fifteen years | CO₂ a year |
| --- | --- | --- | --- | --- |
| New gas boiler | €3,200 | €1,650 | €27,950 | 3.1 t |
| Air-to-water heat pump | €7,800 | €1,120 | €24,600 | 0.9 t |
| Heat pump and loft insulation | €9,300 | €940 | €23,400 | 0.7 t |

Running costs assume 12,500 kWh of heat a year, gas at €0.11 and electricity at €0.27 per kWh [3], a boiler at 90 % and a heat pump at a seasonal efficiency of 3.1, the median measured in older homes [1].

## What could change the answer

- **The grant.** The €5,000 grant is open until March 2027 [2]; without it the heat pump takes about eighteen years to pay back.
- **Radiators.** Two of the house's eight radiators are likely too small for the lower water temperature; budget €900 to replace them [4].
- **Noise.** The outdoor unit must sit at least a metre from the neighbour's boundary under the local rules [5].
- **Insulation.** Loft insulation alone cuts heat demand by about 15 % and costs €1,500 [6].

## Recommendation

Insulate the loft this winter, apply for the grant now, and fit the heat pump in spring, when installers are less busy.`,
    `# משאבת חום או דוד גז חדש?

*בית דו־משפחתי משנות השישים, 110 מ"ר, אקלים מתון. הוכן על ידי Fieldnote, 27 בנובמבר 2026.*

## בקצרה

התקנת משאבת חום עולה בערך **4,600 € יותר** מדוד גז חדש, גם אחרי המענק, וחוסכת כ-**530 € בשנה** בהפעלה. היא מחזירה את עצמה בתוך **כתשע שנים** ומחזיקה חמש־עשרה שנה ויותר [1][3]. בידוד עליית הגג קודם משפר את התמונה עוד קצת.

## שלוש האפשרויות לאורך חמש־עשרה שנה

| אפשרות | עלות התקנה, אחרי מענק | הפעלה, לשנה | חמש־עשרה שנה | CO₂ לשנה |
| --- | --- | --- | --- | --- |
| דוד גז חדש | 3,200 € | 1,650 € | 27,950 € | 3.1 טון |
| משאבת חום אוויר־מים | 7,800 € | 1,120 € | 24,600 € | 0.9 טון |
| משאבת חום ובידוד גג | 9,300 € | 940 € | 23,400 € | 0.7 טון |

עלויות ההפעלה מניחות 12,500 קוט"ש של חום בשנה, גז ב-0.11 € וחשמל ב-0.27 € לקוט"ש [3], דוד ביעילות של 90% ומשאבת חום ביעילות עונתית של 3.1 — החציון שנמדד בבתים ישנים [1].

## מה יכול לשנות את התשובה

- **המענק.** המענק של 5,000 € פתוח עד מרץ 2027 [2]; בלעדיו משאבת החום מחזירה את עצמה רק אחרי כשמונה־עשרה שנה.
- **הרדיאטורים.** שניים משמונת הרדיאטורים בבית כנראה קטנים מדי לטמפרטורת המים הנמוכה; כדאי לתקצב 900 € להחלפתם [4].
- **רעש.** לפי הכללים המקומיים, היחידה החיצונית חייבת לעמוד לפחות מטר מגבול השכנים [5].
- **בידוד.** בידוד עליית הגג לבדו מוריד את צורכי החימום בכ-15% ועולה 1,500 € [6].

## המלצה

לבודד את עליית הגג בחורף הזה, להגיש עכשיו בקשה למענק, ולהתקין את משאבת החום באביב, כשהמתקינים פחות עמוסים.`,
);

const heatPumpAnswer: Answer = {
    thought: {
        seconds: 38,
        lines: [
            tx('The real question is money over the years, not just the price today: compare fifteen-year totals.', 'השאלה האמיתית היא כסף לאורך שנים, לא רק המחיר היום: להשוות סכומים לחמש־עשרה שנה.'),
            tx('Use measured efficiency from older homes, not the label on the box.', 'להשתמש ביעילות שנמדדה בבתים ישנים, לא במה שכתוב על הקופסה.'),
            tx('The grant, the radiators and insulation could each flip the answer — check all three.', 'המענק, הרדיאטורים והבידוד יכולים כל אחד להפוך את התשובה — לבדוק את שלושתם.'),
        ],
    },
    steps: [
        { id: 'plan', icon: 'research', label: tx('Made a plan', 'תכנון המחקר'), detail: '4 questions · costs, efficiency, grants, the house', result: tx('Four questions, three searches each, then the numbers.', 'ארבע שאלות, שלושה חיפושים לכל אחת, ואז המספרים.') },
        { id: 'search', icon: 'search', label: tx('Searched for field trials', 'חיפוש ניסויי שטח'), detail: 'air-to-water heat pump older homes measured efficiency', result: tx('22 results; 9 worth reading.', '22 תוצאות; 9 שווה לקרוא.') },
        { id: 'trial', icon: 'doc', label: tx('Read a field trial', 'קריאת ניסוי שטח'), detail: 'heat-pumps-older-homes-2025.pdf · 64 pages', result: tx('Efficiency measured in 340 homes: a median of 3.1 over the year.', 'יעילות שנמדדה ב-340 בתים: חציון של 3.1 לאורך השנה.') },
        { id: 'grant', icon: 'web', label: tx('Checked the grant', 'בדיקת המענק'), detail: 'homeheat-grants.example/2026', result: tx('A flat €5,000, open until March 2027.', 'סכום קבוע של 5,000 €, פתוח עד מרץ 2027.') },
        { id: 'prices', icon: 'sheet', label: tx('Read energy prices', 'קריאת מחירי האנרגיה'), detail: 'energy-prices-q3-2026.csv', result: tx('Gas €0.11 and electricity €0.27 per kWh.', 'גז 0.11 € וחשמל 0.27 € לקוט"ש.') },
        { id: 'calc', icon: 'calculate', label: tx('Calculated running costs', 'חישוב עלויות ההפעלה'), detail: '12,500 kWh ÷ efficiency × price + standing charges', result: tx('€1,650 a year for gas, €1,120 for the heat pump.', '1,650 € בשנה לגז, 1,120 € למשאבת החום.') },
        { id: 'write', icon: 'write', label: tx('Wrote the report', 'כתיבת הדוח'), detail: 'heat-pump-report.md · 1,150 words' },
    ],
    sources: [
        { id: 's1', title: tx('Heat pumps in older homes: a field trial of 340 houses', 'משאבות חום בבתים ישנים: ניסוי שטח ב-340 בתים'), site: 'mildclimate-trials.example', snippet: tx('Median seasonal efficiency 3.1; houses built before 1970 did as well as newer ones once radiators were sized right.', 'יעילות עונתית חציונית של 3.1; בתים שנבנו לפני 1970 הצליחו כמו חדשים יותר אחרי שהרדיאטורים הותאמו.') },
        { id: 's2', title: tx('Home Heat grant 2026: who qualifies', 'מענק חימום ביתי 2026: מי זכאי'), site: 'homeheat-grants.example' },
        { id: 's3', title: tx('Quarterly energy prices, Q3 2026', 'מחירי אנרגיה רבעוניים, רבעון 3 2026'), site: 'energystats.example' },
        { id: 's4', title: tx('Do you need new radiators for a heat pump?', 'צריך רדיאטורים חדשים בשביל משאבת חום?'), site: 'retrofitguide.example' },
        { id: 's5', title: tx('Outdoor units: noise and distance rules', 'יחידות חיצוניות: כללי רעש ומרחק'), site: 'councilplanning.example' },
        { id: 's6', title: tx('Loft insulation: what it costs and saves', 'בידוד עליית גג: כמה עולה וכמה חוסך'), site: 'insulate-now.example' },
    ],
    text: tx(
        `**The heat pump wins over fifteen years, by about €3,350** — but only with the grant, and it takes about nine years to get there [1][3].

- Upfront it costs about €4,600 more than a new boiler, after the €5,000 grant [2].
- It saves about €530 a year, and cuts the house's heating emissions by roughly 70 %.
- Insulating the loft first saves a further €180 a year [6].

The full report, with the table and what could change the answer, is open beside the chat.`,
        `**לאורך חמש־עשרה שנה משאבת החום מנצחת, בכ-3,350 €** — אבל רק עם המענק, ולוקח כתשע שנים להגיע לשם [1][3].

- ההתקנה עולה בערך 4,600 € יותר מדוד חדש, אחרי מענק של 5,000 € [2].
- היא חוסכת כ-530 € בשנה, ומורידה את פליטות החימום של הבית בכ-70%.
- בידוד עליית הגג קודם חוסך עוד 180 € בשנה [6].

הדוח המלא, עם הטבלה ומה יכול לשנות את התשובה, פתוח ליד הצ'אט.`,
    ),
    artifact: { id: 'heat-pump-report', kind: 'document', title: tx('Heat pump or a new gas boiler?', 'משאבת חום או דוד גז חדש?'), file: 'heat-pump-report.md', body: heatPumpReport },
    followUps: [tx('Find three installers near me', 'למצוא שלושה מתקינים באזור שלי'), tx('What if gas prices fall by a fifth?', 'ומה אם מחירי הגז יירדו בחמישית?')],
};

const landlordAnswer: Answer = {
    text: tx(
        `A version for your landlord, short and about their side of it:

> A heat pump would cost about €7,800 after the government grant, against €3,200 for a new boiler. It cuts heating bills by about €530 a year and lifts the house's energy rating by two bands, which matters for letting it from 2028. The grant closes in March.`,
        `גרסה לבעל הבית, קצרה ומהצד שלו:

> משאבת חום תעלה כ-7,800 € אחרי המענק הממשלתי, לעומת 3,200 € לדוד חדש. היא מורידה את חשבונות החימום בכ-530 € בשנה ומעלה את דירוג האנרגיה של הבית בשתי דרגות, מה שחשוב להשכרה החל מ-2028. המענק נסגר במרץ.`,
    ),
    drafts: [
        tx(
            `Even shorter, for a text message:

> Heat pump: €7,800 after grant vs €3,200 boiler, saves ~€530/yr, +2 energy bands. Grant ends March — worth a call?`,
            `עוד יותר קצר, להודעת טקסט:

> משאבת חום: 7,800 € אחרי מענק מול 3,200 € לדוד, חוסכת כ-530 € בשנה, +2 דרגות אנרגיה. המענק נגמר במרץ — שווה לדבר?`,
        ),
        tx(
            `A more formal one, for an email:

> Dear Mr Halevi, before the boiler is replaced, I would like to suggest a heat pump instead. After the €5,000 grant it would cost about €7,800, compared with €3,200 for a boiler, and would reduce running costs by roughly €530 a year. It would also raise the property's energy rating by two bands. I have attached a short report with the figures and sources.`,
            `גרסה רשמית יותר, למייל:

> מר הלוי שלום, לפני שמחליפים את הדוד, ברצוני להציע במקומו משאבת חום. אחרי מענק של 5,000 € היא תעלה כ-7,800 €, לעומת 3,200 € לדוד, ותפחית את עלויות ההפעלה בכ-530 € בשנה. היא גם תעלה את דירוג האנרגיה של הנכס בשתי דרגות. מצורף דוח קצר עם הנתונים והמקורות.`,
        ),
    ],
};

const fourDayReport = tx(
    `# What trials of a four-day week show

*Five trials, 2022–2025, 214 organisations. Prepared by Fieldnote, 19 November 2026.*

## In short

Most organisations that tried a four-day week on full pay **kept it**, and reported **steady revenue, fewer sick days and less burnout** [1][2]. But the firms chose to take part, the trials were short, and most of the measures were reported by the staff themselves [5].

## The trials

| Trial | Year | Organisations | Staff | Still on it a year later |
| --- | --- | --- | --- | --- |
| Coastline pilot | 2022 | 61 | 2,900 | 54 |
| Two Rivers trial | 2023 | 33 | 900 | 29 |
| Eastmark public sector | 2024 | 12 | 2,400 | 9 |
| Software firms study | 2024 | 70 | 3,100 | 63 |
| Clinics and care homes | 2025 | 38 | 1,700 | 22 |

## What changed

- **Revenue** stayed level or rose slightly in most firms that reported it [1].
- **Sick days** fell by about a third, and fewer people left [2].
- **Burnout scores** dropped in every trial, by 15 to 40 % [3].
- **Care work did worst**: shifts are hard to compress, and four in ten clinics went back [4].

## Caveats

The firms volunteered, so they were likely the ones it suited. No trial ran longer than a year before it was measured, and few had a comparison group [5].`,
    `# מה מראים הניסויים בשבוע עבודה של ארבעה ימים

*חמישה ניסויים, 2022–2025, 214 ארגונים. הוכן על ידי Fieldnote, 19 בנובמבר 2026.*

## בקצרה

רוב הארגונים שניסו שבוע של ארבעה ימים בשכר מלא **נשארו איתו**, ודיווחו על **הכנסות יציבות, פחות ימי מחלה ופחות שחיקה** [1][2]. אבל החברות בחרו להשתתף, הניסויים היו קצרים, ורוב המדדים דווחו על ידי העובדים עצמם [5].

## הניסויים

| ניסוי | שנה | ארגונים | עובדים | עדיין בשיטה אחרי שנה |
| --- | --- | --- | --- | --- |
| פיילוט החוף | 2022 | 61 | 2,900 | 54 |
| ניסוי שני הנהרות | 2023 | 33 | 900 | 29 |
| המגזר הציבורי באיסטמרק | 2024 | 12 | 2,400 | 9 |
| מחקר חברות התוכנה | 2024 | 70 | 3,100 | 63 |
| מרפאות ובתי אבות | 2025 | 38 | 1,700 | 22 |

## מה השתנה

- **ההכנסות** נשארו יציבות או עלו מעט ברוב החברות שדיווחו עליהן [1].
- **ימי המחלה** ירדו בכשליש, ופחות אנשים עזבו [2].
- **מדדי השחיקה** ירדו בכל הניסויים, ב-15 עד 40% [3].
- **עבודת הטיפול הצליחה הכי פחות**: קשה לדחוס משמרות, וארבע מכל עשר מרפאות חזרו לשיטה הקודמת [4].

## הסתייגויות

החברות התנדבו, כך שכנראה אלה היו החברות שהשיטה מתאימה להן. אף ניסוי לא נמשך יותר משנה לפני המדידה, ולמעטים הייתה קבוצת השוואה [5].`,
);

const fourDayAnswer: Answer = {
    thought: {
        seconds: 52,
        lines: [
            tx('Lots of opinion pieces on this; keep to trials that measured something.', 'יש המון מאמרי דעה על זה; להיצמד לניסויים שמדדו משהו.'),
            tx('Count who kept it after a year — that says more than the trial’s own survey.', 'לספור מי נשאר בשיטה אחרי שנה — זה אומר יותר מהסקר של הניסוי עצמו.'),
            tx('Be honest about self-selection; it is the biggest weakness.', 'להיות כנים לגבי הבחירה העצמית; זו החולשה הגדולה ביותר.'),
        ],
    },
    steps: [
        { id: 'plan', icon: 'research', label: tx('Made a plan', 'תכנון המחקר'), detail: 'trials only · outcomes: revenue, sickness, burnout, retention', result: tx('Opinion pieces left out; five trials to find.', 'מאמרי דעה הושארו בחוץ; חמישה ניסויים לאתר.') },
        { id: 'search', icon: 'search', label: tx('Searched for trial reports', 'חיפוש דוחות ניסויים'), detail: 'four-day week trial results full pay', result: tx('31 results; 5 trials with published data.', '31 תוצאות; 5 ניסויים עם נתונים שפורסמו.') },
        { id: 'read1', icon: 'doc', label: tx('Read the Coastline pilot', 'קריאת פיילוט החוף'), detail: 'coastline-pilot-final.pdf · 72 pages', result: tx('54 of 61 firms kept the four-day week.', '54 מתוך 61 חברות נשארו בשבוע של ארבעה ימים.') },
        { id: 'read2', icon: 'doc', label: tx('Read the care-sector trial', 'קריאת הניסוי במגזר הטיפול'), detail: 'clinics-care-homes-2025.pdf · 40 pages', result: tx('Only 22 of 38 kept it; rotas were the problem.', 'רק 22 מתוך 38 נשארו; הבעיה הייתה סידורי המשמרות.') },
        { id: 'sheet', icon: 'sheet', label: tx('Put the trials in one table', 'איחוד הניסויים בטבלה אחת'), detail: 'trials.xlsx · 5 rows × 9 columns' },
        { id: 'calc', icon: 'calculate', label: tx('Calculated who kept it', 'חישוב מי נשאר בשיטה'), detail: '(54 + 29 + 9 + 63 + 22) ÷ 214', result: tx('177 of 214 organisations, 83 %.', '177 מתוך 214 ארגונים, 83%.') },
        { id: 'critique', icon: 'web', label: tx('Read a critique', 'קריאת ביקורת'), detail: 'workresearch-review.example/four-day', result: tx('Self-selection and self-reporting are the main weaknesses.', 'בחירה עצמית ודיווח עצמי הן החולשות העיקריות.') },
        { id: 'write', icon: 'write', label: tx('Wrote the report', 'כתיבת הדוח'), detail: 'four-day-week.md · 1,400 words' },
    ],
    sources: [
        { id: 's1', title: tx('The Coastline four-day week pilot: final results', 'פיילוט ארבעת הימים של החוף: תוצאות סופיות'), site: 'coastline-pilot.example' },
        { id: 's2', title: tx('Two Rivers trial: sickness, retention and output', 'ניסוי שני הנהרות: מחלה, שימור עובדים ותפוקה'), site: 'tworivers-trial.example' },
        { id: 's3', title: tx('Burnout across five shorter-week trials', 'שחיקה בחמישה ניסויים של שבוע מקוצר'), site: 'occhealth-journal.example' },
        { id: 's4', title: tx('Why clinics struggled with four days', 'למה מרפאות התקשו בארבעה ימים'), site: 'carework-review.example' },
        { id: 's5', title: tx('Four-day week studies: what they can’t tell us', 'מחקרי ארבעת הימים: מה הם לא יכולים לומר לנו'), site: 'workresearch-review.example' },
        { id: 's6', title: tx('Software firms on a 32-hour week', 'חברות תוכנה בשבוע של 32 שעות'), site: 'devteams-quarterly.example' },
    ],
    text: tx(
        `**177 of the 214 organisations (83 %) kept the four-day week** a year after their trial ended [1][2].

- Revenue held steady; sick days fell by about a third [2].
- Burnout fell in every trial [3].
- Care work is the exception: rotas don't compress, and many clinics went back [4].

The catch: the firms volunteered, so these results say more about firms that *want* to try it than about everyone [5]. The report, with the five trials side by side, is beside the chat.`,
        `**177 מתוך 214 הארגונים (83%) נשארו בשבוע של ארבעה ימים** שנה אחרי שהניסוי שלהם הסתיים [1][2].

- ההכנסות נשארו יציבות; ימי המחלה ירדו בכשליש [2].
- השחיקה ירדה בכל הניסויים [3].
- עבודת הטיפול היא היוצא מן הכלל: אי אפשר לדחוס משמרות, ומרפאות רבות חזרו לשיטה הקודמת [4].

המלכודת: החברות התנדבו, כך שהתוצאות אומרות יותר על חברות *שרוצות* לנסות מאשר על כולן [5]. הדוח, עם חמשת הניסויים זה לצד זה, נמצא ליד הצ'אט.`,
    ),
    artifact: { id: 'four-day-report', kind: 'document', title: tx('What trials of a four-day week show', 'מה מראים הניסויים בשבוע של ארבעה ימים'), file: 'four-day-week.md', body: fourDayReport },
    followUps: [tx('Which kinds of teams did best?', 'לאילו צוותים זה הצליח הכי טוב?'), tx('Draft a proposal for a six-month trial', 'לנסח הצעה לניסוי של חצי שנה')],
};

const treesReport = tx(
    `# How much do street trees cool a city?

*Six studies across four climates. Prepared by Fieldnote, 2 November 2026.*

## In short

On a hot afternoon, the air under a full street canopy is **1 to 3 °C cooler** than on a bare street nearby, and the pavement can be **10 to 15 °C cooler** [1][2]. The effect grows with cover: below about **30 % canopy** a neighbourhood gains little [3].

## What the studies measured

| Study | City type | Measured | Cooling at mid-afternoon |
| --- | --- | --- | --- |
| Riverside transects | Mild, humid | Air, 1.5 m up | 1.8 °C |
| Plateau heat survey | Hot, dry | Air, 1.5 m up | 2.9 °C |
| Harbour city drones | Mild, coastal | Surface | 12 °C |
| Northern suburbs | Cool, wet | Air, 1.5 m up | 0.9 °C |
| Twelve-city model | Mixed | Air, block average | 0.5 °C per 10 % canopy |
| Night-time study | Hot, humid | Air at 22:00 | 0.4 °C (warmer some nights) |

## What matters most

- **Shade over pavement and walls** cools more than trees in parks [2].
- **Dry heat gains most**: trees cool by evaporating water, which works best in dry air [4].
- **Nights are different**: dense canopy can hold warm air in narrow streets after dark [6].
- **Watering**: stressed trees in a drought cool about half as much [5].

## For planners

Aim for 30 % canopy on streets people walk, plant where the sun hits paving in the afternoon, and budget for water in the first three summers.`,
    `# כמה עצי רחוב מקררים עיר?

*שישה מחקרים בארבעה אקלימים. הוכן על ידי Fieldnote, 2 בנובמבר 2026.*

## בקצרה

באחר צהריים חם, האוויר מתחת לחופה מלאה של עצי רחוב קריר ב-**1 עד 3 מעלות** מאשר ברחוב חשוף סמוך, והמדרכה יכולה להיות קרירה ב-**10 עד 15 מעלות** [1][2]. ההשפעה גדלה עם הכיסוי: מתחת לכ-**30% כיסוי** שכונה מרוויחה מעט [3].

## מה המחקרים מדדו

| מחקר | סוג העיר | מה נמדד | קירור באמצע אחר הצהריים |
| --- | --- | --- | --- |
| חתכים לאורך הנהר | מתון ולח | אוויר, בגובה 1.5 מ' | 1.8 מעלות |
| סקר החום ברמה | חם ויבש | אוויר, בגובה 1.5 מ' | 2.9 מעלות |
| רחפנים בעיר הנמל | מתון, חופי | פני השטח | 12 מעלות |
| הפרברים הצפוניים | קריר וגשום | אוויר, בגובה 1.5 מ' | 0.9 מעלות |
| מודל שתים־עשרה הערים | מעורב | אוויר, ממוצע לבלוק | 0.5 מעלות לכל 10% כיסוי |
| מחקר הלילה | חם ולח | אוויר בעשר בלילה | 0.4 מעלות (בחלק מהלילות חם יותר) |

## מה הכי חשוב

- **צל מעל מדרכות וקירות** מקרר יותר מעצים בפארקים [2].
- **חום יבש מרוויח הכי הרבה**: עצים מקררים באידוי מים, וזה עובד הכי טוב באוויר יבש [4].
- **הלילות שונים**: חופה צפופה יכולה ללכוד אוויר חם ברחובות צרים אחרי החשכה [6].
- **השקיה**: עצים במצוקת בצורת מקררים בערך חצי [5].

## למתכננים

לשאוף ל-30% כיסוי ברחובות שאנשים הולכים בהם, לשתול איפה שהשמש פוגעת בריצוף אחר הצהריים, ולתקצב מים לשלושת הקיצים הראשונים.`,
);

const treesAnswer: Answer = {
    thought: {
        seconds: 44,
        lines: [
            tx('Air and surface temperature are different measures; keep them apart or the numbers mislead.', 'טמפרטורת האוויר וטמפרטורת פני השטח הן מדדים שונים; להפריד ביניהם, אחרת המספרים מטעים.'),
            tx('Climate changes the effect a lot — note the city type for each study.', 'האקלים משנה מאוד את ההשפעה — לציין את סוג העיר לכל מחקר.'),
            tx('One study finds warmer nights; include it, it matters for narrow streets.', 'מחקר אחד מוצא לילות חמים יותר; לכלול אותו, זה חשוב לרחובות צרים.'),
        ],
    },
    steps: [
        { id: 'plan', icon: 'research', label: tx('Made a plan', 'תכנון המחקר'), detail: 'measured studies · air vs surface · by climate', result: tx('Six studies to compare, kept apart by what they measured.', 'שישה מחקרים להשוואה, מופרדים לפי מה שמדדו.') },
        { id: 'search', icon: 'search', label: tx('Searched for measurements', 'חיפוש מדידות'), detail: 'street tree canopy air temperature reduction measured', result: tx('40 results; 6 with field measurements.', '40 תוצאות; 6 עם מדידות שטח.') },
        { id: 'read1', icon: 'doc', label: tx('Read the twelve-city model', 'קריאת מודל שתים־עשרה הערים'), detail: 'canopy-twelve-cities.pdf · 28 pages', result: tx('About 0.5 °C per 10 % of canopy; little below 30 %.', 'כחצי מעלה לכל 10% כיסוי; מעט מאוד מתחת ל-30%.') },
        { id: 'data', icon: 'sheet', label: tx('Opened the drone survey’s data', 'פתיחת הנתונים של סקר הרחפנים'), detail: 'harbour-thermal-2025.csv · 18,400 points', result: tx('Shaded paving averaged 12 °C cooler at 15:00.', 'ריצוף מוצל היה קריר בממוצע ב-12 מעלות בשלוש אחר הצהריים.') },
        { id: 'night', icon: 'web', label: tx('Read the night-time study', 'קריאת מחקר הלילה'), detail: 'urbanclimate-letters.example/night-canopy', result: tx('Narrow streets under dense canopy sometimes stayed warmer.', 'רחובות צרים תחת חופה צפופה נשארו לפעמים חמים יותר.') },
        { id: 'write', icon: 'write', label: tx('Wrote the report', 'כתיבת הדוח'), detail: 'street-trees-cooling.md · 1,050 words' },
    ],
    sources: [
        { id: 's1', title: tx('Walking transects under riverside canopy', 'חתכי הליכה תחת חופת עצים לאורך הנהר'), site: 'urbanclimate-letters.example' },
        { id: 's2', title: tx('Thermal drone survey of a harbour city', 'סקר רחפנים תרמי של עיר נמל'), site: 'citysensing.example' },
        { id: 's3', title: tx('Canopy and heat in twelve cities: a model', 'כיסוי עצים וחום בשתים־עשרה ערים: מודל'), site: 'greenplanning-journal.example' },
        { id: 's4', title: tx('Why trees cool dry cities more', 'למה עצים מקררים ערים יבשות יותר'), site: 'arid-urbanism.example' },
        { id: 's5', title: tx('Street trees in drought: shade without water', 'עצי רחוב בבצורת: צל בלי מים'), site: 'arborist-notes.example' },
        { id: 's6', title: tx('After dark: canopy and night-time heat', 'אחרי החשכה: חופת עצים וחום לילי'), site: 'nightheat-study.example' },
    ],
    text: tx(
        `**A full street canopy cools the air by 1 to 3 °C on a hot afternoon, and the pavement by 10 to 15 °C** [1][2].

- Below about 30 % canopy, a neighbourhood gains little [3].
- Dry cities gain the most; trees in drought cool about half as much [4][5].
- At night, dense canopy in narrow streets can trap heat [6].

The report beside the chat keeps air and surface measurements apart, so the numbers compare fairly.`,
        `**חופת עצים מלאה ברחוב מקררת את האוויר ב-1 עד 3 מעלות באחר צהריים חם, ואת המדרכה ב-10 עד 15 מעלות** [1][2].

- מתחת לכ-30% כיסוי, שכונה מרוויחה מעט [3].
- ערים יבשות מרוויחות הכי הרבה; עצים בבצורת מקררים בערך חצי [4][5].
- בלילה, חופה צפופה ברחובות צרים יכולה ללכוד חום [6].

הדוח שליד הצ'אט מפריד בין מדידות אוויר למדידות פני שטח, כדי שההשוואה תהיה הוגנת.`,
    ),
    artifact: { id: 'trees-report', kind: 'document', title: tx('How much do street trees cool a city?', 'כמה עצי רחוב מקררים עיר?'), file: 'street-trees-cooling.md', body: treesReport },
    followUps: [tx('Which species cool best?', 'אילו מינים מקררים הכי טוב?'), tx('Map the streets in my town with least canopy', 'למפות את הרחובות בעיר שלי עם הכי מעט עצים')],
};

const coffeeReport = tx(
    `# Coffee subscriptions: what small roasters charge

*Eight roasters, prices checked 29 November 2026. Prepared by Fieldnote.*

## In short

Small roasters charge **€3.10 to €4.80 per 100 g** on subscription, a median of **€3.65** [1][2]. Most take **10 to 15 % off** the one-off price, and three in eight include shipping [3].

## The eight roasters

| Roaster | Bag | Subscription price | Per 100 g | Off the one-off price | Shipping |
| --- | --- | --- | --- | --- | --- |
| Hollow Oak | 250 g | €11.50 | €4.60 | 10 % | included |
| Second Crack | 250 g | €9.50 | €3.80 | 15 % | €3.50 |
| Little Kiln | 200 g | €9.60 | €4.80 | 10 % | included |
| Morning Field | 500 g | €15.50 | €3.10 | 15 % | €4.00 |
| Copper Pot | 250 g | €8.90 | €3.56 | 12 % | €3.00 |
| Northbound | 340 g | €12.20 | €3.59 | 10 % | €3.50 |
| Saltmarsh | 250 g | €9.25 | €3.70 | 15 % | included |
| Two Hills | 1 kg | €32.00 | €3.20 | 20 % | €5.00 |

## Patterns

- **Smaller bags cost more per gram**, by about a third [2].
- **Choice is the selling point**: six of eight let you skip or swap a delivery from the account page [4].
- **Gifting** — a prepaid three or six months — is offered by five, usually without a discount [5].

## Where you would sit

At €16 for 250 g, you'd be at €6.40 per 100 g, well above the range. €9.50 to €10 per bag would put you in the middle.`,
    `# מנויי קפה: כמה גובות קלייות קטנות

*שמונה קלייות, המחירים נבדקו ב-29 בנובמבר 2026. הוכן על ידי Fieldnote.*

## בקצרה

קלייות קטנות גובות **3.10 € עד 4.80 € ל-100 גרם** במנוי, בחציון של **3.65 €** [1][2]. רובן נותנות **10 עד 15% הנחה** על המחיר החד־פעמי, ושלוש מתוך שמונה כוללות משלוח [3].

## שמונה הקלייות

| קלייה | שקית | מחיר במנוי | ל-100 גרם | הנחה מהמחיר החד־פעמי | משלוח |
| --- | --- | --- | --- | --- | --- |
| Hollow Oak | 250 גרם | 11.50 € | 4.60 € | 10% | כלול |
| Second Crack | 250 גרם | 9.50 € | 3.80 € | 15% | 3.50 € |
| Little Kiln | 200 גרם | 9.60 € | 4.80 € | 10% | כלול |
| Morning Field | 500 גרם | 15.50 € | 3.10 € | 15% | 4.00 € |
| Copper Pot | 250 גרם | 8.90 € | 3.56 € | 12% | 3.00 € |
| Northbound | 340 גרם | 12.20 € | 3.59 € | 10% | 3.50 € |
| Saltmarsh | 250 גרם | 9.25 € | 3.70 € | 15% | כלול |
| Two Hills | 1 ק"ג | 32.00 € | 3.20 € | 20% | 5.00 € |

## דפוסים

- **שקיות קטנות יקרות יותר לגרם**, בכשליש [2].
- **הגמישות היא נקודת המכירה**: שש מתוך שמונה מאפשרות לדלג על משלוח או להחליף אותו מדף החשבון [4].
- **מתנות** — שלושה או שישה חודשים בתשלום מראש — מוצעות אצל חמש, בדרך כלל בלי הנחה [5].

## איפה אתם הייתם עומדים

ב-16 € ל-250 גרם, הייתם ב-6.40 € ל-100 גרם, הרבה מעל הטווח. 9.50 € עד 10 € לשקית ימקמו אתכם באמצע.`,
);

const coffeeAnswer: Answer = {
    thought: {
        seconds: 27,
        lines: [
            tx('Bag sizes differ, so compare per 100 g — otherwise the table lies.', 'גודלי השקיות שונים, אז להשוות ל-100 גרם — אחרת הטבלה משקרת.'),
            tx('They gave a price in mind, €16 for 250 g; place it against the range at the end.', 'הם נתנו מחיר שהם חושבים עליו, 16 € ל-250 גרם; למקם אותו מול הטווח בסוף.'),
        ],
    },
    steps: [
        { id: 'plan', icon: 'research', label: tx('Made a plan', 'תכנון המחקר'), detail: '8 small roasters · subscription pages · price per 100 g', result: tx('Eight roasters of a similar size, all selling online.', 'שמונה קלייות בגודל דומה, כולן מוכרות ברשת.') },
        { id: 'search', icon: 'search', label: tx('Searched for roasters', 'חיפוש קלייות'), detail: 'small batch coffee roaster subscription', result: tx('26 roasters found; 8 with public subscription prices.', 'נמצאו 26 קלייות; ל-8 מחירי מנוי פומביים.') },
        { id: 'pages', icon: 'web', label: tx('Read eight subscription pages', 'קריאת שמונה דפי מנוי'), detail: 'hollowoak.example/subscribe … twohills.example/plans', result: tx('Bag sizes from 200 g to 1 kg; delivery every one to four weeks.', 'שקיות מ-200 גרם עד קילו; משלוח כל שבוע עד ארבעה שבועות.') },
        { id: 'sheet', icon: 'sheet', label: tx('Built the price table', 'בניית טבלת המחירים'), detail: 'roasters.xlsx · 8 rows', result: tx('Prices, sizes, discounts and shipping in one sheet.', 'מחירים, גדלים, הנחות ומשלוח בגיליון אחד.') },
        { id: 'calc', icon: 'calculate', label: tx('Calculated price per 100 g', 'חישוב מחיר ל-100 גרם'), detail: 'price ÷ grams × 100 · median of 8', result: tx('€3.10 to €4.80; median €3.65.', '3.10 € עד 4.80 €; חציון 3.65 €.') },
        { id: 'write', icon: 'write', label: tx('Wrote the report', 'כתיבת הדוח'), detail: 'coffee-subscriptions.md · 820 words' },
    ],
    sources: [
        { id: 's1', title: tx('Hollow Oak — subscribe', 'Hollow Oak — מנוי'), site: 'hollowoak.example' },
        { id: 's2', title: tx('Morning Field — coffee plans', 'Morning Field — תוכניות קפה'), site: 'morningfield.example' },
        { id: 's3', title: tx('Saltmarsh Coffee — how delivery works', 'Saltmarsh Coffee — איך עובד המשלוח'), site: 'saltmarsh-coffee.example' },
        { id: 's4', title: tx('What subscribers want from small roasters', 'מה מנויים רוצים מקלייות קטנות'), site: 'roastersguild.example' },
        { id: 's5', title: tx('Coffee gifts by the month, compared', 'מתנות קפה חודשיות, בהשוואה'), site: 'beanletter.example' },
        { id: 's6', title: tx('Two Hills — wholesale and home plans', 'Two Hills — תוכניות סיטונאות ובית'), site: 'twohills.example' },
        { id: 's7', title: tx('Second Crack — the coffee club', 'Second Crack — מועדון הקפה'), site: 'secondcrack.example' },
    ],
    text: tx(
        `**Small roasters charge €3.10 to €4.80 per 100 g on subscription, with a median of €3.65** [1][2].

- Most take 10 to 15 % off the one-off price; three of eight include shipping [3].
- Skipping or swapping a delivery is the feature everyone offers [4].
- At **€16 for 250 g you'd be at €6.40 per 100 g**, well above the range — €9.50 to €10 a bag would put you in the middle.

The table of all eight, and the patterns behind it, are in the report beside the chat.`,
        `**קלייות קטנות גובות 3.10 € עד 4.80 € ל-100 גרם במנוי, בחציון של 3.65 €** [1][2].

- רובן נותנות 10 עד 15% הנחה על המחיר החד־פעמי; שלוש מתוך שמונה כוללות משלוח [3].
- דילוג על משלוח או החלפה שלו — זו התכונה שכולן מציעות [4].
- **ב-16 € ל-250 גרם הייתם ב-6.40 € ל-100 גרם**, הרבה מעל הטווח — 9.50 € עד 10 € לשקית ימקמו אתכם באמצע.

הטבלה של כל השמונה, והדפוסים שמאחוריה, נמצאים בדוח שליד הצ'אט.`,
    ),
    artifact: { id: 'coffee-report', kind: 'document', title: tx('Coffee subscriptions: what small roasters charge', 'מנויי קפה: כמה גובות קלייות קטנות'), file: 'coffee-subscriptions.md', body: coffeeReport },
    followUps: [tx('Add the roasters that only sell in shops', 'להוסיף את הקלייות שמוכרות רק בחנויות'), tx('What do they charge for decaf?', 'כמה הן גובות על נטול קפאין?')],
};

const cargoAnswer: Answer = {
    thought: {
        seconds: 6,
        lines: [
            tx('“Best cargo bike” is too wide; the answer depends on the children’s ages, the hills and where it is kept.', '"אופני המשא הכי טובים" זה רחב מדי; התשובה תלויה בגיל הילדים, בעליות ובמקום שבו האופניים יישמרו.'),
            tx('Ask before spending twenty minutes on the wrong comparison.', 'לשאול לפני שמשקיעים עשרים דקות בהשוואה הלא נכונה.'),
        ],
    },
    text: tx(
        `Before I start, three questions so the report fits your family:

1. **How old are the two children**, and will they both ride at once?
2. **How hilly is the daily route**, and roughly how far?
3. **Where will the bike live** — a garage, a hallway, the street?

Answer what you can; I'll assume a flat ten-kilometre route and street parking for anything you skip. Then it takes about fifteen minutes.`,
        `לפני שאני מתחיל, שלוש שאלות כדי שהדוח יתאים למשפחה שלכם:

1. **בני כמה שני הילדים**, והאם שניהם ייסעו יחד?
2. **כמה עליות יש בדרך היומית**, ובערך באיזה מרחק?
3. **איפה האופניים יחנו** — במחסן, במסדרון, ברחוב?

ענו על מה שאפשר; למה שתדלגו עליו אניח מסלול שטוח של עשרה קילומטרים וחנייה ברחוב. אחר כך זה לוקח כרבע שעה.`,
    ),
    followUps: [tx('Four and seven, both at once, hilly, a hallway', 'ארבע ושבע, שניהם יחד, עליות, במסדרון'), tx('Skip the questions and start', 'לדלג על השאלות ולהתחיל')],
};

const cargoAnswer2: Answer = {
    steps: [
        { id: 'plan', icon: 'research', label: tx('Made a plan', 'תכנון המחקר'), detail: 'two children · hills · indoor storage · electric assist', result: tx('Long-tails first: they fit a hallway better than box bikes.', 'קודם אופני זנב ארוך: הם נכנסים למסדרון טוב יותר מאופני ארגז.') },
        { id: 'search', icon: 'search', label: tx('Searching for reviews', 'חיפוש סקירות'), detail: 'electric long-tail cargo bike two children hills review', result: tx('9 sources so far.', 'עד כה 9 מקורות.') },
        { id: 'read', icon: 'doc', label: tx('Reading a long-term test', 'קריאת מבחן ארוך טווח'), detail: 'family-cargo-test-2026.pdf' },
    ],
    text: tx(
        `Thanks — that narrows it a lot. With two children riding together, hills and a hallway, I'm looking at **electric long-tails** first; box bikes rarely fit through a front door.

I'm on step 3 of 7. You can close this — the task keeps running, and the report will be in your task centre when it's done.`,
        `תודה — זה מצמצם הרבה. עם שני ילדים שנוסעים יחד, עליות ומסדרון, אני בודק קודם **אופני זנב ארוך חשמליים**; אופני ארגז כמעט אף פעם לא עוברים בדלת הכניסה.

אני בשלב 3 מתוך 7. אפשר לסגור — המשימה ממשיכה לרוץ, והדוח יחכה במרכז המשימות כשיהיה מוכן.`,
    ),
};

const factCheckAnswer: Answer = {
    thought: {
        seconds: 14,
        lines: [
            tx('A single round number like 30 % usually comes from one study — find where it started.', 'מספר עגול כמו 30% מגיע בדרך כלל ממחקר אחד — למצוא מאיפה הוא התחיל.'),
            tx('Then see whether measured houses agree.', 'ואז לבדוק אם בתים שנמדדו בפועל מסכימים.'),
        ],
    },
    steps: [
        { id: 'trace', icon: 'search', label: tx('Traced the figure', 'מעקב אחרי הנתון'), detail: '"trees cut cooling bills by 30%"', result: tx('Quoted by 14 articles; all lead back to one 1998 model.', 'צוטט ב-14 כתבות; כולן מובילות למודל אחד מ-1998.') },
        { id: 'original', icon: 'doc', label: tx('Read the original', 'קריאת המקור'), detail: 'shade-energy-model-1998.pdf · 12 pages', result: tx('A computer model of one house with three trees on its west side.', 'מודל ממוחשב של בית אחד עם שלושה עצים בצד המערבי שלו.') },
        { id: 'measured', icon: 'search', label: tx('Looked for measured homes', 'חיפוש בתים שנמדדו'), detail: 'tree shade household cooling energy measured meters', result: tx('Two studies with real meter readings.', 'שני מחקרים עם קריאות מונים אמיתיות.') },
        { id: 'read', icon: 'doc', label: tx('Read the meter studies', 'קריאת מחקרי המונים'), detail: '460 + 1,200 households', result: tx('Savings of 5 to 12 % in summer.', 'חיסכון של 5 עד 12% בקיץ.') },
        { id: 'calc', icon: 'calculate', label: tx('Compared the two', 'השוואה בין השניים'), detail: '30 % (model) vs 5–12 % (measured)', result: tx('The figure is the best case, not the typical one.', 'הנתון הוא המקרה הטוב ביותר, לא המקרה הטיפוסי.') },
    ],
    sources: [
        { id: 's1', title: tx('Shade trees and household energy: a model', 'עצי צל ואנרגיה ביתית: מודל'), site: 'energyarchive.example' },
        { id: 's2', title: tx('Tree shade and summer bills in 460 homes', 'צל עצים וחשבונות קיץ ב-460 בתים'), site: 'buildingsresearch.example' },
        { id: 's3', title: tx('Metered savings from street trees', 'חיסכון שנמדד במונים בזכות עצי רחוב'), site: 'urbanforest-review.example' },
        { id: 's4', title: tx('“Trees cut bills by 30 %”: how a number spreads', '"עצים מורידים חשבונות ב-30%": איך מספר מתפשט'), site: 'numbercheck.example' },
        { id: 's5', title: tx('Plant a tree, save on cooling', 'שתלו עץ, חסכו בקירור'), site: 'homeandgarden-daily.example' },
    ],
    text: tx(
        `**Partly.** The 30 % comes from a 1998 computer model of a single house with three trees shading its west wall [1] — a best case. It has been repeated by many articles since, including the one you read [4][5].

Homes that were actually metered saved **5 to 12 %** on summer cooling [2][3]. Still worth it, but a third of what the headline says.`,
        `**חלקית.** ה-30% מגיעים ממודל ממוחשב מ-1998 של בית אחד עם שלושה עצים שמצלים על הקיר המערבי שלו [1] — המקרה הטוב ביותר. מאז הוא חזר בהרבה כתבות, כולל זו שקראתם [4][5].

בבתים שנמדדו בפועל במונים החיסכון בקירור בקיץ היה **5 עד 12%** [2][3]. עדיין שווה, אבל שליש ממה שהכותרת אומרת.`,
    ),
    followUps: [tx('Write a two-line correction I can send the editor', 'לנסח תיקון של שתי שורות לשלוח לעורך')],
};

const fallback: Answer = {
    thought: { seconds: 1, lines: [tx('This is a template: there is no web to search and no model to read the brief.', 'זו תבנית: אין רשת לחפש בה ואין מודל שיקרא את התדריך.')] },
    text: tx(
        `I can't take this task on — Fieldnote is a template, so your brief doesn't reach a real agent. In the real app, I'd ask a scope question or two, make a plan, and you'd watch the searches, reads and calculations pile up here before a cited report opened beside the chat.

Pick one of the tasks on a new chat to see a finished one.`,
        `אני לא יכול לקחת את המשימה הזו — Fieldnote היא תבנית, כך שהתדריך שלכם לא מגיע לסוכן אמיתי. באפליקציה האמיתית הייתי שואל שאלה או שתיים על ההיקף, מכין תוכנית, והייתם רואים כאן את החיפושים, הקריאות והחישובים מצטברים לפני שדוח עם מקורות היה נפתח ליד הצ'אט.

בחרו אחת מהמשימות בצ'אט חדש כדי לראות אחת שהושלמה.`,
    ),
};

export const fieldnote: ChatApp = {
    id: 'fieldnote',
    name: 'Fieldnote',
    kind: tx('A research agent: a plan, every step in sight, a cited report', 'סוכן מחקר: תוכנית, כל צעד גלוי, ודוח עם מקורות'),
    follows: ['ChatGPT deep research', 'Gemini deep research', 'Perplexity', 'Kimi'],
    look: {
        scheme: 'auto',
        type: 'sans',
        slot: 6,
        corners: 'soft',
        nav: 'list',
        navTone: 'plain',
        turns: 'rows',
        composer: 'box',
        empty: 'cards',
        send: 'primary',
        backdrop: 'dots',
        density: 'compact',
        avatar: true,
    },
    assistant: 'Fieldnote',
    greeting: tx('What should I look into?', 'מה לחקור בשבילכם?'),
    subline: tx('Give me a question and its scope. I’ll make a plan, read widely and come back with a cited report.', 'תנו לי שאלה ואת ההיקף שלה. אכין תוכנית, אקרא הרבה ואחזור עם דוח עם מקורות.'),
    placeholder: tx('Describe the task: the question, what’s in scope, what to leave out…', 'תארו את המשימה: השאלה, מה בהיקף, ומה להשאיר בחוץ…'),
    disclaimer: tx('Fieldnote reads widely but can misread. Check a source before you rely on its figure.', 'Fieldnote קורא הרבה אבל יכול לטעות בקריאה. בדקו את המקור לפני שאתם סומכים על נתון.'),
    models: [
        { id: 'standard', name: 'Fieldnote Standard', note: tx('A full report in fifteen to thirty minutes', 'דוח מלא בתוך רבע שעה עד חצי שעה') },
        { id: 'deep', name: 'Fieldnote Deep', note: tx('Reads hundreds of sources; can take an hour', 'קורא מאות מקורות; יכול לקחת שעה'), badge: tx('Team', 'Team') },
        { id: 'quick', name: 'Fieldnote Quick', note: tx('A short sourced brief in a few minutes', 'תקציר קצר עם מקורות בתוך כמה דקות') },
        { id: 'analyst', name: 'Fieldnote Analyst', note: tx('For data: spreadsheets, prices, calculations', 'לנתונים: גיליונות, מחירים, חישובים'), badge: tx('Beta', 'בטא') },
    ],
    modes: [
        { id: 'research', icon: 'research', label: tx('Deep research', 'מחקר מעמיק') },
        { id: 'search', icon: 'search', label: tx('Quick search', 'חיפוש מהיר') },
    ],
    suggestions: [
        { id: 'heat', icon: 'home', label: tx('Heat pump or a new boiler?', 'משאבת חום או דוד חדש?'), prompt: tx('Compare a heat pump with a new gas boiler for a 1960s semi-detached house, over fifteen years.', 'השוו משאבת חום לדוד גז חדש בבית דו־משפחתי משנות השישים, לאורך חמש־עשרה שנה.'), answer: heatPumpAnswer },
        { id: 'four-day', icon: 'work', label: tx('Do four-day weeks work?', 'שבוע של ארבעה ימים עובד?'), prompt: tx('What do trials of a four-day work week actually show?', 'מה בעצם מראים הניסויים בשבוע עבודה של ארבעה ימים?'), answer: fourDayAnswer },
        { id: 'trees', icon: 'science', label: tx('How much do street trees cool?', 'כמה עצי רחוב מקררים?'), prompt: tx('How much do street trees cool a city in summer? Measured studies only.', 'כמה עצי רחוב מקררים עיר בקיץ? רק מחקרים עם מדידות.'), answer: treesAnswer },
        { id: 'coffee', icon: 'sheet', label: tx('Price a coffee subscription', 'לתמחר מנוי קפה'), prompt: tx('What do small roasters charge for coffee subscriptions? I’m thinking of €16 for 250 g.', 'כמה קלייות קטנות גובות על מנויי קפה? אני חושב על 16 € ל-250 גרם.'), answer: coffeeAnswer },
    ],
    conversations: [
        {
            id: 'heat-pump',
            title: tx('Heat pump or a new boiler', 'משאבת חום או דוד חדש'),
            when: 'today',
            pinned: true,
            project: 'heat-pump',
            turns: [
                {
                    role: 'user',
                    id: 'heat-u1',
                    text: tx('Compare a heat pump with a new gas boiler for our house over fifteen years. The energy certificate is attached.', 'השוו משאבת חום לדוד גז חדש בבית שלנו לאורך חמש־עשרה שנה. תעודת האנרגיה מצורפת.'),
                    files: [{ name: 'energy-certificate.pdf', kind: 'pdf', size: '1.2 MB' }],
                },
                { role: 'assistant', id: 'heat-a1', answer: heatPumpAnswer, model: 'standard' },
                { role: 'user', id: 'heat-u2', text: tx('Shorten the summary into something I can send our landlord.', 'קצרו את הסיכום למשהו שאפשר לשלוח לבעל הבית.') },
                { role: 'assistant', id: 'heat-a2', answer: landlordAnswer, model: 'quick' },
            ],
        },
        {
            id: 'coffee',
            title: tx('Coffee subscription prices', 'מחירי מנויי קפה'),
            when: 'today',
            project: 'coffee-pricing',
            turns: [
                { role: 'user', id: 'coffee-u1', text: tx('What do small roasters charge for coffee subscriptions? I’m thinking of €16 for 250 g.', 'כמה קלייות קטנות גובות על מנויי קפה? אני חושב על 16 € ל-250 גרם.') },
                { role: 'assistant', id: 'coffee-a1', answer: coffeeAnswer, model: 'analyst' },
            ],
        },
        {
            id: 'cargo-bikes',
            title: tx('A cargo bike for the family', 'אופני משא למשפחה'),
            when: 'yesterday',
            project: 'cargo-bikes',
            turns: [
                { role: 'user', id: 'cargo-u1', text: tx('Find the best electric cargo bike for a family with two kids.', 'מצאו את אופני המשא החשמליים הכי טובים למשפחה עם שני ילדים.') },
                { role: 'assistant', id: 'cargo-a1', answer: cargoAnswer, model: 'standard' },
                { role: 'user', id: 'cargo-u2', text: tx('Four and seven, both at once. It’s hilly, about six kilometres, and it would live in the hallway.', 'ארבע ושבע, שניהם יחד. יש עליות, בערך שישה קילומטרים, והאופניים יעמדו במסדרון.') },
                { role: 'assistant', id: 'cargo-a2', answer: cargoAnswer2, model: 'standard' },
            ],
        },
        {
            id: 'four-day',
            title: tx('Four-day week trials', 'ניסויים בשבוע של ארבעה ימים'),
            when: 'week',
            project: 'four-day-week',
            turns: [
                { role: 'user', id: 'four-u1', text: tx('What do trials of a four-day work week actually show? Leave out opinion pieces.', 'מה בעצם מראים הניסויים בשבוע עבודה של ארבעה ימים? בלי מאמרי דעה.') },
                { role: 'assistant', id: 'four-a1', answer: fourDayAnswer, model: 'deep' },
            ],
        },
        {
            id: 'fact-check',
            title: tx('Do trees cut cooling bills by 30 %?', 'עצים מורידים את חשבון הקירור ב-30%?'),
            when: 'week',
            turns: [
                { role: 'user', id: 'fact-u1', text: tx('An article says planting trees cuts cooling bills by 30 %. Is that right?', 'בכתבה כתוב ששתילת עצים מורידה את חשבונות הקירור ב-30%. זה נכון?') },
                { role: 'assistant', id: 'fact-a1', answer: factCheckAnswer, model: 'quick' },
            ],
        },
        {
            id: 'street-trees',
            title: tx('How much street trees cool', 'כמה עצי רחוב מקררים'),
            when: 'month',
            project: 'tree-canopy',
            turns: [
                { role: 'user', id: 'trees-u1', text: tx('How much do street trees cool a city in summer? Measured studies only, please.', 'כמה עצי רחוב מקררים עיר בקיץ? רק מחקרים עם מדידות, בבקשה.') },
                { role: 'assistant', id: 'trees-a1', answer: treesAnswer, model: 'deep' },
            ],
        },
    ],
    replies: [
        { keywords: ['heat pump', 'boiler', 'heating', 'משאבת חום', 'דוד', 'חימום'], answer: heatPumpAnswer },
        { keywords: ['four-day', '4-day', 'work week', 'ארבעה ימים', 'שבוע עבודה'], answer: fourDayAnswer },
        { keywords: ['tree', 'canopy', 'heat island', 'עצים', 'עץ', 'אי חום'], answer: treesAnswer },
        { keywords: ['coffee', 'subscription', 'pricing', 'קפה', 'מנוי', 'תמחור'], answer: coffeeAnswer },
        { keywords: ['bike', 'cargo', 'אופניים', 'אופני משא'], answer: cargoAnswer },
        { keywords: ['fact', 'check', 'true', 'is it right', 'עובדה', 'לבדוק', 'נכון'], answer: factCheckAnswer },
    ],
    fallback,
    user: { name: 'Rotem Avrahami', plan: tx('Team plan', 'תוכנית Team') },
    screens: [
        { id: '', kind: 'chat', nav: tx('New task', 'משימה חדשה'), icon: 'add' },
        {
            id: 'tasks',
            kind: 'library',
            nav: tx('Tasks', 'משימות'),
            icon: 'research',
            title: tx('Task centre', 'מרכז המשימות'),
            intro: tx('Every research task, waiting, at work or finished. Close the window whenever you like: tasks keep running, and each finished one keeps its report and sources.', 'כל משימות המחקר, ממתינות, בעבודה או גמורות. אפשר לסגור את החלון מתי שרוצים: המשימות ממשיכות לרוץ, וכל משימה שהסתיימה שומרת את הדוח והמקורות שלה.'),
            action: tx('New task', 'משימה חדשה'),
            newItem: tx('Night-train routes across Europe', 'קווי רכבת לילה ברחבי אירופה'),
            filters: [
                { id: 'queued', label: tx('Queued', 'בתור') },
                { id: 'running', label: tx('Running', 'רצות') },
                { id: 'done', label: tx('Done', 'הושלמו') },
            ],
            items: [
                { id: 'heat-pump', icon: 'home', filter: 'done', title: tx('Heat pump or a new boiler', 'משאבת חום או דוד חדש'), text: tx('Fifteen-year costs for a 1960s house, with the grant and the radiators.', 'עלויות לחמש־עשרה שנה לבית משנות השישים, כולל המענק והרדיאטורים.'), meta: tx('Done · 18 min · 41 sources', 'הושלמה · 18 דק׳ · 41 מקורות') },
                { id: 'coffee-pricing', icon: 'sheet', filter: 'done', title: tx('Coffee subscription prices', 'מחירי מנויי קפה'), text: tx('Eight small roasters, priced per 100 g.', 'שמונה קלייות קטנות, מתומחרות ל-100 גרם.'), meta: tx('Done · 12 min · 27 sources', 'הושלמה · 12 דק׳ · 27 מקורות') },
                { id: 'cargo-bikes', icon: 'explore', filter: 'running', title: tx('A cargo bike for the family', 'אופני משא למשפחה'), text: tx('Electric long-tails for two children, hills and a hallway.', 'אופני זנב ארוך חשמליים לשני ילדים, עליות ומסדרון.'), meta: tx('Running · step 3 of 7 · 9 sources so far', 'רצה · שלב 3 מתוך 7 · 9 מקורות עד כה') },
                { id: 'four-day-week', icon: 'work', filter: 'done', title: tx('Four-day week trials', 'ניסויים בשבוע של ארבעה ימים'), text: tx('Five trials, 214 organisations: who kept it, and why.', 'חמישה ניסויים, 214 ארגונים: מי נשאר בשיטה, ולמה.'), meta: tx('Done · 26 min · 58 sources', 'הושלמה · 26 דק׳ · 58 מקורות') },
                { id: 'tree-canopy', icon: 'science', filter: 'done', title: tx('How much street trees cool', 'כמה עצי רחוב מקררים'), text: tx('Six measured studies, air and surface kept apart.', 'שישה מחקרים עם מדידות, אוויר ופני שטח בנפרד.'), meta: tx('Done · 21 min · 36 sources', 'הושלמה · 21 דק׳ · 36 מקורות') },
                { id: 'school-meals', icon: 'food', filter: 'queued', title: tx('Free school meals and attendance', 'ארוחות חינם בבתי ספר ונוכחות'), text: tx('Does a free lunch change how often children come to school?', 'האם ארוחת צהריים חינם משנה את תדירות ההגעה של ילדים לבית הספר?'), meta: tx('Queued · starts after the current task', 'בתור · תתחיל אחרי המשימה הנוכחית') },
                { id: 'ev-chargers', icon: 'bolt', filter: 'queued', title: tx('Chargers for a block of flats', 'עמדות טעינה לבניין מגורים'), text: tx('Costs, rules and who pays, for twenty parking spaces.', 'עלויות, כללים ומי משלם, לעשרים מקומות חנייה.'), meta: tx('Queued · scheduled for 06:00', 'בתור · מתוזמנת ל-06:00') },
            ],
        },
        {
            id: 'sources',
            kind: 'library',
            nav: tx('Sources', 'מקורות'),
            icon: 'book',
            title: tx('Saved sources', 'מקורות שמורים'),
            intro: tx('Papers, articles and data you kept from finished tasks. Fieldnote reads these first whenever a new task touches the same ground.', 'מאמרים, כתבות ונתונים ששמרתם ממשימות שהסתיימו. Fieldnote קורא אותם ראשונים בכל פעם שמשימה חדשה נוגעת באותו נושא.'),
            action: tx('Add a source', 'הוספת מקור'),
            newItem: tx('A link or a PDF', 'קישור או PDF'),
            filters: [
                { id: 'papers', label: tx('Papers', 'מאמרים') },
                { id: 'news', label: tx('News', 'חדשות') },
                { id: 'data', label: tx('Data', 'נתונים') },
            ],
            items: [
                { id: 'trial-340', icon: 'doc', filter: 'papers', title: tx('Heat pumps in older homes: a field trial of 340 houses', 'משאבות חום בבתים ישנים: ניסוי שטח ב-340 בתים'), text: tx('mildclimate-trials.example · 64 pages', 'mildclimate-trials.example · 64 עמודים'), meta: tx('Cited in 2 tasks · saved today', 'צוטט ב-2 משימות · נשמר היום') },
                { id: 'coastline', icon: 'doc', filter: 'papers', title: tx('The Coastline four-day week pilot: final results', 'פיילוט ארבעת הימים של החוף: תוצאות סופיות'), text: tx('coastline-pilot.example · 72 pages', 'coastline-pilot.example · 72 עמודים'), meta: tx('Cited in 1 task · saved last week', 'צוטט במשימה אחת · נשמר בשבוע שעבר') },
                { id: 'twelve-cities', icon: 'science', filter: 'papers', title: tx('Canopy and heat in twelve cities: a model', 'כיסוי עצים וחום בשתים־עשרה ערים: מודל'), text: tx('greenplanning-journal.example · 28 pages', 'greenplanning-journal.example · 28 עמודים'), meta: tx('Cited in 2 tasks · saved this month', 'צוטט ב-2 משימות · נשמר החודש') },
                { id: 'number-spreads', icon: 'web', filter: 'news', title: tx('“Trees cut bills by 30 %”: how a number spreads', '"עצים מורידים חשבונות ב-30%": איך מספר מתפשט'), text: tx('numbercheck.example', 'numbercheck.example'), meta: tx('Cited in 1 task · saved last week', 'צוטט במשימה אחת · נשמר בשבוע שעבר') },
                { id: 'clinics', icon: 'web', filter: 'news', title: tx('Why clinics struggled with four days', 'למה מרפאות התקשו בארבעה ימים'), text: tx('carework-review.example', 'carework-review.example'), meta: tx('Cited in 1 task · saved last week', 'צוטט במשימה אחת · נשמר בשבוע שעבר') },
                { id: 'energy-prices', icon: 'sheet', filter: 'data', title: tx('Quarterly energy prices, Q3 2026', 'מחירי אנרגיה רבעוניים, רבעון 3 2026'), text: tx('energy-prices-q3-2026.csv · 1,240 rows', 'energy-prices-q3-2026.csv · 1,240 שורות'), meta: tx('Used in 1 task · saved today', 'שימש במשימה אחת · נשמר היום') },
                { id: 'harbour-thermal', icon: 'database', filter: 'data', title: tx('Harbour city thermal survey', 'סקר תרמי של עיר הנמל'), text: tx('harbour-thermal-2025.csv · 18,400 points', 'harbour-thermal-2025.csv · 18,400 נקודות'), meta: tx('Used in 1 task · saved this month', 'שימש במשימה אחת · נשמר החודש') },
            ],
        },
        {
            id: 'settings',
            kind: 'settings',
            nav: tx('Settings', 'הגדרות'),
            icon: 'settings',
            title: tx('Settings', 'הגדרות'),
            tabs: [
                {
                    id: 'research',
                    label: tx('Research', 'מחקר'),
                    groups: [
                        {
                            id: 'how',
                            title: tx('How tasks run', 'איך משימות רצות'),
                            settings: [
                                { kind: 'select', id: 'depth', label: tx('Default depth', 'עומק ברירת מחדל'), help: tx('Deeper tasks read more and take longer.', 'משימות מעמיקות יותר קוראות יותר ולוקחות יותר זמן.'), options: [{ id: 'quick', label: tx('Quick — a few minutes', 'מהיר — כמה דקות') }, { id: 'standard', label: tx('Standard — about twenty minutes', 'רגיל — כעשרים דקות') }, { id: 'deep', label: tx('Deep — up to an hour', 'מעמיק — עד שעה') }], value: 'standard' },
                                { kind: 'switch', id: 'scope', label: tx('Ask scope questions before starting', 'לשאול שאלות היקף לפני שמתחילים'), on: true },
                                { kind: 'switch', id: 'plan', label: tx('Show me the plan before running it', 'להציג לי את התוכנית לפני ההרצה'), on: false },
                                { kind: 'switch', id: 'steps', label: tx('Show every step as it happens', 'להציג כל צעד בזמן אמת'), on: true },
                            ],
                        },
                        {
                            id: 'sources',
                            title: tx('Sources', 'מקורות'),
                            settings: [
                                { kind: 'switch', id: 'peer', label: tx('Prefer peer-reviewed sources', 'להעדיף מקורות שעברו ביקורת עמיתים'), on: true },
                                { kind: 'switch', id: 'saved-first', label: tx('Read my saved sources first', 'לקרוא קודם את המקורות השמורים שלי'), on: true },
                                { kind: 'text', id: 'avoid', label: tx('Sites to leave out', 'אתרים להשאיר בחוץ'), help: tx('One per line.', 'אחד בכל שורה.'), value: tx('contentfarm.example\nclickbait-daily.example', 'contentfarm.example\nclickbait-daily.example'), multiline: true },
                            ],
                        },
                        {
                            id: 'notify',
                            title: tx('When a task ends', 'כשמשימה מסתיימת'),
                            settings: [{ kind: 'switch', id: 'email', label: tx('Email me the report', 'לשלוח לי את הדוח במייל'), on: true }],
                        },
                    ],
                },
                {
                    id: 'data',
                    label: tx('Data', 'נתונים'),
                    groups: [
                        {
                            id: 'controls',
                            title: tx('Data controls', 'שליטה בנתונים'),
                            settings: [
                                { kind: 'switch', id: 'copies', label: tx('Keep copies of the pages a task read', 'לשמור עותקים של הדפים שמשימה קראה'), help: tx('For ninety days, so a report’s sources still open if a page changes.', 'לתשעים יום, כדי שהמקורות של דוח ייפתחו גם אם דף משתנה.'), on: true },
                                { kind: 'switch', id: 'training', label: tx('Improve Fieldnote with my tasks', 'לשפר את Fieldnote בעזרת המשימות שלי'), on: false },
                                { kind: 'archived', id: 'archived', label: tx('Archived tasks', 'משימות בארכיון') },
                            ],
                        },
                        {
                            id: 'danger',
                            title: tx('Delete', 'מחיקה'),
                            settings: [{ kind: 'danger', id: 'delete-all', label: tx('Delete every task and report', 'מחיקת כל המשימות והדוחות'), help: tx('Tasks, reports and saved sources all go. Queued tasks are cancelled. This cannot be undone.', 'משימות, דוחות ומקורות שמורים — הכול נמחק. משימות בתור מבוטלות. אי אפשר לבטל.'), action: tx('Delete everything', 'למחוק הכול') }],
                        },
                    ],
                },
            ],
        },
    ],
};
