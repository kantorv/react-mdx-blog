import type { Answer, ChatApp } from '../chatTypes';
import { tx } from './text';

/*
  Hearth — a self-hosted, open-source chat for your own models, after Open
  WebUI (dark and dense, everything in the sidebar, Ollama-style model
  tags, tool calls folded into one line, a version under the composer),
  HuggingChat (`org/model` names, capability badges, an auto router, MCP
  servers as a first-class list) and LibreChat (an admin who wires the
  endpoints, functions beside tools). Everything runs on the reader's own
  machine: the answers say so.
*/

/** Machine text, the same in both languages. */
const same = (text: string) => tx(text, text);

const notesAnswer: Answer = {
    steps: [
        { id: 'list', icon: 'folder', label: tx('Listed the folder', 'רשימת התיקייה'), detail: 'fs.list_dir(path="~/notes/meetings/2026-11")', result: tx('Four notes from this week.', 'ארבע רשימות מהשבוע.') },
        { id: 'read', icon: 'doc', label: tx('Read four notes', 'קריאת ארבע רשימות'), detail: 'fs.read_file(path="~/notes/meetings/2026-11/*.md")', result: tx('3,180 words in all.', '3,180 מילים בסך הכול.') },
    ],
    text: tx(
        `I read the four notes in \`~/notes/meetings/2026-11\` — nothing left this machine. The week in short:

**Decided**
- The NAS move goes ahead on **Sunday 7 December**; Lior owns the cut-over.
- Backups switch from nightly to every six hours.

**Still open**
- Whether to keep the old router as a spare (Tamar and Omer disagree).
- Who renews the domain before it lapses on 15 December.

**Your actions**
1. Order the second 8 TB drive.
2. Write the restore test for the photo library.`,
        `קראתי את ארבע הרשימות ב-\`~/notes/meetings/2026-11\` — שום דבר לא יצא מהמחשב הזה. השבוע בקצרה:

**הוחלט**
- המעבר ל-NAS יוצא לדרך ב**יום ראשון, 7 בדצמבר**; ליאור אחראי על ההעברה.
- הגיבויים עוברים מפעם בלילה לכל שש שעות.

**עדיין פתוח**
- האם לשמור את הראוטר הישן כרזרבה (תמר ועומר חלוקים).
- מי מחדש את הדומיין לפני שהוא פג ב-15 בדצמבר.

**המשימות שלך**
1. להזמין את הכונן השני של 8 TB.
2. לכתוב בדיקת שחזור לספריית התמונות.`,
    ),
    followUps: [tx('Turn the actions into a checklist note', 'להפוך את המשימות לרשימת סימון'), tx('Who said what about the router?', 'מי אמר מה על הראוטר?')],
};

const composeFile = `services:
  hearth:
    image: ghcr.example/hearth/hearth:0.9.2
    ports:
      - "3000:8080"
    environment:
      - MODEL_RUNTIME_URL=http://runtime:11434
      - ENABLE_SIGNUP=false
    volumes:
      - hearth-data:/app/data
    depends_on:
      - runtime
    restart: unless-stopped

  runtime:
    image: ghcr.example/kiln/kiln:0.14
    volumes:
      - models:/root/.kiln
    deploy:
      resources:
        reservations:
          devices:
            - driver: nvidia
              count: all
              capabilities: [gpu]
    restart: unless-stopped

volumes:
  hearth-data:
  models:
`;

const composeAnswer: Answer = {
    steps: [{ id: 'gpu', icon: 'terminal', label: tx('Checked the GPU', 'בדיקת הכרטיס הגרפי'), detail: 'shell.run(cmd="nvidia-smi --query-gpu=name,memory.total --format=csv")', result: tx('One card, 12 GB.', 'כרטיס אחד, 12 GB.') }],
    text: tx(
        `Here's a compose file that runs Hearth and the model runtime side by side, with the runtime on your GPU. It's open beside the chat.

1. Install the NVIDIA container toolkit once, so Docker can see the card.
2. Save the file as \`compose.yaml\` and run \`docker compose up -d\`.
3. Open \`http://localhost:3000\` — the first account you create becomes the admin.

Sign-ups are **off** (\`ENABLE_SIGNUP=false\`), so nobody else on your network can make an account. Models live in the \`models\` volume and survive upgrades.`,
        `הנה קובץ compose שמריץ את Hearth ואת סביבת הריצה של המודלים זה לצד זה, כשסביבת הריצה על הכרטיס הגרפי. הוא פתוח ליד הצ'אט.

1. התקינו פעם אחת את NVIDIA container toolkit, כדי ש-Docker יראה את הכרטיס.
2. שמרו את הקובץ בשם \`compose.yaml\` והריצו \`docker compose up -d\`.
3. פתחו את \`http://localhost:3000\` — החשבון הראשון שתיצרו יהיה המנהל.

ההרשמה **כבויה** (\`ENABLE_SIGNUP=false\`), כך שאף אחד אחר ברשת שלכם לא יוכל לפתוח חשבון. המודלים נשמרים ב-volume בשם \`models\` ושורדים שדרוגים.`,
    ),
    artifact: { id: 'compose', kind: 'code', title: tx('Hearth with a GPU runtime', 'Hearth עם סביבת ריצה על GPU'), language: 'yaml', file: 'compose.yaml', body: composeFile },
    followUps: [tx('Add a reverse proxy with HTTPS', 'להוסיף reverse proxy עם HTTPS'), tx('Run it without a GPU', 'להריץ בלי GPU')],
};

