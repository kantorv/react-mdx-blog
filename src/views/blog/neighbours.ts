/** A list of this many is shown whole beside an article; a longer one, only the items around the article. */
const WHOLE = 7;
const AROUND = 5;

/** The items around the one at `index`, and where they start — or all of them, when there are few. */
export const neighboursOf = <Item>(items: readonly Item[], index: number): { from: number; items: readonly Item[]; whole: boolean } => {
  if (items.length <= WHOLE) return { from: 0, items, whole: true };
  const from = Math.max(0, Math.min(index - Math.floor(AROUND / 2), items.length - AROUND));
  return { from, items: items.slice(from, from + AROUND), whole: false };
};
