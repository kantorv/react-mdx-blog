import type { Answer, ChatApp } from '../chatTypes';
import { tx } from './text';

/*
  Forge — a coding assistant with the code beside the chat, after the
  Vercel AI chatbot template (the icon rail, the 2×2 starters over the
  composer, the model chip, an artifact panel at the end side), Claude's
  artifacts (code that opens beside the conversation, to copy or download)
  and Open WebUI's terminal (dark and dense, tool calls as one-line steps:
  files read, commands run, tests passed).
*/

const rateLimitCode = `import type { NextFunction, Request, Response } from 'express';

type Bucket = { tokens: number; updated: number };

export type RateLimitOptions = {
    /** Requests allowed in a burst. */
    capacity: number;
    /** Tokens added back per second. */
    refillPerSecond: number;
    /** Who a request counts against: the API key, else the address. */
    keyOf?: (request: Request) => string;
};

/**
 * A token bucket per client, in memory: fine for one instance.
 * Behind a load balancer, keep the buckets in Redis instead.
 */
export function rateLimit({ capacity, refillPerSecond, keyOf = (request) => request.get('x-api-key') ?? request.ip ?? 'anonymous' }: RateLimitOptions) {
    const buckets = new Map<string, Bucket>();

    return (request: Request, response: Response, next: NextFunction) => {
        const key = keyOf(request);
        const now = Date.now();
        const bucket = buckets.get(key) ?? { tokens: capacity, updated: now };

        const elapsed = (now - bucket.updated) / 1000;
        bucket.tokens = Math.min(capacity, bucket.tokens + elapsed * refillPerSecond);
        bucket.updated = now;

        if (bucket.tokens < 1) {
            const retryAfter = Math.ceil((1 - bucket.tokens) / refillPerSecond);
            buckets.set(key, bucket);
            response.set('Retry-After', String(retryAfter));
            response.status(429).json({ error: 'rate_limited', retryAfter });
            return;
        }

        bucket.tokens -= 1;
        buckets.set(key, bucket);
        response.set('RateLimit-Remaining', String(Math.floor(bucket.tokens)));
        next();
    };
}
`;

const rateLimitAnswer: Answer = {
    thought: {
        seconds: 11,
        lines: [
            tx('A fixed window lets a client fire twice the limit across the boundary; a token bucket smooths that out.', 'חלון קבוע מאפשר ללקוח לשלוח פי שניים מהמגבלה סביב הגבול; דלי אסימונים מחליק את זה.'),
            tx('They run one instance today, so memory is enough — but say where Redis comes in.', 'היום רץ אצלם מופע אחד, אז זיכרון מספיק — אבל לציין איפה Redis נכנס לתמונה.'),
            tx('Key by API key first, fall back to the IP; send Retry-After with the 429.', 'מפתח לפי מפתח API קודם, ואם אין — לפי IP; לשלוח Retry-After עם ה־429.'),
        ],
    },
    steps: [
        { id: 'read-server', icon: 'code', label: tx('Read src/server.ts', 'קריאת src/server.ts'), detail: 'src/server.ts · 84 lines', result: tx('Express 5; middleware mounted before the /api router.', 'Express 5; ה־middleware מחוברים לפני הנתב של ‎/api.') },
        { id: 'read-pkg', icon: 'code', label: tx('Read package.json', 'קריאת package.json'), detail: 'package.json', result: tx('No rate-limiting dependency yet; Vitest for tests.', 'עדיין אין תלות להגבלת קצב; Vitest לבדיקות.') },
        { id: 'write', icon: 'write', label: tx('Wrote the middleware', 'כתיבת ה־middleware'), detail: 'src/middleware/rateLimit.ts' },
        { id: 'tests', icon: 'terminal', label: tx('Ran tests', 'הרצת בדיקות'), detail: 'yarn vitest run src/middleware', result: tx('12 passed, 0 failed (1.4 s).', '12 עברו, 0 נכשלו (1.4 שנ׳).') },
    ],
    text: tx(
        `Here's a **token-bucket** limiter as Express middleware. Each client gets a bucket of \`capacity\` requests that refills steadily, so a burst is allowed but a flood isn't.

\`\`\`ts
app.use('/api', rateLimit({ capacity: 60, refillPerSecond: 1 }));
\`\`\`

- Clients are counted by \`x-api-key\`, else by IP.
- Over the limit they get **429** with \`Retry-After\` in seconds.
- Buckets live in memory: fine for one instance. With more than one, move them to Redis so every instance sees the same counts.

The file is open beside the chat. The 12 existing tests still pass.`,
        `הנה מגביל קצב מסוג **דלי אסימונים** כ־middleware של Express. כל לקוח מקבל דלי של \`capacity\` בקשות שמתמלא בקצב קבוע, כך שפרץ קצר מותר אבל הצפה לא.

\`\`\`ts
app.use('/api', rateLimit({ capacity: 60, refillPerSecond: 1 }));
\`\`\`

- הלקוחות נספרים לפי \`x-api-key\`, ואם אין — לפי IP.
- מעבר למגבלה הם מקבלים **429** עם \`Retry-After\` בשניות.
- הדליים נשמרים בזיכרון: מספיק למופע אחד. עם יותר ממופע אחד, העבירו אותם ל־Redis כדי שכל המופעים יראו אותה ספירה.

הקובץ פתוח ליד הצ'אט. 12 הבדיקות הקיימות עדיין עוברות.`,
    ),
    artifact: { id: 'rate-limit-ts', kind: 'code', title: tx('Token-bucket rate limiter', 'מגביל קצב בדלי אסימונים'), language: 'typescript', file: 'src/middleware/rateLimit.ts', body: rateLimitCode },
    followUps: [tx('Move the buckets to Redis', 'להעביר את הדליים ל־Redis'), tx('Write tests for the 429 path', 'לכתוב בדיקות למסלול ה־429')],
};

const indexSql = `-- 0042: speed up "a customer's recent orders"
-- The planner was scanning all of orders and sorting in memory.

BEGIN;

-- One index serves both the filter and the order.
CREATE INDEX CONCURRENTLY IF NOT EXISTS orders_customer_created_idx
    ON orders (customer_id, created_at DESC)
    INCLUDE (status, total_cents);

COMMIT;

-- The query it is for:
-- SELECT id, status, total_cents, created_at
--   FROM orders
--  WHERE customer_id = $1
--  ORDER BY created_at DESC
--  LIMIT 20;

-- Down:
-- DROP INDEX CONCURRENTLY IF EXISTS orders_customer_created_idx;
`;

