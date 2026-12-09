import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

import type { BlockFamilyId } from "../../families";
import type { GalleryModule } from "../../../design-system/gallery/types";
import WithState from "../../../design-system/gallery/WithState";
import { DEMO_PROVIDERS } from "./fixtures";
import ProviderButtons, { type ProviderButtonsProps } from "./ProviderButtons";

const live = (props: Partial<ProviderButtonsProps>) => (
  <WithState initial={{ pressed: null as string | null }}>
    {(state, set) => (
      <Box sx={{ maxWidth: 400 }}>
        <ProviderButtons providers={DEMO_PROVIDERS} onProvider={(id) => set({ pressed: id })} action="signIn" testId="gallery-providers" {...props} />
        {state.pressed !== null && (
          <Typography variant="caption" color="text.secondary">
            Pressed: {state.pressed}
          </Typography>
        )}
      </Box>
    )}
  </WithState>
);

const gallery: GalleryModule<BlockFamilyId> = {
  section: "auth",
  title: "ProviderButtons",
  demos: [
    { name: "Signing in", render: () => live({}) },
    { name: "Signing up", render: () => live({ action: "signUp" }) },
    { name: "Off — the form beside it is busy", render: () => live({ disabled: true }) },
  ],
};

export default gallery;
