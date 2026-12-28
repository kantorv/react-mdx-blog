import { useSearchParams } from "react-router";

/** How a page of the Blog shows what it holds: a list (the default) or a grid of cards. */
export type BlogView = "list" | "cards";
const VIEWS: readonly BlogView[] = ["list", "cards"];
/** The last view picked, remembered in the browser; `?view=` in the address wins over it. */
export const VIEW_KEY = "app.blog.view";

/** The remembered view — `null` where there is none or no storage to read (a page rendered ahead of time, in Node). */
const readStoredView = (): string | null => {
  try {
    return localStorage.getItem(VIEW_KEY);
  } catch {
    return null;
  }
};

/** **The view every page of the Blog shares** — a folder, the series, a series: picked on one, kept on the next. */
export const useBlogView = (): [BlogView, (next: BlogView) => void] => {
  const [params, setParams] = useSearchParams();
  const view = [params.get("view"), readStoredView()].find((value): value is BlogView => VIEWS.includes(value as BlogView)) ?? "list";
  const pick = (next: BlogView) => {
    localStorage.setItem(VIEW_KEY, next);
    // The list's sort, page and search belong to it: a new view starts without them.
    setParams(new URLSearchParams({ view: next }), { replace: true });
  };
  return [view, pick];
};
