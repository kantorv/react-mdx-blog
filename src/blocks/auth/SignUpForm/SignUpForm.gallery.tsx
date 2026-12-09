import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

import type { BlockFamilyId } from "../../families";
import type { GalleryModule } from "../../../design-system/gallery/types";
import WithState from "../../../design-system/gallery/WithState";
import { DEMO_PROVIDERS, DEMO_REFUSAL } from "./fixtures";
import SignUpForm, { type SignUpFormProps } from "./SignUpForm";

const noop = () => {};

/** The form at a card's width, with what it last let go shown under it. */
const live = (props: Partial<SignUpFormProps>) => (
  <WithState initial={{ sent: null as string | null }}>
    {(state, set) => (
      <Box sx={{ maxWidth: 400 }}>
        <SignUpForm
          onSubmit={(details) => set({ sent: `${details.name} <${details.email}>${details.updates ? ", updates" : ""}` })}
          testId="gallery-sign-up"
          {...props}
        />
        {state.sent !== null && (
          <Typography variant="caption" color="text.secondary">
            Submitted: {state.sent}
          </Typography>
        )}
      </Box>
    )}
  </WithState>
);

const gallery: GalleryModule<BlockFamilyId> = {
  section: "auth",
  title: "SignUpForm",
  demos: [
    { name: "The fields alone — press Sign up empty to see the checks", render: () => live({}) },
    { name: "Everything — providers and the sign-in link", render: () => live({ providers: DEMO_PROVIDERS, onProvider: noop, signInLink: { href: "#sign-in" } }) },
    { name: "Refused by the host", render: () => live({ error: DEMO_REFUSAL }) },
    { name: "Making the account — busy", render: () => live({ busy: true, providers: DEMO_PROVIDERS }) },
  ],
};

export default gallery;
