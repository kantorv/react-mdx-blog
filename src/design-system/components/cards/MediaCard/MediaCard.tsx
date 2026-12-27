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
  /** The line at the foot: a date, an author. */
  meta?: ReactNode;
  /** Labels at the foot, after `meta` (chips). Not links: the whole card is one. */
  tags?: ReactNode;
  onClick?: () => void;
  link?: LinkTarget;
  /** The title's element: `h3` under a section's `h2` (the default), another level where the page needs it. */
  titleComponent?: "h2" | "h3" | "h4" | "p";
  /** The card's test id; the action area is `<testId>-open`, the picture `<testId>-image`, the band `<testId>-band`. */
  testId: string;
};

/** Three lines at most, the rest cut with an ellipsis. */
const clamp = (lines: number) => ({ display: "-webkit-box", WebkitLineClamp: lines, WebkitBoxOrient: "vertical", overflow: "hidden" }) as const;

/**
 * **A piece of content as a card** — a blog's: a picture on top (or a tinted
 * band with an icon), a small line, the title, a few lines on what it is,
 * then a foot of meta and labels. The whole card is one action area, named by
 * its title alone, so a reader hears one clear link per card.
 */
function MediaCard({ title, description, eyebrow, image, icon, meta, tags, onClick, link, titleComponent = "h3", testId }: MediaCardProps) {
  const titleId = useId();
  return (
    <Card variant="outlined" data-testid={testId} sx={{ height: "100%" }}>
      <CardActionArea
        onClick={onClick}
        aria-labelledby={titleId}
        data-testid={`${testId}-open`}
        sx={(theme) => ({
          display: "flex",
          flexDirection: "column",
          alignItems: "stretch",
          justifyContent: "flex-start",
          height: "100%",
          "& img": { transition: theme.transitions.create("transform", { duration: theme.transitions.duration.shorter }) },
          "&:hover img": { transform: "scale(1.03)" },
        })}
        {...linkProps(link)}
      >
        <Box sx={{ aspectRatio: "1.91 / 1", overflow: "hidden", flexShrink: 0, borderBottom: 1, borderColor: "divider" }}>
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
                "& svg": { fontSize: 48 },
              })}
            >
              {icon}
            </Box>
          )}
        </Box>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 0.75, p: 2, flex: 1, minWidth: 0 }}>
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
          {(meta !== undefined || tags !== undefined) && (
            <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 1, mt: "auto", pt: 1 }}>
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