const quantAnswer: Answer = {
    thought: {
        seconds: 11,
        lines: [
            tx('12 GB of VRAM, and they want the 14B coder for long files — so context matters as much as weights.', '12 GB של זיכרון גרפי, והוא רוצה את מודל הקוד של 14B לקבצים ארוכים — אז ההקשר חשוב כמו המשקלים.'),
            tx('Weights at q4 are about 8.5 GB; the KV cache for 16k tokens adds roughly 2.5 GB.', 'המשקלים ב-q4 הם בערך 8.5 GB; זיכרון ה-KV ל-16k טוקנים מוסיף בערך 2.5 GB.'),
            tx('q5 fits only with a short context; q8 spills to the CPU and gets slow.', 'q5 נכנס רק עם הקשר קצר; q8 גולש למעבד ונהיה איטי.'),
        ],
    },
    text: tx(
        `On a 12 GB card, take **\`tern-coder:14b-q4_K_M\`**. It leaves room for a 16k-token context, which is what you want for whole files.

| Tag | Weights | Fits 12 GB with 16k context? | Speed here |
| --- | --- | --- | --- |
| \`14b-q4_K_M\` | 8.5 GB | Yes | ~38 tokens/s |
| \`14b-q5_K_M\` | 10.1 GB | Only at 4k | ~33 tokens/s |
| \`14b-q8_0\` | 15.0 GB | No — spills to RAM | ~6 tokens/s |

The quality gap between q4 and q5 is small for code; the gap between "on the GPU" and "half on the CPU" is not.`,
        `על כרטיס של 12 GB, קחו את **\`tern-coder:14b-q4_K_M\`**. הוא משאיר מקום להקשר של 16k טוקנים, וזה מה שצריך לקבצים שלמים.

| תגית | משקלים | נכנס ב-12 GB עם הקשר של 16k? | מהירות כאן |
| --- | --- | --- | --- |
| \`14b-q4_K_M\` | 8.5 GB | כן | ~38 טוקנים לשנייה |
| \`14b-q5_K_M\` | 10.1 GB | רק ב-4k | ~33 טוקנים לשנייה |
| \`14b-q8_0\` | 15.0 GB | לא — גולש לזיכרון הרגיל | ~6 טוקנים לשנייה |

ההבדל באיכות בין q4 ל-q5 קטן כשמדובר בקוד; ההבדל בין "על ה-GPU" ל"חצי על המעבד" — לא.`,
    ),
    followUps: [tx('Pull the q4 tag now', 'להוריד עכשיו את תגית ה-q4')],
};

const releaseAnswer: Answer = {
    steps: [
        { id: 'search', icon: 'search', label: tx('Searched the web', 'חיפוש ברשת'), detail: 'web_search(query="kiln 0.14 release notes")', result: tx('Five results; the changelog and two write-ups.', 'חמש תוצאות; יומן השינויים ושתי סקירות.') },
        { id: 'fetch', icon: 'web', label: tx('Read the changelog', 'קריאת יומן השינויים'), detail: 'web_fetch(url="https://kiln.example/changelog#0-14")' },
        { id: 'local', icon: 'terminal', label: tx('Checked your version', 'בדיקת הגרסה שלך'), detail: 'shell.run(cmd="kiln --version")', result: same('kiln 0.13.4') },
    ],
    sources: [
        { id: 's1', title: tx('kiln changelog — 0.14', 'יומן השינויים של kiln — 0.14'), site: 'kiln.example' },
        { id: 's2', title: tx('Flash attention on by default: what it means for VRAM', 'Flash attention כברירת מחדל: מה זה אומר לזיכרון הגרפי'), site: 'localmodels.example' },
        { id: 's3', title: tx('Upgrading kiln without losing your models', 'שדרוג kiln בלי לאבד את המודלים'), site: 'selfhosted-notes.example' },
        { id: 's4', title: tx('Issue 2210: structured output with tools', 'תקלה 2210: פלט מובנה עם כלים'), site: 'code.kiln.example' },
    ],
    text: tx(
        `You're on **0.13.4**; 0.14 came out on 19 November. What matters for you [1]:

- **Flash attention is on by default.** Long contexts take noticeably less VRAM — about a fifth less at 16k on your card [2].
- **Tool calls and JSON output work together**, so a model can call a tool and still answer in a schema [4].
- **Models move to a new folder layout.** The first start migrates them; it takes a few minutes and needs free disk space equal to your largest model [3].

Upgrading is a \`docker compose pull && docker compose up -d\`. Hearth itself needs no change.`,
        `אתם על **0.13.4**; גרסה 0.14 יצאה ב-19 בנובמבר. מה שחשוב לכם [1]:

- **Flash attention פועל כברירת מחדל.** הקשרים ארוכים לוקחים פחות זיכרון גרפי באופן מורגש — בערך חמישית פחות ב-16k על הכרטיס שלכם [2].
- **קריאות לכלים ופלט JSON עובדים יחד**, כך שמודל יכול לקרוא לכלי ועדיין לענות לפי סכמה [4].
- **המודלים עוברים למבנה תיקיות חדש.** ההפעלה הראשונה מעבירה אותם; זה לוקח כמה דקות ודורש מקום פנוי בדיסק כגודל המודל הגדול ביותר שלכם [3].

השדרוג הוא \`docker compose pull && docker compose up -d\`. ב-Hearth עצמו לא צריך לשנות כלום.`,
    ),
    followUps: [tx('How much free disk do I have?', 'כמה מקום פנוי יש לי בדיסק?')],
};

