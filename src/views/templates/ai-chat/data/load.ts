import { CHAT_INDEX, type ChatAppId } from '../chatIndex';
import type { ChatApp } from '../chatTypes';

/** Each app's data as its own chunk: a screen loads the app it shows, not all ten. */
const LOADERS: Record<ChatAppId, () => Promise<ChatApp>> = {
    halden: () => import('./halden').then((module) => module.halden),
    quarry: () => import('./quarry').then((module) => module.quarry),
    forge: () => import('./forge').then((module) => module.forge),
    margin: () => import('./margin').then((module) => module.margin),
    kindred: () => import('./kindred').then((module) => module.kindred),
    duel: () => import('./duel').then((module) => module.duel),
    fieldnote: () => import('./fieldnote').then((module) => module.fieldnote),
    helpdesk: () => import('./helpdesk').then((module) => module.helpdesk),
    hearth: () => import('./hearth').then((module) => module.hearth),
    paneboard: () => import('./paneboard').then((module) => module.paneboard),
};

const loaded = new Map<string, Promise<ChatApp | undefined>>();

/**
 * **An app's data, by its id** — the route's loader (`routes.tsx`); one
 * promise per id, kept, so moving between an app's screens waits for
 * nothing. An unknown id resolves to `undefined`.
 */
export const loadChatApp = (id: string): Promise<ChatApp | undefined> => {
    let promise = loaded.get(id);
    if (promise === undefined) {
        const loader = Object.hasOwn(LOADERS, id) ? LOADERS[id as ChatAppId] : undefined;
        promise = loader === undefined ? Promise.resolve(undefined) : loader();
        loaded.set(id, promise);
    }
    return promise;
};

/** Every app, in the sidebar's order: the lobby's loader. */
export const loadAllChatApps = async (): Promise<readonly ChatApp[]> =>
    (await Promise.all(CHAT_INDEX.map((entry) => loadChatApp(entry.id)))).filter((app): app is ChatApp => app !== undefined);
