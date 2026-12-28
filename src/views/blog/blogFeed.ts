import i18n from "../../i18n";
import type { AppLanguage } from "../../languages";
import { localizedAppPath } from "../../lib/languagePath";
import { localizedText } from "../../lib/localizedText";
import { pageUrlOf } from "../main/documentHead";
import { BLOG_ARTICLES } from "./articles";

/**
 * **The Blog's RSS feed**, one per language — written into `dist/` by the
 * static build when the site's address is known (`scripts/prerender.mjs`;
 * a feed's links are absolute), beside the sitemap.
 */

/** The feed's address in a language, under the app's base — `/rss.xml`, `/he/rss.xml`. */
export const blogFeedPath = (language: AppLanguage): string => localizedAppPath("/rss.xml", language);

const escapeXml = (text: string): string => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
/** A frontmatter date as RSS writes one — the day's start, UTC. */
const rssDate = (date: string): string => new Date(`${date}T00:00:00Z`).toUTCString();

/** RSS 2.0: every published, dated article written in `language`, newest first. `siteRoot` ends in a slash. */
export const blogFeed = (language: AppLanguage, siteRoot: string): string => {
  const t = i18n.getFixedT(language);
  const articles = BLOG_ARTICLES.filter((article) => !article.draft && article.date !== undefined && article.languages.includes(language)).toSorted(
    (a, b) => b.date!.localeCompare(a.date!) || a.path.localeCompare(b.path),
  );
  const items = articles.map((article) => {
    const url = escapeXml(pageUrlOf(siteRoot, `/blog/${article.path}`, language));
    return [
      "    <item>",
      `      <title>${escapeXml(localizedText(article.title, language))}</title>`,
      `      <link>${url}</link>`,
      `      <guid isPermaLink="true">${url}</guid>`,
      `      <pubDate>${rssDate(article.date!)}</pubDate>`,
      `      <description>${escapeXml(localizedText(article.description ?? article.summary, language))}</description>`,
      ...(article.tags ?? []).map((tag) => `      <category>${escapeXml(tag)}</category>`),
      "    </item>",
    ].join("\n");
  });
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    "  <channel>",
    `    <title>${escapeXml(t("app.brandText"))}</title>`,
    `    <link>${escapeXml(pageUrlOf(siteRoot, "/blog", language))}</link>`,
    `    <description>${escapeXml(t("app.description"))}</description>`,
    `    <language>${language}</language>`,
    ...(articles.length === 0 ? [] : [`    <lastBuildDate>${rssDate(articles[0].date!)}</lastBuildDate>`]),
    `    <atom:link href="${escapeXml(`${siteRoot}${blogFeedPath(language).slice(1)}`)}" rel="self" type="application/rss+xml"/>`,
    ...items,
    "  </channel>",
    "</rss>",
    "",
  ].join("\n");
};
