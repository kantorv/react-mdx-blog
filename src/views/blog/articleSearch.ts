import { assignHeadingIds } from "../../design-system/patterns/content";
import type { AppLanguage } from "../../languages";
import type { ArticleSection } from "../../lib/articleText";
import { localizedText, type LocalizedText } from "../../lib/localizedText";
import { BLOG_SERIES, blogFolderChain, blogSeriesOf, type BlogArticleEntry, type BlogSeries } from "./articles";

/**
 * **The Blog's search** — pure: which articles hold every word asked for, how
 * well, and the section that says so best. Titles, summaries, tags, topics
 * and series come from the registry; the articles' text, by section, from the
 * search's own chunk (`useSearchTexts`), and until it is there the rest is
 * searched alone.
 */

/** One article's text, as `virtual:blog-articles`' `searchTexts` gives it. */
export type SearchText = { path: string; language: AppLanguage; sections: readonly ArticleSection[] };

export type SearchHit = {
  article: BlogArticleEntry;
  score: number;
  /** The section that holds the words best: its heading and anchor (none before the first heading), and the words around the first one. */
  section?: { heading?: string; id?: string; excerpt: string; language: AppLanguage };
};

/** A text as it is compared: each letter without its case or accent, one for one, so a place in it is the same place in the text. */
export const fold = (text: string): string =>
  text.replace(/[A-Z]|[^\x20-\x7e]/g, (letter) => {
    const plain = letter.normalize("NFD")[0].toLowerCase();
    return plain.length === letter.length ? plain : letter;
  });

/** The words of a search, folded; an English plural counts as its singular, which its text also holds ("images" finds "image"). */
export const searchWords = (query: string): string[] => [
  ...new Set(
    fold(query)
      .split(/\s+/)
      .filter(Boolean)
      .map((word) => (/^[a-z]{4,}[^s]s$/.test(word) ? word.slice(0, -1) : word)),
  ),
];

/** How much a word found there says about an article. A word that starts one counts half as much again. */
const WEIGHT = { title: 12, tag: 9, heading: 7, summary: 5, group: 3, text: 1 };

const LETTER = /[\p{L}\p{N}]/u;
const scoreIn = (folded: string, word: string, weight: number): number => {
  let at = folded.indexOf(word);
  if (at === -1) return 0;
  for (; at !== -1; at = folded.indexOf(word, at + 1)) if (at === 0 || !LETTER.test(folded[at - 1])) return weight * 1.5;
  return weight;
};

const BEFORE = 50;
const LENGTH = 170;

/** The text around its first of the words, cut between words, `…` where it was cut; its start, for no words. */
export const excerptOf = (text: string, words: readonly string[]): string => {
  const folded = fold(text);
  const places = words.map((word) => folded.indexOf(word)).filter((at) => at !== -1);
  const first = places.length === 0 ? 0 : Math.min(...places);
  const near = Math.max(0, first - BEFORE);
  const from = near === 0 ? 0 : text.indexOf(" ", near) + 1;
  const whole = from + LENGTH >= text.length;
  const to = whole ? text.length : Math.max(text.lastIndexOf(" ", from + LENGTH), first);
  return `${from > 0 ? "… " : ""}${text.slice(from, to)}${whole ? "" : " …"}`;
};

const everyLanguage = (text: LocalizedText | undefined): string => (text === undefined ? "" : fold(Object.values(text).join("\n")));

/** A section folded, once: its text is compared again at every letter typed. */
const foldedSections = new WeakMap<ArticleSection, readonly [heading: string, text: string]>();
const foldedOf = (section: ArticleSection): readonly [string, string] => {
  const known = foldedSections.get(section);
  if (known !== undefined) return known;
  const folded = [fold(section.heading ?? ""), fold(section.text)] as const;
  foldedSections.set(section, folded);
  return folded;
};

