import Box from "@mui/material/Box";

import { paletteVar } from "../../design-system/theme";
import { markedParts } from "./articleSearch";

/** A text with the words searched for marked in it (`<mark>`). */
export function MarkedText({ text, words }: { text: string; words: readonly string[] }) {
  return markedParts(text, words).map((part, at) =>
    part.marked ? (
      <Box
        key={at}
        component="mark"
        sx={(theme) => ({ color: "inherit", borderRadius: 0.5, bgcolor: `color-mix(in srgb, ${paletteVar(theme, "warning.main")} 28%, transparent)` })}
      >
        {part.text}
      </Box>
    ) : (
      part.text
    ),
  );
}
