import ArticleRoundedIcon from "@mui/icons-material/ArticleRounded";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import { useTheme, type Theme } from "@mui/material/styles";

import type { GalleryModule } from "../../../gallery/types";
import WithHook from "../../../gallery/WithHook";
import CardGrid from "../CardGrid/CardGrid";
import MediaCard from "./MediaCard";

type Hue = "primary" | "secondary" | "info" | "success" | "warning" | "error";

/**
 * A picture for the demos: a gradient between two of the preview theme's colours, as an SVG data URL, so the card has
 * a real `<img>` to crop and the picture restyles with the theme.
 */
const picture = (theme: Theme, from: Hue, to: Hue) =>
  `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><defs><linearGradient id="g" x2="1" y2="1"><stop offset="0" stop-color="${theme.palette[from].main}"/><stop offset="1" stop-color="${theme.palette[to].main}"/></linearGradient></defs><rect width="1200" height="630" fill="url(#g)"/></svg>`)}`;

const tags = (...names: string[]) => names.map((name) => <Chip key={name} label={name} size="small" variant="outlined" />);

const gallery: GalleryModule = {
  section: "cards",
  title: "MediaCard",
  demos: [
    {
      name: "A blog's grid: pictures, and one without (the tinted band)",
      render: () => (
        <WithHook hook={useTheme} args={[]}>{(theme: Theme) => (
        <CardGrid size="comfortable" testId="gallery-media-cards">
          <MediaCard title="Spring in the hall" eyebrow="News" description="The hall's new season, in pictures: the garden, the new chairs and the opening night."
            image={{ src: picture(theme, "primary", "info"), alt: "" }} note="Part 1 of 4 · The season" meta="Dec 5, 2026" tags={tags("photos", "events")} link={{ href: "#spring" }} testId="gallery-media-card-spring" />
          <MediaCard title="A longer title that runs over two lines and is cut after the second one" eyebrow="Guides"
            description="Three lines of description at most: whatever runs past them is cut with an ellipsis, so every card in a row ends its text at the same place, however much the author wrote."
            image={{ src: picture(theme, "secondary", "warning"), alt: "" }} meta="Nov 28, 2026" link={{ href: "#long" }} testId="gallery-media-card-long" />
          <MediaCard title="Notes without a picture" eyebrow="Notes" description="No image in its frontmatter: the band keeps the grid even."
            icon={<ArticleRoundedIcon />} meta="Nov 2, 2026" tags={tags("draft")} link={{ href: "#notes" }} testId="gallery-media-card-notes" />
        </CardGrid>
        )}</WithHook>
      ),
    },
    {
      name: "In Hebrew (right to left), as a button",
      render: () => (
        <WithHook hook={useTheme} args={[]}>{(theme: Theme) => (
        <CardGrid size="comfortable" testId="gallery-media-cards-he">
          <MediaCard title="אביב באולם" eyebrow="חדשות" description="העונה החדשה של האולם, בתמונות." image={{ src: picture(theme, "success", "info"), alt: "" }}
            meta="5 בדצמבר 2026" onClick={() => {}} testId="gallery-media-card-he" />
        </CardGrid>
        )}</WithHook>
      ),
    },
    {
      name: "As rows (layout=\"row\"): the picture at the start, for a list",
      render: () => (
        <WithHook hook={useTheme} args={[]}>{(theme: Theme) => (
        <Stack spacing={2}>
          <MediaCard layout="row" title="Spring in the hall" eyebrow="Part 1" description="The hall's new season, in pictures: the garden, the new chairs and the opening night."
            image={{ src: picture(theme, "primary", "info"), alt: "" }} meta="Dec 5, 2026" tags={tags("photos", "events")} link={{ href: "#row-spring" }} testId="gallery-media-row-spring" />
          <MediaCard layout="row" title="Notes without a picture" eyebrow="Part 2" description="The band stands in for it." icon={<ArticleRoundedIcon />} meta="Nov 2, 2026"
            link={{ href: "#row-notes" }} testId="gallery-media-row-notes" />
        </Stack>
        )}</WithHook>
      ),
    },
    {
      name: "Title only",
      render: () => (
        <CardGrid size="comfortable" testId="gallery-media-cards-bare">
          <MediaCard title="Archive" icon={<ArticleRoundedIcon />} link={{ href: "#archive" }} testId="gallery-media-card-bare" />
        </CardGrid>
      ),
    },
  ],
};

export default gallery;
