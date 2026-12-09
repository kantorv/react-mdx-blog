import { useId, useState, type FormEvent } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useTranslation } from "react-i18next";

import { InlineAlert } from "../../../design-system/components/feedback";
import { CheckboxField, TextInputField } from "../../../design-system/components/forms";
import { linkProps, type LinkTarget } from "../../../design-system/components/link";
import { isEmailAddress, isLongEnoughPassword, PASSWORD_MIN_LENGTH } from "../../../lib/credentials";
import { ProviderButtons, type AuthProvider } from "../ProviderButtons";

/** What the reader filled in, when the form lets it go. */
export type SignUpDetails = { name: string; email: string; password: string; updates: boolean };

export type SignUpFormProps = {
  /** The details, once they look right (a name, an address, a long enough password); the host makes the account. */
  onSubmit: (details: SignUpDetails) => void;
  /** "Already have an account? Sign in" at the foot; absent, no such line. */
  signInLink?: LinkTarget;
  /** A button per provider under an "or", in this order (`ProviderButtons`); absent or empty, none. */
  providers?: readonly AuthProvider[];
  /** A provider's button was pressed — its `id`. */
  onProvider?: (id: string) => void;
  /** The host is making the account: every control off, the button's spinner. */
  busy?: boolean;
  /** Why the last attempt was refused (an address already taken), above the fields — the host's words, already translated. */
  error?: string;
  /** The form; the parts are `-name`, `-email`, `-password`, `-updates`, `-submit`, `-error`, `-provider-<id>`, `-sign-in`. */
  testId: string;
};

/**
 * **The sign-up form** — a name, an email address, a new password (its rule
 * said under it from the start), a box for news by email, the button; then
 * the other providers and the way back to signing in. Checked as
 * `SignInForm` is: on the first press each field that fails says why and the
 * first takes the focus, then they are judged as they are typed. The name is
 * the reader's own words, in any script (`dir="auto"`).
 */
function SignUpForm({ onSubmit, signInLink, providers = [], onProvider, busy = false, error, testId }: SignUpFormProps) {
  const { t } = useTranslation();
  const nameId = useId();
  const emailId = useId();
  const passwordId = useId();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [updates, setUpdates] = useState(false);
  const [tried, setTried] = useState(false);

  const nameOk = name.trim() !== "";
  const nameError = tried && !nameOk ? t("auth.errors.name") : undefined;
  const emailError = tried && !isEmailAddress(email) ? t("auth.errors.email") : undefined;
  const passwordError = tried && !isLongEnoughPassword(password) ? t("auth.errors.password", { min: PASSWORD_MIN_LENGTH }) : undefined;

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (busy) return;
    setTried(true);
    if (!nameOk) return document.getElementById(nameId)?.focus();
    if (!isEmailAddress(email)) return document.getElementById(emailId)?.focus();
    if (!isLongEnoughPassword(password)) return document.getElementById(passwordId)?.focus();
    onSubmit({ name: name.trim(), email: email.trim(), password, updates });
  };

  return (
    <Stack spacing={2} data-testid={testId}>
      <Box component="form" noValidate onSubmit={submit} sx={{ display: "grid", gap: 2 }}>
        {error !== undefined && (
          <InlineAlert severity="error" variant="outlined" testId={`${testId}-error`}>
            {error}
          </InlineAlert>
        )}
        <TextInputField
          label={t("auth.name")}
          value={name}
          onChange={setName}
          autoComplete="name"
          dir="auto"
          required
          error={nameError !== undefined}
          helperText={nameError}
          disabled={busy}
          id={nameId}
          testId={`${testId}-name`}
        />
        <TextInputField
          label={t("auth.email")}
          value={email}
          onChange={setEmail}
          type="email"
          autoComplete="email"
          placeholder={t("auth.emailPlaceholder")}
          required
          error={emailError !== undefined}
          helperText={emailError}
          disabled={busy}
          id={emailId}
          testId={`${testId}-email`}
        />
        <TextInputField
          label={t("auth.password")}
          value={password}
          onChange={setPassword}
          type="password"
          autoComplete="new-password"
          required
          error={passwordError !== undefined}
          helperText={passwordError ?? t("auth.passwordHint", { min: PASSWORD_MIN_LENGTH })}
          disabled={busy}
          id={passwordId}
          testId={`${testId}-password`}
        />
        <CheckboxField label={t("auth.updates")} checked={updates} onChange={setUpdates} disabled={busy} testId={`${testId}-updates`} />
        <Button type="submit" variant="contained" fullWidth loading={busy} data-testid={`${testId}-submit`}>
          {t("auth.signUp")}
        </Button>
      </Box>

      <ProviderButtons providers={providers} onProvider={(id) => onProvider?.(id)} action="signUp" disabled={busy} testId={`${testId}-provider`} />

      {signInLink !== undefined && (
        <Typography variant="body2" sx={{ textAlign: "center" }}>
          {t("auth.haveAccount")}{" "}
          <Link {...linkProps(signInLink)} data-testid={`${testId}-sign-in`}>
            {t("auth.signIn")}
          </Link>
        </Typography>
      )}
    </Stack>
  );
}

export default SignUpForm;
