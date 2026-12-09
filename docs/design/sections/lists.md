# Lists — `src/design-system/components/lists/`

Rows of saved things and pickers. Import from `components/lists`.

Gallery: `/dev/design/lists`.

## PickerList

- **Purpose** — pick one from a list: dense rows, the chosen one selected and
  `aria-current`, a tree's depth as an indent from the inline start (`2 +
  depth × 2.5`), icons with a logical gap; optionally framed and scrolling. Or several (`multiple`): each row a
  label around its tick box — one tab stop, a click anywhere on it ticking it.
- **Props** — `items: { id: string | null, label, depth?, icon?, image?, caption?, disabled?
  }[]` (`null` is the "none" row; `image`, a picture in a round avatar, hidden from a screen reader; `caption`, a
  line under the words), `value: string | null | undefined` and `onChange(id)` — or, with `multiple`,
  `value: string[]` and `onChange?(ids)` — `readOnly?` (the picks read back: the picked rows only, a plain list,
  nothing to pick or tab to), `ariaLabel`, `maxHeight?`, `testId` (rows `<testId>-<id>` on the row's own box in
  every mode — the button, the label, the plain row; the none row `-none`).
- **Not ported** — dimming the rows not picked (`opacity` on live text fails AA contrast); `readOnly` shows the
  picked rows instead.
- **Variations** — a folder tree; framed and scrolling with a row disabled; several at once with pictures and dates;
  read only, the picks read back.

## Later additions

- `PickerList` — `noneTestId`.
