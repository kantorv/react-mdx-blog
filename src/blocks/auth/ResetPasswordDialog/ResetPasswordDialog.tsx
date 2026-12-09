import { useState } from "react";
import Typography from "@mui/material/Typography";
import { useTranslation } from "react-i18next";

import { FormDialog, type ExtraDialogProps } from "../../../design-system/components/dialogs";
import { TextInputField } from "../../../design-system/components/forms";
import { isEmailAddress } from "../../../lib/credentials";

export type ResetPasswordDialogProps = {
  open: boolean;
  onClose: () => void;
  /** The address to send the reset link to — it looks like one; the host sends it. */
  onSubmit: (email: string) => void;
  /** The address it opens with — what the sign-in form held. Read each time it opens. */
  initialEmail?: string;
  /** The host is sending: both buttons off, a spinner in the button, no closing. */
  busy?: boolean;
  /** The dialog; its parts are `-email`, `-submit` and `-cancel` (`FormDialog`'s). */
  testId: string;
  dialogProps?: ExtraDialogProps;
};

/**
 * **"Forgot your password?"** — a dialog that asks for the account's email
 * address and lets it go once it looks like one (the button is off until
 * then; Enter sends it, as `FormDialog`'s every field does). It opens with
 * the address the sign-in form held.
 */
function ResetPasswordDialog({ open, onClose, onSubmit, initialEmail = "", busy = false, testId, dialogProps }: ResetPasswordDialogProps) {
  const { t } = useTranslation();
  const [email, setEmail] = useState(initialEmail);
  /*
    Each opening starts from the host's address: adjusted during render
    against the last `open` seen, so the old text never paints for a frame.
  */
  const [wasOpen, setWasOpen] = useState(open);
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) setEmail(initialEmail);
  }

  return (
    <FormDialog
      open={open}
      onClose={onClose}
      onSubmit={() => onSubmit(email.trim())}
      title={t("auth.reset.title")}
      submitLabel={t("auth.reset.submit")}
      cancelLabel={t("auth.reset.cancel")}
      submitDisabled={!isEmailAddress(email)}
      busy={busy}
      testId={testId}
      dialogProps={dialogProps}
    >
      <Typography variant="body2" color="text.secondary">
        {t("auth.reset.intro")}
      </Typography>
      <TextInputField
        label={t("auth.email")}
        value={email}
        onChange={setEmail}
        type="email"
        autoComplete="email"
        placeholder={t("auth.emailPlaceholder")}
        required
        disabled={busy}
        testId={`${testId}-email`}
      />
    </FormDialog>
  );
}

export default ResetPasswordDialog;
