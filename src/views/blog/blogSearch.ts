import { useSearchParams } from "react-router";

/** The words a page of cards is searched for, in its address (`?q=`, the list's own) — and how to change them. */
export const useBlogSearch = (): [string, (value: string) => void] => {
  const [params, setParams] = useSearchParams();
  const search = (value: string) =>
    setParams(
      (now) => {
        const next = new URLSearchParams(now);
        if (value === "") next.delete("q");
        else next.set("q", value);
        return next;
      },
      { replace: true },
    );
  return [params.get("q") ?? "", search];
};
