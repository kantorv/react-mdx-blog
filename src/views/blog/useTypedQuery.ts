import { useEffect, useRef, useState } from "react";

/**
 * **A search field's own words, the address behind them** — the address
 * follows a navigation, a moment after each letter; a field that showed the
 * address would lose what is typed meanwhile. So the field keeps its words
 * and writes them on (`write`), and takes the address's (`query`) only when
 * something else changed it: a link, Back, "Clear all".
 */
export const useTypedQuery = (query: string, write: (value: string) => void): [string, (value: string) => void] => {
  const [typed, setTyped] = useState(query);
  /** What was written and has not come back yet, oldest first. */
  const written = useRef<string[]>([]);
  useEffect(() => {
    const at = written.current.indexOf(query);
    if (at !== -1) {
      written.current.splice(0, at + 1);
      return;
    }
    written.current = [];
    setTyped(query);
  }, [query]);
  return [
    typed,
    (value) => {
      written.current.push(value);
      setTyped(value);
      write(value);
    },
  ];
};
