import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import { useTranslation } from "react-i18next";

import { InlineAlert } from "../../../design-system/components/feedback";
import { CheckboxField, RadioGroupField, TextInputField } from "../../../design-system/components/forms";
import { KeyValueList } from "../../../design-system/components/lists";
import { cardErrors, groupCardNumber, type CardDetails, type PaymentMethod } from "../../../lib/checkout";

export type PaymentFieldsProps = {
  method: PaymentMethod;
  onMethodChange: (method: PaymentMethod) => void;
  card: CardDetails;
  onCardChange: (card: CardDetails) => void;
  /** "Remember this card for next time". */
  remember: boolean;
  onRememberChange: (remember: boolean) => void;
  /** The account a bank transfer goes to — the host's words and numbers, shown left to right. */
  bankDetails: readonly { id: string; label: string; value: string }[];
  /** Mark each card field plainly wrong, and say why under it — after the host's first try to go on. */
  showErrors?: boolean;
  disabled?: boolean;
  /** The group; the method is `-method`, each card input `-<field>` (`-number`, `-name`, `-expiry`, `-cvv`), the box `-remember`, the bank's list `-bank`. */
  testId: string;
};

/**
 * **How the reader pays** — by card or by bank transfer, two cards to choose
 * from. A card: its number (grouped by four as it is typed), the name on it,
 * the expiry as `MM/YY` and the code on its back, each with the browser's
 * `cc-*` autofill token and left to right in any language; "remember this
 * card". A transfer: the account to send it to. With `showErrors`, each card
 * field that is plainly wrong says why (`lib/checkout.ts`).
 */
function PaymentFields({
  method,
  onMethodChange,
  card,
  onCardChange,
  remember,
  onRememberChange,
  bankDetails,
  showErrors = false,
  disabled = false,
  testId,
}: PaymentFieldsProps) {
  const { t } = useTranslation();
  const wrong = showErrors ? cardErrors(card) : [];
  const field = (name: keyof CardDetails) => ({
    error: wrong.includes(name),
    helperText: wrong.includes(name) ? t(`commerce.payment.errors.${name}`) : undefined,
    disabled,
    required: true,
    testId: `${testId}-${name}`,
  });
  return (
    <Stack spacing={3} data-testid={testId}>
      <RadioGroupField<PaymentMethod>
        label={t("commerce.payment.method")}
        options={[
          { value: "card", label: t("commerce.payment.card") },
          { value: "bank", label: t("commerce.payment.bank") },
        ]}
        value={method}
        onChange={onMethodChange}
        look="cards"
        row
        disabled={disabled}
        testId={`${testId}-method`}
      />
      {method === "card" ? (
        <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: "repeat(2, minmax(0, 1fr))" }}>
          <Box sx={{ gridColumn: "1 / -1" }}>
            <TextInputField
              label={t("commerce.payment.number")}
              value={card.number}
              onChange={(text) => onCardChange({ ...card, number: groupCardNumber(text) })}
              autoComplete="cc-number"
              placeholder="0000 0000 0000 0000"
              dir="ltr"
              {...field("number")}
            />
          </Box>
          <Box sx={{ gridColumn: "1 / -1" }}>
            <TextInputField
              label={t("commerce.payment.name")}
              value={card.name}
              onChange={(text) => onCardChange({ ...card, name: text })}
              autoComplete="cc-name"
              dir="auto"
              {...field("name")}
            />
          </Box>
          <TextInputField
            label={t("commerce.payment.expiry")}
            value={card.expiry}
            onChange={(text) => onCardChange({ ...card, expiry: text })}
            autoComplete="cc-exp"
            placeholder={t("commerce.payment.expiryPlaceholder")}
            dir="ltr"
            {...field("expiry")}
          />
          <TextInputField
            label={t("commerce.payment.cvv")}
            value={card.cvv}
            onChange={(text) => onCardChange({ ...card, cvv: text.replace(/\D/g, "").slice(0, 4) })}
            autoComplete="cc-csc"
            dir="ltr"
            {...field("cvv")}
          />
          <Box sx={{ gridColumn: "1 / -1" }}>
            <CheckboxField label={t("commerce.payment.remember")} checked={remember} onChange={onRememberChange} disabled={disabled} testId={`${testId}-remember`} />
          </Box>
        </Box>
      ) : (
        <Stack spacing={2}>
          <InlineAlert severity="info" variant="outlined" testId={`${testId}-bank-note`}>
            {t("commerce.payment.bankIntro")}
          </InlineAlert>
          <KeyValueList
            ariaLabel={t("commerce.payment.bankDetails")}
            rows={bankDetails.map((row) => ({ ...row, dir: "ltr" as const }))}
            testId={`${testId}-bank`}
          />
        </Stack>
      )}
    </Stack>
  );
}

export default PaymentFields;