/** The best of an article's sections for the words, and what each word scores in the text at all. */
const bestSection = (text: SearchText | undefined, words: readonly string[]): { scores: number[]; section?: SearchHit["section"] } => {
  const scores = words.map(() => 0);
  if (text === undefined) return { scores };
  // The anchors the page gives its headings (`DocumentSections`), from the same words.
  const ids = assignHeadingIds(text.sections.flatMap(({ heading, level }) => (heading === undefined || level === undefined ? [] : [{ text: heading, level }])));
  let heading = -1;
  let best: { score: number; section: ArticleSection; id?: string } | undefined;
  for (const section of text.sections) {
    if (section.heading !== undefined) heading += 1;
    const [title, body] = foldedOf(section);
    const each = words.map((word) => Math.max(scoreIn(title, word, WEIGHT.heading), scoreIn(body, word, WEIGHT.text)));
    each.forEach((score, at) => (scores[at] = Math.max(scores[at], score)));
    const score = each.reduce((sum, one) => sum + one, 0);
    if (score > (best?.score ?? 0)) best = { score, section, id: section.heading === undefined ? undefined : ids[heading].id };
  }
  return {
    scores,
    // A heading that says it all is followed by how its section begins; else, by the words where they are.
    section: best && { heading: best.section.heading, id: best.id, excerpt: excerptOf(best.section.text, words.every((word) => fold(best.section.heading ?? "").includes(word)) ? [] : words), language: text.language },
  };
};

/** The articles holding every word of `query`, best first; all of them, as they came, for no words. */
export const searchArticles = (articles: readonly BlogArticleEntry[], query: string, texts?: readonly SearchText[]): SearchHit[] => {
  const words = searchWords(query);
  if (words.length === 0) return articles.map((article) => ({ article, score: 0 }));
  return articles
    .flatMap((article): SearchHit[] => {
      const { scores, section } = bestSection(texts?.find((text) => text.path === article.path), words);
      const fields: [string, number][] = [
        [everyLanguage(article.title), WEIGHT.title],
        [fold((article.tags ?? []).join("\n")), WEIGHT.tag],
        [everyLanguage(article.summary), WEIGHT.summary],
        [[...blogFolderChain(article.path).map((folder) => folder.title), blogSeriesOf(article.path)?.series.title].map(everyLanguage).join("\n"), WEIGHT.group],
      ];
      const each = words.map((word, at) => scores[at] + fields.reduce((sum, [field, weight]) => sum + scoreIn(field, word, weight), 0));
      if (each.some((score) => score === 0)) return [];
      return [{ article, score: each.reduce((sum, one) => sum + one, 0), section }];
    })
    .sort((a, b) => b.score - a.score);
};

/** The series whose name or summary holds every word of `query`. */
export const searchSeries = (query: string): readonly BlogSeries[] => {
  const words = searchWords(query);
  return words.length === 0 ? [] : BLOG_SERIES.filter((series) => words.every((word) => `${everyLanguage(series.title)}\n${everyLanguage(series.summary)}`.includes(word)));
};

/** How the articles found are ordered. */
export type SearchSort = "best" | "newest" | "title";

export const sortHits = (hits: readonly SearchHit[], sort: SearchSort, language: AppLanguage): SearchHit[] => {
  if (sort === "best") return [...hits];
  const title = (hit: SearchHit) => localizedText(hit.article.title, language);
  const byTitle = (a: SearchHit, b: SearchHit) => title(a).localeCompare(title(b), language);
  return hits.toSorted((a, b) => (sort === "newest" ? (b.article.date ?? "").localeCompare(a.article.date ?? "") : 0) || byTitle(a, b));
};

/** A text cut where the words are in it: what to mark, and what not. */
export const markedParts = (text: string, words: readonly string[]): { text: string; marked: boolean }[] => {
  const folded = fold(text);
  const on = new Array<boolean>(text.length).fill(false);
  for (const word of words) for (let at = folded.indexOf(word); at !== -1; at = folded.indexOf(word, at + 1)) on.fill(true, at, at + word.length);
  const parts: { text: string; marked: boolean }[] = [];
  for (let at = 0; at < text.length; at += 1) {
    const last = parts.at(-1);
    if (last?.marked === on[at]) last.text += text[at];
    else parts.push({ text: text[at], marked: on[at] });
  }
  return parts;
};
