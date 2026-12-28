/**
 * Scrolls the box an element sits in — that box alone, never the page — as
 * little as shows the element whole; nothing where it is in view already.
 */
export const keepInView = (element: HTMLElement | null): void => {
  let box = element?.parentElement ?? null;
  while (box !== null && !/auto|scroll/.test(getComputedStyle(box).overflowY)) box = box.parentElement;
  if (element === null || box === null) return;
  const { top, bottom } = element.getBoundingClientRect();
  const view = box.getBoundingClientRect();
  if (top < view.top) box.scrollTop -= view.top - top + MARGIN;
  else if (bottom > view.bottom) box.scrollTop += bottom - view.bottom + MARGIN;
};

/** Room left past the element, so the row after it shows there is more. */
const MARGIN = 48;
