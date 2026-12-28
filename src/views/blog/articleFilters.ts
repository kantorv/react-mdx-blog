import { useSearchParams } from "react-router";

import type { SearchSort } from "./articleSearch";

const SORTS: readonly SearchSort[] = ["best", "newest", "title"];

/** What the articles of a page are narrowed to — all of it in the address, so a search can be linked to and gone back to. */
export type ArticleFilters = {
  /** The words (`?q=`). */
  query: string;
  /** Articles with every one of these (`?tag=`, repeated). */
  tags: readonly string[];
  /** A top folder's path (`?topic=`), `""` for any. */
  topic: string;
  /** `?sort=`; unset, the best match first for words, else the newest. */
  sort: SearchSort;
  /** Whether anything narrows them. */
  active: boolean;
};

const PARAMS = ["q", "tag", "topic", "sort"];

export const useArticleFilters = () => {
  const [params, setParams] = useSearchParams();
  const change = (edit: (params: URLSearchParams) => void) =>
    setParams(
      (now) => {
        const next = new URLSearchParams(now);
        edit(next);
        return next;
      },
      { replace: true },
    );
  const put = (key: string) => (value: string) =>
    change((next) => {
      if (value === "") next.delete(key);
      else next.set(key, value);
    });

  const query = params.get("q") ?? "";
  const tags = [...new Set(params.getAll("tag"))];
  const topic = params.get("topic") ?? "";
  const words = query.trim() !== "";
  const sort = SORTS.find((known) => known === params.get("sort") && (known !== "best" || words)) ?? (words ? "best" : "newest");
  const filters: ArticleFilters = { query, tags, topic, sort, active: words || tags.length > 0 || topic !== "" };
  return {
    filters,
    setQuery: put("q"),
    setTopic: put("topic"),
    setSort: put("sort"),
    toggleTag: (tag: string) =>
      change((next) => {
        next.delete("tag");
        for (const kept of tags.includes(tag) ? tags.filter((one) => one !== tag) : [...tags, tag]) next.append("tag", kept);
      }),
    clear: () => change((next) => PARAMS.forEach((key) => next.delete(key))),
  };
};
