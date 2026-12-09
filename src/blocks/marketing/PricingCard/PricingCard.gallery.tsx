import Box from "@mui/material/Box";

import type { BlockFamilyId } from "../../families";
import type { GalleryModule } from "../../../design-system/gallery/types";
import { DEMO_PLANS } from "./fixtures";
import PricingCard from "./PricingCard";

const noop = () => {};

const gallery: GalleryModule<BlockFamilyId> = {
  section: "marketing",
  title: "PricingCard",
  demos: [
    {
      name: "Three plans — the middle one recommended",
      render: () => (
        <Box sx={{ display: "grid", gap: 3, gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", alignItems: "stretch" }}>
          {DEMO_PLANS.map((plan) => (
            <PricingCard key={plan.id} plan={plan} actionLabel="Start now" onAction={noop} testId={`gallery-plan-${plan.id}`} />
          ))}
        </Box>
      ),
    },
    {
      name: "A plan whose button is a link",
      render: () => (
        <Box sx={{ maxWidth: 320 }}>
          <PricingCard plan={DEMO_PLANS[2]} actionLabel="Contact us" actionLink={{ href: "#contact" }} testId="gallery-plan-link" />
        </Box>
      ),
    },
  ],
};

export default gallery;
