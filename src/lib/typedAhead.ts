/**
 * **Words typed before the app is there** — a page rendered ahead of time
 * shows its search field at once, and the app then draws the page anew
 * (`src/main.tsx`), field and all. `typedAhead` reads the static field just
 * before; what it answers, called after the app's first render, puts the
 * words and the focus into the app's own field, as if typed there.
 */
export const typedAhead = (container: HTMLElement): (() => void) => {
  const before = container.querySelector<HTMLInputElement>('input[type="search"]');
  const testId = before?.dataset.testid;
  if (before === null || testId === undefined) return () => {};
  const { value } = before;
  const focused = document.activeElement === before;
  if (value === "" && !focused) return () => {};

  const carry = (framesLeft: number) => {
    const field = [...container.querySelectorAll<HTMLInputElement>('input[type="search"]')].find((input) => input !== before && input.dataset.testid === testId);
    if (field === undefined) {
      // The first render is on its way: look again with the next frame, for a second or so.
      if (framesLeft > 0) requestAnimationFrame(() => carry(framesLeft - 1));
      return;
    }
    if (value !== "" && field.value === "") {
      // Through the element's own setter and an event, which is how React hears of a change.
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set?.call(field, value);
      field.dispatchEvent(new Event("input", { bubbles: true }));
    }
    if (focused) field.focus();
  };
  return () => carry(60);
};
