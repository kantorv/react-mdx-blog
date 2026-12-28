import { Link as RouterLink } from "react-router";
import { useTranslation } from "react-i18next";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";

import { TAGS_FOLDER } from "../../lib/articleFrontmatter";
import { ArticleCards } from "./ArticleCards";
import { BLOG_TAGS, type BlogTag } from "./articles";
import { useBlogView } from "./blogView";
import { BlogViewToggle } from "./BlogViewToggle";
import { ListingPage } from "./ListingPage";

/** **A tag's page**, `/blog/tags/<slug>`: the articles that carry it, newest first, as a list or cards. */
export function BlogTagPage({ tag }: { tag: BlogTag }) {
  const { t } = useTranslation();
  const [view, pickView] = useBlogView();
  return (
    <ListingPage
      path={tag.path}
      title={<bdi>#{tag.name}</bdi>}
      above={{ path: TAGS_FOLDER, title: t("blog.tags") }}
      heading={t("blog.articles", { count: tag.articles.length })}
      actions={<BlogViewToggle value={view} onChange={pickView} />}
      testId="blog-tag"
    >
      <ArticleCards articles={tag.articles} view={view} testId="blog-tag-articles" />
    </ListingPage>
  );
}

/** **Every tag**, `/blog/tags`, with how many articles carry it. */
export function BlogTagsIndex() {
  const { t } = useTranslation();
  return (
    <ListingPage path={TAGS_FOLDER} title={t("blog.tags")} summary={t("blog.tagPages.summary")} heading={t("blog.tagPages.all")} testId="blog-tags-index">
      <Box component="ul" role="list" data-testid="blog-tags" sx={{ listStyle: "none", display: "flex", flexWrap: "wrap", gap: 1, m: 0, p: 0 }}>
        {BLOG_TAGS.map((tag) => (
          <li key={tag.path}>
            <Chip clickable variant="outlined" component={RouterLink} to={`/blog/${tag.path}`} label={<bdi>{`#${tag.name} (${tag.articles.length})`}</bdi>} />
          </li>
        ))}
      </Box>
    </ListingPage>
  );
}