const piiFilter = `"""
title: Redact personal details
author: omer
version: 0.3.0
"""

import re
from pydantic import BaseModel

PATTERNS = {
    "email": re.compile(r"[\\w.+-]+@[\\w-]+\\.[\\w.]+"),
    "phone": re.compile(r"\\+?\\d[\\d\\s-]{7,}\\d"),
    "id": re.compile(r"\\b\\d{9}\\b"),
}


class Filter:
    class Valves(BaseModel):
        enabled: bool = True
        placeholder: str = "[redacted {kind}]"

    def __init__(self) -> None:
        self.valves = self.Valves()

    def redact(self, text: str) -> str:
        for kind, pattern in PATTERNS.items():
            text = pattern.sub(self.valves.placeholder.format(kind=kind), text)
        return text

    def inlet(self, body: dict) -> dict:
        """Runs on every message before it reaches a model."""
        if not self.valves.enabled:
            return body
        for message in body.get("messages", []):
            if message.get("role") == "user":
                message["content"] = self.redact(message["content"])
        return body
`;

const piiAnswer: Answer = {
    steps: [{ id: 'docs', icon: 'doc', label: tx('Read the functions guide', 'קריאת המדריך לפונקציות'), detail: 'docs.search(query="filter function inlet valves")', result: tx('Filters get an inlet and an outlet; settings are valves.', 'למסננים יש inlet ו-outlet; ההגדרות הן valves.') }],
    text: tx(
        `Here's a **filter function**: it runs on every message in \`inlet\`, before the model sees it, and swaps emails, phone numbers and nine-digit ID numbers for a placeholder. It's open beside the chat.

To add it: **Admin → Functions → +**, paste it, save, then switch it on for the models you want — or globally.

Two things to know:
- It runs in Hearth's own Python, on this server; nothing is sent anywhere.
- The patterns are deliberately simple. They'll catch \`dana@example.org\` and \`054-123-4567\`, not a name.`,
        `הנה **פונקציית סינון**: היא רצה על כל הודעה ב-\`inlet\`, לפני שהמודל רואה אותה, ומחליפה כתובות אימייל, מספרי טלפון ומספרי זהות בני תשע ספרות בממלא מקום. היא פתוחה ליד הצ'אט.

כדי להוסיף אותה: **ניהול ← פונקציות ← +**, מדביקים, שומרים, ומפעילים אותה למודלים שרוצים — או לכולם.

שני דברים שכדאי לדעת:
- היא רצה ב-Python של Hearth עצמו, על השרת הזה; שום דבר לא נשלח לשום מקום.
- התבניות פשוטות בכוונה. הן יתפסו את \`dana@example.org\` ואת \`054-123-4567\`, אבל לא שם.`,
    ),
    artifact: { id: 'pii-filter', kind: 'code', title: tx('Redact personal details', 'השחרת פרטים אישיים'), language: 'python', file: 'redact_pii.py', body: piiFilter },
    followUps: [tx('Also redact the answers', 'להשחיר גם את התשובות'), tx('Add credit-card numbers', 'להוסיף מספרי כרטיסי אשראי')],
};

const rackAnswer: Answer = {
    text: tx(
        `From the photo, top to bottom:

1. **A 24-port switch** — ports 1–9 lit, port 12 amber (a link running at 100 Mb/s; check that cable).
2. **A patch panel**, labelled by hand; two labels have fallen off (ports 7 and 8).
3. **The router**, with the WAN cable in the second port, not the first.
4. **A small four-bay NAS**, one bay empty.

The cable hanging loose at the bottom right isn't plugged into anything. I looked at the image here, with \`lumo-vision\`; it wasn't uploaded anywhere.`,
        `מהתמונה, מלמעלה למטה:

1. **מתג של 24 פורטים** — פורטים 1–9 דולקים, פורט 12 בכתום (חיבור שרץ ב-100 Mb/s; כדאי לבדוק את הכבל הזה).
2. **פאנל חיבורים**, עם תוויות בכתב יד; שתי תוויות נפלו (פורטים 7 ו-8).
3. **הראוטר**, כשכבל ה-WAN בפורט השני ולא בראשון.
4. **NAS קטן עם ארבעה תאים**, תא אחד ריק.

הכבל שמשתלשל בפינה הימנית התחתונה לא מחובר לשום דבר. בדקתי את התמונה כאן, עם \`lumo-vision\`; היא לא הועלתה לשום מקום.`,
    ),
    followUps: [tx('Make labels for the patch panel', 'להכין תוויות לפאנל החיבורים')],
};

