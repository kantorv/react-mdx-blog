import BlogPage from "./BlogPage";

/**
 * **The Blog** — the screen of its one route, `/blog/*` (`routes.tsx`): every
 * address under it is an article, a folder's index, a series, a tag, an old address that
 * redirects, or nothing (`BlogPage`). `.claude/rules/blog.md` is the whole.
 */
export default function BlogMain() {
  return <BlogPage />;
}
