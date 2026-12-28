import type { SvgIconComponent } from "@mui/icons-material";
import ConstructionRoundedIcon from "@mui/icons-material/ConstructionRounded";
import MenuBookRoundedIcon from "@mui/icons-material/MenuBookRounded";

import type { LocalizedText } from "../../lib/localizedText";
import { BLOG_FOLDERS, blogNavFolderId, blogParentOf } from "../blog/articles";

/**
 * Folders are the groupings in the sidebar. Each screen names exactly one of
 * them in `NavItem.folder`; the folder itself is an id with a name and an
 * icon. Routes stay global — a folder is an organisational overlay over
 * `routes.tsx`, not a route of its own, so nothing here appears in a URL.
 *
 * `navFolders` is a **tree**: a folder can hold sub-folders and screens at the
 * same time, to any depth. Nesting one is a data edit here; the renderer in
 * `Sidebar.tsx` recurses and needs no change.
 *
 * To add a folder: place it in `navFolders` (nested or not), give it a
 * `labelKey` present in both `en.ts` and `he.ts`, and set `folder` on the
 * screens that join it.
 */
export type NavFolderId = string;

/** The kinds a scoped sidebar keeps apart, each under a heading (`nav.groups.*`): the Blog's topics — its folders — and its series. */
export type NavGroup = "topics" | "series";

export type NavFolder = {
  id: NavFolderId;
  /** i18n key. */
  labelKey: string;
  /** A data label (a Blog folder's name) instead of chrome; `labelKey` still names its kind. */
  label?: LocalizedText;
  icon: SvgIconComponent;
  /**
   * The folder is a page of its own as well as a grouping (the Blog's
   * folders, each its index page): its row links there and a chevron beside
   * it opens and closes it. Being on that page opens the folder.
   */
  to?: string;
  /** Sub-folders. A folder may carry these *and* screens of its own. */
  children?: NavFolder[];
  /**
   * The folder is one destination, not a grouping: the top level renders its
   * single screen as one clickable row under the **folder's** own name and
   * icon, navigating straight to that screen — no expand toggle, one click
   * (`navTree.ts`, `foldSingleEntryFolders`).
   */
  singleEntry?: boolean;
  /**
   * The folder is the app's own chrome, not a place in it: a **top-level**
   * folder so marked renders in its own section at the sidebar's foot, under
   * a divider, apart from the screens above (`Sidebar.tsx`).
   */
  pinToBottom?: boolean;
  /** The folder stays a folder whatever it holds: a sub-folder with a single screen is otherwise drawn as that screen. */
  keepFolder?: boolean;
  /** The group it is listed in, where its folder's contents stand alone (a scoped sidebar): each group under its own heading. */
  group?: NavGroup;
  /** The name of the folder's own page as a row (`to`), first in a sidebar scoped to it. */
  indexLabelKey?: string;
};

/** The Blog's folders under `parent` (`""` its root), as sidebar folders, nested — each a destination: its index page. */
const blogNavFolders = (parent: string): NavFolder[] =>
  BLOG_FOLDERS.filter((folder) => blogParentOf(folder.path) === parent).map((folder) => ({
    id: blogNavFolderId(folder.path),
    labelKey: "nav.folders.blog",
    label: folder.title,
    icon: MenuBookRoundedIcon,
    keepFolder: true,
    group: "topics",
    to: `/blog/${folder.path}`,
    children: blogNavFolders(folder.path),
  }));

/**
 * The folder tree, top to bottom. **A function, not a constant**, so a
 * dev-only folder can be a spread gated on `import.meta.env.DEV`, evaluated
 * when the tree is asked for.
 */
export const navFolders = (): readonly NavFolder[] => [
  // The Blog (`views/blog/`): a destination of its own (`/blog`), its sub-folders the articles' folders and its
  // screens the articles (`navItems`), all read off the articles' frontmatter.
  {
    id: "blog",
    labelKey: "nav.folders.blog",
    icon: MenuBookRoundedIcon,
    keepFolder: true,
    to: "/blog",
    indexLabelKey: "nav.allArticles",
    children: blogNavFolders(""),
  },
  // The Development section — dev-only: the design gallery and the MDX editor (`routes.tsx`'s `devRoutes`). Pinned at
  // the sidebar's foot, so a sidebar scoped to the docs (`handle.sidebarScope`) keeps it.
  ...(import.meta.env.DEV
    ? [{ id: "development", labelKey: "nav.folders.development", icon: ConstructionRoundedIcon, pinToBottom: true }]
    : []),
  // Settings is not here: it is the app's own chrome, an icon in the header (`Layout.tsx`).
];
