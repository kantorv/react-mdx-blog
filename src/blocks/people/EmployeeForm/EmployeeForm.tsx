import { useRef, useState, type FormEvent } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import { useTranslation } from "react-i18next";

import { CheckboxField, SelectField, TextInputField } from "../../../design-system/components/forms";
import { linkProps, type LinkTarget } from "../../../design-system/components/link";
import {
  EMPLOYEE_AGE,
  EMPLOYEE_ROLES,
  employeeErrors,
  employeeFields,
  type Employee,
  type EmployeeDraft,
  type EmployeeRole,
} from "../../../lib/employees";

export type EmployeeFormProps = {
  /** What the form holds — the host keeps it, so it knows when there is unsaved work. */
  value: EmployeeDraft;
  onChange: (draft: EmployeeDraft) => void;
  /** The record the draft makes, once it is valid; the host saves it. */
  onSubmit: (fields: Omit<Employee, "id">) => void;
  /** The button's words: "Add" for a new one, "Save" for a change. */
  submitLabel: string;
  /** Where Cancel goes — a link (the list, the record's page); or `onCancel`. */
  cancelLink?: LinkTarget;
  onCancel?: () => void;
  /** The host is saving: every control off, the button's spinner. */
  busy?: boolean;
  /** The form; the inputs are `-name`, `-age`, `-joinDate`, `-role`, `-fullTime`, the buttons `-submit` and `-cancel`. */
  testId: string;
};

/**
 * **An employee's form** — name (in any script), age, the date they joined,
 * their department and whether full-time; then Cancel and the button. The
 * host holds the draft (`value` / `onChange`), so the same form adds one and
 * changes one. On the press it checks the draft (`lib/employees.ts`): each
 * wrong field says why and the first takes the focus, and from then on they
 * are judged as they are typed.
 */
function EmployeeForm({ value, onChange, onSubmit, submitLabel, cancelLink, onCancel, busy = false, testId }: EmployeeFormProps) {
  const { t } = useTranslation();
  const formRef = useRef<HTMLFormElement>(null);
  const [tried, setTried] = useState(false);
  const wrong = tried ? employeeErrors(value) : [];
  const set = (patch: Partial<EmployeeDraft>) => onChange({ ...value, ...patch });

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (busy) return;
    setTried(true);
    if (employeeErrors(value).length > 0) {
      // After the render that marks them: the first field marked wrong takes the focus.
      setTimeout(() => formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus(), 0);
      return;
    }
    onSubmit(employeeFields(value));
  };

  return (
    <Box component="form" ref={formRef} noValidate onSubmit={submit} data-testid={testId} sx={{ display: "grid", gap: 2.5, maxWidth: 560 }}>
      <TextInputField
        label={t("people.form.name")}
        value={value.name}
        onChange={(name) => set({ name })}
        autoComplete="name"
        dir="auto"
        required
        error={wrong.includes("name")}
        helperText={wrong.includes("name") ? t("people.form.errors.name") : undefined}
        disabled={busy}
        testId={`${testId}-name`}
      />
      <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: { xs: "minmax(0, 1fr)", sm: "repeat(2, minmax(0, 1fr))" } }}>
        <TextInputField
          label={t("people.form.age")}
          value={value.age}
          onChange={(age) => set({ age })}
          type="number"
          numberBounds={{ min: EMPLOYEE_AGE.min, max: EMPLOYEE_AGE.max, step: 1 }}
          required
          error={wrong.includes("age")}
          helperText={wrong.includes("age") ? t("people.form.errors.age", EMPLOYEE_AGE) : undefined}
          disabled={busy}
          testId={`${testId}-age`}
        />
        <TextInputField
          label={t("people.form.joinDate")}
          value={value.joinDate}
          onChange={(joinDate) => set({ joinDate })}
          type="date"
          required
          error={wrong.includes("joinDate")}
          helperText={wrong.includes("joinDate") ? t("people.form.errors.joinDate") : undefined}
          disabled={busy}
          testId={`${testId}-joinDate`}
        />
      </Box>
      <SelectField
        label={t("people.form.role")}
        value={value.role}
        onChange={(role) => set({ role: role as EmployeeRole })}
        options={EMPLOYEE_ROLES.map((role) => ({ value: role, label: t(`people.roles.${role}`) }))}
        disabled={busy}
        fullWidth
        testId={`${testId}-role`}
      />
      <CheckboxField label={t("people.form.fullTime")} checked={value.fullTime} onChange={(fullTime) => set({ fullTime })} disabled={busy} testId={`${testId}-fullTime`} />
      <Stack direction="row" spacing={1.5} sx={{ justifyContent: "flex-end" }}>
        <Button onClick={onCancel} {...linkProps(cancelLink)} disabled={busy} data-testid={`${testId}-cancel`}>
          {t("people.form.cancel")}
        </Button>
        <Button type="submit" variant="contained" loading={busy} data-testid={`${testId}-submit`}>
          {submitLabel}
        </Button>
      </Stack>
    </Box>
  );
}

export default EmployeeForm;
