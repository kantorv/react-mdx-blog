import type { ReactNode } from "react";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useTranslation } from "react-i18next";

/** Another way in — an identity provider ("Google"): its name is a brand, shown as written in every language. */
export type AuthProvider = { id: string; name: string; icon: ReactNode };

export type ProviderButtonsProps = {
  /** A button each, in this order. Empty: nothing at all, the "or" included. */
  providers: readonly AuthProvider[];
  /** A provider's button was pressed — its `id`. */
  onProvider: (id: string) => void;
  /** What the buttons do: "Sign in with Google" or "Sign up with Google". */
  action: "signIn" | "signUp";
  /** Every button off (the form beside it is busy). */
  disabled?: boolean;
  /** The group; each button is `-<id>`. */
  testId: string;
};

/**
 * **The other ways in** — an "or" rule, then a full-width button per
 * identity provider, for the sign-in and sign-up forms to put under their
 * own button.
 */
function ProviderButtons({ providers, onProvider, action, disabled = false, testId }: ProviderButtonsProps) {
  const { t } = useTranslation();
  if (providers.length === 0) return null;
  return (
    <Stack spacing={2} data-testid={testId}>
      <Divider>
        <Typography variant="body2" color="text.secondary">
          {t("auth.or")}
        </Typography>
      </Divider>
      <Stack spacing={1}>
        {providers.map((provider) => (
          <Button
            key={provider.id}
            variant="outlined"
            fullWidth
            startIcon={provider.icon}
            onClick={() => onProvider(provider.id)}
            disabled={disabled}
            data-testid={`${testId}-${provider.id}`}
          >
            {t(action === "signIn" ? "auth.signInWith" : "auth.signUpWith", { name: provider.name })}
          </Button>
        ))}
      </Stack>
    </Stack>
  );
}

export default ProviderButtons;
