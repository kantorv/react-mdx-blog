import { Link as RouterLink, useLocation } from "react-router";
import { useTranslation } from "react-i18next";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import FolderRoundedIcon from "@mui/icons-material/FolderRounded";
import RssFeedRoundedIcon from "@mui/icons-material/RssFeedRounded";
import { MediaCard } from "../../design-system/components/cards";
import { Breadcrumbs } from "../../design-system/components/navigation";
import { SearchField } from "../../design-system/components/forms";
import { IconAction } from "../../design-system/components/toolbars";
import { asAppLanguage } from "../../i18n";
import { localizedText, localizedTextOf, type LocalizedText } from "../../lib/localizedText";
import { siteRoot } from "../main/siteHead";
import { useOwnPageHeading, usePageTitle } from "../main/pageTitle";
import ArticleBody from "./ArticleBody";
import { ArticleCards } from "./ArticleCards";
import { BLOG_ARTICLES, BLOG_ROOT, blogArticleCount, blogFolderChain, blogArticlesInTreeOrder, blogFolderContents, blogPathOf, findBlogFolder } from "./articles";
import { blogFeedPath } from "./blogFeed";
import { BlogOverview, OverviewSeries } from "./BlogOverview";
import { blogPageMeta } from "./blogPageMeta";
import { blogImageUrl } from "./blogRouteMeta";
import { articleMatches } from "./blogLobby";
import { useBlogSearch } from "./blogSearch";
import { useBlogView } from "./blogView";
import { BlogViewToggle } from "./BlogViewToggle";
import { CardList } from "./CardList";
import { InLanguage } from "../shared/InLanguage";
import BlogLobbyList from "./BlogLobbyList";

/** A folder's cards get a search once there are more articles than a screen or so of them. */
const SEARCH_FROM = 8;

/**
 * The Blog's own page (`/blog`) and a folder's (`/blog/<folder>`), read off `articles.ts`, as cards (the default) or a
 * list (`?view=list`, remembered in the browser). `/blog` as cards is `BlogOverview`: the series to start with, then
 * every article under its topic. A folder's cards are its sub-folders, then its articles. The list is one expandable
 * table of everything under the page (`BlogLobbyList`), on `/blog` after the series.
 */
