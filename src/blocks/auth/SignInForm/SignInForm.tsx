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

/** What the reader typed, when the form lets it go. */
export type SignInCredentials = { email: string; password: string; remember: boolean };

export type SignInFormProps = {
  /** The credentials, once they look right (an address, a long enough password); the host signs in with them. */
  onSubmit: (credentials: SignInCredentials) => void;
  /** Starts the address field filled (a remembered one). */
  initialEmail?: string;
  /** "Forgot your password?" under the fields; absent, no such link. The host opens `ResetPasswordDialog`. */
  onForgotPassword?: (email: string) => void;
  /** "Don't have an account? Sign up" at the foot; absent, no such line. */
  signUpLink?: LinkTarget;
  /** A button per provider under an "or", in this order (`ProviderButtons`); absent or empty, none. */
  providers?: readonly AuthProvider[];
  /** A provider's button was pressed — its `id`. */
  onProvider?: (id: string) => void;
  /** The host is signing in: every control off, the button's spinner. */
  busy?: boolean;
  /** Why the last attempt was refused (a wrong password), above the fields — the host's words, already translated. */
  error?: string;
  /** The form; the parts are `-email`, `-password`, `-remember`, `-submit`, `-forgot`, `-error`, `-provider-<id>`, `-sign-up`. */
  testId: string;
};

/**
 * **The sign-in form** — an email address, a password, "remember me", the
 * button, and the ways around it: a forgotten password, another provider, an
 * account still to make. It checks what is plainly wrong before letting the
 * credentials go (`lib/credentials.ts`): on the first press, each field that
 * fails says why under it and the first takes the focus; from then on they
 * are judged as they are typed. Whether they are *right* is the host's
 * question — it says so through `error`.
 */
function SignInForm({
  onSubmit,
  initialEmail = "",
  onForgotPassword,
  signUpLink,
  providers = [],
  onProvider,
  busy = false,
  error,
  testId,
}: SignInFormProps) {
  const { t } = useTranslation();
  const emailId = useId();
  const passwordId = useId();
  const [email, setEmail] = useState(initialEmail);
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [tried, setTried] = useState(false);

  const emailError = tried && !isEmailAddress(email) ? t("auth.errors.email") : undefined;
  const passwordError = tried && !isLongEnoughPassword(password) ? t("auth.errors.password", { min: PASSWORD_MIN_LENGTH }) : undefined;

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (busy) return;
    setTried(true);
    if (!isEmailAddress(email)) return document.getElementById(emailId)?.focus();
    if (!isLongEnoughPassword(password)) return document.getElementById(passwordId)?.focus();
    onSubmit({ email: email.trim(), password, remember });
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
          autoComplete="current-password"
          required
          error={passwordError !== undefined}
          helperText={passwordError}
          disabled={busy}
          id={passwordId}
          testId={`${testId}-password`}
        />
        <CheckboxField label={t("auth.remember")} checked={remember} onChange={setRemember} disabled={busy} testId={`${testId}-remember`} />
        <Button type="submit" variant="contained" fullWidth loading={busy} data-testid={`${testId}-submit`}>
          {t("auth.signIn")}
        </Button>
        {onForgotPassword !== undefined && (
          <Link
            component="button"
            type="button"
            variant="body2"
            onClick={() => onForgotPassword(email.trim())}
            disabled={busy}
            data-testid={`${testId}-forgot`}
            sx={{ justifySelf: "center" }}
          >
            {t("auth.forgotPassword")}
          </Link>
        )}
      </Box>

      <ProviderButtons providers={providers} onProvider={(id) => onProvider?.(id)} action="signIn" disabled={busy} testId={`${testId}-provider`} />

      {signUpLink !== undefined && (
        <Typography variant="body2" sx={{ textAlign: "center" }}>
          {t("auth.noAccount")}{" "}
          <Link {...linkProps(signUpLink)} data-testid={`${testId}-sign-up`}>
            {t("auth.signUp")}
          </Link>
        </Typography>
      )}
    </Stack>
  );
}

export default SignInForm;
