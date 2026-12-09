# Dialogs — `src/design-system/components/dialogs/`

The dialog family: one base and the five shapes the app's 22 dialog
compositions reduce to. Import from `components/dialogs` only. Every dialog
takes `testId` (its root) and derives its parts' ids from it, takes every word
as a prop, and passes `dialogProps` (anything else MUI's `Dialog` takes —
`container`, `keepMounted`, …) through. Each carries the theme's direction as
`dir`, so a portalled dialog reads the right way under Hebrew.

Gallery: `/dev/design/dialogs` — every variation open in its own frame
(`gallery/DialogFrame.tsx`).

## BaseDialog

- **Purpose** — the dialog every dialog is built on: a title, a body, an
  actions row, at one of two widths, labelled by its title.
- **Props** — `open`, `onClose`, `title`, `children?` (the body, in
  `DialogContent`), `actions?` (in `DialogActions`), `width?: "xs" | "sm" |
  "full"` (default `xs`; `full` the window's width less a margin, 8 px on a
  phone, 32 px from `sm`, and from `md` its height too, so a body can fill it
  exactly — a workspace, the MDX editor's sections), `fullWidth?` (default `true`), `dividers?`, `testId`,
  `dialogProps?`, `closeLabel?` (a ✕ at the title's end, an `IconAction` named by these words, closing as Escape
  does; absent, none). Ids: `<testId>`, `-title`, `-content`, `-actions`, `-close`.
- **Variations** — `xs` / `sm` / `full`; full width or sized to the content; dividers
  (a scrolling body); no actions row.

## ConfirmDialog

- **Purpose** — a question with two answers, Cancel then the confirm; or, without a `cancelLabel`, a notice with
  one ("Done").
- **Props** — `open`, `onClose`, `onConfirm`, `title`, `message?` (one
  `DialogContentText`), `detail?` (a server's words, set apart in a `pre`, `dir="ltr"`, in the theme's monospace,
  as they came), `children?` (under them), `confirmLabel`, `cancelLabel?` (absent, the confirm stands alone),
  `closeLabel?` (a ✕ that cancels; hidden while busy), `fillActions?` (the buttons share the width, through
  `ActionBar`'s `justify="fill"`), `tone?: "default" | "destructive"`, `confirmVariant?:
  "contained" | "text"` (default contained), `busy?` (both buttons off, a
  spinner in the confirm, Escape ignored), `confirmDisabled?`, `width?`,
  `testId`, `confirmTestId?` ( — the confirm's own id, for a screen
  whose tests named it), `dialogProps?`. Ids: `-message`, `-detail`, `-cancel`,
  `-confirm`.
- **Variations** — default / destructive tone; contained / text confirm; the
  confirm under a screen's own id; busy; a ✕ and the buttons sharing the width (a warning); one answer (a
  success notice); a server's words set apart, in Hebrew (an error).

## FormDialog

- **Purpose** — a dialog that is a form: its fields, Cancel and Save.
- **Keyboard** — **Enter** in a one-line field submits; **Ctrl / ⌘ + Enter**
  submits from anywhere, a multiline field included, where a plain Enter is a
  new line; Enter mid-composition (an IME) and Shift + Enter do not. A
  `submitDisabled` or `busy` form submits by no route.
- **Props** — `open`, `onClose`, `onSubmit`, `title`, `children` (the fields),
  `submitLabel`, `cancelLabel`, `submitDisabled?`, `busy?`, `submitNote?`
  (: words beside the buttons, read with Save — why it is off, or a
  refusal; absent, the actions row is the buttons alone), `width?`,
  `testId`, `dialogProps?`. Ids: `-form`, `-cancel`, `-submit`,
  `-submit-note`.
- **Variations** — one-line (Enter), multiline at `sm` (Ctrl / ⌘ + Enter), busy,
  a note beside Save.

## Later additions

- `BaseDialog` — `titleTestId`. `ConfirmDialog` —
  `cancelTestId`, `titleTestId`. `FormDialog` — `submitTestId`,
  `cancelTestId`.
