import Box from "@mui/material/Box";

import { useOwnPageHeading } from "../views/main/pageTitle";
import ComponentGallery from "./ComponentGallery";

/**
 * Layout-only wrapper, as on every other screen — the Components gallery
 * (`/dev/components`): every component an article embeds, to set up and
 * try. Built from the MDX editor's parts (its preview and settings form) but
 * needing none of its storage, so it is in plain `yarn dev`, like the design
 * gallery; dev-only, so it never ships.
 */
const ComponentGalleryMain = () => {
  // The gallery's own title is the page's `h1`.
  useOwnPageHeading();
  return (
    <Box data-testid="mdx-component-gallery-wrapper" sx={{ height: { md: "100%" } }}>
      <ComponentGallery />
    </Box>
  );
};

export default ComponentGalleryMain;
