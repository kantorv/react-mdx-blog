import Typography from "@mui/material/Typography";

import type { BlockFamilyId } from "../../families";
import DialogFrame from "../../../design-system/gallery/DialogFrame";
import type { GalleryModule } from "../../../design-system/gallery/types";
import WithState from "../../../design-system/gallery/WithState";
import { DEMO_EMAIL } from "./fixtures";
import ResetPasswordDialog from "./ResetPasswordDialog";

const noop = () => {};

const open = (initialEmail: string, busy = false) => (
  <WithState initial={{ sent: null as string | null }}>
    {(state, set) => (
      <DialogFrame height={300}>
        {(dialogProps) => (
          <>
            <ResetPasswordDialog
              open
              onClose={noop}
              onSubmit={(email) => set({ sent: email })}
              initialEmail={initialEmail}
              busy={busy}
              testId="gallery-reset-password"
              dialogProps={dialogProps}
            />
            {state.sent !== null && (
              <Typography variant="caption" color="text.secondary">
                Sent to: {state.sent}
              </Typography>
            )}
          </>
        )}
      </DialogFrame>
    )}
  </WithState>
);

const gallery: GalleryModule<BlockFamilyId> = {
  section: "auth",
  title: "ResetPasswordDialog",
  demos: [
    { name: "Empty — the button waits for an address", render: () => open("") },
    { name: "Opened with the sign-in form's address", render: () => open(DEMO_EMAIL) },
    { name: "Sending — busy", render: () => open(DEMO_EMAIL, true) },
  ],
};

export default gallery;