const queryAnswer: Answer = {
    steps: [
        { id: 'explain', icon: 'database', label: tx('Ran the plan', 'הרצת תוכנית השאילתה'), detail: 'postgres.query(sql="EXPLAIN ANALYZE SELECT … FROM readings WHERE sensor_id = 42 …")', result: tx('Sequential scan over 18.4 million rows, 2.9 s.', 'סריקה רציפה על 18.4 מיליון שורות, 2.9 שניות.') },
        { id: 'indexes', icon: 'database', label: tx('Listed the indexes', 'רשימת האינדקסים'), detail: 'postgres.query(sql="SELECT indexdef FROM pg_indexes WHERE tablename = \'readings\'")', result: tx('Only the primary key.', 'רק המפתח הראשי.') },
    ],
    text: tx(
        `It's reading the whole table: there's no index on \`sensor_id\`, so every query scans all **18.4 million** rows. Add one that matches how you filter and sort:

\`\`\`sql
CREATE INDEX CONCURRENTLY readings_sensor_time
    ON readings (sensor_id, recorded_at DESC);
\`\`\`

\`CONCURRENTLY\` builds it without locking the table, so the sensors keep writing. Expect the query to drop from about 3 s to a few milliseconds.`,
        `היא קוראת את כל הטבלה: אין אינדקס על \`sensor_id\`, ולכן כל שאילתה סורקת את כל **18.4 מיליון** השורות. הוסיפו אינדקס שמתאים לאופן שבו אתם מסננים וממיינים:

\`\`\`sql
CREATE INDEX CONCURRENTLY readings_sensor_time
    ON readings (sensor_id, recorded_at DESC);
\`\`\`

\`CONCURRENTLY\` בונה אותו בלי לנעול את הטבלה, כך שהחיישנים ממשיכים לכתוב. השאילתה אמורה לרדת מבערך 3 שניות לכמה מילישניות.`,
    ),
    drafts: [
        tx(
            `No index on \`sensor_id\` — Postgres scans all 18.4 M rows. Run \`CREATE INDEX CONCURRENTLY readings_sensor_time ON readings (sensor_id, recorded_at DESC);\` and it'll be milliseconds.`,
            `אין אינדקס על \`sensor_id\` — Postgres סורק את כל 18.4 מיליון השורות. הריצו \`CREATE INDEX CONCURRENTLY readings_sensor_time ON readings (sensor_id, recorded_at DESC);\` וזה ירד למילישניות.`,
        ),
        tx(
            `Two ways to fix it, from cheapest:

1. **An index** on \`(sensor_id, recorded_at DESC)\` — minutes to build, fixes this query.
2. **Partition by month** — more work, but old months can be dropped in one statement and every query touches less data.

Start with the index; partition if the table passes a hundred million rows.`,
            `שתי דרכים לתקן, מהזולה ביותר:

1. **אינדקס** על \`(sensor_id, recorded_at DESC)\` — כמה דקות לבנות, ומתקן את השאילתה הזו.
2. **חלוקה למחיצות לפי חודש** — יותר עבודה, אבל חודשים ישנים נמחקים בפקודה אחת וכל שאילתה נוגעת בפחות נתונים.

התחילו באינדקס; עברו למחיצות אם הטבלה עוברת מאה מיליון שורות.`,
        ),
    ],
};

const fallback: Answer = {
    text: tx(
        `This Hearth is a template, so no model is loaded and I can't really read your message.

On your own server, the model you picked would answer here — on your hardware, with the tools you've switched on shown as one folded line above the reply. Try a suggestion on a new chat to see one.`,
        `ה-Hearth הזה הוא תבנית, ולכן אין מודל טעון ואני לא באמת יכול לקרוא את ההודעה שלך.

בשרת שלכם, המודל שבחרתם היה עונה כאן — על החומרה שלכם, כשהכלים שהפעלתם מוצגים בשורה מקופלת אחת מעל התשובה. נסו הצעה בצ'אט חדש כדי לראות דוגמה.`,
    ),
};