const slowQueryAnswer: Answer = {
    steps: [
        { id: 'read-query', icon: 'code', label: tx('Read src/orders/repository.ts', 'קריאת src/orders/repository.ts'), detail: 'src/orders/repository.ts:41', result: tx('Filters by customer_id, orders by created_at, LIMIT 20.', 'סינון לפי customer_id, מיון לפי created_at, ‏LIMIT 20.') },
        { id: 'explain', icon: 'terminal', label: tx('Ran EXPLAIN ANALYZE', 'הרצת EXPLAIN ANALYZE'), detail: 'psql $DATABASE_URL -f scripts/explain-recent-orders.sql', result: tx('Seq Scan on orders, 2.1M rows; Sort in memory; 840 ms.', 'Seq Scan על orders, ‏2.1M שורות; מיון בזיכרון; 840 מ"ש.') },
        { id: 'search', icon: 'search', label: tx('Searched the docs', 'חיפוש בתיעוד'), detail: 'postgres composite index order by desc include', result: tx('3 pages read.', 'נקראו 3 דפים.') },
        { id: 'after', icon: 'terminal', label: tx('Ran it again on a copy', 'הרצה חוזרת על עותק'), detail: 'psql $STAGING_URL -f migrations/0042_orders_customer_created_idx.sql', result: tx('Index Only Scan; 0.6 ms.', 'Index Only Scan; ‏0.6 מ"ש.') },
    ],
    sources: [
        { id: 'd1', title: tx('Multicolumn indexes and the order of their columns', 'אינדקסים מרובי עמודות וסדר העמודות שלהם'), site: 'pgnotes.example', snippet: tx('Put the equality column first, the range or sort column after it.', 'עמודת השוויון ראשונה, עמודת הטווח או המיון אחריה.') },
        { id: 'd2', title: tx('Covering indexes with INCLUDE', 'אינדקסים מכסים עם INCLUDE'), site: 'pgnotes.example', snippet: tx('Extra columns stored in the leaf let the planner skip the table.', 'עמודות נוספות שנשמרות בעלה מאפשרות למתכנן לדלג על הטבלה.') },
        { id: 'd3', title: tx('Building indexes without locking writes', 'בניית אינדקסים בלי לנעול כתיבה'), site: 'dbopsjournal.example', snippet: tx('CONCURRENTLY takes longer but lets inserts carry on.', 'CONCURRENTLY לוקח יותר זמן אבל מאפשר להוספות להמשיך.') },
    ],
    text: tx(
        `The query was reading **all 2.1 million orders** and sorting them, to return 20. One composite index fixes both halves:

| | Before | After |
| --- | --- | --- |
| Plan | Seq Scan + Sort | Index Only Scan |
| Time | 840 ms | 0.6 ms |
| Rows read | 2,104,377 | 20 |

- \`customer_id\` first because it is the equality filter, \`created_at DESC\` second because it is the order [1].
- \`INCLUDE (status, total_cents)\` covers the columns you select, so Postgres never touches the table [2].
- \`CONCURRENTLY\` keeps orders flowing while it builds [3] — note it can't run inside a transaction, so drop the \`BEGIN\`/\`COMMIT\` if your runner wraps migrations itself.`,
        `השאילתה קראה **את כל 2.1 מיליון ההזמנות** ומיינה אותן, כדי להחזיר 20. אינדקס מורכב אחד מתקן את שני החלקים:

| | לפני | אחרי |
| --- | --- | --- |
| תוכנית | Seq Scan + Sort | Index Only Scan |
| זמן | ‏840 מ"ש | ‏0.6 מ"ש |
| שורות שנקראו | 2,104,377 | 20 |

- \`customer_id\` ראשון כי הוא מסנן השוויון, \`created_at DESC\` שני כי הוא המיון [1].
- \`INCLUDE (status, total_cents)\` מכסה את העמודות שאתם בוחרים, כך ש־Postgres לא נוגע בטבלה בכלל [2].
- \`CONCURRENTLY\` משאיר את ההזמנות זורמות בזמן הבנייה [3] — שימו לב שאי אפשר להריץ אותו בתוך טרנזקציה, אז הסירו את \`BEGIN\`/\`COMMIT\` אם כלי המיגרציות שלכם עוטף אותן בעצמו.`,
    ),
    artifact: { id: 'orders-index-sql', kind: 'code', title: tx('Migration: orders by customer and date', 'מיגרציה: הזמנות לפי לקוח ותאריך'), language: 'sql', file: 'migrations/0042_orders_customer_created_idx.sql', body: indexSql },
    followUps: [tx('Find other slow queries in pg_stat_statements', 'למצוא עוד שאילתות איטיות ב־pg_stat_statements'), tx('Is the old status index still used?', 'האינדקס הישן על status עדיין בשימוש?')],
};

const dedupeCode = `"""Merge duplicate contacts from a CRM export.

Two rows are the same person when their e-mail matches after
normalising, or when name and phone match. The newest row wins,
and empty fields are filled from the older ones.
"""

import csv
import re
import sys
from datetime import datetime


def normal_email(value: str) -> str:
    local, _, domain = value.strip().lower().partition("@")
    local = local.split("+", 1)[0]
    return f"{local}@{domain}" if domain else ""


def normal_phone(value: str) -> str:
    return re.sub(r"\\D", "", value)[-9:]


def key_of(row: dict[str, str]) -> str:
    email = normal_email(row["email"])
    if email:
        return email
    return f'{row["name"].strip().lower()}|{normal_phone(row["phone"])}'


def merge(rows: list[dict[str, str]]) -> dict[str, str]:
    rows = sorted(rows, key=lambda row: datetime.fromisoformat(row["updated_at"]), reverse=True)
    merged = dict(rows[0])
    for older in rows[1:]:
        for field, value in older.items():
            if not merged.get(field) and value:
                merged[field] = value
    return merged


def main(source: str, target: str) -> None:
    groups: dict[str, list[dict[str, str]]] = {}
    with open(source, newline="", encoding="utf-8") as file:
        reader = csv.DictReader(file)
        fields = reader.fieldnames or []
        for row in reader:
            groups.setdefault(key_of(row), []).append(row)

    with open(target, "w", newline="", encoding="utf-8") as file:
        writer = csv.DictWriter(file, fieldnames=fields)
        writer.writeheader()
        for rows in groups.values():
            writer.writerow(merge(rows))

    total = sum(len(rows) for rows in groups.values())
    print(f"{total} rows in, {len(groups)} contacts out")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
`;

