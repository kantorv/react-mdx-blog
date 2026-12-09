import type { Answer, ChatApp } from '../chatTypes';
import { tx } from './text';

/*
  Quarry — an answer engine, after Perplexity (the question as a heading
  over a serif answer, a Search | Research switch in the composer, the
  numbered sources under every answer, "Related" follow-ups, a
  news-magazine Discover page, saved collections, a shared thread) and
  You.com (search, read and answer as visible steps, source rows with a
  snippet). Every answer here says where it came from.
*/

const heatPumpAnswer: Answer = {
    thought: {
        seconds: 7,
        lines: [
            tx('An old flat in a cold place: they want a straight yes or no first, then what to check before buying.', 'דירה ישנה במקום קר: קודם כל רוצים כן או לא, ואחר כך מה לבדוק לפני שקונים.'),
            tx('The sources agree on the shape of the curve; the field test gives the real numbers at −15 °C and below.', 'המקורות מסכימים על צורת העקומה; מבחן השטח נותן את המספרים האמיתיים ב־‎−15 °C ומטה.'),
            tx('A small table of efficiency by temperature says it faster than a paragraph.', 'טבלה קטנה של יעילות לפי טמפרטורה אומרת את זה מהר יותר מפסקה.'),
        ],
    },
    steps: [
        { id: 'search-1', icon: 'search', label: tx('Searched', 'חיפוש'), detail: 'air source heat pump performance below -15 C', result: tx('22 results; 9 kept.', '22 תוצאות; 9 נשמרו.') },
        { id: 'search-2', icon: 'search', label: tx('Searched', 'חיפוש'), detail: 'heat pump defrost cycle cold damp climate', result: tx('14 results; 4 kept.', '14 תוצאות; 4 נשמרו.') },
        { id: 'read', icon: 'web', label: tx('Read 5 pages', 'נקראו 5 דפים'), detail: 'coldclimateheat.example · homeenergylab.example · +3', result: tx('Two field tests with measured efficiency; three buyer guides.', 'שני מבחני שטח עם יעילות מדודה; שלושה מדריכי קנייה.') },
    ],
    sources: [
        { id: 'q1', title: tx('How heat pumps work when it is freezing outside', 'איך משאבות חום עובדות כשבחוץ קופא'), site: 'homeenergylab.example', snippet: tx('Output falls as the outdoor air gets colder, but a well-chosen unit keeps up with a house’s heat loss far below zero.', 'התפוקה יורדת ככל שהאוויר בחוץ מתקרר, אבל יחידה שנבחרה נכון עומדת בקצב איבוד החום של הבית גם הרבה מתחת לאפס.') },
        { id: 'q2', title: tx('A winter of measurements: 40 homes, one cold valley', 'חורף של מדידות: 40 בתים, עמק קר אחד'), site: 'coldclimateheat.example', snippet: tx('Median seasonal efficiency of 2.6, with daily lows of −22 °C.', 'יעילות עונתית חציונית של 2.6, עם מינימום יומי של ‎−22 °C.') },
        { id: 'q3', title: tx('What “cold-climate” on the label really means', 'מה באמת אומר "לאקלים קר" על התווית'), site: 'efficiencyratings.example', snippet: tx('Rated units must deliver most of their output at −15 °C and keep running at −25 °C.', 'יחידות מדורגות חייבות לספק את רוב התפוקה ב־‎−15 °C ולהמשיך לפעול ב־‎−25 °C.') },
        { id: 'q4', title: tx('Defrost cycles, explained', 'מחזורי הפשרה, בהסבר פשוט'), site: 'hvacplain.example', snippet: tx('A few minutes of reversed flow clears frost from the outdoor coil; steam from the unit is normal.', 'כמה דקות של זרימה הפוכה מנקות את הכפור מהסליל החיצוני; אדים מהיחידה הם דבר רגיל.') },
        { id: 'q5', title: tx('Insulate first, then size the pump', 'קודם מבודדים, אחר כך בוחרים גודל'), site: 'retrofitnotes.example', snippet: tx('Sealing draughts in an older flat often cuts the heat needed by a quarter.', 'איטום פתחים בדירה ישנה מוריד לעיתים קרובות את צריכת החום ברבע.') },
    ],
    text: tx(
        `**Yes — modern air-source heat pumps keep heating well below freezing**, though they get less efficient as it gets colder [1][2].

- **Efficiency falls, but stays above 1.** A cold-climate unit gives about 2–3 units of heat for each unit of electricity at −10 °C, and still around 1.5–2 at −20 °C [2][3].
- **Look for a cold-climate rating.** Those units are tested down to −25 °C and keep most of their output at −15 °C [3].
- **Defrost cycles are normal.** In damp cold the outdoor coil frosts over, and the unit reverses for a few minutes to clear it [4].
- **The flat matters as much as the unit.** Sealing draughts and insulating first lets a smaller pump do the job [5].

| Outdoor temperature | Typical efficiency (COP) |
| --- | --- |
| 7 °C | 3.5–4.5 |
| −7 °C | 2.5–3 |
| −15 °C | 1.8–2.5 |
| −25 °C | 1.3–1.8 |

Before choosing a size, ask an installer for a heat-loss survey of the flat.`,
        `**כן — משאבות חום אוויר מודרניות ממשיכות לחמם הרבה מתחת לאפס**, אם כי היעילות שלהן יורדת ככל שקר יותר [1][2].

- **היעילות יורדת, אבל נשארת מעל 1.** יחידה לאקלים קר מפיקה בערך 2–3 יחידות חום על כל יחידת חשמל ב־‎−10 °C, ועדיין בערך 1.5–2 ב־‎−20 °C [2][3].
- **חפשו דירוג לאקלים קר.** יחידות כאלה נבדקות עד ‎−25 °C ושומרות על רוב התפוקה ב־‎−15 °C [3].
- **מחזורי הפשרה הם דבר רגיל.** בקור לח הסליל החיצוני מתכסה בכפור, והיחידה הופכת את הזרימה לכמה דקות כדי לנקות אותו [4].
- **הדירה חשובה כמו היחידה.** איטום ובידוד קודם מאפשרים למשאבה קטנה יותר לעשות את העבודה [5].

| טמפרטורה בחוץ | יעילות אופיינית (COP) |
| --- | --- |
| 7 °C | 3.5–4.5 |
| ‎−7 °C | 2.5–3 |
| ‎−15 °C | 1.8–2.5 |
| ‎−25 °C | 1.3–1.8 |

לפני שבוחרים גודל, בקשו ממתקין סקר איבוד חום של הדירה.`,
    ),
    followUps: [tx('How loud is the outdoor unit?', 'כמה רועשת היחידה החיצונית?'), tx('Heat pump or a new gas boiler: running costs', 'משאבת חום או דוד גז חדש: עלויות שוטפות'), tx('Which grants cover a heat pump?', 'אילו מענקים מכסים משאבת חום?')],
};

