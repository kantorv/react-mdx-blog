import type { RouteObject } from "react-router";

import { DefaultLayout } from "./views/main/Layout";
import NotFoundMain from "./views/main/NotFoundMain";
import HomeMain from "./views/home/HomeMain";
import SettingsMain from "./views/settings/SettingsMain";
import { blogRouteMeta, blogRoutePreload, startRouteMeta, startRoutePreload } from "./views/blog/blogRouteMeta";
import { START_PAGE } from "./views/blog/articles";
import { MDX_EDITOR_ENABLED } from "./mdxEditor/enabled";

/**
 * **The Development section's routes** — dev-only (`yarn dev`), and this
 * array is the whole of the gate: the design gallery, every component of the
 * design system (`docs/design/README.md`) — one splat route, so moving between
 * its pages keeps the gallery (and its switches) mounted —, the Components
 * gallery (every embed an article can use) and the MDX editor.
 *
 * Each screen is loaded on demand through the route's own `lazy`, not a
 * static import: with `import.meta.env.DEV` replaced by `false` in a
 * production build there is no reference left, so no chunk is emitted.
 */
const devRoutes: RouteObject[] = import.meta.env.DEV
  ? [
      {
        path: "/dev/design/*",
        lazy: async () => ({ Component: (await import("./views/dev/design/DesignMain")).default }),
        // Arriving at the address itself, nothing to show for the frame the screen takes to load.
        hydrateFallbackElement: <></>,
        // A wide screen with a navigation of its own: it opens with the sidebar narrowed to its rail.
        handle: { title: "pages.designSystem", sidebar: "collapsed" },
      },
      {
        // The Components gallery (`src/mdxEditor/ComponentGallery.tsx`): every embed an article can use, on its example,
        // with its form, code and preview. It writes nothing, so it needs no storage: plain `yarn dev` has it too.
        path: "/dev/components",
        lazy: async () => ({ Component: (await import("./mdxEditor/ComponentGalleryMain")).default }),
        hydrateFallbackElement: <></>,
        // A tree beside a wide pane: it opens with the sidebar narrowed to its rail.
        handle: { title: "pages.componentsGallery", sidebar: "collapsed" },
      },
      // The MDX editor (`src/mdxEditor/`, `.claude/rules/mdx-editor.md`): the Blog's files, and an article's MDX beside
      // its live preview, saved through the dev server — only under `yarn mdx-editor` (MDX_EDITOR_ENABLED), not plain `yarn dev`.
      ...(MDX_EDITOR_ENABLED
        ? [
            {
              path: "/dev/mdx-editor",
              lazy: async () => ({ Component: (await import("./mdxEditor/LobbyMain")).default }),
              hydrateFallbackElement: <></>,
              handle: { title: "pages.mdxArticles" },
            },
            {
              path: "/dev/mdx-editor/edit",
              lazy: async () => ({ Component: (await import("./mdxEditor/EditorMain")).default }),
              hydrateFallbackElement: <></>,
              // Two panes side by side: it opens with the sidebar narrowed to its rail.
              handle: { title: "pages.mdxEditor", sidebar: "collapsed" },
            },
          ]
        : []),
    ]
  : [];

/**
 * **The app's routes** — the shell and every screen behind it. Each screen's
 * route names it in its `handle` (`title`, a `pages.*` catalog key): the
 * shell makes the page title, the `main` landmark's name and the page's `h1`
 * of it (`views/main/routeHandle.ts`). `App.tsx` builds the browser router
 * over this; a test can build a memory router over the same table.
 *
 * A screen in the sidebar is also an entry in `views/main/navItems.ts`.
 *
 * The not-found catch-all is last among the shell's children. (A page with no
 * sidebar would go on `FullPageLayout` instead — no shipped route does today.)
 */
export const appRoutes: RouteObject[] = [
  {
    path: "/",
    element: <DefaultLayout />,
    children: [
      // The start page: `articles/start.mdx` drawn as an article (`views/blog/StartMain.tsx`), its sidebar the docs
      // alone; without the file, Home's card per section.
      START_PAGE === undefined
        ? { index: true, element: <HomeMain />, handle: { title: "pages.home" } }
        : {
            index: true,
            lazy: async () => ({ Component: (await import("./views/blog/StartMain")).default }),
            hydrateFallbackElement: <></>,
            handle: { title: "pages.home", meta: startRouteMeta, preload: startRoutePreload, sidebarScope: "blog" },
          },
      // The Blog (`views/blog/`, `.claude/rules/blog.md`): one route for every article, folder and old address —
      // what an address is, the articles' own frontmatter says (`views/blog/articles.ts`). Its screens load with
      // the route (`lazy`), so Markdown, mermaid's loader and the list's table stay out of the entry chunk; the
      // registry the sidebar reads is the metadata alone.
      {
        path: "/blog/*",
        lazy: async () => ({ Component: (await import("./views/blog/BlogMain")).default }),
        hydrateFallbackElement: <></>,
        // `meta`: each address's own title, description, languages and share image for the head; `preload`: its body,
        // before the app replaces a page the build rendered ahead of time (`blogRouteMeta.ts`, `static-pages.md`).
        // `sidebarScope`: the sidebar holds the docs alone — the Blog's folders and articles, Development pinned below.
        handle: { title: "pages.blog", meta: blogRouteMeta, preload: blogRoutePreload, sidebarScope: "blog" },
      },
      // Settings: one tab per segment. `/settings` and an unknown tab land on the first.
      { path: "/settings", element: <SettingsMain />, handle: { title: "pages.settings" } },
      { path: "/settings/:tab", element: <SettingsMain />, handle: { title: "pages.settings" } },
      // The Development section — dev-only; see `devRoutes` above.
      ...devRoutes,
      // `index: false`: no canonical, and `noindex` (`views/main/DocumentHead.tsx`).
      { path: "*", element: <NotFoundMain />, handle: { title: "pages.notFound", meta: () => ({ index: false }) } },
    ],
  },
];