export const hearth: ChatApp = {
    id: 'hearth',
    name: 'Hearth',
    kind: tx('A self-hosted chat for your own models: local, with tools', "צ'אט באירוח עצמי למודלים שלכם: מקומי, עם כלים"),
    follows: ['Open WebUI', 'HuggingChat', 'LibreChat'],
    look: {
        scheme: 'dark',
        type: 'sans',
        slot: 3,
        corners: 'soft',
        nav: 'list',
        navTone: 'sunken',
        turns: 'plain',
        composer: 'pill',
        empty: 'center',
        send: 'primary',
        backdrop: 'plain',
        density: 'compact',
        avatar: true,
    },
    assistant: 'Hearth',
    greeting: tx('ember-3:8b', 'ember-3:8b'),
    subline: tx('Loaded and running on this machine. Nothing you type leaves it.', 'טעון ורץ על המחשב הזה. שום דבר שתקלידו לא יוצא ממנו.'),
    placeholder: tx('Send a message', 'שלחו הודעה'),
    disclaimer: tx('Hearth v0.9.2 · Models run on your hardware and can be wrong.', 'Hearth v0.9.2 · המודלים רצים על החומרה שלכם ויכולים לטעות.'),
    models: [
        { id: 'auto', name: 'hearth/auto', note: tx('Sends each message to the local model that fits it', 'שולח כל הודעה למודל המקומי שמתאים לה'), badge: tx('Router', 'נתב') },
        { id: 'ember', name: 'hearth/ember-3:8b', note: tx('The default: quick everyday chat in 5 GB', 'ברירת המחדל: צ\'אט יומיומי ומהיר ב-5 GB') },
        { id: 'sage', name: 'oakleaf/sage:70b-q4', note: tx('Big and careful; needs about 40 GB', 'גדול וזהיר; צריך בערך 40 GB'), badge: tx('Slow', 'איטי') },
        { id: 'tern', name: 'tidewater/tern-coder:14b-q4_K_M', note: tx('Code, shell and SQL', 'קוד, shell ו-SQL') },
        { id: 'lumo', name: 'brightfield/lumo-vision:11b', note: tx('Reads images and screenshots', 'קורא תמונות וצילומי מסך'), badge: tx('Vision', 'ראייה') },
    ],
    modes: [
        { id: 'web', icon: 'globe', label: tx('Web search', 'חיפוש ברשת') },
        { id: 'tools', icon: 'tune', label: tx('Tools', 'כלים') },
    ],
    suggestions: [
        { id: 'notes', icon: 'folder', label: tx("Sum up this week's meeting notes", 'לסכם את רשימות הפגישות של השבוע'), prompt: tx('Read my meeting notes from this week and sum them up', 'קרא את רשימות הפגישות שלי מהשבוע וסכם אותן'), answer: notesAnswer },
        { id: 'compose', icon: 'terminal', label: tx('A compose file with GPU', 'קובץ compose עם GPU'), prompt: tx('Write a Docker compose file for Hearth with the runtime on my GPU', 'כתוב קובץ Docker compose ל-Hearth עם סביבת הריצה על ה-GPU שלי'), answer: composeAnswer },
        { id: 'quant', icon: 'memory', label: tx('Which quant fits 12 GB?', 'איזו קוונטיזציה נכנסת ב-12 GB?'), prompt: tx('Which quant of tern-coder 14b should I run on a 12 GB card?', 'איזו קוונטיזציה של tern-coder 14b כדאי להריץ על כרטיס של 12 GB?'), answer: quantAnswer },
        { id: 'pii', icon: 'shield', label: tx('A filter that hides personal details', 'מסנן שמסתיר פרטים אישיים'), prompt: tx('Write a filter function that redacts emails and phone numbers before the model sees them', 'כתוב פונקציית סינון שמשחירה אימיילים ומספרי טלפון לפני שהמודל רואה אותם'), answer: piiAnswer },
    ],
    conversations: [
        {
            id: 'notes',
            title: tx('This week’s meetings', 'הפגישות של השבוע'),
            when: 'today',
            pinned: true,
            project: 'filesystem',
            turns: [
                { role: 'user', id: 'notes-u1', text: tx('Read my meeting notes from this week and sum them up. What do I have to do?', 'קרא את רשימות הפגישות שלי מהשבוע וסכם אותן. מה אני צריך לעשות?') },
                { role: 'assistant', id: 'notes-a1', answer: notesAnswer, model: 'ember' },
            ],
        },
        {
            id: 'compose',
            title: tx('Compose file with GPU', 'קובץ compose עם GPU'),
            when: 'today',
            project: 'shell',
            turns: [
                { role: 'user', id: 'compose-u1', text: tx("Write a Docker compose file for Hearth with the runtime on my GPU. I don't want strangers signing up.", 'כתוב קובץ Docker compose ל-Hearth עם סביבת הריצה על ה-GPU שלי. אני לא רוצה שזרים יירשמו.') },
                { role: 'assistant', id: 'compose-a1', answer: composeAnswer, model: 'tern' },
            ],
        },
        {
            id: 'quant',
            title: tx('Quant for a 12 GB card', 'קוונטיזציה לכרטיס של 12 GB'),
            when: 'yesterday',
            turns: [
                { role: 'user', id: 'quant-u1', text: tx('Which quant of tern-coder 14b should I run on a 12 GB card? I paste whole files.', 'איזו קוונטיזציה של tern-coder 14b כדאי להריץ על כרטיס של 12 GB? אני מדביק קבצים שלמים.') },
                { role: 'assistant', id: 'quant-a1', answer: quantAnswer, model: 'sage' },
            ],
        },
        {
            id: 'release',
            title: tx('What’s new in kiln 0.14', 'מה חדש ב-kiln 0.14'),
            when: 'week',
            project: 'web-search',
            turns: [
                { role: 'user', id: 'release-u1', text: tx("What changed in kiln 0.14, and should I upgrade?", 'מה השתנה ב-kiln 0.14, וכדאי לי לשדרג?') },
                { role: 'assistant', id: 'release-a1', answer: releaseAnswer, model: 'ember' },
            ],
        },
        {
            id: 'pii',
            title: tx('PII filter function', 'פונקציית סינון לפרטים אישיים'),
            when: 'week',
            project: 'redact-pii',
            turns: [
                { role: 'user', id: 'pii-u1', text: tx('Write a filter function that redacts emails, phone numbers and ID numbers before any model sees them.', 'כתוב פונקציית סינון שמשחירה אימיילים, מספרי טלפון ומספרי זהות לפני שמודל כלשהו רואה אותם.') },
                { role: 'assistant', id: 'pii-a1', answer: piiAnswer, model: 'tern' },
            ],
        },
        {
            id: 'rack',
            title: tx('What’s in the rack photo', 'מה יש בתמונת הארון'),
            when: 'month',
            turns: [
                { role: 'user', id: 'rack-u1', text: tx("What's in this photo of my rack? Anything wrong?", 'מה יש בתמונה הזו של ארון התקשורת שלי? משהו לא בסדר?'), files: [{ name: 'rack.jpg', kind: 'image', size: '3.4 MB' }] },
                { role: 'assistant', id: 'rack-a1', answer: rackAnswer, model: 'lumo' },
            ],
        },
        {
            id: 'query',
            title: tx('Slow sensor query', 'שאילתת חיישנים איטית'),
            when: 'month',
            project: 'postgres',
            turns: [
                { role: 'user', id: 'query-u1', text: tx('Why is the readings query for one sensor so slow? It takes three seconds.', 'למה השאילתה של הקריאות לחיישן אחד כל כך איטית? היא לוקחת שלוש שניות.') },
                { role: 'assistant', id: 'query-a1', answer: queryAnswer, model: 'tern' },
            ],
        },
    ],
    replies: [
        { keywords: ['docker', 'compose', 'install', 'gpu', 'התקנה'], answer: composeAnswer },
        { keywords: ['quant', 'vram', 'q4', 'memory', 'קוונטיזציה', 'זיכרון'], answer: quantAnswer },
        { keywords: ['notes', 'meeting', 'summar', 'רשימות', 'פגישה', 'סכם'], answer: notesAnswer },
        { keywords: ['pii', 'redact', 'privacy', 'filter', 'פרטיות', 'מסנן', 'להשחיר'], answer: piiAnswer },
        { keywords: ['sql', 'postgres', 'query', 'slow', 'שאילתה', 'איטי'], answer: queryAnswer },
        { keywords: ['release', 'upgrade', 'update', 'kiln', 'שדרוג', 'גרסה'], answer: releaseAnswer },
    ],
    fallback,
    user: { name: 'Omer Avraham', plan: tx('Admin · homelab', 'מנהל · שרת ביתי') },
    screens: [
        { id: '', kind: 'chat', nav: tx('New chat', "צ'אט חדש"), icon: 'chat' },
        {
            id: 'models',
            kind: 'explore',
            nav: tx('Models', 'מודלים'),
            icon: 'memory',
            title: tx('Models', 'מודלים'),
            intro: tx('Every model pulled to this server. Pick one to start a chat with it; nothing is downloaded until you do.', 'כל המודלים שהורדו לשרת הזה. בחרו אחד כדי לפתוח איתו צ\'אט; שום דבר לא יורד עד שתבחרו.'),
            categories: [
                { id: 'chat', label: tx('Chat', "צ'אט") },
                { id: 'code', label: tx('Code', 'קוד') },
                { id: 'vision', label: tx('Vision', 'ראייה') },
                { id: 'embedding', label: tx('Embedding', 'הטמעה') },
            ],
            featured: ['ember', 'tern'],
            agents: [
                { id: 'ember', icon: 'chat', by: 'hearth', category: 'chat', stat: '4.9 GB', name: same('ember-3:8b'), description: tx('The everyday default: quick answers, good at summaries, fits on most cards.', 'ברירת המחדל היומיומית: תשובות מהירות, טוב בסיכומים, נכנס ברוב הכרטיסים.'), greeting: tx('ember-3:8b is loaded. What do you need?', 'ember-3:8b טעון. מה צריך?'), starters: [tx('Sum up a long article', 'לסכם מאמר ארוך'), tx('Draft a reply to an email', 'לנסח תשובה למייל')] },
                { id: 'sage', icon: 'think', by: 'oakleaf', category: 'chat', stat: '39.6 GB', name: same('sage:70b-q4'), description: tx('Slower and more careful: long reasoning, planning, hard questions. Needs two cards or a lot of RAM.', 'איטי וזהיר יותר: חשיבה ארוכה, תכנון, שאלות קשות. צריך שני כרטיסים או הרבה זיכרון.'), greeting: tx('sage:70b is warming up — the first answer takes a moment.', 'sage:70b מתחמם — התשובה הראשונה לוקחת רגע.') },
                { id: 'wren', icon: 'bolt', by: 'hearth', category: 'chat', stat: '2.0 GB', name: same('wren:3b'), description: tx('Tiny and fast; runs on a laptop without a GPU.', 'קטנטן ומהיר; רץ על מחשב נייד בלי GPU.'), greeting: tx('wren:3b, at your service.', 'wren:3b, לשירותך.') },
                { id: 'tern', icon: 'code', by: 'tidewater', category: 'code', stat: '8.5 GB', name: same('tern-coder:14b-q4_K_M'), description: tx('Writes and reviews code, shell scripts and SQL; long context for whole files.', 'כותב ובודק קוד, סקריפטים של shell ו-SQL; הקשר ארוך לקבצים שלמים.'), greeting: tx('Paste a file or describe the change.', 'הדביקו קובץ או תארו את השינוי.'), starters: [tx('Explain this stack trace', 'להסביר את ה-stack trace הזה'), tx('Write a systemd unit', 'לכתוב יחידת systemd')] },
                { id: 'tern-sql', icon: 'database', by: 'tidewater', category: 'code', stat: '4.1 GB', name: same('tern-sql:7b'), description: tx('Small and sharp at SQL: reads your schema, writes the query.', 'קטן וחד ב-SQL: קורא את הסכמה וכותב את השאילתה.'), greeting: tx('Which database, and what do you want out of it?', 'איזה מסד נתונים, ומה רוצים ממנו?') },
                { id: 'lumo', icon: 'image', by: 'brightfield', category: 'vision', stat: '7.2 GB', name: same('lumo-vision:11b'), description: tx('Reads photos, screenshots and scanned pages; describes and transcribes.', 'קורא תמונות, צילומי מסך ודפים סרוקים; מתאר ומתמלל.'), greeting: tx('Send me an image.', 'שלחו לי תמונה.') },
                { id: 'minnow', icon: 'search', by: 'hearth', category: 'embedding', stat: '0.3 GB', name: same('minnow-embed:v2'), description: tx('Turns your documents into vectors for search over your own files.', 'הופך את המסמכים שלכם לווקטורים לחיפוש בקבצים שלכם.'), greeting: tx('Embedding models don’t chat; I index your files for the others.', 'מודלי הטמעה לא מנהלים שיחה; אני ממפתח את הקבצים שלכם בשביל האחרים.') },
                { id: 'bridge', icon: 'translate', by: 'oakleaf', category: 'embedding', stat: '1.1 GB', name: same('bridge-embed:m'), description: tx('Embeddings across fifty languages, Hebrew included.', 'הטמעות בחמישים שפות, כולל עברית.'), greeting: tx('I index documents in any of fifty languages.', 'אני ממפתח מסמכים בכל אחת מחמישים שפות.') },
            ],
        },
        {
            id: 'tools',
            kind: 'library',
            nav: tx('Tools', 'כלים'),
            icon: 'tune',
            title: tx('Tools and servers', 'כלים ושרתים'),
            intro: tx('MCP servers, single tools and Python functions the models may call. Each lists the chats that used it.', 'שרתי MCP, כלים בודדים ופונקציות Python שהמודלים יכולים לקרוא להם. ליד כל אחד מופיעים הצ\'אטים שהשתמשו בו.'),
            action: tx('Add a server', 'הוספת שרת'),
            newItem: tx('Calendar (CalDAV)', 'יומן (CalDAV)'),
            filters: [
                { id: 'servers', label: tx('MCP servers', 'שרתי MCP') },
                { id: 'tools', label: tx('Tools', 'כלים') },
                { id: 'functions', label: tx('Functions', 'פונקציות') },
            ],
            items: [
                { id: 'filesystem', icon: 'folder', filter: 'servers', title: tx('Files', 'קבצים'), text: tx('Read-only access to ~/notes and ~/docs.', 'גישת קריאה בלבד ל-~/notes ול-~/docs.'), meta: tx('stdio · 4 tools · on', 'stdio · 4 כלים · פעיל') },
                { id: 'postgres', icon: 'database', filter: 'servers', title: tx('Postgres (sensors)', 'Postgres (חיישנים)'), text: tx('Queries the sensors database as a read-only user.', 'מריץ שאילתות על מסד החיישנים כמשתמש לקריאה בלבד.'), meta: tx('http · 3 tools · on', 'http · 3 כלים · פעיל') },
                { id: 'git', icon: 'code', filter: 'servers', title: tx('Git', 'Git'), text: tx('Logs, diffs and blame in the repositories under ~/src.', 'לוגים, הבדלים ו-blame במאגרים שתחת ~/src.'), meta: tx('stdio · 6 tools · off', 'stdio · 6 כלים · כבוי') },
                { id: 'home', icon: 'home', filter: 'servers', title: tx('Home automation', 'אוטומציה ביתית'), text: tx('Lights, thermostat and the door sensor. Asks before switching anything.', 'אורות, תרמוסטט וחיישן הדלת. שואל לפני שמדליק או מכבה משהו.'), meta: tx('http · 9 tools · on', 'http · 9 כלים · פעיל') },
                { id: 'web-search', icon: 'search', filter: 'tools', title: tx('Web search', 'חיפוש ברשת'), text: tx('Through your own search instance; no account, no tracking.', 'דרך מנוע החיפוש שלכם; בלי חשבון, בלי מעקב.'), meta: tx('Used 214 times this month', 'שימש 214 פעמים החודש') },
                { id: 'shell', icon: 'terminal', filter: 'tools', title: tx('Shell (sandboxed)', 'Shell (בארגז חול)'), text: tx('Runs commands in a throwaway container, never on the host.', 'מריץ פקודות בקונטיינר חד־פעמי, אף פעם לא על המארח.'), meta: tx('Admins only', 'למנהלים בלבד') },
                { id: 'calculator', icon: 'calculate', filter: 'tools', title: tx('Calculator', 'מחשבון'), text: tx('Exact arithmetic, so the models stop guessing sums.', 'חשבון מדויק, כדי שהמודלים יפסיקו לנחש סכומים.'), meta: tx('Used 58 times this month', 'שימש 58 פעמים החודש') },
                { id: 'redact-pii', icon: 'shield', filter: 'functions', title: tx('Redact personal details', 'השחרת פרטים אישיים'), text: tx('A filter on every message: emails, phones and ID numbers become placeholders.', 'מסנן על כל הודעה: אימיילים, טלפונים ומספרי זהות מוחלפים בממלאי מקום.'), meta: tx('Filter · v0.3.0 · global', 'מסנן · v0.3.0 · לכולם') },
                { id: 'rate-limit', icon: 'tune', filter: 'functions', title: tx('Fair share', 'חלוקה הוגנת'), text: tx('Caps each user at 50 messages an hour on the big model.', 'מגביל כל משתמש ל-50 הודעות בשעה על המודל הגדול.'), meta: tx('Filter · v1.1.0 · sage only', 'מסנן · v1.1.0 · רק sage') },
            ],
        },
        {
            id: 'admin',
            kind: 'settings',
            nav: tx('Admin', 'ניהול'),
            icon: 'settings',
            title: tx('Admin panel', 'לוח ניהול'),
            tabs: [
                {
                    id: 'general',
                    label: tx('General', 'כללי'),
                    groups: [
                        {
                            id: 'models',
                            title: tx('Models', 'מודלים'),
                            settings: [
                                {
                                    kind: 'select',
                                    id: 'default-model',
                                    label: tx('Default model for new chats', 'מודל ברירת מחדל לצ\'אטים חדשים'),
                                    options: [
                                        { id: 'auto', label: same('hearth/auto') },
                                        { id: 'ember', label: same('hearth/ember-3:8b') },
                                        { id: 'tern', label: same('tidewater/tern-coder:14b-q4_K_M') },
                                    ],
                                    value: 'ember',
                                },
                                { kind: 'switch', id: 'keep-loaded', label: tx('Keep the default model in memory', 'להשאיר את מודל ברירת המחדל בזיכרון'), help: tx('Faster first answers; holds about 5 GB of VRAM.', 'תשובה ראשונה מהירה יותר; תופס בערך 5 GB של זיכרון גרפי.'), on: true },
                            ],
                        },
                        {
                            id: 'users',
                            title: tx('Users', 'משתמשים'),
                            settings: [
                                { kind: 'switch', id: 'signups', label: tx('Allow sign-ups', 'לאפשר הרשמה'), help: tx('Off: only an admin can add accounts.', 'כבוי: רק מנהל יכול להוסיף חשבונות.'), on: false },
                                { kind: 'switch', id: 'approval', label: tx('New accounts wait for approval', 'חשבונות חדשים ממתינים לאישור'), on: true },
                                { kind: 'switch', id: 'sharing', label: tx('Let users share chats by link', 'לאפשר למשתמשים לשתף צ\'אטים בקישור'), on: false },
                            ],
                        },
                    ],
                },
                {
                    id: 'connections',
                    label: tx('Connections', 'חיבורים'),
                    groups: [
                        {
                            id: 'endpoints',
                            title: tx('Model endpoints', 'נקודות קצה של מודלים'),
                            description: tx('Where Hearth finds models. Every address here stays on your network unless you add one that doesn’t.', 'איפה Hearth מוצא מודלים. כל כתובת כאן נשארת ברשת שלכם, אלא אם תוסיפו כתובת שלא.'),
                            settings: [
                                { kind: 'text', id: 'runtime', label: tx('Local runtime', 'סביבת ריצה מקומית'), value: same('http://localhost:11434') },
                                { kind: 'text', id: 'compatible', label: tx('OpenAI-compatible API', 'API תואם OpenAI'), help: tx('Another box on the network serving the big model.', 'מחשב אחר ברשת שמגיש את המודל הגדול.'), value: same('http://10.0.0.12:8000/v1') },
                                { kind: 'text', id: 'search', label: tx('Search engine', 'מנוע חיפוש'), value: same('http://localhost:8888/search?q=<query>') },
                                { kind: 'switch', id: 'verify', label: tx('Check each endpoint when saving', 'לבדוק כל נקודת קצה בשמירה'), on: true },
                            ],
                        },
                    ],
                },
                {
                    id: 'data',
                    label: tx('Data', 'נתונים'),
                    groups: [
                        {
                            id: 'chats',
                            title: tx('Chats', "צ'אטים"),
                            settings: [
                                { kind: 'switch', id: 'export', label: tx('Let users export their chats', 'לאפשר למשתמשים לייצא את הצ\'אטים שלהם'), on: true },
                                { kind: 'archived', id: 'archived', label: tx('Archived chats', "צ'אטים בארכיון") },
                            ],
                        },
                        {
                            id: 'danger',
                            title: tx('Delete', 'מחיקה'),
                            settings: [{ kind: 'danger', id: 'delete-all', label: tx('Delete every chat on this server', 'מחיקת כל הצ\'אטים בשרת'), help: tx('Every user’s chats go, with their files. Models and settings stay. This cannot be undone.', 'הצ\'אטים של כל המשתמשים נמחקים, עם הקבצים שלהם. המודלים וההגדרות נשארים. אי אפשר לבטל.'), action: tx('Delete all chats', 'למחוק את כל הצ\'אטים') }],
                        },
                    ],
                },
            ],
        },
    ],
};
