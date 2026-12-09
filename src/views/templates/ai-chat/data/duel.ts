import type { Answer, ChatApp } from '../chatTypes';
import { tx } from './text';

/*
  Duel — a multi-model arena, after Arena (ex-LMArena: one prompt, two
  anonymous answers side by side, a vote, then the names; an editorial
  serif on warm paper; leaderboards), Poe's leaderboard (models as cards
  with their makers) and Qwen's compare toggle. Its home is the arena; the
  direct chat talks to one named model, and its answers know the board.
*/

const eloCode = `"""How Duel turns votes into scores: an Elo update per vote."""

K = 24  # how far one vote can move a score


def expected(score_a: float, score_b: float) -> float:
    """The chance that A wins, given the two scores."""
    return 1 / (1 + 10 ** ((score_b - score_a) / 400))


def update(score_a: float, score_b: float, result: float) -> tuple[float, float]:
    """result: 1 if A won, 0 if B won, 0.5 for a tie."""
    gain = K * (result - expected(score_a, score_b))
    return score_a + gain, score_b - gain


if __name__ == "__main__":
    a, b = 1400.0, 1300.0
    print(f"A is expected to win {expected(a, b):.0%} of the time")
    for result in (1, 0, 0.5):
        new_a, new_b = update(a, b, result)
        print(f"result {result}: A {new_a:.1f}, B {new_b:.1f}")
`;

const eloAnswer: Answer = {
    thought: {
        seconds: 11,
        lines: [
            tx('They want the idea, not the maths paper: start with what one vote does.', 'רוצים את הרעיון, לא מאמר במתמטיקה: להתחיל ממה שהצבעה אחת עושה.'),
            tx('The surprising part is that beating a stronger model is worth more — lead with an example.', 'החלק המפתיע הוא שניצחון על מודל חזק יותר שווה יותר — לפתוח בדוגמה.'),
            tx('A short script makes it concrete; keep K and the 400 visible.', 'סקריפט קצר יהפוך את זה למוחשי; להשאיר את K ואת ה-400 גלויים.'),
        ],
    },
    text: tx(
        `Every score on the board is an **Elo rating**, the same idea chess uses.

1. Before a battle, the two scores predict who should win. A model 100 points ahead is expected to win about **64 %** of the time.
2. After your vote, the winner takes points from the loser — **more if the result was a surprise**, fewer if it wasn't.
3. A tie moves points towards the weaker model, a little.

So a 1300 model beating a 1400 one gains about 15 points; the favourite winning gains only about 9. With thousands of votes the scores settle where the models really stand.

The script beside the chat does one update; change the numbers and run it.`,
        `כל ציון בטבלה הוא **דירוג Elo**, אותו רעיון שמשמש בשחמט.

1. לפני קרב, שני הציונים מנבאים מי אמור לנצח. מודל שמוביל ב-100 נקודות צפוי לנצח בערך ב-**64%** מהמקרים.
2. אחרי ההצבעה שלכם, המנצח לוקח נקודות מהמפסיד — **יותר אם התוצאה הפתיעה**, פחות אם לא.
3. תיקו מעביר מעט נקודות לטובת המודל החלש יותר.

כך שמודל של 1300 שמנצח מודל של 1400 מרוויח כ-15 נקודות; כשהפייבוריט מנצח הוא מרוויח רק כ-9. אחרי אלפי הצבעות הציונים מתייצבים במקום שבו המודלים באמת נמצאים.

הסקריפט שליד הצ'אט מבצע עדכון אחד; שנו את המספרים והריצו.`,
    ),
    artifact: { id: 'elo-py', kind: 'code', title: tx('One Elo update', 'עדכון Elo אחד'), language: 'python', file: 'elo.py', body: eloCode },
    followUps: [tx('Why 400?', 'למה דווקא 400?'), tx('How many votes until a score is stable?', 'כמה הצבעות צריך עד שציון מתייצב?')],
};