const noiseAnswer: Answer = {
    steps: [
        { id: 'search', icon: 'search', label: tx('Searched', 'חיפוש'), detail: 'heat pump outdoor unit noise dB at 1 m', result: tx('17 results; 5 kept.', '17 תוצאות; 5 נשמרו.') },
        { id: 'read', icon: 'web', label: tx('Read 3 pages', 'נקראו 3 דפים'), detail: 'quietbuild.example · hvacplain.example · +1' },
    ],
    sources: [
        { id: 'n1', title: tx('Heat pump noise, measured and compared', 'רעש של משאבות חום, נמדד והושווה'), site: 'quietbuild.example', snippet: tx('Most outdoor units sit between 40 and 60 dB at one metre.', 'רוב היחידות החיצוניות נעות בין 40 ל־60 דציבל במרחק מטר.') },
        { id: 'n2', title: tx('Where to put the outdoor unit', 'איפה להציב את היחידה החיצונית'), site: 'hvacplain.example', snippet: tx('Keep it off shared walls and away from bedroom windows; rubber feet stop the hum travelling.', 'הרחיקו אותה מקירות משותפים ומחלונות חדרי שינה; רגליות גומי עוצרות את הזמזום.') },
        { id: 'n3', title: tx('Night-mode settings and what they cost', 'מצב לילה ומה הוא עולה'), site: 'homeenergylab.example', snippet: tx('A quiet mode trims a few decibels by capping the fan speed.', 'מצב שקט מוריד כמה דציבלים על ידי הגבלת מהירות המאוורר.') },
    ],
    text: tx(
        `**About as loud as a quiet conversation.** Most outdoor units run at 40–60 dB measured a metre away, and the sound falls quickly with distance [1].

- **At 5 m** a 50 dB unit is closer to 36 dB — roughly a library.
- **Placement matters most:** not on a wall shared with a neighbour, not under a bedroom window, on rubber feet [2].
- **Night mode** caps the fan speed and takes off a few decibels, at some cost in output on the coldest nights [3].`,
        `**בערך כמו שיחה שקטה.** רוב היחידות החיצוניות פועלות ב־40–60 דציבל במרחק מטר, והרעש יורד מהר עם המרחק [1].

- **במרחק 5 מטרים** יחידה של 50 דציבל קרובה יותר ל־36 — בערך כמו ספרייה.
- **המיקום הכי חשוב:** לא על קיר משותף עם שכנים, לא מתחת לחלון של חדר שינה, ועל רגליות גומי [2].
- **מצב לילה** מגביל את מהירות המאוורר ומוריד כמה דציבלים, במחיר של קצת פחות תפוקה בלילות הקרים ביותר [3].`,
    ),
    followUps: [tx('Do neighbours need to agree?', 'צריך את הסכמת השכנים?'), tx('Compare three quiet models', 'השוואה בין שלושה דגמים שקטים')],
};

const krakatoaAnswer: Answer = {
    steps: [
        { id: 'search', icon: 'search', label: tx('Searched', 'חיפוש'), detail: 'Krakatoa 1883 red sunsets worldwide', result: tx('31 results; 8 kept.', '31 תוצאות; 8 נשמרו.') },
        { id: 'search-2', icon: 'search', label: tx('Searched', 'חיפוש'), detail: '1883 afterglow fire brigade called out', result: tx('6 results; 2 kept.', '6 תוצאות; 2 נשמרו.') },
        { id: 'read', icon: 'web', label: tx('Read 4 pages', 'נקראו 4 דפים'), detail: 'skyarchive.example · volcanoletters.example · +2' },
    ],
    sources: [
        { id: 'k1', title: tx('The eruption that coloured the world’s sky', 'ההתפרצות שצבעה את השמיים של העולם'), site: 'volcanoletters.example', snippet: tx('Ash and sulphur gases reached the stratosphere and circled the globe within two weeks.', 'אפר וגזי גופרית הגיעו לסטרטוספרה והקיפו את כדור הארץ בתוך שבועיים.') },
        { id: 'k2', title: tx('Why fine aerosols turn sunsets red', 'למה חלקיקים עדינים צובעים שקיעות באדום'), site: 'skyarchive.example', snippet: tx('Tiny droplets scatter blue light away and lengthen the glow after sunset.', 'טיפות זעירות מפזרות את האור הכחול ומאריכות את הזוהר אחרי השקיעה.') },
        { id: 'k3', title: tx('“Fire in the west”: newspaper reports from late 1883', '"שריפה במערב": דיווחים מעיתוני סוף 1883'), site: 'oldpressroom.example', snippet: tx('Crews were sent towards a red horizon and found no fire at all.', 'צוותי כיבוי נשלחו לעבר אופק אדום ולא מצאו שום שריפה.') },
        { id: 'k4', title: tx('Volcanic skies in nineteenth-century painting', 'שמיים וולקניים בציור של המאה התשע־עשרה'), site: 'arthistoryquarterly.example', snippet: tx('Some historians link the red skies of later paintings to the afterglow; others are not convinced.', 'יש היסטוריונים שקושרים את השמיים האדומים בציורים מאוחרים יותר לזוהר; אחרים לא משוכנעים.') },
    ],
    text: tx(
        `**Because the eruption put a veil of fine droplets high above the weather, and it spread around the whole planet** [1].

- **Up, then around.** In August 1883 the blast threw ash and sulphur gas into the stratosphere, where no rain washes it out. Within weeks it circled the globe [1].
- **Why red.** The sulphur turned into tiny droplets that scattered blue light and stretched the glow long after the sun had set [2].
- **For months.** Vivid sunsets were reported into 1884; in some towns crews were even sent out to fight what looked like a great fire on the horizon [3].

> Some art historians think the blood-red sky of a famous painting from a decade later remembers those evenings; others say the painter simply chose the colour [4].`,
        `**כי ההתפרצות פרשה צעיף של טיפות עדינות גבוה מעל מזג האוויר, והוא התפשט סביב כל כדור הארץ** [1].

- **למעלה, ואז מסביב.** באוגוסט 1883 הפיצוץ העיף אפר וגז גופרית לסטרטוספרה, שם אין גשם שישטוף אותם. תוך שבועות הם הקיפו את העולם [1].
- **למה אדום.** הגופרית הפכה לטיפות זעירות שפיזרו את האור הכחול והאריכו את הזוהר הרבה אחרי שהשמש שקעה [2].
- **במשך חודשים.** על שקיעות עזות דווח עד תוך 1884; בכמה עיירות אפילו נשלחו צוותי כיבוי לשריפה גדולה כביכול באופק [3].

> יש היסטוריונים של אמנות שחושבים שהשמיים האדומים כדם בציור מפורסם מעשור מאוחר יותר זוכרים את הערבים ההם; אחרים אומרים שהצייר פשוט בחר בצבע [4].`,
    ),
    followUps: [tx('Did the eruption cool the climate?', 'ההתפרצות קיררה את האקלים?'), tx('Other eruptions that changed the sky', 'עוד התפרצויות ששינו את השמיים'), tx('How loud was the blast?', 'כמה חזק היה הפיצוץ?')],
};

