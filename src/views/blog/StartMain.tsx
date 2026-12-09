import ArticlePage from "./ArticlePage";
import { START_PAGE } from "./articles";

/**
 * **The site's start page**, at `/` — `articles/start.mdx` (+ its
 * translations), drawn as an article: its title the page's `h1`, its
 * sections in the "On this page" drawer, no trail above it. The route is
 * `routes.tsx`'s index, there only while the file is (`START_PAGE`); its
 * head is `startRouteMeta` (`blogRouteMeta.ts`).
 */
export default function StartMain() {
  return <ArticlePage article={START_PAGE} testId="start-page" />;
}