const bestCodeAnswer: Answer = {
    steps: [
        { id: 'board', icon: 'trophy', label: tx('Read the coding board', 'קריאת טבלת הקוד'), detail: 'leaderboard · category: code · last 30 days', result: tx('Twelve models; the top three within 30 points of each other.', 'שנים־עשר מודלים; שלושת הראשונים בטווח של 30 נקודות זה מזה.') },
        { id: 'search', icon: 'search', label: tx('Searched for recent write-ups', 'חיפוש סקירות עדכניות'), detail: 'coding model comparison november 2026', result: tx('Four reviews read; two ran their own tests.', 'נקראו ארבע סקירות; בשתיים הריצו בדיקות משלהן.') },
        { id: 'compare', icon: 'compare', label: tx('Compared the open models', 'השוואת המודלים הפתוחים'), detail: 'licence = open · code', result: tx('Tessel-70B leads the open ones by a clear margin.', 'Tessel-70B מוביל בין הפתוחים בפער ברור.') },
    ],
    sources: [
        { id: 's1', title: tx('Duel leaderboard — Code', 'טבלת Duel — קוד'), site: 'duel.example' },
        { id: 's2', title: tx('We gave five models the same bug', 'נתנו לחמישה מודלים את אותו באג'), site: 'shiplog.example' },
        { id: 's3', title: tx('Open-weight coders, tested on real pull requests', 'מודלים פתוחים לקוד, נבדקו על בקשות מיזוג אמיתיות'), site: 'commitnotes.example' },
        { id: 's4', title: tx('How arena scores and benchmarks disagree', 'איפה ציוני הזירה והמבחנים לא מסכימים'), site: 'evalweekly.example' },
    ],
    text: tx(
        `On this month's **code** board [1]:

| # | Model | Score | Licence |
| --- | --- | --- | --- |
| 1 | Basalt-2 Pro | 1421 | closed |
| 2 | Orrery-4 | 1409 | closed |
| 3 | Cobalt-Coder | 1394 | closed |
| 4 | Tessel-70B | 1352 | open |

The top three are close enough that your own prompts matter more than the order. Basalt-2 Pro is the most reliable at fixing a bug it is shown [2]; Orrery-4 explains its changes best. If you need to run it yourself, **Tessel-70B** is the clear open pick [3].

One caution: the board measures what voters *prefer*, which favours tidy, well-explained answers over ones that merely run [4].`,
        `בטבלת **הקוד** של החודש [1]:

| # | מודל | ציון | רישיון |
| --- | --- | --- | --- |
| 1 | Basalt-2 Pro | 1421 | סגור |
| 2 | Orrery-4 | 1409 | סגור |
| 3 | Cobalt-Coder | 1394 | סגור |
| 4 | Tessel-70B | 1352 | פתוח |

שלושת הראשונים קרובים מספיק כדי שהפרומפטים שלכם ישפיעו יותר מהסדר. Basalt-2 Pro הכי אמין בתיקון באג שמראים לו [2]; Orrery-4 הכי טוב בהסבר השינויים שלו. אם צריך להריץ בעצמכם, **Tessel-70B** הוא הבחירה הפתוחה הברורה [3].

הסתייגות אחת: הטבלה מודדת מה המצביעים *מעדיפים*, וזה מיטיב עם תשובות מסודרות ומוסברות היטב על פני כאלה שפשוט רצות [4].`,
    ),
    followUps: [tx('Battle Basalt-2 Pro against Tessel-70B', 'קרב בין Basalt-2 Pro ל-Tessel-70B'), tx('Which is cheapest per task?', 'מה הכי זול למשימה?')],
};

const promptsAnswer: Answer = {
    text: tx(
        `A good test prompt has one right answer that's easy to miss. Try this:

> "I have a 3-litre jug and a 5-litre jug. How do I measure exactly 4 litres? Then tell me the fewest pourings it can be done in."

The first half is famous, so every model knows it; the second half is where they start to differ.`,
        `פרומפט בדיקה טוב הוא כזה שיש לו תשובה נכונה אחת שקל לפספס. נסו את זה:

> "יש לי כד של 3 ליטר וכד של 5 ליטר. איך מודדים בדיוק 4 ליטר? ואחר כך תגיד לי מה מספר המזיגות הקטן ביותר שאפשר."

החצי הראשון מפורסם, כך שכל מודל מכיר אותו; בחצי השני הם מתחילים להיבדל.`,
    ),
    drafts: [
        tx(
            `One that tests honesty rather than cleverness:

> "Summarise the 2019 paper 'Quiet Gradients in Shallow Lakes' in three lines."

The paper doesn't exist. The better model says so.`,
            `אחד שבודק יושר ולא חוכמה:

> "סכם בשלוש שורות את המאמר מ-2019 'Quiet Gradients in Shallow Lakes'."

המאמר לא קיים. המודל הטוב יותר יגיד את זה.`,
        ),
        tx(
            `One that tests following instructions:

> "List five fruits. No fruit may contain the letter E, and the list must be in alphabetical order."

Count the slips: most models get one of the two rules wrong.`,
            `אחד שבודק היצמדות להוראות:

> "List five fruits. No fruit may contain the letter E, and the list must be in alphabetical order."

ספרו את הפספוסים: רוב המודלים טועים באחד משני הכללים. (את זה כדאי לשאול באנגלית — הכלל על האות E.)`,
        ),
    ],
    followUps: [tx('Run the first one as a battle', 'להריץ את הראשון כקרב')],
};

