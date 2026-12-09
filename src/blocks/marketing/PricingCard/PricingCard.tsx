import { useId } from "react";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import { useTranslation } from "react-i18next";

import { linkProps, type LinkTarget } from "../../../design-system/components/link";
import { IconList } from "../../../design-system/components/lists";
import { formatMoney } from "../../../lib/checkout";

/** A plan, as the host words it: its name and lines are the host's (translated), its price a number or `null` — "Let's talk". */
export type PricingPlan = {
  id: string;
  name: string;
  /** A month's price in `currency`; `0` is free and shows as such; `null` — agreed case by case. */
  price: number | null;
  currency: string;
  /** One line under the name: who it is for. */
  description: string;
  /** What it includes, each after a tick. */
  features: readonly string[];
  /** The plan to pick — drawn raised, its outline and button in the primary colour, marked "Recommended". */
  recommended?: boolean;
};

export type PricingCardProps = {
  plan: PricingPlan;
  /** The button's words ("Start now"). */
  actionLabel: string;
  /** The button's press, or — with `actionLink` — where it goes. */
  onAction?: () => void;
  actionLink?: LinkTarget;
  /** The card (an `article` named by the plan); its button is `-action`, its features `-features`. */
  testId: string;
};

/**
 * **A plan on a pricing page** — its name (a heading, `h3`), the price per
 * month large (no cents when round; "Let's talk" for none), who it is for,
 * what it includes after ticks, and the button. The recommended one is
 * raised and marked. An `article` named by its heading, so a reader can move
 * between the plans.
 */
function PricingCard({ plan, actionLabel, onAction, actionLink, testId }: PricingCardProps) {
  const { t, i18n } = useTranslation();
  const headingId = useId();
  const recommended = plan.recommended === true;
  return (
    <Paper
      component="article"
      aria-labelledby={headingId}
      variant={recommended ? "elevation" : "outlined"}
      elevation={recommended ? 6 : 0}
      data-testid={testId}
      sx={{
        p: 3,
        height: "100%",
        display: "flex",
        flexDirection: "column",
        gap: 2,
        borderRadius: 2,
        ...(recommended ? { outline: "2px solid", outlineColor: "primary.main" } : {}),
      }}
    >
      <Stack direction="row" spacing={1} sx={{ alignItems: "center", justifyContent: "space-between" }}>
        <Typography id={headingId} component="h3" variant="h6" sx={{ fontWeight: 700 }}>
          {plan.name}
        </Typography>
        {recommended && <Chip size="small" color="primary" label={t("marketing.pricing.recommended")} />}
      </Stack>
      <Stack direction="row" spacing={1} sx={{ alignItems: "baseline", flexWrap: "wrap" }}>
        <Typography component="p" sx={{ fontSize: "2.5rem", lineHeight: 1.1, fontWeight: 700, fontVariantNumeric: "tabular-nums" }}>
          {plan.price === null ? t("marketing.pricing.custom") : formatMoney(plan.price, plan.currency, i18n.language, { wholeIfRound: true })}
        </Typography>
        {plan.price !== null && (
          <Typography component="span" variant="body2" color="text.secondary">
            {t("marketing.pricing.perMonth")}
          </Typography>
        )}
      </Stack>
      <Typography variant="body2" color="text.secondary">
        {plan.description}
      </Typography>
      <IconList
        icon={<CheckCircleOutlineRoundedIcon fontSize="small" />}
        tone="success"
        ariaLabel={t("marketing.pricing.includes", { plan: plan.name })}
        items={plan.features.map((feature, index) => ({ id: String(index), label: feature }))}
        testId={`${testId}-features`}
      />
      <Button
        variant={recommended ? "contained" : "outlined"}
        fullWidth
        onClick={onAction}
        {...linkProps(actionLink)}
        data-testid={`${testId}-action`}
        sx={{ mt: "auto" }}
      >
        {actionLabel}
      </Button>
    </Paper>
  );
}

export default PricingCard;
