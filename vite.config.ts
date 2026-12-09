import { existsSync, readFileSync, realpathSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import mdx from '@mdx-js/rollup'
import react from '@vitejs/plugin-react'
import remarkFrontmatter from 'remark-frontmatter'
import remarkGfm from 'remark-gfm'
import { searchForWorkspaceRoot } from 'vite'
import { configDefaults, defineConfig } from 'vitest/config'

import { blogArticles } from './plugins/blogArticles.ts'
import { mdxEditorStorage } from './plugins/mdxEditorStorage.ts'

const nodeModules = fileURLToPath(new URL('./node_modules', import.meta.url))

/*
  The Blog's MDX (`.claude/rules/blog.md`): `.mdx` only (no `.md`), GitHub's
  Markdown (remark-gfm), the frontmatter parsed away (remark-frontmatter) —
  `blogArticles` reads it instead, into `virtual:blog-articles`.
*/
const mdxPlugin = mdx({ mdExtensions: [], include: /\.mdx$/, remarkPlugins: [remarkFrontmatter, remarkGfm] })

const { version } = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8')) as { version: string }

/**
 * `BASE_PATH` as Vite's `base` — the sub-path the site is served under
 * (`/my-app/` for a GitHub Pages project site), a slash at each end; unset or
 * empty, `/`. The router's basename and every asset URL follow it
 * (`src/lib/languagePath.ts`, `.claude/rules/static-pages.md`).
 */
const basePathOf = (value: string | undefined): string => {
  const trimmed = (value ?? '').trim().replace(/^\/+|\/+$/g, '')
  return trimmed === '' ? '/' : `/${trimmed}/`
}

// https://vite.dev/config/
export default defineConfig({
  base: basePathOf(process.env.BASE_PATH),
  /*
    The Blog first: its manifest (checked frontmatter, eager metadata, a lazy
    `import()` per body, drafts left out of a build), then MDX compiled before
    the React plugin — except an `?raw` import, which stays the file's text (an
    editor reads an article's source that way) — then React, over `.mdx` too.
  */
  plugins: [
    blogArticles({ dir: 'src/views/blog/articles' }),
    {
      ...mdxPlugin,
      enforce: 'pre',
      transform: (code: string, id: string) => (/[?&]raw\b/.test(id) ? undefined : mdxPlugin.transform(code, id)),
    },
    react({ include: /\.(mdx|js|jsx|ts|tsx)$/ }),
    // The MDX editor's storage (`.claude/rules/mdx-editor.md`): the dev server only, and only under `yarn mdx-editor`.
    mdxEditorStorage({ dir: 'src/views/blog/articles' }),
  ],
  // The footer's version (`src/globals.d.ts`). Vitest honours `define` too.
  define: { __APP_VERSION__: JSON.stringify(version) },
  /*
    Pre-bundle what every screen imports, not only what `index.html` reaches:
    the design gallery is a lazy, dev-only route, so without this its MUI
    imports are found on its first visit, Vite re-optimises, and that first
    load fails ("Outdated Optimize Dep") until a reload.
  */
  optimizeDeps: { entries: ["index.html", "src/**/*.tsx", "!src/**/*.test.tsx", "!src/test/**"] },
  /*
    The dev server (and Vitest) serve a `?url` import only from inside the
    workspace. `Flag`'s flags are `?url` imports out of `node_modules`; where
    `node_modules` is a link to another checkout's (a git worktree), its real
    path is outside, so it is allowed by name. In a plain clone it adds nothing.
  */
  server: {
    fs: { allow: [searchForWorkspaceRoot(process.cwd()), ...(existsSync(nodeModules) ? [realpathSync(nodeModules)] : [])] },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
    /*
      Vitest's default is 5 s per test; a screen rendered through the whole
      shell under full parallelism can come close on a loaded machine. A real
      hang still fails.
    */
    testTimeout: 20000,
    /*
      Two groups, split by file name so no test moves to join one:
      - `unit`: every `*.test.ts` — pure logic; none renders (`yarn test:unit`).
      - `ui`: every `*.test.tsx` — components and screens on jsdom (`yarn test:ui`).
      `yarn test:run` runs both once; `yarn test` watches.
    */
    projects: [
      { extends: true, test: { name: 'unit', include: ['src/**/*.test.ts'] } },
      { extends: true, test: { name: 'ui', include: ['src/**/*.test.tsx'] } },
    ],
    exclude: [...configDefaults.exclude],
    coverage: {
      provider: 'v8',
      include: ['src/**/*.{ts,tsx}'],
      exclude: [
        'src/**/*.test.{ts,tsx}',
        'src/test/**',
        // The bootstrap: nothing renders it, and a test that did would only be
        // asserting that React mounts.
        'src/main.tsx',
        // The static build's server entry: `yarn check:static-build` holds what it writes.
        'src/entry-server.tsx',
        // Type-only modules emit no runtime code, so v8 would score them 0%.
        'src/**/*.d.ts',
      ],
    },
  },
})