const dedupeAnswer: Answer = {
    steps: [
        { id: 'read', icon: 'sheet', label: tx('Read contacts-export.csv', 'קריאת contacts-export.csv'), detail: 'head -n 5 contacts-export.csv', result: tx('6 columns, 18,412 rows; e-mails in mixed case, some with +tags.', '6 עמודות, 18,412 שורות; כתובות באותיות מעורבות, חלקן עם ‎+תגיות.') },
        { id: 'write', icon: 'code', label: tx('Wrote the script', 'כתיבת הסקריפט'), detail: 'dedupe_contacts.py' },
        { id: 'run', icon: 'terminal', label: tx('Ran it on the export', 'הרצה על הייצוא'), detail: 'python dedupe_contacts.py contacts-export.csv contacts-clean.csv', result: tx('18,412 rows in, 15,960 contacts out.', '18,412 שורות נכנסו, 15,960 אנשי קשר יצאו.') },
    ],
    text: tx(
        `Done — **2,452 duplicates merged**. Two rows count as one person when:

1. their e-mails match after lower-casing and dropping a \`+tag\` (\`Dana+news@…\` = \`dana@…\`), or
2. they have no e-mail, but the same name and the same last nine digits of phone.

The newest row wins, and its empty fields are filled from the older ones, so nothing is lost. Run it with the export and an output file:

\`\`\`bash
python dedupe_contacts.py contacts-export.csv contacts-clean.csv
\`\`\``,
        `סיימתי — **2,452 כפילויות אוחדו**. שתי שורות נחשבות לאותו אדם כאשר:

1. כתובות הדוא"ל שלהן זהות אחרי המרה לאותיות קטנות והסרת \`+tag\` (\`Dana+news@…\` = \`dana@…\`), או
2. אין להן דוא"ל, אבל השם זהה ותשע הספרות האחרונות של הטלפון זהות.

השורה החדשה ביותר מנצחת, והשדות הריקים שלה מתמלאים מהישנות, כך ששום דבר לא הולך לאיבוד. מריצים עם קובץ הייצוא וקובץ פלט:

\`\`\`bash
python dedupe_contacts.py contacts-export.csv contacts-clean.csv
\`\`\``,
    ),
    artifact: { id: 'dedupe-py', kind: 'code', title: tx('Merge duplicate contacts', 'איחוד אנשי קשר כפולים'), language: 'python', file: 'dedupe_contacts.py', body: dedupeCode },
    followUps: [tx('Write the merged pairs to a report', 'לכתוב את הזוגות שאוחדו לדוח'), tx('Add a dry-run flag', 'להוסיף דגל של הרצת ניסיון')],
};

const backupScript = `#!/usr/bin/env bash
# Nightly Postgres backup: dump, compress, upload, keep 14 days.
set -euo pipefail

: "\${DATABASE_URL:?set DATABASE_URL}"
: "\${BACKUP_BUCKET:?set BACKUP_BUCKET, e.g. s3://acme-backups/ledger}"
KEEP_DAYS="\${KEEP_DAYS:-14}"

stamp="$(date -u +%Y-%m-%dT%H%M%SZ)"
file="/tmp/ledger-\${stamp}.dump"

cleanup() { rm -f "$file"; }
trap cleanup EXIT

echo "Dumping to $file"
pg_dump --format=custom --no-owner --file="$file" "$DATABASE_URL"

echo "Checking the dump can be read"
pg_restore --list "$file" > /dev/null

echo "Uploading"
aws s3 cp "$file" "\${BACKUP_BUCKET}/" --only-show-errors

echo "Removing backups older than $KEEP_DAYS days"
cutoff="$(date -u -d "-\${KEEP_DAYS} days" +%Y-%m-%d)"
aws s3 ls "\${BACKUP_BUCKET}/" | while read -r day _ _ name; do
    if [[ "$day" < "$cutoff" ]]; then
        aws s3 rm "\${BACKUP_BUCKET}/\${name}" --only-show-errors
    fi
done

echo "Done: ledger-\${stamp}.dump"
`;

const backupAnswer: Answer = {
    steps: [
        { id: 'read', icon: 'code', label: tx('Read deploy/cron.yaml', 'קריאת deploy/cron.yaml'), detail: 'deploy/cron.yaml', result: tx('A nightly job slot at 02:30 UTC, empty.', 'משבצת לעבודה לילית ב־02:30 UTC, ריקה.') },
        { id: 'write', icon: 'code', label: tx('Wrote the script', 'כתיבת הסקריפט'), detail: 'scripts/backup-db.sh' },
        { id: 'lint', icon: 'terminal', label: tx('Checked it with shellcheck', 'בדיקה עם shellcheck'), detail: 'shellcheck scripts/backup-db.sh', result: tx('No warnings.', 'אין אזהרות.') },
    ],
    text: tx(
        `A nightly backup in one script. It stops at the first error (\`set -euo pipefail\`), and **checks every dump can be read before it uploads it** — a backup you can't restore isn't one.

| Step | Command |
| --- | --- |
| Dump | \`pg_dump --format=custom\` |
| Check | \`pg_restore --list\` |
| Upload | \`aws s3 cp\` |
| Prune | older than \`KEEP_DAYS\` (14) |

Wire it into the empty slot in \`deploy/cron.yaml\`, and once a month restore one dump into a scratch database to be sure.`,
        `גיבוי לילי בסקריפט אחד. הוא נעצר בשגיאה הראשונה (\`set -euo pipefail\`), ו**בודק שכל dump קריא לפני שהוא מעלה אותו** — גיבוי שאי אפשר לשחזר הוא לא גיבוי.

| שלב | פקודה |
| --- | --- |
| גיבוי | \`pg_dump --format=custom\` |
| בדיקה | \`pg_restore --list\` |
| העלאה | \`aws s3 cp\` |
| ניקוי | ישנים מ־\`KEEP_DAYS\` ‏(14) |

חברו אותו למשבצת הריקה ב־\`deploy/cron.yaml\`, ופעם בחודש שחזרו dump אחד למסד נתונים זמני כדי לוודא.`,
    ),
    artifact: { id: 'backup-sh', kind: 'code', title: tx('Nightly database backup', 'גיבוי לילי של מסד הנתונים'), language: 'bash', file: 'scripts/backup-db.sh', body: backupScript },
    followUps: [tx('Add a restore script to go with it', 'להוסיף סקריפט שחזור שמתאים לו'), tx('Alert on Slack when it fails', 'להתריע ב־Slack כשהוא נכשל')],
};

