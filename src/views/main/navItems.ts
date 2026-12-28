import type { SvgIconComponent } from "@mui/icons-material";
import CollectionsBookmarkRoundedIcon from "@mui/icons-material/CollectionsBookmarkRounded";
import DashboardCustomizeRoundedIcon from "@mui/icons-material/DashboardCustomizeRounded";
import EditNoteRoundedIcon from "@mui/icons-material/EditNoteRounded";

import ArticleRoundedIcon from "@mui/icons-material/ArticleRounded";
import SourceRoundedIcon from "@mui/icons-material/SourceRounded";
import WidgetsRoundedIcon from "@mui/icons-material/WidgetsRounded";

import type { LocalizedText } from "../../lib/localizedText";
import { MDX_EDITOR_ENABLED } from "../../mdxEditor/enabled";
import { BLOG_SERIES, BLOG_SERIES_INDEX, blogArticlesInTreeOrder, blogNavFolderId, blogParentOf } from "../blog/articles";
import type { NavFolderId, NavGroup } from "./navFolders";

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
  /** The group it is listed in, where its folder's contents stand alone (a scoped sidebar): each group under its own heading. */
  group?: NavGroup;
  /** A line under the name: a catalog key and its count ("4 parts, in order"). */
  detail?: { key: string; count: number };
  /** Routes this row stands for besides its own — a series' parts: on one, the row is marked, though it is not the page. */
  covers?: readonly string[];
};

/** The series the sidebar names; more are on `/blog/series`. */
const MAX_SERIES = 5;

/**
 * Every screen in the sidebar, in one place. The sidebar builds its tree from
 * this rather than repeating a list item per route, so adding a screen is one
 * entry here plus the route in `routes.tsx` and a string in both catalogs.
 *
 * A **function**, for the reason `navFolders` is one: a dev-only entry is a
 * spread gated on `import.meta.env.DEV`.
 */
export const navItems = (): readonly NavItem[] => [
  // The Blog: every article in its folder, read off `views/blog/articles.ts`; a draft is marked. No "/blog"
  // screen: the Blog folder itself is that destination (`navFolders.ts`).
  ...blogArticlesInTreeOrder().map(
    (article): NavItem => ({
      to: `/blog/${article.path}`,
      labelKey: "nav.blogArticle",
      label: article.title,
      icon: ArticleRoundedIcon,
      folder: blogNavFolderId(blogParentOf(article.path)),
      group: "topics",
      ...(article.draft ? { draft: true } : {}),
    }),
  ),
  // The Blog's series, by name — reading paths, a group of their own: their articles are in their topics.
  ...BLOG_SERIES.slice(0, MAX_SERIES).map(
    (series): NavItem => ({
      to: `/blog/${series.path}`,
      labelKey: "nav.blogSeries",
      label: series.title,
      icon: CollectionsBookmarkRoundedIcon,
      folder: "blog",
      group: "series",
      detail: { key: "nav.seriesParts", count: series.articles.length },
      covers: series.articles.map((article) => `/blog/${article.path}`),
    }),
  ),
  // Past a handful, the page that lists them all.
  ...(BLOG_SERIES.length > MAX_SERIES && BLOG_SERIES_INDEX !== undefined
    ? [{ to: `/blog/${BLOG_SERIES_INDEX.path}`, labelKey: "nav.allSeries", icon: CollectionsBookmarkRoundedIcon, folder: "blog", group: "series" } satisfies NavItem]
    : []),
  // Dev-only: the design gallery, the Components gallery, and the MDX editor.
  ...(import.meta.env.DEV
    ? [
        { to: "/dev/design", labelKey: "nav.designSystem", icon: DashboardCustomizeRoundedIcon, folder: "development" },
        { to: "/dev/components", labelKey: "nav.componentsGallery", icon: WidgetsRoundedIcon, folder: "development" },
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