const fruitFlyAnswer: Answer = {
    steps: [
        { id: 'search', icon: 'search', label: tx('Searched', 'חיפוש'), detail: 'get rid of fruit flies kitchen fast', result: tx('40 results; 6 kept.', '40 תוצאות; 6 נשמרו.') },
        { id: 'read', icon: 'web', label: tx('Read 3 pages', 'נקראו 3 דפים'), detail: 'pantrypests.example · cleanhome.example · +1' },
    ],
    sources: [
        { id: 'f1', title: tx('Fruit flies: where they come from and how long they live', 'זבובי פירות: מאיפה הם באים וכמה זמן הם חיים'), site: 'pantrypests.example', snippet: tx('From egg to adult in about a week; a female lays hundreds of eggs on ripe fruit.', 'מביצה לבוגר בתוך שבוע בערך; נקבה מטילה מאות ביצים על פרי בשל.') },
        { id: 'f2', title: tx('The vinegar trap that actually works', 'מלכודת החומץ שבאמת עובדת'), site: 'cleanhome.example', snippet: tx('Cider vinegar and a drop of washing-up liquid: the soap breaks the surface so they sink.', 'חומץ תפוחים וטיפה של סבון כלים: הסבון שובר את מתח הפנים והם שוקעים.') },
        { id: 'f3', title: tx('Check the drain before you blame the fruit bowl', 'בדקו את הניקוז לפני שמאשימים את קערת הפירות'), site: 'plumbingplain.example', snippet: tx('Films of food in a sink drain are a favourite place to breed.', 'שכבות של שאריות אוכל בניקוז הכיור הן מקום רבייה מועדף.') },
    ],
    text: tx(
        `**Take away what they breed on, then trap the adults for a week** [1].

1. **Clear the food.** Ripe fruit into the fridge, the compost bin emptied and rinsed, bottles and cans rinsed before recycling [1].
2. **Clean the drain.** Pour boiling water down it and scrub the plug; a film of food there is a common nursery [3].
3. **Set two traps.** A small glass of cider vinegar with one drop of washing-up liquid, covered with cling film pricked with a few holes [2].
4. **Wait it out.** Eggs already laid keep hatching for about a week, so keep the traps out for seven to ten days [1].`,
        `**מורידים את מה שהם מתרבים עליו, ואז לוכדים את הבוגרים במשך שבוע** [1].

1. **פנו את האוכל.** פירות בשלים למקרר, פח הקומפוסט מרוקן ושטוף, בקבוקים ופחיות שטופים לפני המיחזור [1].
2. **נקו את הניקוז.** שפכו מים רותחים וקרצפו את הפקק; שכבת שאריות שם היא חממה נפוצה [3].
3. **הציבו שתי מלכודות.** כוס קטנה של חומץ תפוחים עם טיפה אחת של סבון כלים, מכוסה בניילון נצמד עם כמה חורים [2].
4. **חכו בסבלנות.** ביצים שכבר הוטלו ממשיכות לבקוע בערך שבוע, אז השאירו את המלכודות שבעה עד עשרה ימים [1].`,
    ),
    drafts: [
        tx(
            `**In short:** fruit in the fridge, drain scrubbed with boiling water, and a glass of cider vinegar with a drop of soap under pricked cling film. Keep it up for a week, until the last eggs have hatched [1][2][3].`,
            `**בקצרה:** פירות למקרר, ניקוז משופשף עם מים רותחים, וכוס חומץ תפוחים עם טיפת סבון מתחת לניילון נצמד מחורר. ממשיכים שבוע, עד שהביצים האחרונות בקעו [1][2][3].`,
        ),
        tx(
            `**Why they keep coming back:** every fly you see is one of hundreds hatching from fruit or a drain [1]. So the trap — cider vinegar, a drop of soap, cling film with holes [2] — only helps once the breeding spots are gone: chill the fruit, empty the compost, and scald the drain [3].`,
            `**למה הם כל הזמן חוזרים:** כל זבוב שאתם רואים הוא אחד ממאות שבוקעים מפירות או מהניקוז [1]. לכן המלכודת — חומץ תפוחים, טיפת סבון, ניילון עם חורים [2] — עוזרת רק אחרי שמקומות הרבייה נעלמו: מקררים את הפירות, מרוקנים את הקומפוסט וחולטים את הניקוז [3].`,
        ),
    ],
    followUps: [tx('Are they harmful?', 'הם מזיקים?'), tx('A trap without vinegar', 'מלכודת בלי חומץ')],
};

const garlicAnswer: Answer = {
    steps: [
        { id: 'search', icon: 'search', label: tx('Searched', 'חיפוש'), detail: 'when to plant garlic mild climate pots', result: tx('19 results; 5 kept.', '19 תוצאות; 5 נשמרו.') },
        { id: 'read', icon: 'web', label: tx('Read 4 pages', 'נקראו 4 דפים'), detail: 'balconycrops.example · alliumgrowers.example · +2' },
    ],
    sources: [
        { id: 'g1', title: tx('Garlic needs a winter', 'השום צריך חורף'), site: 'alliumgrowers.example', snippet: tx('Cloves need several weeks of cold to split into a full bulb.', 'השיניים צריכות כמה שבועות של קור כדי להתפצל לראש מלא.') },
        { id: 'g2', title: tx('Garlic in containers', 'שום בעציצים'), site: 'balconycrops.example', snippet: tx('A pot at least 20 cm deep, free-draining soil, full sun.', 'עציץ בעומק 20 ס"מ לפחות, אדמה מנקזת היטב, שמש מלאה.') },
        { id: 'g3', title: tx('A planting calendar for warm winters', 'לוח שתילה לחורפים חמימים'), site: 'mildgarden.example', snippet: tx('Where the ground never freezes, plant from October to December.', 'במקומות שבהם האדמה לא קופאת, שותלים מאוקטובר עד דצמבר.') },
        { id: 'g4', title: tx('When is garlic ready?', 'מתי השום מוכן?'), site: 'alliumgrowers.example', snippet: tx('Lift it when the lower third of the leaves has turned brown.', 'עוקרים כששליש העלים התחתון הצהיב והשחים.') },
    ],
    text: tx(
        `**In a mild climate, plant now: October to December** [3]. Garlic needs a few weeks of cold to form a bulb, so autumn planting gives the biggest heads [1].

- **Pot:** at least 20 cm deep, free-draining soil, the sunniest spot you have [2].
- **Cloves:** the biggest from the head, pointed end up, about 5 cm deep and 10–15 cm apart.
- **Water** lightly through winter; stop in late spring.
- **Harvest** in late spring or early summer, when the lower third of the leaves has browned [4].`,
        `**באקלים חמים שותלים עכשיו: מאוקטובר עד דצמבר** [3]. השום צריך כמה שבועות של קור כדי ליצור ראש, ולכן שתילה בסתיו נותנת את הראשים הגדולים ביותר [1].

- **עציץ:** בעומק 20 ס"מ לפחות, אדמה מנקזת היטב, המקום הכי שמשי שיש לכם [2].
- **שיניים:** הגדולות שבראש, הצד המחודד למעלה, בעומק 5 ס"מ בערך ובמרווח של 10–15 ס"מ.
- **השקיה** עדינה לאורך החורף; מפסיקים בסוף האביב.
- **קטיף** בסוף האביב או בתחילת הקיץ, כששליש העלים התחתון השחים [4].`,
    ),
    followUps: [tx('Can I plant garlic from the supermarket?', 'אפשר לשתול שום מהסופר?'), tx('What grows well beside garlic?', 'מה גדל טוב ליד שום?')],
};

