import { Navigate, useLocation } from "react-router";
import { START_PAGE_PATH } from "../../lib/articleFrontmatter";
import { blogPageOf, blogPathOf, START_PAGE } from "./articles";
import BlogArticle from "./BlogArticle";
import BlogIndex from "./BlogIndex";
import { BlogSeriesIndex, BlogSeriesPage } from "./BlogSeries";
import { BlogTagPage, BlogTagsIndex } from "./BlogTags";

/** Every page of the Blog — what its one route, `/blog/*`, renders for the address. */
export default function BlogPage() {
  const { pathname, search, hash } = useLocation();
  const path = blogPathOf(pathname);
  // The start page's file read as a Blog address: it is shown at `/`.
  if (path === START_PAGE_PATH && START_PAGE !== undefined) return <Navigate to={{ pathname: "/", search, hash }} replace />;
  const page = blogPageOf(path);
  if (page.kind === "redirect") return <Navigate to={{ pathname: `/blog/${page.to.path}`, search, hash }} replace />;
  if (page.kind === "series") return <BlogSeriesPage series={page.series} />;
  if (page.kind === "series-index") return <BlogSeriesIndex folder={page.folder} />;
  if (page.kind === "tag") return <BlogTagPage tag={page.tag} />;
  if (page.kind === "tags-index") return <BlogTagsIndex />;
  return page.kind === "folder" ? <BlogIndex /> : <BlogArticle />;
}
