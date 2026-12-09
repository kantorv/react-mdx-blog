import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

import type { BlockFamilyId } from "../../families";
import type { GalleryModule } from "../../../design-system/gallery/types";
import WithState from "../../../design-system/gallery/WithState";
import { DEMO_EMAIL, DEMO_PROVIDERS, DEMO_REFUSAL } from "./fixtures";
import SignInForm, { type SignInFormProps } from "./SignInForm";

const noop = () => {};

/** The form at a sign-in card's width, with what it last let go shown under it. */
const live = (props: Partial<SignInFormProps>) => (
  <WithState initial={{ sent: null as string | null }}>
    {(state, set) => (
      <Box sx={{ maxWidth: 400 }}>
        <SignInForm
          onSubmit={(credentials) => set({ sent: `${credentials.email}${credentials.remember ? " (remembered)" : ""}` })}
          testId="gallery-sign-in"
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
  title: "SignInForm",
  demos: [
    { name: "The fields alone — press Sign in empty to see the checks", render: () => live({}) },
    {
      name: "Everything — forgotten password, providers, sign-up link",
      render: () => live({ onForgotPassword: noop, providers: DEMO_PROVIDERS, onProvider: noop, signUpLink: { href: "#sign-up" } }),
    },
    { name: "A remembered address", render: () => live({ initialEmail: DEMO_EMAIL, onForgotPassword: noop }) },
    { name: "Refused by the host", render: () => live({ initialEmail: DEMO_EMAIL, error: DEMO_REFUSAL, onForgotPassword: noop }) },
    { name: "Signing in — busy", render: () => live({ initialEmail: DEMO_EMAIL, busy: true, providers: DEMO_PROVIDERS }) },
  ],
};

export default gallery;
