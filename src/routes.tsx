import type { RouteObject } from "react-router";

import { DefaultLayout } from "./views/main/Layout";
import { TemplateFrame } from "./views/templates/catalog/TemplateFrame";
import NotFoundMain from "./views/main/NotFoundMain";
import HomeMain from "./views/home/HomeMain";
import SettingsMain from "./views/settings/SettingsMain";
import AboutMain from "./views/about/AboutMain";
import ItemMain from "./views/items/ItemMain";
import ItemsMain from "./views/items/ItemsMain";
import NewItemMain from "./views/items/NewItemMain";
import SignInMain from "./views/templates/SignInMain";
import SignUpMain from "./views/templates/SignUpMain";
import SignInSideMain from "./views/templates/SignInSideMain";
import CheckoutMain from "./views/templates/CheckoutMain";
import MarketingMain from "./views/templates/MarketingMain";
import DashboardMain from "./views/templates/DashboardMain";
import EmployeesMain from "./views/templates/employees/EmployeesMain";
import EmployeeMain from "./views/templates/employees/EmployeeMain";
import EmployeeEditMain from "./views/templates/employees/EmployeeEditMain";
import MarketplaceHomeMain from "./views/templates/skills-marketplace/MarketplaceHomeMain";
import MarketplaceBrowseMain from "./views/templates/skills-marketplace/MarketplaceBrowseMain";
import ListingMain from "./views/templates/skills-marketplace/ListingMain";
import ProductMain from "./views/templates/skills-marketplace/ProductMain";
import SkillMain from "./views/templates/skills-marketplace/SkillMain";
import ScannerMain from "./views/templates/product-page/ScannerMain";
import ServiceMain from "./views/templates/product-page/ServiceMain";
import ServiceAgentMain from "./views/templates/product-page/ServiceAgentMain";
import GuideMain from "./views/templates/product-page/GuideMain";
import { LEGAL_ROUTES } from "./views/legal/legalPages";
import { blogRouteMeta, blogRoutePreload } from "./views/blog/blogRouteMeta";
import { MDX_EDITOR_ENABLED } from "./mdxEditor/enabled";

/**
 * **The Development section's routes** — dev-only (`yarn dev`), and this
 * array is the whole of the gate: the design gallery, every component of the
 * design system (`docs/design/README.md`) — one splat route, so moving between
 * its pages keeps the gallery (and its switches) mounted — and the theme
 * editor, which writes a theme's file (`design-system/themes/codegen.ts`).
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
        // The theme editor: every token of a theme against a live preview and the contrast report; saves by download.
        path: "/dev/theme-editor",
        lazy: async () => ({ Component: (await import("./views/dev/themeEditor/ThemeEditorMain")).default }),
        hydrateFallbackElement: <></>,
        // Three columns (sections, fields, preview): it opens with the sidebar narrowed to its rail.
        handle: { title: "pages.themeEditor", sidebar: "collapsed" },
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
 * **The optional legal pages' routes** — `/privacy` and `/cookies`, one per
 * entry of `LEGAL_ROUTES` (`views/legal/legalPages.ts`,
 * `.claude/rules/legal-pages.md`), each screen loaded with its route. Only in
 * a build whose site operator is configured: `__LEGAL_PAGES__` is replaced by
 * `false` otherwise, so the `import()` is gone and no chunk is emitted.
 */
const legalRoutes: RouteObject[] = __LEGAL_PAGES__
  ? LEGAL_ROUTES.map(({ page, path, title }) => ({
      path,
      lazy: async () => {
        const { default: LegalMain } = await import("./views/legal/LegalMain");
        return { element: <LegalMain page={page} /> };
      },
      hydrateFallbackElement: <></>,
      handle: { title },
    }))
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
 * The shell twice: the app's (first, with the not-found catch-all last among
 * its children) and the templates' own beside it — the same shell, its
 * sidebar scoped to the Templates folder. A static template path ranks
 * above the app shell's `*`, so each address lands in one shell only.
 * (A page with no sidebar would go on `FullPageLayout` instead — no shipped
 * route does today.)
 */