const fourDayReport = tx(
    `# The four-day week: what the trials found

*A research brief from twelve sources, November 2026.*

## In one paragraph

Across the larger trials, most organisations that tried a four-day week **kept it afterwards**. Output held steady where the work itself was redesigned, and people reported less burnout and fewer sick days [1][2]. It worked least well where hours were simply squeezed into four longer days, or in shift and customer-facing roles that need cover every day [4][5].

## The trials at a glance

| Trial | Who | Length | Afterwards |
| --- | --- | --- | --- |
| A national pilot, 2022 | 61 private companies | 6 months | 56 kept it [1] |
| A public-sector trial, 2015–2019 | About 2,500 workers | 4 years | Shorter hours spread by agreement [2] |
| Small-firm pilots, several countries | Under 50 staff each | 3–12 months | Most kept it, some part-time [3] |

## What made it work

- **Fewer, shorter meetings**, and blocks of time without interruption [1].
- **Measuring results, not hours** — agreed before the trial began [3].
- **Cover by rota** in teams that serve customers every day [5].

## Open questions

- Most trials were opt-in: the firms that joined may have been the likeliest to succeed [6].
- Few studies follow companies for more than two years.`,
    `# שבוע עבודה בן ארבעה ימים: מה מצאו הניסויים

*תקציר מחקר מתוך שנים־עשר מקורות, נובמבר 2026.*

## בפסקה אחת

בניסויים הגדולים, רוב הארגונים שניסו שבוע של ארבעה ימים **נשארו איתו אחר כך**. התפוקה נשמרה כשהעבודה עצמה תוכננה מחדש, והעובדים דיווחו על פחות שחיקה ופחות ימי מחלה [1][2]. זה עבד פחות טוב כשפשוט דחסו את השעות לארבעה ימים ארוכים, או בתפקידי משמרות ושירות לקוחות שצריכים כיסוי כל יום [4][5].

## הניסויים במבט אחד

| ניסוי | מי | משך | אחר כך |
| --- | --- | --- | --- |
| פיילוט ארצי, 2022 | ‏61 חברות פרטיות | חצי שנה | ‏56 המשיכו [1] |
| ניסוי במגזר הציבורי, 2015–2019 | כ־2,500 עובדים | ארבע שנים | שעות מקוצרות התרחבו בהסכם [2] |
| פיילוטים בעסקים קטנים, בכמה מדינות | פחות מ־50 עובדים בכל אחד | 3–12 חודשים | רובם המשיכו, חלקם באופן חלקי [3] |

## מה גרם לזה לעבוד

- **פחות ישיבות, וקצרות יותר**, ופרקי זמן בלי הפרעות [1].
- **מדידה של תוצאות, לא של שעות** — מוסכמת לפני תחילת הניסוי [3].
- **כיסוי בסבב** בצוותים שמשרתים לקוחות כל יום [5].

## שאלות פתוחות

- רוב הניסויים היו בהצטרפות מרצון: ייתכן שהחברות שהצטרפו היו אלה שהכי סביר שיצליחו [6].
- מעט מחקרים עוקבים אחרי חברות יותר משנתיים.`,
);