const flakyAnswer: Answer = {
    steps: [
        { id: 'read', icon: 'code', label: tx('Read src/cart/useCartSync.test.ts', 'קריאת src/cart/useCartSync.test.ts'), detail: 'src/cart/useCartSync.test.ts:58', result: tx('Waits a real 300 ms for the debounce, then asserts.', 'מחכה 300 מ"ש אמיתיות לדיבאונס, ואז בודק.') },
        { id: 'runs', icon: 'terminal', label: tx('Ran it 50 times', 'הרצה 50 פעמים'), detail: 'yarn vitest run src/cart --repeat 50', result: tx('7 of 50 failed, all on the same assertion.', '7 מתוך 50 נכשלו, כולן באותה בדיקה.') },
        { id: 'fix', icon: 'terminal', label: tx('Ran it again with the fix', 'הרצה חוזרת עם התיקון'), detail: 'yarn vitest run src/cart --repeat 50', result: tx('50 of 50 passed.', '50 מתוך 50 עברו.') },
    ],
    text: tx(
        `**The test races a real timer.** It waits 300 ms for a 300 ms debounce, so on a busy CI runner the save hasn't fired yet. Use fake timers and move the clock yourself:

\`\`\`ts
vi.useFakeTimers();
result.current.add(item);
await vi.advanceTimersByTimeAsync(300);
expect(save).toHaveBeenCalledOnce();
vi.useRealTimers();
\`\`\`

With that, 50 runs in a row pass, and the test is 300 ms faster.`,
        `**הבדיקה מתחרה בטיימר אמיתי.** היא מחכה 300 מ"ש לדיבאונס של 300 מ"ש, אז על שרת CI עמוס השמירה עוד לא קרתה. השתמשו בטיימרים מדומים והזיזו את השעון בעצמכם:

\`\`\`ts
vi.useFakeTimers();
result.current.add(item);
await vi.advanceTimersByTimeAsync(300);
expect(save).toHaveBeenCalledOnce();
vi.useRealTimers();
\`\`\`

ככה 50 הרצות ברצף עוברות, והבדיקה מהירה ב־300 מ"ש.`,
    ),
    drafts: [
        tx(
            `Short answer: replace the \`await sleep(300)\` with \`vi.useFakeTimers()\` and \`await vi.advanceTimersByTimeAsync(300)\`. The real wait loses the race on a slow runner; a fake clock can't.`,
            `תשובה קצרה: החליפו את \`await sleep(300)\` ב־\`vi.useFakeTimers()\` וב־\`await vi.advanceTimersByTimeAsync(300)\`. ההמתנה האמיתית מפסידה במרוץ על שרת איטי; שעון מדומה לא יכול להפסיד.`,
        ),
        tx(
            `If you'd rather keep real timers, wait for the outcome instead of the time:

\`\`\`ts
await vi.waitFor(() => expect(save).toHaveBeenCalledOnce());
\`\`\`

It retries until the save happens or the timeout passes. Slower than fake timers, but closer to what users see.`,
            `אם אתם מעדיפים להישאר עם טיימרים אמיתיים, חכו לתוצאה במקום לזמן:

\`\`\`ts
await vi.waitFor(() => expect(save).toHaveBeenCalledOnce());
\`\`\`

זה מנסה שוב עד שהשמירה קורית או שהזמן נגמר. איטי יותר מטיימרים מדומים, אבל קרוב יותר למה שהמשתמשים רואים.`,
        ),
    ],
    followUps: [tx('Find other tests that sleep', 'למצוא בדיקות נוספות שישנות'), tx('Make CI rerun a failed test once', 'לגרום ל־CI להריץ שוב בדיקה שנכשלה')],
};

const dockerfile = `# syntax=docker/dockerfile:1

# 1. Install and build with the dev dependencies.
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json yarn.lock ./
RUN yarn install --frozen-lockfile
COPY tsconfig.json ./
COPY src ./src
RUN yarn build

# 2. Only what runs in production.
FROM node:22-alpine AS deps
WORKDIR /app
COPY package.json yarn.lock ./
RUN yarn install --frozen-lockfile --production && yarn cache clean

# 3. The image: no compiler, no sources, not root.
FROM node:22-alpine
ENV NODE_ENV=production
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
COPY package.json ./
USER node
EXPOSE 8080
HEALTHCHECK CMD wget -qO- http://localhost:8080/health || exit 1
CMD ["node", "dist/server.js"]
`;

const dockerAnswer: Answer = {
    steps: [
        { id: 'read', icon: 'code', label: tx('Read the old Dockerfile', 'קריאת ה־Dockerfile הישן'), detail: 'Dockerfile · 9 lines', result: tx('One stage; copies the whole repo; runs as root.', 'שלב אחד; מעתיק את כל המאגר; רץ כ־root.') },
        { id: 'build', icon: 'terminal', label: tx('Built both images', 'בניית שתי התמונות'), detail: 'docker build -t ledger-api:slim .', result: tx('1.21 GB → 184 MB.', '1.21 GB → 184 MB.') },
    ],
    text: tx(
        `A **three-stage** build: compile with everything, install only the production packages, then copy just those two into a clean image.

| | Old | New |
| --- | --- | --- |
| Size | 1.21 GB | 184 MB |
| Runs as | root | node |
| Health check | — | \`/health\` |

Add a \`.dockerignore\` with \`node_modules\`, \`dist\` and \`.git\` so the build context stays small too.`,
        `בנייה ב**שלושה שלבים**: מקמפלים עם הכול, מתקינים רק את חבילות הייצור, ואז מעתיקים רק את שתיהן לתמונה נקייה.

| | ישן | חדש |
| --- | --- | --- |
| גודל | 1.21 GB | 184 MB |
| רץ בתור | root | node |
| בדיקת תקינות | — | \`/health\` |

הוסיפו \`.dockerignore\` עם \`node_modules\`, \`dist\` ו־\`.git\` כדי שגם הקשר הבנייה יישאר קטן.`,
    ),
    artifact: { id: 'dockerfile', kind: 'code', title: tx('A slim multi-stage Dockerfile', 'Dockerfile רזה בכמה שלבים'), language: 'dockerfile', file: 'Dockerfile', body: dockerfile },
    followUps: [tx('Cache the yarn install between builds', 'לשמור את התקנת yarn במטמון בין בניות')],
};

const regexAnswer: Answer = {
    text: tx(
        `It matches a **semantic version** like \`2.14.0-beta.3\`:

\`\`\`text
^(\\d+)\\.(\\d+)\\.(\\d+)(?:-([\\w.]+))?$
\`\`\`

| Part | Means | In \`2.14.0-beta.3\` |
| --- | --- | --- |
| \`^(\\d+)\` | major, from the start | \`2\` |
| \`\\.(\\d+)\` | a dot, then minor | \`14\` |
| \`\\.(\\d+)\` | a dot, then patch | \`0\` |
| \`(?:-([\\w.]+))?\` | optionally, a dash and a pre-release tag | \`beta.3\` |
| \`$\` | the end | |

It lets leading zeros through (\`01.2.3\`) and doesn't allow build metadata (\`+sha.5114f85\`); say if you need either.`,
        `הוא תופס **מספר גרסה סמנטי** כמו \`2.14.0-beta.3\`:

\`\`\`text
^(\\d+)\\.(\\d+)\\.(\\d+)(?:-([\\w.]+))?$
\`\`\`

| חלק | משמעות | ב־\`2.14.0-beta.3\` |
| --- | --- | --- |
| \`^(\\d+)\` | גרסה ראשית, מההתחלה | \`2\` |
| \`\\.(\\d+)\` | נקודה, ואז גרסה משנית | \`14\` |
| \`\\.(\\d+)\` | נקודה, ואז תיקון | \`0\` |
| \`(?:-([\\w.]+))?\` | אופציונלי: מקף ותגית טרום־שחרור | \`beta.3\` |
| \`$\` | הסוף | |

הוא מעביר אפסים מובילים (\`01.2.3\`) ולא מאפשר מטא־דאטה של בנייה (\`+sha.5114f85\`); תגידו אם צריך אחד מהם.`,
    ),
    followUps: [tx('Make it follow the spec exactly', 'לגרום לו לעמוד בתקן במדויק')],
};

