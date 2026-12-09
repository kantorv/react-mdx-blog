# Autocompletes — `src/design-system/components/autocompletes/`

Typed-to-find pickers. Import from `components/autocompletes`. MUI's
own words in them ("No options", "Clear", "Open") come from the theme's locale
bundle; everything else is a prop.

Gallery: `/dev/design/autocompletes`.

## ChipsAutocomplete

- **Purpose** — several names as chips: small, free text allowed, the list
  kept open while picking, chosen names left out of the suggestions.
- **Props** — `label`, `value: string[]`, `onChange(string[])` (typed words
  trimmed, empties dropped), `options`, `onOpen?` (refresh the options as the
  list opens — for options costly to work out), `freeSolo?` (default true),
  `limitTags?`, `placeholder?`, `disabled?`, `testId` (the root; the input is
  `-input`). Chips and suggestions take `dir="auto"`.
- **Variations** — free text; `limitTags` 1; suggestions only, refreshed on
  open; disabled.
