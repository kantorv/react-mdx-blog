import Box from "@mui/material/Box";

import type { BlockFamilyId } from "../../families";
import type { GalleryModule } from "../../../design-system/gallery/types";
import { DEMO_LINES } from "./fixtures";
import OrderSummary from "./OrderSummary";

const gallery: GalleryModule<BlockFamilyId> = {
  section: "commerce",
  title: "OrderSummary",
  demos: [
    { name: "The lines and the total — one included, one named in Hebrew", render: () => <Box sx={{ maxWidth: 380 }}><OrderSummary lines={DEMO_LINES} currency="USD" testId="gallery-order" /></Box> },
    { name: "With free shipping", render: () => <Box sx={{ maxWidth: 380 }}><OrderSummary lines={DEMO_LINES} currency="USD" shipping={0} testId="gallery-order-free" /></Box> },
    { name: "With paid shipping, in euros", render: () => <Box sx={{ maxWidth: 380 }}><OrderSummary lines={DEMO_LINES.slice(0, 2)} currency="EUR" shipping={4.5} testId="gallery-order-eur" /></Box> },
  ],
};

export default gallery;
