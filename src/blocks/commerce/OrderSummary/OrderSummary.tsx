import type { ReactNode } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { useTranslation } from "react-i18next";

import { formatMoney, orderTotal, type OrderLine } from "../../../lib/checkout";

export type OrderSummaryProps = {
  /** The order's lines, in order. A line's name is data: shown as written (`dir="auto"`). */
  lines: readonly OrderLine[];
  /** The order's currency (ISO 4217: `USD`); amounts are written as the reader's language writes them. */
  currency: string;
  /** The shipping's cost — `0` is "Free"; absent, no shipping line. */
  shipping?: number;
  /** The list's test id; each amount is `<testId>-<line id>`, the shipping `-shipping`, the total `-total`. */
  testId: string;
};

/** One name and its amount: the name (and a word under it) at the start, the amount at the end. */
const Row = ({ name, detail, amount, strong = false, testId }: { name: ReactNode; detail?: string; amount: string; strong?: boolean; testId: string }) => {
  // The total sits under a rule, drawn on its two cells (no gap between them): a `dl` may hold no `hr`.
  const rule = strong ? { borderBlockStart: "1px solid", borderColor: "divider", pt: 1.5 } : {};
  return (
  <>
    <Box component="dt" sx={{ minWidth: 0, ...rule }}>
      <Typography component="span" variant="body2" sx={{ display: "block", fontWeight: strong ? 700 : 500 }}>
        {name}
      </Typography>
      {detail !== undefined && (
        <Typography component="span" variant="caption" dir="auto" sx={{ display: "block", color: "text.secondary" }}>
          {detail}
        </Typography>
      )}
    </Box>
    <Typography
      component="dd"
      variant="body2"
      data-testid={testId}
      sx={{ m: 0, paddingInlineStart: 2, textAlign: "end", whiteSpace: "nowrap", fontWeight: strong ? 700 : 500, fontVariantNumeric: "tabular-nums", ...rule }}
    >
      {amount}
    </Typography>
  </>
  );
};

/**
 * **What the order holds and what it comes to** — each line's name (and a
 * word under it) with its price at the end, or "Included"; the shipping; then the total in bold under a rule. A description list named "Your order".
 */
function OrderSummary({ lines, currency, shipping, testId }: OrderSummaryProps) {
  const { t, i18n } = useTranslation();
  const money = (amount: number) => formatMoney(amount, currency, i18n.language);
  return (
    <Box
      component="dl"
      aria-label={t("commerce.summary.label")}
      data-testid={testId}
      sx={{ m: 0, display: "grid", gridTemplateColumns: "minmax(0, 1fr) auto", columnGap: 0, rowGap: 1.5, alignItems: "baseline" }}
    >
      {lines.map((line) => (
        <Row
          key={line.id}
          name={<span dir="auto">{line.name}</span>}
          detail={line.detail}
          amount={line.price === null ? t("commerce.summary.included") : money(line.price)}
          testId={`${testId}-${line.id}`}
        />
      ))}
      {shipping !== undefined && (
        <Row
          name={t("commerce.summary.shipping")}
          amount={shipping === 0 ? t("commerce.summary.free") : money(shipping)}
          testId={`${testId}-shipping`}
        />
      )}
      <Row name={t("commerce.summary.total")} amount={money(orderTotal(lines, shipping))} strong testId={`${testId}-total`} />
    </Box>
  );
}

export default OrderSummary;