export const appRoutes: RouteObject[] = [
  {
    path: "/",
    element: <DefaultLayout />,
    children: [
      { index: true, element: <HomeMain />, handle: { title: "pages.home" } },
      // The examples (`views/items/`): a list, a form, and each record's own
      // page. `new` is a static segment, so it ranks above `:itemId`
      // whatever the order.
      { path: "/items", element: <ItemsMain />, handle: { title: "pages.items" } },
      { path: "/items/new", element: <NewItemMain />, handle: { title: "pages.newItem" } },
      { path: "/items/:itemId", element: <ItemMain />, handle: { title: "pages.item" } },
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
        handle: { title: "pages.blog", meta: blogRouteMeta, preload: blogRoutePreload },
      },
      { path: "/about", element: <AboutMain />, handle: { title: "pages.about" } },
      // The Templates index and the templates that are the app's own pages, in the shell (`views/templates/`);
      // the rest stand alone, below. Their sidebar holds only the Templates folder's contents, wide, every folder open.
      {
        path: "/templates",
        lazy: async () => ({ Component: (await import("./views/templates/catalog/TemplatesMain")).default }),
        hydrateFallbackElement: <></>,
        handle: { title: "pages.templates", sidebar: "expanded", sidebarScope: "templates" },
      },
      { path: "/templates/dashboard", element: <DashboardMain />, handle: { title: "pages.dashboard", sidebar: "expanded", sidebarScope: "templates" } },
      { path: "/templates/employees", element: <EmployeesMain />, handle: { title: "pages.employees", sidebar: "expanded", sidebarScope: "templates" } },
      { path: "/templates/employees/new", element: <EmployeeEditMain />, handle: { title: "pages.newEmployee", sidebar: "expanded", sidebarScope: "templates" } },
      { path: "/templates/employees/:employeeId", element: <EmployeeMain />, handle: { title: "pages.employee", sidebar: "expanded", sidebarScope: "templates" } },
      { path: "/templates/employees/:employeeId/edit", element: <EmployeeEditMain />, handle: { title: "pages.editEmployee", sidebar: "expanded", sidebarScope: "templates" } },
      // The legal pages, when the build has them — linked from About (and the footer, when it is on), not the sidebar.
      ...legalRoutes,
      // Settings: one tab per segment. `/settings` and an unknown tab land on the first.
      { path: "/settings", element: <SettingsMain />, handle: { title: "pages.settings" } },
      { path: "/settings/:tab", element: <SettingsMain />, handle: { title: "pages.settings" } },
      // The Development section — dev-only; see `devRoutes` above.
      ...devRoutes,
      // `index: false`: no canonical, and `noindex` (`views/main/DocumentHead.tsx`).
      { path: "*", element: <NotFoundMain />, handle: { title: "pages.notFound", meta: () => ({ index: false }) } },
    ],
  },
  // The templates' detail pages (`views/templates/`): whole pages to start from, in the same shell, its sidebar
  // scoped to the Templates folder (wide, every folder open — the frame's handle below). The index and the
  // in-shell templates are in the app's shell above, with the same sidebar.
  {
    element: <DefaultLayout />,
    // Every one framed by the templates' trail (`catalog/TemplateFrame`): back to the index, or to its section's lobby.
    children: [
      {
        element: <TemplateFrame />,
        handle: { sidebar: "expanded", sidebarScope: "templates" },
        children: [
          { path: "/templates/sign-in", element: <SignInMain />, handle: { title: "pages.signIn" } },
          { path: "/templates/sign-up", element: <SignUpMain />, handle: { title: "pages.signUp" } },
          { path: "/templates/sign-in-side", element: <SignInSideMain />, handle: { title: "pages.signInSide" } },
          { path: "/templates/checkout", element: <CheckoutMain />, handle: { title: "pages.checkout" } },
          { path: "/templates/marketing", element: <MarketingMain />, handle: { title: "pages.marketing" } },
          // The skills marketplace (`skills-marketplace/`): its front page, Browse, a listing's page, a product's own page and a skill's.
          { path: "/templates/skills-marketplace", element: <MarketplaceHomeMain />, handle: { title: "pages.skillsHome" } },
          { path: "/templates/skills-marketplace/browse", element: <MarketplaceBrowseMain />, handle: { title: "pages.skillsBrowse" } },
          { path: "/templates/skills-marketplace/plugins/:listingId", element: <ListingMain />, handle: { title: "pages.skillsListing" } },
          { path: "/templates/skills-marketplace/product", element: <ProductMain />, handle: { title: "pages.skillsProduct" } },
          { path: "/templates/skills-marketplace/skill", element: <SkillMain />, handle: { title: "pages.skillsSkill" } },
          // Product pages (`product-page/`): one digital product's website each — words on one side, a picture on the other.
          { path: "/templates/product-page/scanner", element: <ScannerMain />, handle: { title: "pages.productScanner" } },
          { path: "/templates/product-page/service", element: <ServiceMain />, handle: { title: "pages.productService" } },
          { path: "/templates/product-page/service-agent", element: <ServiceAgentMain />, handle: { title: "pages.productServiceAgent" } },
          { path: "/templates/product-page/guide", element: <GuideMain />, handle: { title: "pages.productGuide" } },
          // The product pages' lobby: a card per product's site.
          {
            path: "/templates/product-page",
            lazy: async () => ({ Component: (await import("./views/templates/product-page/ProductPagesLobbyMain")).default }),
            hydrateFallbackElement: <></>,
            handle: { title: "pages.productPages" },
          },
          // The libraries' lobby: every library as a card, its page in miniature; the loader brings their data.
          {
            path: "/templates/libraries",
            lazy: async () => {
              const [{ default: Component }, { LIBRARIES }] = await Promise.all([
                import("./views/templates/libraries/LibrariesLobbyMain"),
                import("./views/templates/libraries/data"),
              ]);
              return { Component, loader: () => LIBRARIES };
            },
            hydrateFallbackElement: <></>,
            handle: { title: "pages.libraries" },
          },
          // Libraries (`libraries/`): a JavaScript library's landing page each, ten made-up ones on one route. The page
          // and the libraries' words load with the route (`lazy`); the sidebar reads only their names (`libraryIndex.ts`).
          {
            path: "/templates/libraries/:libraryId",
            lazy: async () => ({ Component: (await import("./views/templates/libraries/LibraryMain")).default }),
            hydrateFallbackElement: <></>,
            handle: { title: "pages.library" },
          },
          // Startups (`startups/`): a made-up cloud or AI startup's mini-site each, ten on one route, a page per
          // segment (`/templates/startups/<id>` its home, `…/<id>/pricing` and the rest). The page and the sites'
          // words load with the route (`lazy`); the sidebar reads only their names (`startupIndex.ts`).
          // Their gallery: every site as a card, in its own look.
          {
            path: "/templates/startups",
            lazy: async () => {
              const [{ default: Component }, { loadAllStartups }] = await Promise.all([
                import("./views/templates/startups/StartupsGalleryMain"),
                import("./views/templates/startups/data/load"),
              ]);
              return { Component, loader: () => loadAllStartups() };
            },
            hydrateFallbackElement: <></>,
            handle: { title: "pages.startups" },
          },
          {
            path: "/templates/startups/:startupId/:pageId?",
            // The screen, and the one site the address names (each site's data is its own chunk: `data/load.ts`).
            lazy: async () => {
              const [{ default: Component }, { loadStartup }] = await Promise.all([
                import("./views/templates/startups/StartupMain"),
                import("./views/templates/startups/data/load"),
              ]);
              return { Component, loader: ({ params }: { params: { startupId?: string } }) => loadStartup(params.startupId ?? "") };
            },
            hydrateFallbackElement: <></>,
            handle: { title: "pages.startup" },
          },
          // AI chat apps (`ai-chat/`): a made-up AI chat app each, ten on one route — a screen per segment
          // (`/templates/ai-chat/<id>` its first, `…/<id>/settings` and the rest) and a conversation at `…/<id>/c/<chat>`.
          // Their lobby: every app as a card, its first screen in miniature, in its own look.
          {
            path: "/templates/ai-chat",
            lazy: async () => {
              const [{ default: Component }, { loadAllChatApps }] = await Promise.all([
                import("./views/templates/ai-chat/AiChatLobbyMain"),
                import("./views/templates/ai-chat/data/load"),
              ]);
              return { Component, loader: () => loadAllChatApps() };
            },
            hydrateFallbackElement: <></>,
            handle: { title: "pages.aiChat" },
          },
          {
            path: "/templates/ai-chat/:appId/:screenId?/:itemId?",
            // The screen, and the one app the address names (each app's data is its own chunk: `data/load.ts`).
            lazy: async () => {
              const [{ default: Component }, { loadChatApp }] = await Promise.all([
                import("./views/templates/ai-chat/ChatAppMain"),
                import("./views/templates/ai-chat/data/load"),
              ]);
              return { Component, loader: ({ params }: { params: { appId?: string } }) => loadChatApp(params.appId ?? "") };
            },
            hydrateFallbackElement: <></>,
            handle: { title: "pages.aiChatApp" },
          },
        ],
      },
    ],
  },
];
