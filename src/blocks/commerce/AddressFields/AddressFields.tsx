import Box from "@mui/material/Box";
import { useTranslation } from "react-i18next";

import { TextInputField } from "../../../design-system/components/forms";
import { missingAddressFields, REQUIRED_ADDRESS_FIELDS, type Address } from "../../../lib/checkout";

export type AddressFieldsProps = {
  value: Address;
  onChange: (address: Address) => void;
  /** Mark each required field left empty, and say so under it — after the host's first try to go on. */
  showErrors?: boolean;
  disabled?: boolean;
  /** The group; each input is `<testId>-<field>` (`-firstName`, `-line1`, …). */
  testId: string;
};

/** The fields in the form's order: each one's autofill token and whether it takes the whole row. */
const FIELDS: readonly { field: keyof Address; autoComplete: string; wide?: boolean }[] = [
  { field: "firstName", autoComplete: "given-name" },
  { field: "lastName", autoComplete: "family-name" },
  { field: "line1", autoComplete: "address-line1", wide: true },
  { field: "line2", autoComplete: "address-line2", wide: true },
  { field: "city", autoComplete: "address-level2" },
  { field: "region", autoComplete: "address-level1" },
  { field: "postalCode", autoComplete: "postal-code" },
  { field: "country", autoComplete: "country-name" },
];

/**
 * **A postal address** — first and last name, two lines of street, city,
 * region, postal code and country, two to a row from `sm` (the street lines
 * one each), every field with the browser's autofill token. The reader's own
 * words, in any script (`dir="auto"`). With `showErrors`, each required field
 * left empty is marked and says so (`lib/checkout.ts`).
 */
function AddressFields({ value, onChange, showErrors = false, disabled = false, testId }: AddressFieldsProps) {
  const { t } = useTranslation();
  const missing = showErrors ? missingAddressFields(value) : [];
  return (
    <Box data-testid={testId} sx={{ display: "grid", gap: 2, gridTemplateColumns: { xs: "minmax(0, 1fr)", sm: "repeat(2, minmax(0, 1fr))" } }}>
      {FIELDS.map(({ field, autoComplete, wide }) => {
        const wrong = missing.includes(field);
        return (
          <Box key={field} sx={wide ? { gridColumn: "1 / -1" } : undefined}>
            <TextInputField
              label={t(`commerce.address.${field}`)}
              value={value[field]}
              onChange={(text) => onChange({ ...value, [field]: text })}
              autoComplete={autoComplete}
              dir="auto"
              required={(REQUIRED_ADDRESS_FIELDS as readonly string[]).includes(field)}
              error={wrong}
              helperText={wrong ? t("commerce.address.required") : undefined}
              disabled={disabled}
              testId={`${testId}-${field}`}
            />
          </Box>
        );
      })}
    </Box>
  );
}

export default AddressFields;
