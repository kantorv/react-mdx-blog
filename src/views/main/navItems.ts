import type { SvgIconComponent } from "@mui/icons-material";
import AddCircleOutlineRoundedIcon from "@mui/icons-material/AddCircleOutlineRounded";
import DashboardCustomizeRoundedIcon from "@mui/icons-material/DashboardCustomizeRounded";
import EditNoteRoundedIcon from "@mui/icons-material/EditNoteRounded";
import InfoRoundedIcon from "@mui/icons-material/InfoRounded";
import LoginRoundedIcon from "@mui/icons-material/LoginRounded";
import PersonAddAltRoundedIcon from "@mui/icons-material/PersonAddAltRounded";
import VerticalSplitRoundedIcon from "@mui/icons-material/VerticalSplitRounded";
import ShoppingCartCheckoutRoundedIcon from "@mui/icons-material/ShoppingCartCheckoutRounded";
import CampaignRoundedIcon from "@mui/icons-material/CampaignRounded";
import SpaceDashboardRoundedIcon from "@mui/icons-material/SpaceDashboardRounded";
import BadgeRoundedIcon from "@mui/icons-material/BadgeRounded";
import StorefrontRoundedIcon from "@mui/icons-material/StorefrontRounded";
import ManageSearchRoundedIcon from "@mui/icons-material/ManageSearchRounded";
import ExtensionRoundedIcon from "@mui/icons-material/ExtensionRounded";
import RocketLaunchRoundedIcon from "@mui/icons-material/RocketLaunchRounded";
import RestaurantRoundedIcon from "@mui/icons-material/RestaurantRounded";
import CenterFocusStrongRoundedIcon from "@mui/icons-material/CenterFocusStrongRounded";
import BoltRoundedIcon from "@mui/icons-material/BoltRounded";
import SubjectRoundedIcon from "@mui/icons-material/SubjectRounded";
import TerminalRoundedIcon from "@mui/icons-material/TerminalRounded";
import PaletteRoundedIcon from "@mui/icons-material/PaletteRounded";
import ViewListRoundedIcon from "@mui/icons-material/ViewListRounded";

import ArticleRoundedIcon from "@mui/icons-material/ArticleRounded";
import SourceRoundedIcon from "@mui/icons-material/SourceRounded";

import type { LocalizedText } from "../../lib/localizedText";
import { MDX_EDITOR_ENABLED } from "../../mdxEditor/enabled";
import { blogArticlesInTreeOrder, blogNavFolderId, blogParentOf } from "../blog/articles";
import { LIBRARY_INDEX, libraryPath } from "../templates/libraries/libraryIndex";
import { STARTUP_INDEX, startupPagePath } from "../templates/startups/startupIndex";
import { CHAT_INDEX, chatScreenPath } from "../templates/ai-chat/chatIndex";
import type { NavFolderId } from "./navFolders";

export type NavItem = {
  /** Route path, matched against `useLocation().pathname` for the active state. */
  to: string;
  /** i18n key. */
  labelKey: string;
  /** A data label (a Blog article's title) instead of chrome; `labelKey` still names its kind. */
  label?: LocalizedText;
  /** A draft Blog article, listed only in dev — marked. */
  draft?: boolean;
  icon: SvgIconComponent;
  /** The folder this screen hangs under in the sidebar — an id from `navFolders`. */
  folder: NavFolderId;
};

/**
 * Every screen in the sidebar, in one place. The sidebar builds its tree from
 * this rather than repeating a list item per route, so adding a screen is one
 * entry here plus the route in `routes.tsx` and a string in both catalogs.
 * A record's own page (`/items/:itemId`) is a route only, reached from its
 * list.
 *
 * A **function**, for the reason `navFolders` is one: a dev-only entry is a
 * spread gated on `import.meta.env.DEV`.
 */