export default function BlogIndex() {
  const { t, i18n } = useTranslation();
  const language = asAppLanguage(i18n.language);
  const path = blogPathOf(useLocation().pathname);
  const [view, pickView] = useBlogView();
  const folder = path === "" ? undefined : findBlogFolder(path);
  const known = path === "" || folder !== undefined;
  const title = folder === undefined ? { text: t("blog.title"), language } : localizedTextOf(folder.title, language);
  usePageTitle(blogPageMeta(path, language).title);
  useOwnPageHeading();
  const marked = (text: LocalizedText) => {
    const shown = localizedTextOf(text, language);
    return <InLanguage language={shown.language}>{shown.text}</InLanguage>;
  };
  const contents = blogFolderContents(path);
  const [query, search] = useBlogSearch();
  const searching = path !== "" && view === "cards" && query.trim() !== "";
  // A search in a folder's cards finds in its sub-folders too, as the list's does.
  const folders = searching ? [] : contents.folders;
  const articles = searching ? blogArticlesInTreeOrder(path).filter((article) => articleMatches(article, query)) : contents.articles;
  const crumbs = path === "" ? [] : [
    { id: "root", label: t("blog.title"), link: { component: RouterLink, to: "/blog" } },
    ...blogFolderChain(`${path}/_`).filter((above) => above.path !== path).map((above) => ({
      id: above.path, label: marked(above.title), link: { component: RouterLink, to: `/blog/${above.path}` },
    })),
  ];
  const heading = <InLanguage language={title.language}>{title.text}</InLanguage>;
  return (
    <Box data-testid="blog-index">
      {crumbs.length > 0 && <Breadcrumbs ariaLabel={t("blog.breadcrumbs")} crumbs={crumbs} current={heading} testId="blog-index-crumbs" />}
      <Stack direction="row" spacing={2} sx={{ alignItems: "center", justifyContent: "space-between", mt: 1, mb: 2 }}>
        <Typography variant="h4" component="h1" sx={{ fontWeight: 600 }}>{known ? heading : t("blog.missingTitle")}</Typography>
        {known && (
          <Stack direction="row" spacing={1} sx={{ alignItems: "center", flexShrink: 0 }}>
            {/* The feed is a file of the static build, written where the site's address is known (`blogFeed.ts`): no link without it. */}
            {path === "" && siteRoot() !== undefined && (
              <IconAction label={t("blog.feed")} link={{ href: `${import.meta.env.BASE_URL}${blogFeedPath(language).slice(1)}` }} testId="blog-feed">
                <RssFeedRoundedIcon fontSize="small" />
              </IconAction>
            )}
            <BlogViewToggle value={view} onChange={pickView} />
          </Stack>
        )}
      </Stack>
      {!known ? (
        <Typography color="text.secondary" data-testid="blog-index-missing">{t("blog.missingFolder")}</Typography>
      ) : (
        <>
          {path === "" && (
            <Typography color="text.secondary" sx={{ mt: -1.5, mb: 2 }}>
              {t("blog.articles", { count: BLOG_ARTICLES.length })}
              {BLOG_ROOT?.summary !== undefined && <> · {marked(BLOG_ROOT.summary)}</>}
            </Typography>
          )}
          <ArticleBody path={path} language={language} kind="folder" />
          {path === "" && view === "cards" && <BlogOverview />}
          {path === "" && view === "list" && <Box sx={{ mb: 4 }}><OverviewSeries /></Box>}
          {view === "list" && (folders.length > 0 || articles.length > 0) && <BlogLobbyList key={path} root={path} />}
          {path !== "" && view === "cards" && blogArticleCount(path) > SEARCH_FROM && (
            <Box sx={{ maxWidth: 420, mb: 3 }}>
              <SearchField label={t("blog.lobby.search")} value={query} clearLabel={t("blog.lobby.clear")} onChange={search} testId="blog-search" />
            </Box>
          )}
          {path !== "" && view === "cards" && folders.length > 0 && (
            <Box component="section" aria-labelledby="blog-folders" sx={{ mb: 3 }}>
              <Typography id="blog-folders" variant="overline" component="h2" color="text.secondary" sx={{ display: "block", mb: 1 }}>{t("blog.folders")}</Typography>
              <CardList view="cards" testId="blog-folders">
                {folders.map((inside) => {
                  const src = inside.image === undefined ? undefined : blogImageUrl(localizedText(inside.image, language));
                  return (
                    <MediaCard key={inside.path} title={marked(inside.title)} icon={<FolderRoundedIcon />}
                      image={src === undefined ? undefined : { src, alt: inside.imageAlt === undefined ? "" : localizedText(inside.imageAlt, language) }}
                      description={inside.summary === undefined ? undefined : marked(inside.summary)}
                      meta={t("blog.articles", { count: blogArticleCount(inside.path) })}
                      link={{ component: RouterLink, to: `/blog/${inside.path}` }} testId={`blog-folder-${inside.path}`} />
                  );
                })}
              </CardList>
            </Box>
          )}
          {path !== "" && view === "cards" && articles.length > 0 && (
            <Box component="section" aria-labelledby="blog-articles">
              <Typography id="blog-articles" variant="overline" component="h2" color="text.secondary" sx={{ display: "block", mb: 1 }}>{searching ? t("blog.overview.found", { count: articles.length }) : t("blog.articlesHeading")}</Typography>
              <ArticleCards articles={articles} testId="blog-articles" />
            </Box>
          )}
          {folders.length === 0 && articles.length === 0 && <Typography color="text.secondary">{t(searching ? "blog.lobby.noMatch" : "blog.noArticles")}</Typography>}
        </>
      )}
    </Box>
  );
}
