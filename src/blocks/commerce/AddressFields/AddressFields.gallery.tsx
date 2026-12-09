import Box from "@mui/material/Box";

import type { BlockFamilyId } from "../../families";
import type { GalleryModule } from "../../../design-system/gallery/types";
import WithState from "../../../design-system/gallery/WithState";
import { EMPTY_ADDRESS, type Address } from "../../../lib/checkout";
import AddressFields from "./AddressFields";
import { DEMO_ADDRESS } from "./fixtures";

const live = (initial: Address, showErrors = false, disabled = false) => (
  <WithState initial={initial}>
    {(address, set) => (
      <Box sx={{ maxWidth: 560 }}>
        <AddressFields value={address} onChange={set} showErrors={showErrors} disabled={disabled} testId="gallery-address" />
      </Box>
    )}
  </WithState>
);

const gallery: GalleryModule<BlockFamilyId> = {
  section: "commerce",
  title: "AddressFields",
  demos: [
    { name: "Empty", render: () => live(EMPTY_ADDRESS) },
    { name: "Filled", render: () => live(DEMO_ADDRESS) },
    { name: "After a try to go on — the empty required fields marked", render: () => live({ ...EMPTY_ADDRESS, firstName: "Dana" }, true) },
    { name: "Disabled", render: () => live(DEMO_ADDRESS, false, true) },
  ],
};

export default gallery;
