import type { Install, Text } from '../libraryTypes';

/** Words in both languages: English first, then Hebrew. */
export const tx = (en: string, he: string): Text => ({ en, he });

/** A package added with each package manager (`dev`: as a development dependency). */
export const managers = (pkg: string, dev = false): Install => ({
    kind: 'managers',
    commands: {
        npm: `npm install ${dev ? '-D ' : ''}${pkg}`,
        pnpm: `pnpm add ${dev ? '-D ' : ''}${pkg}`,
        yarn: `yarn add ${dev ? '-D ' : ''}${pkg}`,
        bun: `bun add ${dev ? '-d ' : ''}${pkg}`,
    },
});

/** A new project from the library's starter, with each package manager. */
export const create = (name: string): Install => ({
    kind: 'managers',
    commands: { npm: `npm create ${name}@latest`, pnpm: `pnpm create ${name}`, yarn: `yarn create ${name}`, bun: `bun create ${name}` },
});