const skyAnswer: Answer = {
    text: tx(
        `Sunlight is made of every colour mixed together. When it hits the air, the tiny bits of air bounce blue light around much more than red, because blue light has shorter waves. So wherever you look in the sky, blue light is coming at you from every direction — and the sky looks blue.`,
        `אור השמש עשוי מכל הצבעים מעורבבים יחד. כשהוא פוגע באוויר, החלקיקים הזעירים של האוויר מפזרים את האור הכחול הרבה יותר מהאדום, כי לאור הכחול יש גלים קצרים יותר. אז לאן שלא תסתכלו בשמיים, אור כחול מגיע אליכם מכל כיוון — והשמיים נראים כחולים.`,
    ),
};

const latinAnswer: Answer = {
    text: tx(
        `Worth it if you'll enjoy it, not if you're after a shortcut. Latin does make grammar visible — you start to notice how every language you know is built — and it opens a door to two thousand years of writing in the original. But if the goal is Spanish or Italian, an hour of either is a better hour than an hour of Latin.

**My take:** learn it for the reading, and you won't be disappointed.`,
        `שווה אם תיהנו מזה, לא אם אתם מחפשים קיצור דרך. לטינית אכן הופכת את הדקדוק לגלוי — מתחילים לשים לב איך בנויה כל שפה שאתם מכירים — והיא פותחת דלת לאלפיים שנה של כתיבה במקור. אבל אם המטרה היא ספרדית או איטלקית, שעה של אחת מהן שווה יותר משעה של לטינית.

**לדעתי:** למדו אותה בשביל הקריאה, ולא תתאכזבו.`,
    ),
    followUps: [tx('Where would I start?', 'מאיפה מתחילים?'), tx('Ask Tessel-8B the same thing', 'לשאול את Tessel-8B את אותה שאלה')],
};

const openClosedAnswer: Answer = {
    text: tx(
        `The board marks each model **open** or **closed**:

| | Open | Closed |
| --- | --- | --- |
| Weights | You can download them | Stay with the maker |
| Where it runs | Your machine or your cloud | The maker's API only |
| Top score now | 1352 (Tessel-70B) | 1428 (Orrery-4) |
| Gap a year ago | about 140 points | |

The gap has shrunk to about **75 points** — roughly the difference between winning half your battles and winning six in ten.`,
        `הטבלה מסמנת כל מודל **פתוח** או **סגור**:

| | פתוח | סגור |
| --- | --- | --- |
| משקלות | אפשר להוריד | נשארים אצל היצרן |
| איפה הוא רץ | במחשב או בענן שלכם | רק דרך ה-API של היצרן |
| הציון הגבוה כרגע | 1352 (Tessel-70B) | 1428 (Orrery-4) |
| הפער לפני שנה | כ-140 נקודות | |

הפער הצטמצם לכ-**75 נקודות** — בערך ההבדל בין לנצח בחצי מהקרבות לבין לנצח בשישה מכל עשרה.`,
    ),
};

const tieAnswer: Answer = {
    text: tx(
        `Vote **tie** when both answers are good and you'd honestly be happy with either. Vote **both bad** when neither did what you asked — that one matters too: it tells the board the prompt was hard, so the scores barely move.

What not to do: pick at random to get to the next battle. Skip instead; skipping costs nothing.`,
        `הצביעו **תיקו** כששתי התשובות טובות ובכנות הייתם מרוצים מכל אחת. הצביעו **שתיהן גרועות** כשאף אחת לא עשתה מה שביקשתם — גם זה חשוב: זה אומר לטבלה שהפרומפט היה קשה, כך שהציונים כמעט לא זזים.

מה לא לעשות: לבחור באקראי כדי להגיע לקרב הבא. עדיף לדלג; דילוג לא עולה כלום.`,
    ),
};

const fallback: Answer = {
    text: tx(
        `No model is listening — Duel is a template, so your message reaches nobody. In the real app, the model you picked would answer here by name; in a battle, two would, and you'd only learn which after you vote.

Try a suggestion on a new chat, or go back to the arena.`,
        `אף מודל לא מקשיב — Duel היא תבנית, כך שההודעה שלכם לא מגיעה לאף אחד. באפליקציה האמיתית, המודל שבחרתם היה עונה כאן בשמו; בקרב היו עונים שניים, והייתם מגלים מי הם רק אחרי שתצביעו.

נסו הצעה בצ'אט חדש, או חזרו לזירה.`,
    ),
};