const fourDayAnswer: Answer = {
    thought: {
        seconds: 18,
        lines: [
            tx('Research mode: go wide first — national pilots, public-sector trials, small firms — then read the reports themselves, not the headlines.', 'מצב מחקר: קודם רחב — פיילוטים ארציים, ניסויים במגזר הציבורי, עסקים קטנים — ואז לקרוא את הדוחות עצמם, לא את הכותרות.'),
            tx('Two kinds of four-day week get mixed up: fewer hours, and the same hours in fewer days. Keep them apart.', 'שני סוגים של שבוע מקוצר מתערבבים: פחות שעות, ואותן שעות בפחות ימים. להפריד ביניהם.'),
            tx('Say plainly where the evidence is thin: opt-in samples, short follow-up.', 'לומר בפשטות איפה הראיות דלות: מדגמים בהצטרפות מרצון, מעקב קצר.'),
        ],
    },
    steps: [
        { id: 'plan', icon: 'idea', label: tx('Planned the research', 'תכנון המחקר'), detail: '4 questions · 3 kinds of trial', result: tx('Who tried it, what was measured, what happened after, where it failed.', 'מי ניסה, מה נמדד, מה קרה אחר כך, איפה זה נכשל.') },
        { id: 'search-1', icon: 'search', label: tx('Searched', 'חיפוש'), detail: 'four-day week pilot results report 2022', result: tx('48 results; 11 kept.', '48 תוצאות; 11 נשמרו.') },
        { id: 'search-2', icon: 'search', label: tx('Searched', 'חיפוש'), detail: 'reduced working hours public sector trial outcomes', result: tx('27 results; 6 kept.', '27 תוצאות; 6 נשמרו.') },
        { id: 'search-3', icon: 'search', label: tx('Searched', 'חיפוש'), detail: 'four-day week failed trial shift work', result: tx('15 results; 4 kept.', '15 תוצאות; 4 נשמרו.') },
        { id: 'read', icon: 'web', label: tx('Read 12 sources', 'נקראו 12 מקורות'), detail: 'workweekstudies.example · labourreview.example · +10', result: tx('Three full trial reports, five studies, four critiques.', 'שלושה דוחות ניסוי מלאים, חמישה מחקרים, ארבע ביקורות.') },
        { id: 'write', icon: 'doc', label: tx('Wrote the brief', 'כתיבת התקציר'), detail: 'four-day-week-brief.md' },
    ],
    sources: [
        { id: 'w1', title: tx('Six months on four days: the pilot’s final report', 'חצי שנה על ארבעה ימים: הדוח הסופי של הפיילוט'), site: 'workweekstudies.example', snippet: tx('56 of 61 companies continued; sick days fell and revenue held.', '56 מתוך 61 חברות המשיכו; ימי המחלה ירדו וההכנסות נשמרו.') },
        { id: 'w2', title: tx('Shorter hours in the public sector, four years later', 'שעות מקוצרות במגזר הציבורי, ארבע שנים אחר כך'), site: 'labourreview.example', snippet: tx('Service levels were kept while well-being rose in most workplaces.', 'רמת השירות נשמרה בזמן שתחושת הרווחה עלתה ברוב מקומות העבודה.') },
        { id: 'w3', title: tx('Small firms, short weeks', 'עסקים קטנים, שבועות קצרים'), site: 'smallbizresearch.example', snippet: tx('Firms that agreed their measures in advance were twice as likely to continue.', 'עסקים שהסכימו מראש על המדדים המשיכו בסיכוי כפול.') },
        { id: 'w4', title: tx('Compressed hours are not a shorter week', 'שעות דחוסות הן לא שבוע קצר יותר'), site: 'occupationalhealth.example', snippet: tx('Ten-hour days brought fatigue back by the third month.', 'ימים של עשר שעות החזירו את העייפות עד החודש השלישי.') },
        { id: 'w5', title: tx('Why our clinic went back to five days', 'למה המרפאה שלנו חזרה לחמישה ימים'), site: 'carepractice.example', snippet: tx('Without a rota, patients waited longer on the fifth day.', 'בלי סבב, מטופלים חיכו יותר ביום החמישי.') },
        { id: 'w6', title: tx('What the four-day week studies can’t tell us yet', 'מה מחקרי השבוע המקוצר עוד לא יכולים לומר לנו'), site: 'econcritique.example', snippet: tx('Self-selected samples and short follow-up limit the conclusions.', 'מדגמים שבחרו את עצמם ומעקב קצר מגבילים את המסקנות.') },
    ],
    text: tx(
        `**Most organisations in the larger trials kept the four-day week** — when hours were genuinely cut and the work redesigned, not just squeezed into longer days [1][2][4].

- **Results held.** Revenue and service levels stayed about the same, while sick days and burnout fell [1][2].
- **What made the difference:** fewer meetings, results agreed in advance, and a rota where customers need cover every day [3][5].
- **Where it struggled:** ten-hour days, and teams without cover [4][5].
- **A caveat:** firms chose to take part, and few were followed for more than two years [6].

I've put it together as a one-page brief, open beside the thread.`,
        `**רוב הארגונים בניסויים הגדולים נשארו עם שבוע של ארבעה ימים** — כשהשעות באמת קוצרו והעבודה תוכננה מחדש, ולא רק נדחסה לימים ארוכים יותר [1][2][4].

- **התוצאות נשמרו.** ההכנסות ורמת השירות נשארו בערך אותו דבר, בזמן שימי המחלה והשחיקה ירדו [1][2].
- **מה עשה את ההבדל:** פחות ישיבות, תוצאות מוסכמות מראש, וסבב כשלקוחות צריכים כיסוי כל יום [3][5].
- **איפה זה התקשה:** ימים של עשר שעות, וצוותים בלי כיסוי [4][5].
- **הסתייגות:** החברות בחרו להשתתף, ומעטות נבדקו יותר משנתיים [6].

ריכזתי את זה בתקציר של עמוד אחד, פתוח ליד השרשור.`,
    ),
    artifact: { id: 'four-day-brief', kind: 'document', title: tx('The four-day week: what the trials found', 'שבוע של ארבעה ימים: מה מצאו הניסויים'), file: 'four-day-week-brief.md', body: fourDayReport },
    followUps: [tx('What would a trial look like for a team of twelve?', 'איך ייראה ניסוי לצוות של שנים־עשר?'), tx('Which roles struggled most?', 'אילו תפקידים התקשו הכי הרבה?'), tx('Turn the brief into five slides', 'להפוך את התקציר לחמש שקופיות')],
};

const ebikeAnswer: Answer = {
    steps: [
        { id: 'search', icon: 'search', label: tx('Searched', 'חיפוש'), detail: 'e-bike yearly running cost maintenance battery', result: tx('25 results; 6 kept.', '25 תוצאות; 6 נשמרו.') },
        { id: 'calc', icon: 'calculate', label: tx('Worked out a year', 'חישוב של שנה'), detail: '12 km each way · 220 working days', result: tx('About 5,300 km a year.', 'כ־5,300 ק"מ בשנה.') },
        { id: 'read', icon: 'web', label: tx('Read 3 pages', 'נקראו 3 דפים'), detail: 'commutemath.example · cyclecare.example · +1' },
    ],
    sources: [
        { id: 'e1', title: tx('The real cost of owning an e-bike', 'העלות האמיתית של אופניים חשמליים'), site: 'commutemath.example', snippet: tx('A mid-range bike kept five years, a battery replaced once.', 'אופניים מהטווח הבינוני שמחזיקים חמש שנים, סוללה מוחלפת פעם אחת.') },
        { id: 'e2', title: tx('Servicing an e-bike: what and how often', 'טיפולים באופניים חשמליים: מה ובאיזו תדירות'), site: 'cyclecare.example', snippet: tx('Chains, brake pads and tyres wear faster under a motor.', 'שרשראות, רפידות בלמים וצמיגים נשחקים מהר יותר עם מנוע.') },
        { id: 'e3', title: tx('Charging costs per hundred kilometres', 'עלות טעינה למאה קילומטר'), site: 'energyfacts.example', snippet: tx('Around 1 kWh per 100 km on flat roads.', 'בערך קוט"ש אחד ל־100 ק"מ בדרך שטוחה.') },
    ],
    text: tx(
        `**Over five years the e-bike comes out slightly cheaper, and much faster door to door** [1].

| A year of commuting | E-bike | Bus pass |
| --- | --- | --- |
| The bike, over five years | €480 | — |
| Servicing and parts | €180 [2] | — |
| Charging, ~53 kWh | €15 [3] | — |
| Insurance and a lock | €70 | — |
| Pass, 12 months × €65 | — | €780 |
| **Total** | **€745** | **€780** |

The money is nearly even; the difference is time. At 12 km the bike takes about 35 minutes each way, with no wait or transfer.`,
        `**על פני חמש שנים האופניים החשמליים יוצאים קצת יותר זולים, והרבה יותר מהירים מדלת לדלת** [1].

| שנה של נסיעות לעבודה | אופניים חשמליים | כרטיס חופשי לאוטובוס |
| --- | --- | --- |
| האופניים, על פני חמש שנים | ‎€480 | — |
| טיפולים וחלקים | ‎€180 [2] | — |
| טעינה, כ־53 קוט"ש | ‎€15 [3] | — |
| ביטוח ומנעול | ‎€70 | — |
| כרטיס, 12 חודשים × ‎€65 | — | ‎€780 |
| **סה"כ** | **‎€745** | **‎€780** |

בכסף זה כמעט תיקו; ההבדל הוא בזמן. ב־12 ק"מ האופניים לוקחים כ־35 דקות לכל כיוון, בלי המתנה ובלי החלפה.`,
    ),
    followUps: [tx('What if it rains a third of the year?', 'ומה אם יורד גשם שליש מהשנה?'), tx('Leasing an e-bike through work', 'ליסינג של אופניים חשמליים דרך העבודה')],
};

