import { useId, type ReactNode } from "react";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardActionArea from "@mui/material/CardActionArea";
import Typography from "@mui/material/Typography";

import type { VisibleLabel } from "../../a11y";
import { linkProps, type LinkTarget } from "../../link";
import { paletteVar } from "../../../theme";

export type MediaCardProps = {
  /** The card's heading — and the accessible name of the link or button the whole card is. */
  title: VisibleLabel;
  /** A few lines under the title saying what is there; cut after three. */
  description?: ReactNode;
  /** A small line above the title: a category, the folder it sits in. */
  eyebrow?: ReactNode;
  /** The picture on top, wider than tall (1.91 : 1, a share image's shape), cropped to fill. `alt: ""` for a decorative one. */
  image?: { src: string; alt: string };
  /** Without an `image`: an icon on a band tinted in the primary colour, so a grid of cards stays even. */
  icon?: ReactNode;
  /** A line under the description, in the primary colour: what it belongs to ("Part 3 of 4 · Basics"). */
  note?: ReactNode;
  /** The line at the foot: a date, an author. */
  meta?: ReactNode;
  /** Labels at the foot, after `meta` (chips). Not links: the whole card is one. */
  tags?: ReactNode;
  onClick?: () => void;
  link?: LinkTarget;
  /** The title's element: `h3` under a section's `h2` (the default), another level where the page needs it. */
  titleComponent?: "h2" | "h3" | "h4" | "p";
  /** `card` (the default): the picture on top, for a grid. `row`: the picture at the start and the words beside it, for a list. */
  layout?: "card" | "row";
  /** The card's test id; the action area is `<testId>-open`, the picture `<testId>-image`, the band `<testId>-band`. */
  testId: string;
};

/** Three lines at most, the rest cut with an ellipsis. */
const clamp = (lines: number) => ({ display: "-webkit-box", WebkitLineClamp: lines, WebkitBoxOrient: "vertical", overflow: "hidden" }) as const;

/**
 * **A piece of content as a card** — a blog's: a picture on top (or a tinted
 * band with an icon), a small line, the title, a few lines on what it is,
 * then a foot of meta and labels. The whole card is one action area, named by
 * its title alone, so a reader hears one clear link per card. As a `row`, the
 * same parts side by side, one under another in a list.
 */
function MediaCard({ title, description, eyebrow, image, icon, note, meta, tags, onClick, link, titleComponent = "h3", layout = "card", testId }: MediaCardProps) {
  const titleId = useId();
  const row = layout === "row";
  return (
    <Card variant="outlined" data-testid={testId} sx={{ height: "100%" }}>
      <CardActionArea
        onClick={onClick}
        aria-labelledby={titleId}
        data-testid={`${testId}-open`}
        sx={(theme) => ({
          display: "flex",
          flexDirection: row ? "row" : "column",
          alignItems: "stretch",
          justifyContent: "flex-start",
          height: "100%",
          "& img": { transition: theme.transitions.create("transform", { duration: theme.transitions.duration.shorter }) },
          "&:hover img": { transform: "scale(1.03)" },
        })}
        {...linkProps(link)}
      >
        <Box
          sx={
            row
              ? // A thumbnail in its own shape, whatever the height of the words beside it: nothing of the picture is cut.
                { width: { xs: 112, sm: 200 }, aspectRatio: "1.91 / 1", alignSelf: "flex-start", overflow: "hidden", flexShrink: 0, m: 1.5, marginInlineEnd: 0, border: 1, borderColor: "divider", borderRadius: 1 }
              : { aspectRatio: "1.91 / 1", overflow: "hidden", flexShrink: 0, borderBottom: 1, borderColor: "divider" }
          }
        >
          {image !== undefined ? (
            <Box component="img" src={image.src} alt={image.alt} loading="lazy" decoding="async" data-testid={`${testId}-image`}
              sx={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }} />
          ) : (
            <Box aria-hidden="true" data-testid={`${testId}-band`}
              sx={(theme) => ({
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "100%",
                height: "100%",
                color: "primary.main",
                // The primary colour as the scheme's CSS variable, so the tint follows light and dark.
                bgcolor: `color-mix(in srgb, ${paletteVar(theme, "primary.main")} 8%, transparent)`,
                "& svg": { fontSize: row ? 32 : 48 },
              })}
            >
              {icon}
            </Box>
          )}
        </Box>
        <Box sx={{ display: "flex", flexDirection: "column", gap: row ? 0.5 : 0.75, p: row ? 1.5 : 2, flex: 1, minWidth: 0 }}>
          {eyebrow !== undefined && (
            <Typography variant="overline" color="primary" component="div" dir="auto" noWrap sx={{ lineHeight: 1.5 }}>
              {eyebrow}
            </Typography>
          )}
          <Typography id={titleId} variant="subtitle1" component={titleComponent} dir="auto" sx={{ fontWeight: 600, lineHeight: 1.35, m: 0, ...clamp(2) }}>
            {title}
          </Typography>
          {description !== undefined && (
            <Typography variant="body2" color="text.secondary" component="div" dir="auto" sx={clamp(3)}>
              {description}
            </Typography>
          )}
          {note !== undefined && (
            <Typography variant="caption" color="primary" component="div" dir="auto" sx={{ fontWeight: 600 }}>
              {note}
            </Typography>
          )}
          {(meta !== undefined || tags !== undefined) && (
            <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 1, mt: "auto", pt: row ? 0.5 : 1 }}>
              {meta !== undefined && (
                <Typography variant="caption" color="text.secondary" component="div">
                  {meta}
                </Typography>
              )}
              {tags !== undefined && <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>{tags}</Box>}
            </Box>
          )}
        </Box>
      </CardActionArea>
    </Card>
  );
}

export default MediaCard;
