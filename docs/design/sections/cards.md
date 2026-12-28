# Cards — `src/design-system/components/cards/`

Card grids. Import from `components/cards`. `RecordCard` and `FolderCard` are one shape
(`cardShell.tsx`): an outlined card, a **square** action area on top, then a
caption row whose two lines are always there — so in one grid a folder stands
exactly as tall as the records beside it.

Gallery: `/dev/design/cards` — the previews are drawn in the theme's own
squares.

## CardGrid

- **Purpose** — as many columns as fit at a card size's least width, and
  **`gridAutoRows: max-content`** (an `auto` row in a box of definite height is
  stretched and squashes its cards).
- **Props** — `children`, `size?: "compact" | "medium" | "comfortable"`
  (160 / 220 / 260 px), `scroll?` (be the one scrolling region), `ariaLabel?`
  (a named `group`), `testId`.
- **Variations** — compact, medium, comfortable.

## RecordCard

- **Purpose** — a saved record as a card: the preview in a square that opens
  it, the name and its line, the actions and the pick.
- **Props** — `preview`, `name`, `caption?`, `onOpen?` / `link?`,
  `openLabel` (the square's accessible name), `actions?`, `pick?`
  (`indeterminate?` —), `selected?`, `testId`
  (`-open`, `-name`, `-pick`, `-selected`).
- **Chosen from a grid** — `selected` (optional; absent, nothing changes): the
  card picked from a grid of them, its `onOpen` choosing it. Shown by a thick
  outline in the primary colour **and** a check mark beside the name, so it is
  not colour alone; read as the square's state — a button's `aria-pressed`
  (`false` too, so a reader knows it can be chosen), a link's `aria-current`, or
  the card's own `aria-current` when it does nothing. Name the square for the
  choice (`openLabel` "Use Brand"). Where several may be chosen, use `pick`.
- **Variations** — full; a third line; a record that will not read; chosen from
  a grid, one selected; name only, opened by a link.

## FolderCard

- **Purpose** — a folder as a card: a large icon on a tinted square where a
  record card has its preview, then the same caption row.
- **Props** — `name`, `count?`, `onOpen?` / `link?`, `openLabel`, `icon?`,
  `actions?`, `pick?` (: a lobby picks folders and records alike, a
  folder's covering its whole subtree), `testId`.
- **Variations** — with a count and an action; its own icon, no count; picked
  and partly picked.

## IconCard

- **Purpose** — a way somewhere as a card: an icon in the primary colour
  beside the label (and a line), the whole card one action area.
- **Props** — `icon`, `label`, `description?`, `onClick?` / `link?`, `testId`
  (`-open`).
- **Variations** — Home's cards in a medium grid; with a description, as a
  button.

## MediaCard

- **Purpose** — a piece of content as a blog's card: a picture on top (1.91 : 1,
  a share image's shape, cropped to fill) or, without one, an icon on a band
  tinted in the primary colour so a grid stays even; then a small line (a
  category), the title (two lines at most), a description (three), and a foot
  of meta and labels pushed to the bottom. The whole card is one action area
  named by its **title alone** (`aria-labelledby`), so a reader hears one link
  per card; labels in the foot are therefore not links.
- **Props** — `title` (required: the heading and the action's name),
  `description?`, `eyebrow?`, `image?: { src, alt }`, `icon?` (the band's),
  `note?` (a line in the primary colour: what it belongs to), `meta?`, `tags?`, `onClick?` / `link?`, `titleComponent?` (`"h3"` by default;
  `"h2"`, `"h4"`, `"p"`), `layout?` (`"card"`; `"row"`: the picture at the start,
  the words beside it, for a list), `testId` (`-open`, `-image`, `-band`).
- **Variations** — a blog's grid, pictures and the band; Hebrew, as a button;
  as rows; title only.