const wallAnswer: Answer = {
    steps: [
        { id: 'search', icon: 'search', label: tx('Searched', 'חיפוש'), detail: 'great wall visible from space naked eye', result: tx('36 results; 7 kept.', '36 תוצאות; 7 נשמרו.') },
        { id: 'read', icon: 'web', label: tx('Read 3 pages', 'נקראו 3 דפים'), detail: 'orbitalviews.example · mythcheck.example · +1' },
    ],
    sources: [
        { id: 'm1', title: tx('What you can and can’t see from orbit', 'מה רואים ומה לא רואים ממסלול'), site: 'orbitalviews.example', snippet: tx('From about 400 km up, cities, airports and big roads show; narrow structures don’t.', 'מגובה של כ־400 ק"מ רואים ערים, שדות תעופה וכבישים גדולים; מבנים צרים לא.') },
        { id: 'm2', title: tx('A myth older than spaceflight', 'מיתוס ותיק יותר מטיסות החלל'), site: 'mythcheck.example', snippet: tx('The claim was in print decades before anyone could check it.', 'הטענה הופיעה בדפוס עשרות שנים לפני שמישהו יכול היה לבדוק אותה.') },
        { id: 'm3', title: tx('Photographing the wall from the station', 'לצלם את החומה מהתחנה'), site: 'spacephotolog.example', snippet: tx('Caught on camera with a long lens, in low sun, after many tries.', 'נתפסה במצלמה עם עדשה ארוכה, בשמש נמוכה, אחרי הרבה ניסיונות.') },
    ],
    text: tx(
        `**No — not with the naked eye, and certainly not from the Moon** [1][2].

- **Too narrow.** The wall is mostly 5–8 m wide; from about 400 km up that is like spotting a hair from a few hundred metres away [1].
- **Wrong colour.** It is built from local stone and earth, so it blends into the land around it [1].
- **Cameras can.** Astronauts have photographed it with long lenses in low sun — after a lot of looking [3].

The claim itself is older than spaceflight: it was printed long before anyone could go and check [2].`,
        `**לא — לא בעין בלתי מזוינת, ובוודאי שלא מהירח** [1][2].

- **צרה מדי.** רוב החומה ברוחב 5–8 מטרים; מגובה של כ־400 ק"מ זה כמו לזהות שערה מכמה מאות מטרים [1].
- **הצבע הלא נכון.** היא בנויה מאבן ומאדמה מקומיות, ולכן נבלעת בנוף שסביבה [1].
- **מצלמות כן.** אסטרונאוטים צילמו אותה בעדשות ארוכות בשמש נמוכה — אחרי הרבה חיפוש [3].

הטענה עצמה ותיקה יותר מטיסות החלל: היא הודפסה הרבה לפני שמישהו יכול היה לעלות ולבדוק [2].`,
    ),
    followUps: [tx('What can you see from orbit?', 'מה כן רואים ממסלול?'), tx('Other myths about space', 'עוד מיתוסים על החלל')],
};

const fallback: Answer = {
    steps: [{ id: 'search', icon: 'search', label: tx('Searched', 'חיפוש'), detail: 'your question', result: tx('Nothing searched: this is a template.', 'שום דבר לא חופש: זו תבנית.') }],
    text: tx(
        `Quarry is made up, so it couldn't search for that — this is a template, and it can't really read your message. In a real answer engine the steps above would be real searches, the answer would cite each page it used, and the sources would sit under it.

Try one of the questions on a new thread, or ask about **heat pumps**, **fruit flies**, **garlic** or **the four-day week**.`,
        `Quarry בדוי, ולכן הוא לא יכול לחפש את זה — זו תבנית, והיא לא באמת קוראת את ההודעה שלך. במנוע תשובות אמיתי הצעדים שלמעלה היו חיפושים אמיתיים, התשובה הייתה מצטטת כל דף שבו השתמשה, והמקורות היו מופיעים מתחתיה.

נסו אחת השאלות בשרשור חדש, או שאלו על **משאבות חום**, **זבובי פירות**, **שום** או **שבוע של ארבעה ימים**.`,
    ),
};

