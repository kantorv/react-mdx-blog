# Toolbars — `src/design-system/components/toolbars/`

Actions and the bars they sit in. Import from `components/toolbars`.

Gallery: `/dev/design/toolbars`, listed by category — Buttons and actions, Bars and headers (each gallery's `group`).

## IconAction

- **Purpose** — an icon-only action: a small `IconButton` under its tooltip,
  named by the tooltip's words, **always in an inline-flex `span`** so a
  disabled one still shows its tooltip.
- **Props** — `label`, `children` (the icon), `onClick?`, `link?` (a
  `LinkTarget`: react-router's `Link` and `to`, or an `href`), `disabled?`,
  `pressed?` (a toggle: `aria-pressed`, primary while pressed), `color?:
  "default" | "primary" | "error"`, `edge?`, `tooltipPlacement?: "top" | "bottom" | "start" | "end"` (`start` /
  `end` by the text's direction, mirrored under RTL — a rail's action, whose tooltip must not cover its neighbours;
  default `bottom`), `testId`. Named once, on the button: the span around it carries no name (a plain span may
  carry none, ARIA 1.2).
- **Variations** — default and error; disabled; a toggle; a link; its tooltip at the line's end.

## ListScreenHeader

- **Purpose** — a list screen's top bar: back, the title (`h1`) over its
  count, the actions, over a bottom divider; one spacing (`pb: 1.5`, `mb:
  0.5`, `gap: 1`).
- **Props** — `title` **or** `heading` (: a node of the screen's own
  in the title's place, bringing its own `h1` — a `Breadcrumbs` trail with
  `currentComponent="h1"`), `count?`, `back?` (a `BackButton`), `actions?`,
  `wrap?` (let the **title** wrap to a second line instead of ellipsis),
  `children?` (a second row), `titleDir?`, `testId` (`-title`, or `-heading`
  for a heading's box, `-count`, `-actions`).
- **Variations** — title and count with one action; with back and a long
  reader-typed title; wrapping actions with a second row; a trail in the
  title's place.
- **The row always wraps** — the title box shrinks to nothing and
  the actions are pinned, so a narrow square used to crush the `h1` to zero
  width (WCAG 1.4.10, the reflow gate). The actions drop to a line of their
  own instead; with room for both, nothing wraps and no window that fits them
  changes.

## ActionBar

- **Purpose** — a row of actions: wrapping, centred, an optional rule on one
  side; named, a `role="toolbar"`.
- **Props** — `children`, `divider?: "top" | "bottom" | "none"`, `justify?:
  "start" | "end" | "space-between" | "fill"` (`fill`: every action as wide as the others, on one line), `dense?`,
  `ariaLabel?`, `testId`.
- **Variations** — divider on top with one action pushed to the end (a
  panel's controls); dense under a divider (a compact toolbar); buttons at the end;
  spread apart; sharing the row out (a side column's Edit · Delete).

## ViewToggle

- **Purpose** — a list's view switch (list · compact cards · cards): an
  exclusive `ToggleButtonGroup` of icons, each named, its tooltip describing
  it.
- **Props** — `value`, `onChange`, `options` (`{ value, label, icon }`),
  `ariaLabel`, `testId` (each button `<testId>-<value>`).

## SelectionBar

- **Purpose** — what the picks of a list can do: a tri-state select-all, a
  chip counting the picks that clears them (Delete or Backspace on the chip;
  the cross is titled), the caller's actions. **Beside a table the
  select-all is left out** (all four of its props absent) — the table's
  header has one.
- **Props** — `checked?`, `indeterminate?`, `onToggleAll?`,
  `selectAllLabel?` (together or none), `count`, `countLabel`, `onClear`,
  `clearLabel`, `actions?`, `testId` (`-select-all`, `-selected-count`),
  `rootTestId?` (default `<testId>-export`).
- **Variations** — some picked, then all; nothing picked; beside a table.

## Later additions

- `IconAction` — `popupOpen?` (a menu button: `aria-haspopup="menu"`,
  `aria-expanded`); `popupKind="dialog"` for a popover of controls rather
  than a menu (`aria-haspopup="dialog"` — a popover of settings in a top bar); `expanded?` for a disclosure — `aria-expanded`
  with no `aria-haspopup` (a panel folded to a rail and opened again: a
  table's filters).
- `ListScreenHeader` — used by every list screen; a title the tests read by
  its old id wraps it in a `span`.

## FloatingAction

- **Purpose** — a screen's one main action, an extended floating button (an icon before the words) at the window's
  foot, at the line's end (the bottom left under RTL).
- **Props** — `label`, `icon`, `onClick?`, `link?` (a real link when it goes somewhere), `placement?` (`window`, the
  default, fixed; `inline`, in the flow), `offset?` (px from the window's foot; absent, it
  floats `FLOATING_ACTION_GAP_PX` — 16 — above the height a shell publishes in `SHELL_FOOTER_HEIGHT_VAR`,
  `--shell-footer-height`, so it never covers a footer, and 16 above the foot when there is none), `color?` (default `primary`),
  `disabled?`, `testId`.
- **Variations** — a list's action; secondary, in Hebrew; disabled.
