import { STARTUP_INDEX, type StartupId } from '../startupIndex';
import type { Startup } from '../startupTypes';

/** Each site's data as its own chunk: a page loads the startup it shows, not all ten. */
const LOADERS: Record<StartupId, () => Promise<Startup>> = {
    tracewell: () => import('./tracewell').then((module) => module.tracewell),
    lumen: () => import('./lumen').then((module) => module.lumen),
    keystone: () => import('./keystone').then((module) => module.keystone),
    driftwood: () => import('./driftwood').then((module) => module.driftwood),
    relay: () => import('./relay').then((module) => module.relay),
    gridlock: () => import('./gridlock').then((module) => module.gridlock),
    plate: () => import('./plate').then((module) => module.plate),
    northlight: () => import('./northlight').then((module) => module.northlight),
    burrow: () => import('./burrow').then((module) => module.burrow),
    kindling: () => import('./kindling').then((module) => module.kindling),
};

const loaded = new Map<string, Promise<Startup | undefined>>();

/**
 * **A startup's data, by its id** — the route's loader (`routes.tsx`); one
 * promise per id, kept, so moving between a site's pages waits for nothing.
 * An unknown id resolves to `undefined`.
 */
export const loadStartup = (id: string): Promise<Startup | undefined> => {
    let promise = loaded.get(id);
    if (promise === undefined) {
        const loader = Object.hasOwn(LOADERS, id) ? LOADERS[id as StartupId] : undefined;
        promise = loader === undefined ? Promise.resolve(undefined) : loader();
        loaded.set(id, promise);
    }
    return promise;
};

/** Every site, in the sidebar's order: the gallery's loader. */
export const loadAllStartups = async (): Promise<readonly Startup[]> =>
    (await Promise.all(STARTUP_INDEX.map((entry) => loadStartup(entry.id)))).filter((startup): startup is Startup => startup !== undefined);