export const quarry: ChatApp = {
    id: 'quarry',
    name: 'Quarry',
    kind: tx('An answer engine: every reply sourced', 'מנוע תשובות: לכל תשובה יש מקורות'),
    follows: ['Perplexity', 'You.com'],
    look: {
        scheme: 'auto',
        type: 'serif',
        slot: 0,
        corners: 'soft',
        nav: 'rail',
        navTone: 'plain',
        turns: 'question',
        composer: 'box',
        empty: 'center',
        send: 'ink',
        backdrop: 'plain',
        density: 'roomy',
        avatar: false,
    },
    assistant: 'Quarry',
    greeting: tx('What do you want to know?', 'מה תרצו לדעת?'),
    placeholder: tx('Ask anything…', 'שאלו כל דבר…'),
    disclaimer: tx('Quarry cites its sources. Open them before you rely on an answer.', 'Quarry מצטט את המקורות שלו. פתחו אותם לפני שסומכים על תשובה.'),
    models: [
        { id: 'auto', name: 'Quarry Auto', note: tx('Picks the best model for each question', 'בוחר את המודל המתאים לכל שאלה') },
        { id: 'lode', name: 'Lode 3', note: tx('Quick, sourced answers to everyday questions', 'תשובות מהירות עם מקורות לשאלות יומיומיות') },
        { id: 'lode-reason', name: 'Lode 3 Reasoning', note: tx('Weighs conflicting sources before it answers', 'שוקל מקורות סותרים לפני שהוא עונה'), badge: tx('New', 'חדש') },
        { id: 'bedrock', name: 'Bedrock Max', note: tx('The deepest reading, for Research mode', 'הקריאה הכי מעמיקה, למצב מחקר'), badge: tx('Pro', 'Pro') },
    ],
    modes: [
        { id: 'search', icon: 'search', label: tx('Search', 'חיפוש') },
        { id: 'research', icon: 'research', label: tx('Research', 'מחקר') },
    ],
    suggestions: [
        { id: 'heat', icon: 'science', label: tx('Do heat pumps work in the cold?', 'משאבות חום עובדות בקור?'), prompt: tx('Do heat pumps work below −15 °C?', 'משאבות חום עובדות מתחת ל־‎−15 °C?'), answer: heatPumpAnswer },
        { id: 'sky', icon: 'globe', label: tx('Why were 1883’s sunsets red?', 'למה השקיעות של 1883 היו אדומות?'), prompt: tx('Why did Krakatoa turn sunsets red around the world?', 'למה קרקטואה צבעה את השקיעות באדום בכל העולם?'), answer: krakatoaAnswer },
        { id: 'week', icon: 'research', label: tx('What did four-day week trials find?', 'מה מצאו הניסויים בשבוע של ארבעה ימים?'), prompt: tx('What did the four-day work week trials find?', 'מה מצאו הניסויים בשבוע עבודה של ארבעה ימים?'), answer: fourDayAnswer },
        { id: 'wall', icon: 'explore', label: tx('Can you see the Great Wall from space?', 'רואים את החומה הסינית מהחלל?'), prompt: tx('Can you see the Great Wall of China from space?', 'אפשר לראות את החומה הסינית מהחלל?'), answer: wallAnswer },
    ],
    conversations: [
        {
            id: 'heat-pump',
            title: tx('Heat pumps below −15 °C', 'משאבות חום מתחת ל־‎−15 °C'),
            when: 'today',
            pinned: true,
            project: 'old-flat',
            turns: [
                { role: 'user', id: 'heat-u1', text: tx('Do heat pumps work below −15 °C?', 'משאבות חום עובדות מתחת ל־‎−15 °C?') },
                { role: 'assistant', id: 'heat-a1', answer: heatPumpAnswer, model: 'lode-reason' },
                { role: 'user', id: 'heat-u2', text: tx('How loud is the outdoor unit?', 'כמה רועשת היחידה החיצונית?') },
                { role: 'assistant', id: 'heat-a2', answer: noiseAnswer, model: 'lode' },
            ],
        },
        {
            id: 'fruit-flies',
            title: tx('Fruit flies in the kitchen', 'זבובי פירות במטבח'),
            when: 'today',
            turns: [
                { role: 'user', id: 'flies-u1', text: tx('How do I get rid of fruit flies in the kitchen?', 'איך נפטרים מזבובי פירות במטבח?') },
                { role: 'assistant', id: 'flies-a1', answer: fruitFlyAnswer, model: 'auto' },
            ],
        },
        {
            id: 'four-day',
            title: tx('Four-day week trials', 'ניסויים בשבוע של ארבעה ימים'),
            when: 'yesterday',
            project: 'work-week',
            turns: [
                { role: 'user', id: 'week-u1', text: tx('What did the four-day work week trials find?', 'מה מצאו הניסויים בשבוע עבודה של ארבעה ימים?') },
                { role: 'assistant', id: 'week-a1', answer: fourDayAnswer, model: 'bedrock' },
            ],
        },
        {
            id: 'krakatoa',
            title: tx('Krakatoa and the red sunsets', 'קרקטואה והשקיעות האדומות'),
            when: 'yesterday',
            project: 'odd-history',
            turns: [
                { role: 'user', id: 'krak-u1', text: tx('Why did Krakatoa turn sunsets red around the world?', 'למה קרקטואה צבעה את השקיעות באדום בכל העולם?') },
                { role: 'assistant', id: 'krak-a1', answer: krakatoaAnswer, model: 'lode' },
            ],
        },
        {
            id: 'garlic',
            title: tx('Planting garlic in pots', 'שתילת שום בעציצים'),
            when: 'week',
            project: 'balcony',
            turns: [
                { role: 'user', id: 'garlic-u1', text: tx('When should I plant garlic on a balcony?', 'מתי לשתול שום במרפסת?') },
                { role: 'assistant', id: 'garlic-a1', answer: garlicAnswer, model: 'auto' },
            ],
        },
        {
            id: 'ebike',
            title: tx('E-bike or bus pass?', 'אופניים חשמליים או כרטיס לאוטובוס?'),
            when: 'week',
            turns: [
                { role: 'user', id: 'ebike-u1', text: tx('Is an e-bike cheaper than a bus pass for a 12 km commute?', 'אופניים חשמליים זולים יותר מכרטיס אוטובוס לנסיעה של 12 ק"מ לעבודה?') },
                { role: 'assistant', id: 'ebike-a1', answer: ebikeAnswer, model: 'lode-reason' },
            ],
        },
        {
            id: 'great-wall',
            title: tx('The Great Wall from space', 'החומה הסינית מהחלל'),
            when: 'month',
            project: 'odd-history',
            turns: [
                { role: 'user', id: 'wall-u1', text: tx('Can you see the Great Wall of China from space?', 'אפשר לראות את החומה הסינית מהחלל?') },
                { role: 'assistant', id: 'wall-a1', answer: wallAnswer, model: 'lode' },
            ],
        },
    ],
    replies: [
        { keywords: ['heat pump', 'heating', 'boiler', 'משאבת חום', 'משאבות חום', 'חימום'], answer: heatPumpAnswer },
        { keywords: ['noise', 'loud', 'decibel', 'רעש', 'רועש', 'דציבל'], answer: noiseAnswer },
        { keywords: ['fruit fl', 'flies', 'vinegar', 'זבוב', 'חומץ'], answer: fruitFlyAnswer },
        { keywords: ['garlic', 'plant', 'balcony', 'שום', 'לשתול', 'מרפסת'], answer: garlicAnswer },
        { keywords: ['four-day', 'four day', 'work week', '4-day', 'ארבעה ימים', 'שבוע עבודה'], answer: fourDayAnswer },
        { keywords: ['krakatoa', 'sunset', 'volcano', 'eruption', 'קרקטואה', 'שקיעה', 'הר געש'], answer: krakatoaAnswer },
    ],
    fallback,
    user: { name: 'Eitan Barak', plan: tx('Pro plan', 'תוכנית Pro') },
    screens: [
        { id: '', kind: 'chat', nav: tx('Ask', 'שאלה'), icon: 'search' },
        {
            id: 'discover',
            kind: 'library',
            nav: tx('Discover', 'גילוי'),
            icon: 'explore',
            title: tx('Discover', 'גילוי'),
            intro: tx('Today’s stories, each written by Quarry from the reporting it read and linked to every source.', 'הסיפורים של היום, כל אחד נכתב על ידי Quarry מתוך הדיווחים שקרא ומקושר לכל מקור.'),
            action: tx('Follow a topic', 'לעקוב אחרי נושא'),
            newItem: tx('Urban farming', 'חקלאות עירונית'),
            filters: [
                { id: 'tech', label: tx('Tech', 'טכנולוגיה') },
                { id: 'science', label: tx('Science', 'מדע') },
                { id: 'culture', label: tx('Culture', 'תרבות') },
                { id: 'business', label: tx('Business', 'עסקים') },
            ],
            items: [
                { id: 'fog-nets', icon: 'science', filter: 'science', title: tx('Desert towns test fog nets for drinking water', 'עיירות מדבר מנסות רשתות ערפל למי שתייה'), text: tx('Fine mesh on the hillsides catches up to a few litres a square metre on misty mornings.', 'רשת דקה על המדרונות לוכדת עד כמה ליטרים למטר רבוע בבקרים ערפיליים.'), meta: tx('48 sources · 2 hours ago', '48 מקורות · לפני שעתיים') },
                { id: 'sodium-cells', icon: 'bolt', filter: 'tech', title: tx('Sodium batteries reach home storage', 'סוללות נתרן מגיעות לאגירה ביתית'), text: tx('Cheaper and safer cells trade a little capacity for a lot less cost.', 'תאים זולים ובטוחים יותר מוותרים על מעט קיבולת תמורת הרבה פחות עלות.'), meta: tx('31 sources · 4 hours ago', '31 מקורות · לפני 4 שעות') },
                { id: 'tool-copies', icon: 'book', filter: 'culture', title: tx('A museum lets visitors hold copies of its oldest tools', 'מוזיאון מאפשר למבקרים להחזיק העתקים של הכלים העתיקים שלו'), text: tx('Printed replicas of hand axes and needles go into the hands of school groups.', 'העתקים מודפסים של אבני יד ומחטים עוברים לידיים של קבוצות תלמידים.'), meta: tx('12 sources · 6 hours ago', '12 מקורות · לפני 6 שעות') },
                { id: 'bookshops', icon: 'insights', filter: 'business', title: tx('Independent bookshops grow for a fourth year', 'חנויות ספרים עצמאיות גדלות שנה רביעית ברציפות'), text: tx('Events, reading clubs and cafés bring in readers that algorithms don’t.', 'אירועים, מועדוני קריאה ובתי קפה מביאים קוראים שאלגוריתמים לא מביאים.'), meta: tx('22 sources · yesterday', '22 מקורות · אתמול') },
                { id: 'star-flicker', icon: 'globe', filter: 'science', title: tx('Astronomers time a star’s flicker to a ten-thousandth of a second', 'אסטרונומים מתזמנים הבהוב של כוכב עד עשירית אלפית השנייה'), text: tx('A dense, spinning star turns out to be a steadier clock than expected.', 'כוכב דחוס ומסתובב מתגלה כשעון יציב יותר מהצפוי.'), meta: tx('19 sources · yesterday', '19 מקורות · אתמול') },
                { id: 'smart-locks', icon: 'lock', filter: 'tech', title: tx('One open standard now covers lamps, locks and blinds', 'תקן פתוח אחד מכסה עכשיו מנורות, מנעולים ותריסים'), text: tx('Devices from rival makers can finally share one home app.', 'מכשירים של יצרנים מתחרים יכולים סוף סוף לחלוק אפליקציה ביתית אחת.'), meta: tx('27 sources · 2 days ago', '27 מקורות · לפני יומיים') },
                { id: 'rooftop-salad', icon: 'food', filter: 'business', title: tx('Rooftop greenhouses supply a fifth of one city’s salad', 'חממות על הגגות מספקות חמישית מהסלט של עיר אחת'), text: tx('Short supply chains cut waste, but the rents on roofs are rising.', 'שרשראות אספקה קצרות מצמצמות בזבוז, אבל שכר הדירה על הגגות עולה.'), meta: tx('35 sources · 3 days ago', '35 מקורות · לפני 3 ימים') },
            ],
        },
        {
            id: 'collections',
            kind: 'library',
            nav: tx('Collections', 'אוספים'),
            icon: 'folder',
            title: tx('Collections', 'אוספים'),
            intro: tx('Threads kept together by subject, with instructions Quarry follows in every new question inside them.', 'שרשורים שנשמרים יחד לפי נושא, עם הנחיות ש־Quarry מקיים בכל שאלה חדשה בתוכם.'),
            action: tx('New collection', 'אוסף חדש'),
            newItem: tx('Moving to Haifa', 'מעבר לחיפה'),
            filters: [
                { id: 'research', label: tx('Research', 'מחקר') },
                { id: 'personal', label: tx('Personal', 'אישי') },
            ],
            items: [
                { id: 'old-flat', icon: 'home', filter: 'personal', title: tx('Warming the old flat', 'לחמם את הדירה הישנה'), text: tx('Heating, insulation and what the landlord will pay for.', 'חימום, בידוד ומה בעל הבית ישלם.'), meta: tx('4 threads · updated today', '4 שרשורים · עודכן היום') },
                { id: 'work-week', icon: 'work', filter: 'research', title: tx('Working-week research', 'מחקר על שבוע העבודה'), text: tx('Trials, critiques and a brief for the team meeting. Prefer primary reports.', 'ניסויים, ביקורות ותקציר לישיבת הצוות. עדיפות לדוחות מקוריים.'), meta: tx('6 threads · updated yesterday', '6 שרשורים · עודכן אתמול') },
                { id: 'odd-history', icon: 'book', filter: 'research', title: tx('Odd history', 'היסטוריה מוזרה'), text: tx('Myths, eruptions and things everyone gets wrong.', 'מיתוסים, התפרצויות ודברים שכולם טועים בהם.'), meta: tx('11 threads · updated yesterday', '11 שרשורים · עודכן אתמול') },
                { id: 'balcony', icon: 'calm', filter: 'personal', title: tx('Balcony garden', 'גינה במרפסת'), text: tx('What grows in pots on a west-facing balcony.', 'מה גדל בעציצים במרפסת שפונה מערבה.'), meta: tx('3 threads · updated this week', '3 שרשורים · עודכן השבוע') },
            ],
        },
        { id: 'shared', kind: 'shared', nav: tx('A shared thread', 'שרשור משותף'), icon: 'share', conversation: 'krakatoa', views: '3,902', date: '2026-11-27' },
    ],
};