const fallback: Answer = {
    text: tx(
        `\`template: no model attached\`

Forge is made up, so it can't really read your message — this is a template. In a real Forge the model would read your repository, run commands in a sandbox, and open the code it writes beside the chat.

Try a starter on a new chat, or ask about a **rate limiter**, a **slow query**, a **flaky test** or a **Dockerfile**.`,
        `\`template: no model attached\`

Forge בדוי, ולכן הוא לא באמת יכול לקרוא את ההודעה שלך — זו תבנית. ב־Forge אמיתי המודל היה קורא את המאגר שלך, מריץ פקודות בארגז חול ופותח את הקוד שהוא כותב ליד הצ'אט.

נסו אחת ההצעות בצ'אט חדש, או שאלו על **מגביל קצב**, **שאילתה איטית**, **בדיקה לא יציבה** או **Dockerfile**.`,
    ),
};

export const forge: ChatApp = {
    id: 'forge',
    name: 'Forge',
    kind: tx('A coding assistant: the code beside the chat', 'עוזר תכנות: הקוד ליד הצ\'אט'),
    follows: ['Vercel AI chatbot', 'Claude', 'Open WebUI'],
    look: {
        scheme: 'dark',
        type: 'mono',
        slot: 2,
        corners: 'sharp',
        nav: 'rail',
        navTone: 'sunken',
        turns: 'rows',
        composer: 'box',
        empty: 'cards',
        send: 'accent',
        backdrop: 'grid',
        density: 'compact',
        avatar: true,
    },
    assistant: 'Forge',
    greeting: tx('What are we building?', 'מה בונים?'),
    subline: tx('Point Forge at a repo, paste an error, or describe the change.', 'הפנו את Forge למאגר, הדביקו שגיאה, או תארו את השינוי.'),
    placeholder: tx('Describe a change, paste a stack trace, or ask about the code…', 'תארו שינוי, הדביקו stack trace, או שאלו על הקוד…'),
    disclaimer: tx('Forge runs code in a sandbox, never on your machine. Review every diff before you merge.', 'Forge מריץ קוד בארגז חול, אף פעם לא על המחשב שלך. עברו על כל diff לפני מיזוג.'),
    models: [
        { id: 'anvil', name: 'Anvil 2', note: tx('The default: careful edits across a whole repository', 'ברירת המחדל: עריכות זהירות לאורך מאגר שלם') },
        { id: 'anvil-flash', name: 'Anvil 2 Flash', note: tx('Quick answers, small fixes, explanations', 'תשובות מהירות, תיקונים קטנים, הסברים') },
        { id: 'anvil-reason', name: 'Anvil 2 Reason', note: tx('Plans before it edits: migrations, refactors, hard bugs', 'מתכנן לפני שהוא עורך: מיגרציות, ריפקטורינג, באגים קשים'), badge: tx('New', 'חדש') },
        { id: 'kestrel', name: 'Kestrel Coder 34B', note: tx('Open weights; runs in your own cloud', 'משקלים פתוחים; רץ בענן שלכם'), badge: tx('Open', 'פתוח') },
    ],
    modes: [
        { id: 'think', icon: 'think', label: tx('Think', 'חשיבה') },
        { id: 'search', icon: 'search', label: tx('Search docs', 'חיפוש בתיעוד') },
    ],
    suggestions: [
        { id: 'limit', icon: 'shield', label: tx('Add rate limiting to an Express API', 'להוסיף הגבלת קצב ל־API ב־Express'), prompt: tx('Write a rate limiter middleware for our Express API', 'כתוב middleware של הגבלת קצב ל־API שלנו ב־Express'), answer: rateLimitAnswer },
        { id: 'query', icon: 'database', label: tx('Why is this Postgres query slow?', 'למה השאילתה הזו ב־Postgres איטית?'), prompt: tx("Why is the recent-orders query slow, and how do I fix it?", 'למה השאילתה של ההזמנות האחרונות איטית, ואיך מתקנים?'), answer: slowQueryAnswer },
        { id: 'regex', icon: 'code', label: tx('Explain a regular expression', 'להסביר ביטוי רגולרי'), prompt: tx('Explain this regex: ^(\\d+)\\.(\\d+)\\.(\\d+)(?:-([\\w.]+))?$', 'הסבר את הביטוי הזה: ^(\\d+)\\.(\\d+)\\.(\\d+)(?:-([\\w.]+))?$'), answer: regexAnswer },
        { id: 'docker', icon: 'terminal', label: tx('Shrink a Docker image', 'להקטין תמונת Docker'), prompt: tx('Our Node image is over a gigabyte. Make it small.', 'תמונת ה־Node שלנו שוקלת יותר מג׳יגה. תקטין אותה.'), answer: dockerAnswer },
    ],
    conversations: [
        {
            id: 'rate-limit',
            title: tx('Rate limiter middleware', 'middleware להגבלת קצב'),
            when: 'today',
            pinned: true,
            project: 'storefront',
            turns: [
                { role: 'user', id: 'limit-u1', text: tx('Write a rate limiter middleware for our Express API. 60 requests a minute per key.', 'כתוב middleware של הגבלת קצב ל־API שלנו ב־Express. ‏60 בקשות בדקה לכל מפתח.') },
                { role: 'assistant', id: 'limit-a1', answer: rateLimitAnswer, model: 'anvil-reason' },
            ],
        },
        {
            id: 'slow-query',
            title: tx('Slow recent-orders query', 'שאילתת הזמנות אחרונות איטית'),
            when: 'today',
            project: 'ledger-api',
            turns: [
                { role: 'user', id: 'query-u1', text: tx('The "recent orders" endpoint takes almost a second. Here is the plan.', 'נקודת הקצה של "הזמנות אחרונות" לוקחת כמעט שנייה. הנה התוכנית.'), files: [{ name: 'explain.txt', kind: 'code', size: '3 KB' }] },
                { role: 'assistant', id: 'query-a1', answer: slowQueryAnswer, model: 'anvil' },
            ],
        },
        {
            id: 'dedupe',
            title: tx('Dedupe the CRM export', 'ניקוי כפילויות בייצוא ה־CRM'),
            when: 'yesterday',
            project: 'ops-scripts',
            turns: [
                { role: 'user', id: 'dedupe-u1', text: tx('Sales exported our contacts and half of them are twice in there. Write something that merges them.', 'המכירות ייצאו את אנשי הקשר וחצי מהם מופיעים פעמיים. תכתוב משהו שמאחד אותם.'), files: [{ name: 'contacts-export.csv', kind: 'sheet', size: '2.3 MB' }] },
                { role: 'assistant', id: 'dedupe-a1', answer: dedupeAnswer, model: 'anvil' },
            ],
        },
        {
            id: 'flaky',
            title: tx('Flaky cart sync test', 'בדיקת סנכרון עגלה לא יציבה'),
            when: 'yesterday',
            project: 'storefront',
            turns: [
                { role: 'user', id: 'flaky-u1', text: tx('useCartSync.test.ts fails on CI maybe one time in seven. Never locally.', 'useCartSync.test.ts נכשלת ב־CI בערך פעם בשבע. אף פעם לא אצלי.') },
                { role: 'assistant', id: 'flaky-a1', answer: flakyAnswer, model: 'anvil' },
            ],
        },
        {
            id: 'backup',
            title: tx('Nightly database backup', 'גיבוי לילי למסד הנתונים'),
            when: 'week',
            project: 'ops-scripts',
            turns: [
                { role: 'user', id: 'backup-u1', text: tx('We have no backups for the ledger database. Write a nightly script: dump, upload to S3, keep two weeks.', 'אין לנו גיבויים למסד הנתונים של ה־ledger. כתוב סקריפט לילי: dump, העלאה ל־S3, שמירה של שבועיים.') },
                { role: 'assistant', id: 'backup-a1', answer: backupAnswer, model: 'anvil-flash' },
            ],
        },
        {
            id: 'docker',
            title: tx('Slimming the API image', 'הרזיית התמונה של ה־API'),
            when: 'week',
            project: 'ledger-api',
            turns: [
                { role: 'user', id: 'docker-u1', text: tx('Our Node image is 1.2 GB. Make it small, and stop it running as root.', 'תמונת ה־Node שלנו שוקלת 1.2 GB. תקטין אותה, ושלא תרוץ כ־root.'), files: [{ name: 'Dockerfile', kind: 'code', size: '1 KB' }] },
                { role: 'assistant', id: 'docker-a1', answer: dockerAnswer, model: 'anvil' },
            ],
        },
        {
            id: 'regex',
            title: tx('What does this regex match?', 'מה הביטוי הרגולרי הזה תופס?'),
            when: 'month',
            turns: [
                { role: 'user', id: 'regex-u1', text: tx('What does ^(\\d+)\\.(\\d+)\\.(\\d+)(?:-([\\w.]+))?$ match?', 'מה תופס ‎^(\\d+)\\.(\\d+)\\.(\\d+)(?:-([\\w.]+))?$‎?') },
                { role: 'assistant', id: 'regex-a1', answer: regexAnswer, model: 'anvil-flash' },
            ],
        },
    ],
    replies: [
        { keywords: ['rate limit', 'throttle', 'middleware', '429', 'הגבלת קצב', 'מגביל'], answer: rateLimitAnswer },
        { keywords: ['sql', 'query', 'index', 'postgres', 'שאילתה', 'אינדקס'], answer: slowQueryAnswer },
        { keywords: ['csv', 'duplicate', 'dedupe', 'python', 'כפילויות', 'כפולים'], answer: dedupeAnswer },
        { keywords: ['backup', 'bash', 'shell', 'pg_dump', 'cron', 'גיבוי'], answer: backupAnswer },
        { keywords: ['flaky', 'test', 'vitest', 'ci', 'בדיקה', 'נכשלת'], answer: flakyAnswer },
        { keywords: ['docker', 'image', 'container', 'regex', 'דוקר', 'תמונה'], answer: dockerAnswer },
    ],
    fallback,
    user: { name: 'Omer Katz', plan: tx('Pro plan', 'תוכנית Pro') },
    screens: [
        { id: '', kind: 'chat', nav: tx('Chat', "צ'אט"), icon: 'terminal' },
        {
            id: 'projects',
            kind: 'library',
            nav: tx('Projects', 'פרויקטים'),
            icon: 'folder',
            title: tx('Projects', 'פרויקטים'),
            intro: tx('A repository Forge can read, with its own instructions. Chats inside a project see its files and its conventions.', 'מאגר ש־Forge יכול לקרוא, עם הנחיות משלו. צ\'אטים בתוך פרויקט רואים את הקבצים והמוסכמות שלו.'),
            action: tx('New project', 'פרויקט חדש'),
            newItem: tx('billing-worker', 'billing-worker'),
            filters: [
                { id: 'web', label: tx('Web', 'ווב') },
                { id: 'backend', label: tx('Backend', 'צד שרת') },
                { id: 'scripts', label: tx('Scripts', 'סקריפטים') },
            ],
            items: [
                { id: 'storefront', icon: 'code', filter: 'web', title: tx('storefront', 'storefront'), text: tx('The shop’s Next.js front end and its Express API. Vitest, strict TypeScript.', 'ממשק החנות ב־Next.js וה־API שלו ב־Express. ‏Vitest, ‏TypeScript במצב strict.'), meta: tx('TypeScript · 14 chats · edited today', 'TypeScript · ‏14 צ\'אטים · נערך היום') },
                { id: 'ledger-api', icon: 'database', filter: 'backend', title: tx('ledger-api', 'ledger-api'), text: tx('Orders, invoices and payouts over Postgres. Migrations in plain SQL.', 'הזמנות, חשבוניות ותשלומים מעל Postgres. מיגרציות ב־SQL פשוט.'), meta: tx('TypeScript · SQL · 9 chats · edited today', 'TypeScript · SQL · ‏9 צ\'אטים · נערך היום') },
                { id: 'ops-scripts', icon: 'terminal', filter: 'scripts', title: tx('ops-scripts', 'ops-scripts'), text: tx('Backups, exports and the one-off fixes that became permanent.', 'גיבויים, ייצואים ותיקונים חד־פעמיים שהפכו לקבועים.'), meta: tx('Bash · Python · 6 chats · edited yesterday', 'Bash · Python · ‏6 צ\'אטים · נערך אתמול') },
                { id: 'docs-site', icon: 'book', filter: 'web', title: tx('docs-site', 'docs-site'), text: tx('The public developer docs, written in MDX.', 'תיעוד המפתחים הציבורי, כתוב ב־MDX.'), meta: tx('MDX · 3 chats · edited last week', 'MDX · ‏3 צ\'אטים · נערך בשבוע שעבר') },
                { id: 'queue-worker', icon: 'bolt', filter: 'backend', title: tx('queue-worker', 'queue-worker'), text: tx('Sends e-mails and webhooks from a job queue, with retries.', 'שולח מיילים ו־webhooks מתור משימות, עם ניסיונות חוזרים.'), meta: tx('Go · 4 chats · edited last month', 'Go · ‏4 צ\'אטים · נערך בחודש שעבר') },
                { id: 'dotfiles', icon: 'settings', filter: 'scripts', title: tx('dotfiles', 'dotfiles'), text: tx('Shell, editor and git settings for a new laptop in one command.', 'הגדרות shell, עורך ו־git למחשב חדש בפקודה אחת.'), meta: tx('Bash · 2 chats · edited last month', 'Bash · ‏2 צ\'אטים · נערך בחודש שעבר') },
            ],
        },
        {
            id: 'models',
            kind: 'explore',
            nav: tx('Models', 'מודלים'),
            icon: 'memory',
            title: tx('Models', 'מודלים'),
            intro: tx('Every model Forge can route to, from its own and from other labs. Pick one for a chat, or set a default in Usage.', 'כל המודלים ש־Forge יכול לנתב אליהם, משלו וממעבדות אחרות. בחרו אחד לצ\'אט, או קבעו ברירת מחדל בשימוש.'),
            categories: [
                { id: 'fast', label: tx('Fast', 'מהירים') },
                { id: 'reasoning', label: tx('Reasoning', 'הסקה') },
                { id: 'open', label: tx('Open weights', 'משקלים פתוחים') },
            ],
            featured: ['anvil-reason', 'kestrel'],
            agents: [
                { id: 'anvil-reason', icon: 'think', by: 'Forge', category: 'reasoning', stat: tx('200K context', 'הקשר של 200K'), name: tx('Anvil 2 Reason', 'Anvil 2 Reason'), description: tx('Writes a plan, then edits. Best for migrations, refactors across many files, and bugs nobody can reproduce.', 'כותב תוכנית, ואז עורך. הכי טוב למיגרציות, לריפקטורינג על פני הרבה קבצים ולבאגים שאף אחד לא מצליח לשחזר.'), greeting: tx('Describe the change. I’ll write the plan first and wait for your go.', 'תארו את השינוי. אכתוב קודם תוכנית ואחכה לאישור שלכם.'), starters: [tx('Plan a move from REST to tRPC', 'לתכנן מעבר מ־REST ל־tRPC'), tx('Why does this deadlock?', 'למה זה נתקע בנעילה הדדית?')] },
                { id: 'anvil', icon: 'code', by: 'Forge', category: 'reasoning', stat: tx('200K context', 'הקשר של 200K'), name: tx('Anvil 2', 'Anvil 2'), description: tx('The everyday default: reads the repo, edits carefully, runs the tests.', 'ברירת המחדל היומיומית: קורא את המאגר, עורך בזהירות, מריץ את הבדיקות.'), greeting: tx('What are we changing?', 'מה משנים?'), starters: [tx('Add pagination to /orders', 'להוסיף עימוד ל־‎/orders')] },
                { id: 'anvil-flash', icon: 'bolt', by: 'Forge', category: 'fast', stat: tx('$0.15 / M tokens', '$0.15 למיליון אסימונים'), name: tx('Anvil 2 Flash', 'Anvil 2 Flash'), description: tx('Answers in a second: explain an error, name a variable, write a one-liner.', 'עונה בשנייה: מסביר שגיאה, נותן שם למשתנה, כותב שורה אחת.'), greeting: tx('Paste it and ask.', 'הדביקו ושאלו.'), starters: [tx('What does this error mean?', 'מה פירוש השגיאה הזו?')] },
                { id: 'swiftlet', icon: 'bolt', by: 'Tidewater AI', category: 'fast', stat: tx('$0.08 / M tokens', '$0.08 למיליון אסימונים'), name: tx('Swiftlet 4 Mini', 'Swiftlet 4 Mini'), description: tx('Very cheap autocomplete and commit messages.', 'השלמה אוטומטית והודעות commit, זול מאוד.'), greeting: tx('Give me a diff and I’ll write the commit message.', 'תנו לי diff ואכתוב הודעת commit.') },
                { id: 'basalt', icon: 'science', by: 'Basalt Research', category: 'reasoning', stat: tx('1M context', 'הקשר של 1M'), name: tx('Basalt Deep 3', 'Basalt Deep 3'), description: tx('A million tokens of context: reads a whole monorepo at once.', 'מיליון אסימונים של הקשר: קורא מונוריפו שלם בבת אחת.'), greeting: tx('Attach the repo. Ask me anything across it.', 'צרפו את המאגר. שאלו כל דבר על כולו.'), starters: [tx('Where is user data written?', 'איפה נכתבים נתוני משתמשים?')] },
                { id: 'kestrel', icon: 'code', by: 'Open Loom', category: 'open', stat: '34B · Apache-2.0', name: tx('Kestrel Coder 34B', 'Kestrel Coder 34B'), description: tx('Open weights you can host yourself; strong at TypeScript, Python and Go.', 'משקלים פתוחים שאפשר לארח בעצמכם; חזק ב־TypeScript, ‏Python ו־Go.'), greeting: tx('Running in your cloud. What shall we write?', 'רץ בענן שלכם. מה נכתוב?'), starters: [tx('Write a CLI in Go', 'לכתוב CLI ב־Go')] },
                { id: 'ember', icon: 'terminal', by: 'Cinder Labs', category: 'open', stat: '8B · MIT', name: tx('Ember Shell 8B', 'Ember Shell 8B'), description: tx('A small open model tuned for shell, Docker and CI files.', 'מודל פתוח קטן שמכוון ל־shell, ל־Docker ולקובצי CI.'), greeting: tx('Which pipeline is broken?', 'איזה pipeline שבור?'), starters: [tx('Fix my GitHub Actions cache', 'לתקן את המטמון ב־GitHub Actions')] },
            ],
        },
        {
            id: 'usage',
            kind: 'settings',
            nav: tx('Usage', 'שימוש'),
            icon: 'tune',
            title: tx('Usage and keys', 'שימוש ומפתחות'),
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
                                    label: tx('Default model', 'מודל ברירת מחדל'),
                                    help: tx('New chats start with it; you can switch in the composer.', 'צ\'אטים חדשים מתחילים איתו; אפשר להחליף בתיבת הכתיבה.'),
                                    options: [
                                        { id: 'anvil', label: tx('Anvil 2', 'Anvil 2') },
                                        { id: 'anvil-flash', label: tx('Anvil 2 Flash', 'Anvil 2 Flash') },
                                        { id: 'anvil-reason', label: tx('Anvil 2 Reason', 'Anvil 2 Reason') },
                                        { id: 'kestrel', label: tx('Kestrel Coder 34B', 'Kestrel Coder 34B') },
                                    ],
                                    value: 'anvil',
                                },
                                { kind: 'switch', id: 'artifacts', label: tx('Open code beside the chat', 'לפתוח קוד ליד הצ\'אט'), help: tx('Off: code stays inline in the answer.', 'כבוי: הקוד נשאר בתוך התשובה.'), on: true },
                                { kind: 'switch', id: 'sandbox', label: tx('Run commands in a sandbox', 'להריץ פקודות בארגז חול'), help: tx('Tests and builds run on Forge’s machines, never yours.', 'בדיקות ובניות רצות על המכונות של Forge, אף פעם לא אצלכם.'), on: true },
                                { kind: 'switch', id: 'ask-first', label: tx('Ask before running a command', 'לשאול לפני הרצת פקודה'), on: false },
                            ],
                        },
                    ],
                },
                {
                    id: 'keys',
                    label: tx('Keys', 'מפתחות'),
                    groups: [
                        {
                            id: 'api',
                            title: tx('API keys', 'מפתחות API'),
                            description: tx('Use Forge from your editor, your CI or your own scripts.', 'השתמשו ב־Forge מהעורך, מה־CI או מהסקריפטים שלכם.'),
                            settings: [
                                { kind: 'text', id: 'personal-key', label: tx('Personal key', 'מפתח אישי'), help: tx('Shown once when made; this is its last four characters.', 'מוצג פעם אחת כשנוצר; אלה ארבעת התווים האחרונים שלו.'), value: tx('fk_live_••••••••3f9a', 'fk_live_••••••••3f9a') },
                                { kind: 'text', id: 'ci-key', label: tx('CI key', 'מפתח CI'), value: tx('fk_ci_••••••••b71e', 'fk_ci_••••••••b71e') },
                                { kind: 'text', id: 'webhook', label: tx('Webhook for finished runs', 'Webhook לריצות שהסתיימו'), value: tx('https://ci.acme.example/hooks/forge', 'https://ci.acme.example/hooks/forge') },
                            ],
                        },
                        {
                            id: 'revoke',
                            title: tx('Revoke', 'ביטול'),
                            settings: [{ kind: 'danger', id: 'revoke-all', label: tx('Revoke every key', 'לבטל את כל המפתחות'), help: tx('Every editor, CI job and script using a key stops at once. New keys can be made afterwards.', 'כל עורך, עבודת CI וסקריפט שמשתמשים במפתח ייעצרו מיד. אפשר ליצור מפתחות חדשים אחר כך.'), action: tx('Revoke all keys', 'לבטל את כל המפתחות') }],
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
                                { kind: 'switch', id: 'training', label: tx('Use my code to improve models', 'להשתמש בקוד שלי לשיפור המודלים'), help: tx('Off: your repositories and chats are never used for training.', 'כבוי: המאגרים והצ\'אטים שלך לעולם לא משמשים לאימון.'), on: false },
                                { kind: 'archived', id: 'archived', label: tx('Archived chats', 'צ\'אטים בארכיון') },
                            ],
                        },
                    ],
                },
            ],
        },
        {
            id: 'pricing',
            kind: 'pricing',
            nav: tx('Pricing', 'מחירים'),
            icon: 'payments',
            title: tx('Pricing', 'מחירים'),
            intro: tx('Free to try. Pay for more runs, bigger models and your team.', 'בחינם לניסיון. משלמים על יותר ריצות, מודלים גדולים יותר והצוות שלכם.'),
            plans: [
                { id: 'hobby', name: tx('Hobby', 'תחביב'), monthly: 0, description: tx('For side projects', 'לפרויקטים צדדיים'), features: [tx('Anvil 2 Flash and Kestrel', 'Anvil 2 Flash ו־Kestrel'), tx('50 sandbox runs a month', '50 ריצות בארגז חול בחודש'), tx('Two projects', 'שני פרויקטים')], action: tx('Your plan', 'התוכנית שלך') },
                { id: 'pro', name: tx('Pro', 'Pro'), monthly: 20, yearly: 16, recommended: true, description: tx('For working developers', 'למפתחים בעבודה'), features: [tx('Every model, Reason included', 'כל המודלים, כולל Reason'), tx('Unlimited sandbox runs', 'ריצות ללא הגבלה בארגז חול'), tx('Unlimited projects', 'פרויקטים ללא הגבלה'), tx('API keys for your editor and CI', 'מפתחות API לעורך ול־CI')], action: tx('Upgrade to Pro', 'לשדרג ל־Pro') },
                { id: 'team', name: tx('Team', 'צוות'), monthly: 40, yearly: 32, description: tx('Per seat, for teams of three or more', 'למושב, לצוותים של שלושה ומעלה'), features: [tx('Everything in Pro', 'כל מה שב־Pro'), tx('Shared projects and instructions', 'פרויקטים והנחיות משותפים'), tx('Usage by person and by project', 'שימוש לפי אדם ולפי פרויקט')], action: tx('Start a team', 'לפתוח צוות') },
                { id: 'enterprise', name: tx('Enterprise', 'ארגונים'), monthly: null, description: tx('For companies with their own rules', 'לחברות עם כללים משלהן'), features: [tx('Models in your own cloud', 'מודלים בענן שלכם'), tx('Single sign-on and audit logs', 'כניסה אחידה ויומני ביקורת'), tx('No code leaves your network', 'שום קוד לא יוצא מהרשת שלכם')], action: tx('Talk to sales', 'לדבר עם המכירות') },
            ],
            faq: [
                { id: 'run', q: tx('What is a sandbox run?', 'מה זו ריצה בארגז חול?'), a: tx('One command Forge runs for you — a test, a build, a script — on a fresh machine that is thrown away afterwards.', 'פקודה אחת ש־Forge מריץ בשבילכם — בדיקה, בנייה, סקריפט — על מכונה חדשה שנזרקת אחר כך.') },
                { id: 'code', q: tx('Is my code used for training?', 'הקוד שלי משמש לאימון?'), a: tx('No, unless you turn it on under Usage → Data. Team and Enterprise can’t turn it on at all.', 'לא, אלא אם הפעלתם את זה בשימוש ← נתונים. בתוכניות צוות וארגונים אי אפשר להפעיל את זה בכלל.') },
                { id: 'own-key', q: tx('Can I bring my own model key?', 'אפשר להביא מפתח מודל משלי?'), a: tx('Yes, on Pro and above: Forge routes to it and doesn’t count those tokens.', 'כן, מ־Pro ומעלה: Forge מנתב אליו ולא סופר את האסימונים האלה.') },
            ],
        },
    ],
};