export const navItems = (): readonly NavItem[] => [
  { to: "/items", labelKey: "nav.items", icon: ViewListRoundedIcon, folder: "examples" },
  { to: "/items/new", labelKey: "nav.newItem", icon: AddCircleOutlineRoundedIcon, folder: "examples" },
  // The templates: pages in the shell, its sidebar scoped to this folder (`routes.tsx`).
  { to: "/templates/sign-in", labelKey: "nav.signIn", icon: LoginRoundedIcon, folder: "templates" },
  { to: "/templates/sign-up", labelKey: "nav.signUp", icon: PersonAddAltRoundedIcon, folder: "templates" },
  { to: "/templates/sign-in-side", labelKey: "nav.signInSide", icon: VerticalSplitRoundedIcon, folder: "templates" },
  { to: "/templates/checkout", labelKey: "nav.checkout", icon: ShoppingCartCheckoutRoundedIcon, folder: "templates" },
  { to: "/templates/marketing", labelKey: "nav.marketing", icon: CampaignRoundedIcon, folder: "templates" },
  { to: "/templates/dashboard", labelKey: "nav.dashboard", icon: SpaceDashboardRoundedIcon, folder: "templates" },
  { to: "/templates/employees", labelKey: "nav.employees", icon: BadgeRoundedIcon, folder: "templates" },
  // The skills marketplace, a sub-folder of the templates (`navFolders`); the listing's entry opens one sample listing.
  { to: "/templates/skills-marketplace", labelKey: "nav.skillsHome", icon: StorefrontRoundedIcon, folder: "skills-marketplace" },
  { to: "/templates/skills-marketplace/browse", labelKey: "nav.skillsBrowse", icon: ManageSearchRoundedIcon, folder: "skills-marketplace" },
  { to: "/templates/skills-marketplace/plugins/review-crew", labelKey: "nav.skillsListing", icon: ExtensionRoundedIcon, folder: "skills-marketplace" },
  { to: "/templates/skills-marketplace/product", labelKey: "nav.skillsProduct", icon: RocketLaunchRoundedIcon, folder: "skills-marketplace" },
  { to: "/templates/skills-marketplace/skill", labelKey: "nav.skillsSkill", icon: RestaurantRoundedIcon, folder: "skills-marketplace" },
  // Product pages, a sub-folder of the templates (`navFolders`): one product's website each.
  { to: "/templates/product-page/scanner", labelKey: "nav.productScanner", icon: CenterFocusStrongRoundedIcon, folder: "product-page" },
  { to: "/templates/product-page/service", labelKey: "nav.productService", icon: BoltRoundedIcon, folder: "product-page" },
  { to: "/templates/product-page/service-agent", labelKey: "nav.productServiceAgent", icon: TerminalRoundedIcon, folder: "product-page" },
  { to: "/templates/product-page/guide", labelKey: "nav.productGuide", icon: SubjectRoundedIcon, folder: "product-page" },
  // Libraries, a sub-folder of the templates: a library's landing page each, named by the library (data, not chrome).
  ...LIBRARY_INDEX.map(
    (library): NavItem => ({ to: libraryPath(library.id), labelKey: "nav.library", label: { en: library.name }, icon: library.icon, folder: "libraries" }),
  ),
  // Startups, a sub-folder of the templates: a startup's mini-site each, its home page, named by the startup.
  ...STARTUP_INDEX.map(
    (startup): NavItem => ({ to: startupPagePath(startup.id, ""), labelKey: "nav.startup", label: { en: startup.name }, icon: startup.icon, folder: "startups" }),
  ),
  // AI chat apps, a sub-folder of the templates: an app each, its first screen, named by the app.
  ...CHAT_INDEX.map((app): NavItem => ({ to: chatScreenPath(app.id), labelKey: "nav.aiChatApp", label: { en: app.name }, icon: app.icon, folder: "ai-chat" })),
  // The Blog: every article in its folder, read off `views/blog/articles.ts`; a draft is marked. No "/blog"
  // screen: the Blog folder itself is that destination (`navFolders.ts`).
  ...blogArticlesInTreeOrder().map(
    (article): NavItem => ({
      to: `/blog/${article.path}`,
      labelKey: "nav.blogArticle",
      label: article.title,
      icon: ArticleRoundedIcon,
      folder: blogNavFolderId(blogParentOf(article.path)),
      ...(article.draft ? { draft: true } : {}),
    }),
  ),
  { to: "/about", labelKey: "nav.about", icon: InfoRoundedIcon, folder: "about" },
  // Dev-only: the design gallery and the theme editor.
  ...(import.meta.env.DEV
    ? [
        { to: "/dev/design", labelKey: "nav.designSystem", icon: DashboardCustomizeRoundedIcon, folder: "development" },
        { to: "/dev/theme-editor", labelKey: "nav.themeEditor", icon: PaletteRoundedIcon, folder: "development" },
        // The MDX editor — only under `yarn mdx-editor` (`src/mdxEditor/enabled.ts`).
        ...(MDX_EDITOR_ENABLED
          ? [
              { to: "/dev/mdx-editor", labelKey: "nav.mdxArticles", icon: SourceRoundedIcon, folder: "development" },
              { to: "/dev/mdx-editor/edit", labelKey: "nav.mdxEditor", icon: EditNoteRoundedIcon, folder: "development" },
            ]
          : []),
      ]
    : []),
];

/** The screens filed under one folder, in registration order. */
export const navItemsInFolder = (folder: NavFolderId): readonly NavItem[] =>
  navItems().filter((item) => item.folder === folder);