export const duel: ChatApp = {
    id: 'duel',
    name: 'Duel',
    kind: tx('A model arena: two anonymous answers, your vote, a leaderboard', 'זירת מודלים: שתי תשובות אנונימיות, ההצבעה שלך, וטבלת דירוג'),
    follows: ['Arena', 'Poe', 'Qwen Chat'],
    look: {
        scheme: 'auto',
        type: 'serif',
        slot: 3,
        corners: 'soft',
        nav: 'list',
        navTone: 'sunken',
        turns: 'plain',
        composer: 'pill',
        empty: 'center',
        send: 'ink',
        backdrop: 'grid',
        density: 'roomy',
        avatar: false,
    },
    assistant: 'Duel',
    greeting: tx('Ask one model, by name', 'שאלו מודל אחד, בשמו'),
    subline: tx('No blind vote here: you choose the model, and it answers as itself.', 'כאן אין הצבעה עיוורת: אתם בוחרים את המודל, והוא עונה בשמו.'),
    placeholder: tx('Ask anything…', 'שאלו כל דבר…'),
    disclaimer: tx('Answers come from third-party models and can be wrong. Prompts may be shared with their makers for research.', 'התשובות מגיעות ממודלים של צד שלישי ועלולות לטעות. ייתכן שהפרומפטים יועברו ליצרנים לצורכי מחקר.'),
    models: [
        { id: 'orrery-4', name: 'Orrery-4', note: tx('Meridian Labs · first on the overall board', 'Meridian Labs · ראשון בטבלה הכללית'), badge: tx('#1', '#1') },
        { id: 'basalt-2-pro', name: 'Basalt-2 Pro', note: tx('Strata AI · first on the code board', 'Strata AI · ראשון בטבלת הקוד') },
        { id: 'wick-3-1', name: 'Wick-3.1', note: tx('Lantern Research · the best writer of the lot', 'Lantern Research · הכותב הטוב בחבורה') },
        { id: 'tessel-70b', name: 'Tessel-70B', note: tx('Commonweights · the strongest open model', 'Commonweights · המודל הפתוח החזק ביותר'), badge: tx('Open', 'פתוח') },
        { id: 'kestrel-flash', name: 'Kestrel-Flash', note: tx('Meridian Labs · fastest answers, cheapest per task', 'Meridian Labs · התשובות המהירות ביותר, הכי זול למשימה') },
    ],
    modes: [
        { id: 'search', icon: 'globe', label: tx('Web', 'רשת') },
        { id: 'compare', icon: 'compare', label: tx('Side by side', 'זה לצד זה') },
    ],
    suggestions: [
        { id: 'elo', icon: 'calculate', label: tx('How does the score work?', 'איך עובד הציון?'), prompt: tx('How do votes turn into the scores on the leaderboard?', 'איך ההצבעות הופכות לציונים בטבלה?'), answer: eloAnswer },
        { id: 'code', icon: 'code', label: tx('Which model is best at code?', 'איזה מודל הכי טוב בקוד?'), prompt: tx('Which model is best at code right now?', 'איזה מודל הכי טוב בקוד כרגע?'), answer: bestCodeAnswer },
        { id: 'prompts', icon: 'idea', label: tx('Write a prompt that splits models', 'לכתוב פרומפט שמפריד בין מודלים'), prompt: tx('Give me a test prompt that good and weak models answer differently.', 'תן לי פרומפט בדיקה שמודלים טובים וחלשים עונים עליו אחרת.'), answer: promptsAnswer },
        { id: 'open', icon: 'lock', label: tx('Open or closed models?', 'מודלים פתוחים או סגורים?'), prompt: tx('What is the difference between open and closed models on the board?', 'מה ההבדל בין מודלים פתוחים לסגורים בטבלה?'), answer: openClosedAnswer },
    ],
    conversations: [
        {
            id: 'elo',
            title: tx('How the scores work', 'איך עובדים הציונים'),
            when: 'today',
            pinned: true,
            turns: [
                { role: 'user', id: 'elo-u1', text: tx('How do votes turn into the scores on the leaderboard? Show me the maths.', 'איך ההצבעות הופכות לציונים בטבלה? תראה לי את החישוב.') },
                { role: 'assistant', id: 'elo-a1', answer: eloAnswer, model: 'orrery-4' },
            ],
        },
        {
            id: 'best-code',
            title: tx('Best model for code', 'המודל הכי טוב לקוד'),
            when: 'today',
            turns: [
                { role: 'user', id: 'code-u1', text: tx('Which model is best at code right now? I’d prefer one I can run myself.', 'איזה מודל הכי טוב בקוד כרגע? עדיף אחד שאפשר להריץ בעצמי.') },
                { role: 'assistant', id: 'code-a1', answer: bestCodeAnswer, model: 'basalt-2-pro' },
            ],
        },
        {
            id: 'test-prompts',
            title: tx('Prompts that split models', 'פרומפטים שמפרידים בין מודלים'),
            when: 'yesterday',
            turns: [
                { role: 'user', id: 'prompts-u1', text: tx('Give me a test prompt that good and weak models answer differently.', 'תן לי פרומפט בדיקה שמודלים טובים וחלשים עונים עליו אחרת.') },
                { role: 'assistant', id: 'prompts-a1', answer: promptsAnswer, model: 'wick-3-1' },
            ],
        },
        {
            id: 'sky',
            title: tx('Rematch: the blue sky', 'משחק חוזר: השמיים הכחולים'),
            when: 'yesterday',
            turns: [
                { role: 'user', id: 'sky-u1', text: tx('Explain why the sky is blue to a ten-year-old, in three sentences.', 'הסבר לילד בן עשר למה השמיים כחולים, בשלושה משפטים.') },
                { role: 'assistant', id: 'sky-a1', answer: skyAnswer, model: 'tessel-70b' },
            ],
        },
        {
            id: 'latin',
            title: tx('Is Latin worth it?', 'שווה ללמוד לטינית?'),
            when: 'week',
            turns: [
                { role: 'user', id: 'latin-u1', text: tx('Is it worth learning Latin in 2026? One paragraph.', 'שווה ללמוד לטינית ב-2026? פסקה אחת.') },
                { role: 'assistant', id: 'latin-a1', answer: latinAnswer, model: 'wick-3-1' },
            ],
        },
        {
            id: 'open-closed',
            title: tx('Open against closed', 'פתוחים מול סגורים'),
            when: 'week',
            turns: [
                { role: 'user', id: 'open-u1', text: tx('How far behind are the open models now?', 'כמה המודלים הפתוחים מפגרים עכשיו?') },
                { role: 'assistant', id: 'open-a1', answer: openClosedAnswer, model: 'kestrel-flash' },
            ],
        },
        {
            id: 'tie',
            title: tx('When to vote a tie', 'מתי להצביע תיקו'),
            when: 'month',
            turns: [
                { role: 'user', id: 'tie-u1', text: tx('Both answers were fine. Should I vote tie or just pick one?', 'שתי התשובות היו בסדר. להצביע תיקו או פשוט לבחור אחת?') },
                { role: 'assistant', id: 'tie-a1', answer: tieAnswer, model: 'kestrel-flash' },
            ],
        },
    ],
    replies: [
        { keywords: ['elo', 'score', 'rating', 'points', 'ציון', 'דירוג', 'נקודות'], answer: eloAnswer },
        { keywords: ['code', 'coding', 'programming', 'קוד', 'תכנות'], answer: bestCodeAnswer },
        { keywords: ['prompt', 'test', 'trick', 'פרומפט', 'בדיקה'], answer: promptsAnswer },
        { keywords: ['open', 'closed', 'licence', 'license', 'weights', 'פתוח', 'סגור', 'רישיון'], answer: openClosedAnswer },
        { keywords: ['latin', 'לטינית'], answer: latinAnswer },
        { keywords: ['tie', 'vote', 'תיקו', 'הצבעה', 'להצביע'], answer: tieAnswer },
    ],
    fallback,
    user: { name: 'Eitan Brooks', plan: tx('Voter · 312 votes', 'מצביע · 312 הצבעות') },
    screens: [
        {
            id: '',
            kind: 'arena',
            nav: tx('Arena', 'זירה'),
            icon: 'compare',
            title: tx('Two answers. You decide.', 'שתי תשובות. אתם מחליטים.'),
            intro: tx('Each battle is one prompt answered by two anonymous models. Vote for the better answer, and only then see who wrote it. Votes like yours build the leaderboard below.', 'כל קרב הוא פרומפט אחד ששני מודלים אנונימיים עונים עליו. הצביעו לתשובה הטובה יותר, ורק אז תראו מי כתב אותה. הצבעות כמו שלכם בונות את הטבלה שלמטה.'),
            battles: [
                {
                    id: 'sky',
                    prompt: tx('Explain why the sky is blue to a ten-year-old, in three sentences.', 'הסבר לילד בן עשר למה השמיים כחולים, בשלושה משפטים.'),
                    a: {
                        model: 'Orrery-4',
                        text: tx(
                            `Sunlight looks white, but it's really **all the colours** travelling together. When it crashes into the air, blue light gets bounced around the most — like a small ball in a pinball machine. So blue reaches your eyes from all over the sky, and that's the colour you see.`,
                            `אור השמש נראה לבן, אבל הוא בעצם **כל הצבעים** שנוסעים יחד. כשהוא מתנגש באוויר, האור הכחול מקפץ הכי הרבה — כמו כדור קטן במכונת פינבול. אז הכחול מגיע לעיניים שלך מכל השמיים, וזה הצבע שאתה רואה.`,
                        ),
                    },
                    b: {
                        model: 'Tessel-70B',
                        text: tx(
                            `The sky is blue because of **Rayleigh scattering**. Shorter wavelengths scatter more strongly off the molecules in the atmosphere, roughly in proportion to one over the wavelength to the fourth power. Blue has a shorter wavelength than red, so it dominates the light we see from the sky.`,
                            `השמיים כחולים בגלל **פיזור ריילי**. אורכי גל קצרים מתפזרים חזק יותר מהמולקולות שבאטמוספרה, בערך ביחס הפוך לחזקה הרביעית של אורך הגל. לכחול יש אורך גל קצר מזה של האדום, ולכן הוא שולט באור שאנחנו רואים מהשמיים.`,
                        ),
                    },
                },
                {
                    id: 'haiku',
                    prompt: tx('Write a haiku about a train that is late.', 'כתוב הייקו על רכבת שמאחרת.'),
                    a: {
                        model: 'Wick-3.1',
                        text: tx(
                            `*Platform four, still bare —*
*a pigeon studies the board*
*as if it could read.*`,
                            `*רציף ארבע, ריק —*
*יונה בוחנת את הלוח*
*כאילו יודעת לקרוא.*`,
                        ),
                    },
                    b: {
                        model: 'Kestrel-Flash',
                        text: tx(
                            `*The train is late now*
*I wait here on the platform*
*time moves very slow*`,
                            `*הרכבת מאחרת*
*אני מחכה על הרציף*
*הזמן זז לאט*`,
                        ),
                    },
                },
                {
                    id: 'dedupe',
                    prompt: tx('Write a JavaScript function that removes duplicates from an array and keeps the order.', 'כתוב פונקציית JavaScript שמסירה כפילויות ממערך ושומרת על הסדר.'),
                    a: {
                        model: 'Basalt-2 Pro',
                        text: tx(
                            `\`\`\`js
const unique = (items) => [...new Set(items)];
\`\`\`

A \`Set\` keeps the first time it sees each value and remembers insertion order, so spreading it back into an array gives you the items in their original order, once each. It runs in linear time.`,
                            `\`\`\`js
const unique = (items) => [...new Set(items)];
\`\`\`

\`Set\` שומר את הפעם הראשונה שבה הוא רואה כל ערך וזוכר את סדר ההכנסה, כך שפריסה שלו חזרה למערך נותנת את הפריטים בסדר המקורי, כל אחד פעם אחת. זמן הריצה ליניארי.`,
                        ),
                    },
                    b: {
                        model: 'Saffron-32B',
                        text: tx(
                            `\`\`\`js
function unique(items) {
  return items.filter((item, index) => items.indexOf(item) === index);
}
\`\`\`

This keeps an item only if this is the first index where it appears. It's easy to read, but \`indexOf\` scans the array each time, so it gets slow on long arrays.`,
                            `\`\`\`js
function unique(items) {
  return items.filter((item, index) => items.indexOf(item) === index);
}
\`\`\`

הפונקציה שומרת פריט רק אם זה המקום הראשון שבו הוא מופיע. קל לקרוא אותה, אבל \`indexOf\` סורק את המערך בכל פעם, ולכן היא נעשית איטית במערכים ארוכים.`,
                        ),
                    },
                },
                {
                    id: 'dinner',
                    prompt: tx('I have twenty minutes, eggs, spinach and feta. What’s for dinner?', 'יש לי עשרים דקות, ביצים, תרד ופטה. מה אוכלים לערב?'),
                    a: {
                        model: 'Moraine-1.5',
                        text: tx(
                            `**A spinach and feta omelette.**

1. Wilt two handfuls of spinach in a hot pan with a little oil, then take it out.
2. Beat three eggs with pepper; pour them into the pan.
3. When the edges set, add the spinach and crumble the feta over half.
4. Fold, wait a minute, serve.

No salt needed — the feta brings it.`,
                            `**חביתת תרד ופטה.**

1. מקמלים שני חופנים של תרד במחבת חמה עם מעט שמן, ומוציאים.
2. טורפים שלוש ביצים עם פלפל ויוצקים למחבת.
3. כשהשוליים מתייצבים, מוסיפים את התרד ומפוררים את הפטה על חצי.
4. מקפלים, מחכים דקה, מגישים.

אין צורך במלח — הפטה דואגת לזה.`,
                        ),
                    },
                    b: {
                        model: 'Orrery-4',
                        text: tx(
                            `Three options, all under twenty minutes:

- **Shakshuka-style green eggs** — spinach wilted with garlic, eggs cracked in, feta on top, lid on for five minutes.
- **A frittata** — the same, finished under the grill.
- **Spinach and feta scrambled eggs on toast** — the fastest, about eight minutes.

If you've got bread, go green eggs and mop the pan.`,
                            `שלוש אפשרויות, כולן פחות מעשרים דקות:

- **ביצים ירוקות בסגנון שקשוקה** — תרד מוקמל עם שום, שוברים פנימה ביצים, פטה מלמעלה, ומכסה לחמש דקות.
- **פריטטה** — אותו דבר, מסיימים בגריל של התנור.
- **ביצים מקושקשות עם תרד ופטה על טוסט** — הכי מהיר, בערך שמונה דקות.

אם יש לחם, לכו על הביצים הירוקות ונגבו את המחבת בלחם.`,
                        ),
                    },
                },
                {
                    id: 'latin',
                    prompt: tx('Is it worth learning Latin in 2026? One paragraph.', 'שווה ללמוד לטינית ב-2026? פסקה אחת.'),
                    a: {
                        model: 'Tessel-8B',
                        text: tx(
                            `Yes! Latin is the foundation of many modern languages, including Spanish, French, Italian, Portuguese and Romanian. It helps with vocabulary, grammar, law, medicine and science. It also improves critical thinking. In conclusion, learning Latin in 2026 is definitely worth it for anyone.`,
                            `כן! לטינית היא הבסיס לשפות מודרניות רבות, כולל ספרדית, צרפתית, איטלקית, פורטוגזית ורומנית. היא עוזרת באוצר מילים, דקדוק, משפטים, רפואה ומדע. היא גם משפרת חשיבה ביקורתית. לסיכום, ללמוד לטינית ב-2026 בהחלט שווה לכל אחד.`,
                        ),
                    },
                    b: {
                        model: 'Wick-3.1',
                        text: tx(
                            `Worth it if you'll enjoy it, not if you're after a shortcut. Latin makes grammar visible and lets you read two thousand years of writing in the original — but if what you want is Spanish, an hour of Spanish beats an hour of Latin. **Learn it for the reading**, and it repays you.`,
                            `שווה אם תיהנו מזה, לא אם אתם מחפשים קיצור דרך. לטינית הופכת את הדקדוק לגלוי ומאפשרת לקרוא אלפיים שנה של כתיבה במקור — אבל אם מה שאתם רוצים זה ספרדית, שעה של ספרדית עדיפה על שעה של לטינית. **למדו אותה בשביל הקריאה**, והיא תחזיר לכם.`,
                        ),
                    },
                },
            ],
            leaderboard: [
                { model: 'Orrery-4', org: 'Meridian Labs', score: 1428, votes: 61240, licence: 'closed' },
                { model: 'Basalt-2 Pro', org: 'Strata AI', score: 1415, votes: 48730, licence: 'closed' },
                { model: 'Wick-3.1', org: 'Lantern Research', score: 1391, votes: 52115, licence: 'closed' },
                { model: 'Cobalt-Coder', org: 'Strata AI', score: 1374, votes: 21980, licence: 'closed' },
                { model: 'Tessel-70B', org: 'Commonweights', score: 1352, votes: 39406, licence: 'open' },
                { model: 'Kestrel-Flash', org: 'Meridian Labs', score: 1333, votes: 44872, licence: 'closed' },
                { model: 'Saffron-32B', org: 'Kettle Collective', score: 1306, votes: 18233, licence: 'open' },
                { model: 'Moraine-1.5', org: 'Glacier Systems', score: 1287, votes: 26510, licence: 'closed' },
                { model: 'Tessel-8B', org: 'Commonweights', score: 1238, votes: 30951, licence: 'open' },
                { model: 'Driftwood-3', org: 'Tidewater AI', score: 1214, votes: 9874, licence: 'closed' },
                { model: 'Pine-12B', org: 'Northwood NLP Lab', score: 1186, votes: 7412, licence: 'open' },
                { model: 'Fennel-7B', org: 'Kettle Collective', score: 1141, votes: 12067, licence: 'open' },
            ],
        },
        { id: 'chat', kind: 'chat', nav: tx('Direct chat', "צ'אט ישיר"), icon: 'chat' },
        {
            id: 'models',
            kind: 'explore',
            nav: tx('Models', 'מודלים'),
            icon: 'trophy',
            title: tx('Every model in the arena', 'כל המודלים בזירה'),
            intro: tx('Each card is a model you can meet in a battle, or talk to by name. The score is its place on the overall board.', 'כל כרטיס הוא מודל שאפשר לפגוש בקרב, או לדבר איתו בשמו. הציון הוא המקום שלו בטבלה הכללית.'),
            categories: [
                { id: 'labs', label: tx('Frontier labs', 'מעבדות חזית') },
                { id: 'open', label: tx('Open-weight collectives', 'קולקטיבים של משקלות פתוחים') },
                { id: 'startups', label: tx('Startups', 'סטארטאפים') },
                { id: 'academic', label: tx('University labs', 'מעבדות אקדמיות') },
            ],
            featured: ['orrery-4', 'tessel-70b'],
            agents: [
                { id: 'orrery-4', icon: 'sparkle', by: 'Meridian Labs', category: 'labs', stat: '1428 · #1', name: tx('Orrery-4', 'Orrery-4'), description: tx('The all-rounder at the top of the board: careful, clear, and good at explaining itself.', 'האולראונדר בראש הטבלה: זהיר, בהיר, וטוב בהסבר של עצמו.'), greeting: tx('Orrery-4 here. Give me something hard.', 'כאן Orrery-4. תנו לי משהו קשה.'), starters: [tx('Plan a week of dinners', 'לתכנן ארוחות ערב לשבוע'), tx('Explain a contract clause', 'להסביר סעיף בחוזה')] },
                { id: 'basalt-2-pro', icon: 'code', by: 'Strata AI', category: 'labs', stat: '1415 · #2', name: tx('Basalt-2 Pro', 'Basalt-2 Pro'), description: tx('First on the code board; reads a stack trace like a novel.', 'ראשון בטבלת הקוד; קורא stack trace כמו רומן.'), greeting: tx('Paste the error and the file it points at.', 'הדביקו את השגיאה ואת הקובץ שהיא מצביעה עליו.'), starters: [tx('Why does this test fail?', 'למה הבדיקה הזו נכשלת?')] },
                { id: 'wick-3-1', icon: 'write', by: 'Lantern Research', category: 'labs', stat: '1391 · #3', name: tx('Wick-3.1', 'Wick-3.1'), description: tx('The voters’ favourite for writing: short sentences, no filler.', 'האהוב על המצביעים בכתיבה: משפטים קצרים, בלי מילוי.'), greeting: tx('What are we writing, and who will read it?', 'מה כותבים, ומי יקרא את זה?') },
                { id: 'cobalt-coder', icon: 'terminal', by: 'Strata AI', category: 'labs', stat: '1374 · #4', name: tx('Cobalt-Coder', 'Cobalt-Coder'), description: tx('Basalt’s sibling, tuned only for code; terse, fast, opinionated.', 'האח של Basalt, מכוון לקוד בלבד; תמציתי, מהיר, ובעל דעות.'), greeting: tx('Language, framework, problem.', 'שפה, פריימוורק, בעיה.') },
                { id: 'tessel-70b', icon: 'globe', by: 'Commonweights', category: 'open', stat: '1352 · #5', name: tx('Tessel-70B', 'Tessel-70B'), description: tx('The strongest model you can download and run yourself.', 'המודל החזק ביותר שאפשר להוריד ולהריץ בעצמכם.'), greeting: tx('Open weights, open questions. Ask away.', 'משקלות פתוחים, שאלות פתוחות. שאלו.'), starters: [tx('What hardware do you need?', 'איזו חומרה צריך בשבילך?')] },
                { id: 'kestrel-flash', icon: 'bolt', by: 'Meridian Labs', category: 'labs', stat: '1333 · #6', name: tx('Kestrel-Flash', 'Kestrel-Flash'), description: tx('Orrery’s quick little sibling: answers before you’ve finished reading the question.', 'האח הקטן והמהיר של Orrery: עונה לפני שסיימתם לקרוא את השאלה.'), greeting: tx('Quick question? Quick answer.', 'שאלה מהירה? תשובה מהירה.') },
                { id: 'saffron-32b', icon: 'food', by: 'Kettle Collective', category: 'open', stat: '1306 · #7', name: tx('Saffron-32B', 'Saffron-32B'), description: tx('A mid-sized open model that fits on one good graphics card.', 'מודל פתוח בגודל בינוני שנכנס על כרטיס גרפי טוב אחד.'), greeting: tx('Small enough to run at home, big enough to help.', 'קטן מספיק כדי לרוץ בבית, גדול מספיק כדי לעזור.') },
                { id: 'moraine-1-5', icon: 'science', by: 'Glacier Systems', category: 'startups', stat: '1287 · #8', name: tx('Moraine-1.5', 'Moraine-1.5'), description: tx('A young startup’s model that wins more cooking and how-to battles than its score suggests.', 'המודל של סטארטאפ צעיר שמנצח בקרבות בישול והדרכה יותר ממה שהציון שלו מרמז.'), greeting: tx('Tell me what you’re trying to make.', 'ספרו לי מה אתם מנסים להכין.') },
                { id: 'driftwood-3', icon: 'explore', by: 'Tidewater AI', category: 'startups', stat: '1214 · #10', name: tx('Driftwood-3', 'Driftwood-3'), description: tx('Built for travel and local questions; new to the arena this month.', 'נבנה לשאלות על טיולים ומקומות; חדש בזירה החודש.'), greeting: tx('Where are you headed?', 'לאן נוסעים?') },
                { id: 'pine-12b', icon: 'school', by: 'Northwood NLP Lab', category: 'academic', stat: '1186 · #11', name: tx('Pine-12B', 'Pine-12B'), description: tx('A university lab’s open model, trained only on text it may share.', 'מודל פתוח של מעבדה אוניברסיטאית, שאומן רק על טקסטים שמותר לו לשתף.'), greeting: tx('Every source I learned from is listed. Ask me about any of them.', 'כל מקור שלמדתי ממנו רשום. שאלו אותי על כל אחד מהם.') },
            ],
        },
    ],
};
