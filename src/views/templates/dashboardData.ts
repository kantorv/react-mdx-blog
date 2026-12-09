/*
  The dashboard template's sample figures — made up, and fixed, so the page
  and its tests read the same numbers every time. A real dashboard reads its
  client instead. Paths and country codes are data; every word about them is
  the catalog's or `Intl`'s.
*/

/** A wave over `days` values: a base, a swing and some noise from a fixed seed. */
const series = (days: number, base: number, swing: number, seed: number): number[] =>
    Array.from({ length: days }, (_, index) => {
        const noise = Math.sin(index * 12.9898 + seed) * 43758.5453;
        return Math.round(base + swing * Math.sin((index + seed) / 4) + (swing / 3) * (noise - Math.floor(noise)));
    });

/** The three figures at the top: today's value, its change on the 30 days before, and its 30 days. */
export const DASHBOARD_STATS = [
    { id: 'users', value: 14_200, change: 25.3, riseIsGood: true, days: series(30, 420, 120, 1) },
    { id: 'conversions', value: 325, change: -14.6, riseIsGood: true, days: series(30, 12, 5, 7) },
    { id: 'events', value: 200_000, change: 0.4, riseIsGood: true, days: series(30, 6600, 900, 3) },
] as const;

/** Sessions per day, the last 30 days. */
export const DASHBOARD_SESSIONS = series(30, 3200, 900, 5);

/** Page views and downloads per month, the last 12 months (the first the oldest). */
export const DASHBOARD_MONTHLY = {
    views: series(12, 5200, 1400, 2),
    downloads: series(12, 2100, 700, 9),
};

/** The site's pages: path, whether it is up, users, events, views per user and the average time on it (seconds). */
export const DASHBOARD_PAGES = [
    { path: '/', online: true, users: 14_000, events: 46_800, viewsPerUser: 18.5, seconds: 132 },
    { path: '/pricing', online: true, users: 8_120, events: 21_900, viewsPerUser: 9.2, seconds: 95 },
    { path: '/blog/getting-started', online: true, users: 5_640, events: 12_410, viewsPerUser: 6.1, seconds: 241 },
    { path: '/docs/install', online: true, users: 4_310, events: 9_870, viewsPerUser: 4.8, seconds: 312 },
    { path: '/about', online: false, users: 2_250, events: 3_120, viewsPerUser: 2.3, seconds: 48 },
    { path: '/sign-up', online: true, users: 1_980, events: 5_430, viewsPerUser: 3.4, seconds: 76 },
    { path: '/changelog', online: false, users: 760, events: 1_090, viewsPerUser: 1.7, seconds: 54 },
] as const;

/** Users by country (ISO 3166 codes — `Intl.DisplayNames` names them in the reader's language). */
export const DASHBOARD_COUNTRIES = [
    { code: 'US', users: 6_200 },
    { code: 'IL', users: 3_400 },
    { code: 'DE', users: 2_100 },
    { code: 'IN', users: 1_500 },
    { code: 'BR', users: 1_000 },
] as const;
