import type { AppLanguage } from "../languages";

/**
 * UI chrome — the app shell's brand, navigation labels, page names, the
 * screens' words and the accessible names of controls. `he.ts` is typed
 * against this object, so a key added here and forgotten there is a compile
 * error.
 */
const en = {
  app: {
    brandText: "MDX Blog",
    /** The site's description — every page's `<meta name="description">` with none of its own (`views/main/DocumentHead.tsx`). */
    description: "A documentation site on React and MUI: pages written as MDX files, a sidebar of their folders, light and dark themes, English and Hebrew.",
    /** The words of the site's share image (`src/assets/share/default.png`), for a link preview. */
    shareImageAlt: "The site's mark: a dark tile with a white open book.",
  },
  nav: {
    ariaLabel: "Main navigation",
    toggleColorMode: "Toggle light and dark mode",
    switchLanguage: "Switch language",
    /**
     * The language switch's question while a screen holds unsaved work: the
     * language is in the address, so switching makes the router anew and the
     * screen remounts.
     */
    switchLanguageConfirm: {
      title: "Switch language?",
      message: "Switching language reloads the screen — unsaved changes will be lost.",
      confirm: "Switch",
      cancel: "Stay",
    },
    /** A folder that is a page of its own (the Blog's): its chevron, beside its name. */
    openFolder: "Open {{name}}",
    closeFolder: "Close {{name}}",
    folders: {
      blog: "Blog",
      development: "Development",
    },
    /** A Blog article's row: its own title is shown; this names the kind. */
    blogArticle: "Article",
    /** The page listing the Blog's series: its own title is shown; this names the kind. */
    blogSeries: "Series",
    /** The Blog's own page, first in the docs' sidebar. */
    allArticles: "All articles",
    /** The sidebar's groups. */
    groups: { topics: "Topics", series: "Series" },
    /** After the series the sidebar names, when there are more. */
    allSeries: "All series",
    /** Under a series' name. */
    seriesParts_one: "{{count}} part",
    seriesParts_two: "{{count}} parts, in order",
    seriesParts_other: "{{count}} parts, in order",
    designSystem: "Design system",
    mdxArticles: "Articles (MDX editor)",
    mdxEditor: "MDX editor",
    componentsGallery: "Components gallery",
    settingsAppearance: "Appearance",
  },
  shell: {
    skipToMain: "Skip to main content",
    openNav: "Open navigation",
    collapseNav: "Collapse navigation",
    settings: "Settings",
    search: "Search",
    expandNav: "Expand navigation",
    /** The header's link to the site's source repository (`SHELL_OPTIONS.repositoryUrl`); opens in a new tab. */
    sourceCode: "Source code on GitHub (opens in a new tab)",
    /** Before the header's version (`BrandLink.tsx`), unseen: what its link is for. The version follows it. */
    releaseNotes: "Release notes (opens in a new tab), version",
  },
  /** Each language's name in this catalog's language — the language switch's list. */
  language: {
    en: "English",
    he: "Hebrew",
  } satisfies Record<AppLanguage, string>, // every shipped language named, or the build fails
  /** Every screen's name — its route's `handle.title`: the page title, the `main` landmark's name and its `h1`. */
  pages: {
    home: "Home",
    designSystem: "Design system",
    mdxArticles: "Articles (MDX editor)",
    mdxEditor: "MDX editor",
    componentsGallery: "Components gallery",
    blog: "Blog",
    settings: "Settings",
    notFound: "Page not found",
  },
  home: {
    intro: "A documentation site: every page is an MDX file in the repository, in folders, in English and Hebrew. Start with the Blog in the sidebar.",
  },
  notFound: {
    message: "There is no page at this address.",
    home: "Go to the home page",
  },
  blog: {
    /** The Blog's own page, and the first step of every trail in it. */
    title: "All articles",
    breadcrumbs: "Where this is in the Blog",
    folders: "Topics",
    /** The Blog's own page: its series first, then its articles by topic. */
    overview: {
      startTitle: "New here? Read these in order",
      startHint: "A series: the parts build on each other.",
      moreSeries: "More series",
      topicsTitle: "Looking for something? Browse by topic",
      topicsHint: "Every article is here once, under its topic.",
      /** Instead of topicsHint, once a topic shows only its first articles. */
      topicsHintCut: "Every article is in one topic. The first of each are here; its page has them all.",
      allSeries: "All {{count}} series",
      otherArticles: "Other articles",
      allIn: "All {{count}} articles in {{topic}}",
    },
    articlesHeading: "Articles",
    /** After the few articles shown around the one being read. */
    allArticles: "All {{count}} articles",
    articles_one: "{{count}} article",
    /** Hebrew's dual; English never picks it, but the catalogs keep the same keys. */
    articles_two: "{{count}} articles",
    articles_other: "{{count}} articles",
    openFolder: "Open {{name}}",
    noArticles: "No articles here yet",
    loading: "Loading the article…",
    missingTitle: "Not found",
    missingArticle: "There is no article at this address.",
    missingFolder: "There is no Blog folder at this address.",
    draft: "Draft",
    sections: "Sections",
    /** The article page's Edit, only under `yarn mdx-editor`. */
    editInEditor: "Edit in the MDX editor",
    onThisPage: "On this page",
    closeSections: "Close sections",
    expandSection: "Expand {{name}}",
    collapseSection: "Collapse {{name}}",
    published: "Published {{date}}",
    updated: "Updated {{date}}",
    tags: "Tags",
    /** The link to the RSS feed, on the Blog's page. */
    feed: "RSS feed",
    tagPages: { summary: "Every subject the articles are filed under.", description: "Every article tagged {{tag}}.", all: "All tags" },
    /** At an article's end, over the ones before and after it in its folder. */
    moreIn: "More in {{folder}}",
    previous: "Previous article",
    next: "Next article",
    view: { label: "View", list: "List", cards: "Cards" },
    /** An article in a series, and the series' own pages. */
    series: {
      /** Before the series' name, a link. */
      of: "Series:",
      /** After "Part 2 of 4", before the series' name, a link. */
      in: "in the series",
      /** A series' kind, over its name. */
      kind_one: "Series · {{count}} part",
      kind_two: "Series · {{count}} parts, in order",
      kind_other: "Series · {{count}} parts, in order",
      start: "Start with part 1",
      allParts: "All {{count}} parts",
      /** Over the parts before and after an article. */
      onward: "Continue the series",
      part: "Part {{part}} of {{total}}",
      /** Over a part's title on the series' page. */
      partNumber: "Part {{part}}",
      parts: "In this series",
      all: "All series",
    },
    /** The search: a page's own (`ArticleSearch`) and the one over any page (`SearchDialog`). */
    search: {
      title: "Search",
      close: "Close the search",
      placeholder: "Words from a title or the text",
      hint: "Searches the titles, the tags and the text of every article.",
      results: "Search results",
      found_one: "{{count}} article found",
      found_two: "{{count}} articles found",
      found_other: "{{count}} articles found",
      seeAll: "See the results on the page of all articles",
      clearAll: "Clear all",
      topic: "Topic",
      anyTopic: "Any topic",
      sort: "Sort by",
      sorts: { best: "Best match", newest: "Newest", title: "Title" },
      /** The articles' text could not be loaded. */
      partial: "The articles' text couldn't be loaded: only titles, summaries and tags were searched.",
    },
    lobby: {
      caption: "Every folder and article",
      hint: "Sort by a column from its header; open or close a folder with its arrow or its row.",
      columns: { title: "Title", tags: "Tags", languages: "Languages", date: "Published", updated: "Updated" },
      search: "Search the articles",
      clear: "Clear the search",
      noMatch: "No article matches the search",
      expandAll: "Expand all",
      collapseAll: "Collapse all",
      expand: "Expand {{name}}",
      collapse: "Collapse {{name}}",
      rowsPerPage: "Rows per page",
    },
    /** A callout's heading by its kind, when it gives none of its own (`embeds.tsx`, `Callout`). */
    callout: { note: "Note", tip: "Tip", warning: "Warning", danger: "Danger" },
    /** The words an article's document is drawn with (`mdxComponents.tsx`). */
    mdx: {
      code: "Code",
      table: "Table",
      taskDone: "Done:",
      taskOpen: "To do:",
      diagram: "Diagram",
      diagramSource: "Show the diagram's source",
      diagramError: "This diagram can't be drawn",
      /** A `<Tabs>` strip's name when the article gives none (`docEmbeds.tsx`). */
      tabs: "Tabs",
    },
  },
  settings: {
    appearance: {
      intro: "Choose how the app looks. A theme restyles every screen at once and is remembered on this device.",
      theme: "Theme",
      /** Each registered theme's name — its `labelKey` (`design-system/themes/`). */
      themes: {
        default: "Default",
        "high-contrast": "High contrast",
        console: "Console",
      },
      modeNote: "Every theme has a light and a dark version; the switch in the header moves between them.",
      colorMode: "Color mode",
      light: "Light",
      dark: "Dark",
      system: "System",
      language: "Language",
    },
  },
};

export default en;
