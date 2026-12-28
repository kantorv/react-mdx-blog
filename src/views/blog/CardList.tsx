import { Children, type ReactNode } from "react";
import Box from "@mui/material/Box";

import { CardGrid } from "../../design-system/components/cards";
import type { BlogView } from "./blogView";

/** `MediaCard`s in the view picked: a grid, or one under another (each card then a `row`) — an `ol` where their order is the point. */
export function CardList({ view, ordered = false, size = "comfortable", testId, children }: { view: BlogView; ordered?: boolean; size?: "medium" | "comfortable"; testId: string; children: ReactNode }) {
  if (view === "cards") return <CardGrid size={size} testId={testId}>{children}</CardGrid>;
  return (
    <Box component={ordered ? "ol" : "ul"} role="list" data-testid={testId} sx={{ listStyle: "none", m: 0, p: 0, display: "grid", gap: 1.5 }}>
      {Children.map(children, (child) => <li>{child}</li>)}
    </Box>
  );
}
