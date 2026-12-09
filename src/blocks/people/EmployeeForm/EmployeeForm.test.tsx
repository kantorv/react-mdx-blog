import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import i18n from "../../../i18n";
import { expectNoAxeViolations } from "../../../test/axe";
import { EMPTY_EMPLOYEE_DRAFT, type Employee, type EmployeeDraft } from "../../../lib/employees";
import EmployeeForm from "./EmployeeForm";
import { DEMO_DRAFT } from "./fixtures";

const Live = ({ initial, onSubmit = () => {}, busy = false }: { initial: EmployeeDraft; onSubmit?: (fields: Omit<Employee, "id">) => void; busy?: boolean }) => {
  const [draft, setDraft] = useState(initial);
  return <EmployeeForm value={draft} onChange={setDraft} onSubmit={onSubmit} submitLabel="Add" cancelLink={{ href: "/list" }} busy={busy} testId="form" />;
};

const name = () => screen.getByRole("textbox", { name: /^Name/ });
const age = () => screen.getByRole("spinbutton", { name: /^Age/ });
const joinDate = () => screen.getByLabelText(/^Join date/);

describe("EmployeeForm", () => {
  it("asks for a name in any script, an age within its bounds, a date, a department and full-time", () => {
    render(<Live initial={EMPTY_EMPLOYEE_DRAFT} />);
    expect(name()).toHaveAttribute("dir", "auto");
    expect(age()).toHaveAttribute("min", "18");
    expect(age()).toHaveAttribute("max", "100");
    expect(joinDate()).toHaveAttribute("type", "date");
    expect(screen.getByRole("combobox", { name: /^Department/ })).toHaveTextContent("Development");
    expect(screen.getByRole("checkbox", { name: "Full-time" })).toBeChecked();
    expect(screen.getByRole("link", { name: "Cancel" })).toHaveAttribute("href", "/list");
  });

  it("lets the record go once the draft is valid — trimmed, the age a number", async () => {
    const onSubmit = vi.fn();
    const user = userEvent.setup();
    render(<Live initial={EMPTY_EMPLOYEE_DRAFT} onSubmit={onSubmit} />);
    await user.type(name(), " Sam Okafor ");
    await user.type(age(), "41");
    await user.type(joinDate(), "2023-06-01");
    await user.click(screen.getByRole("combobox", { name: /^Department/ }));
    await user.click(await screen.findByRole("option", { name: "Marketing" }));
    await user.click(screen.getByRole("checkbox", { name: "Full-time" }));
    await user.click(screen.getByRole("button", { name: "Add" }));
    expect(onSubmit).toHaveBeenCalledWith({ name: "Sam Okafor", age: 41, joinDate: "2023-06-01", role: "market", fullTime: false });
  });

  it("says why each field is wrong, focuses the first, and judges them as they are typed", async () => {
    const onSubmit = vi.fn();
    const user = userEvent.setup();
    render(<Live initial={EMPTY_EMPLOYEE_DRAFT} onSubmit={onSubmit} />);
    await user.click(screen.getByRole("button", { name: "Add" }));
    expect(onSubmit).not.toHaveBeenCalled();
    expect(name()).toHaveAccessibleDescription("Enter a name.");
    expect(age()).toHaveAccessibleDescription("Enter a whole age from 18 to 100.");
    expect(joinDate()).toHaveAccessibleDescription("Enter the date they joined.");
    await waitFor(() => expect(name()).toHaveFocus());
    await user.type(name(), "Dana");
    expect(name()).toHaveAttribute("aria-invalid", "false");
    await expectNoAxeViolations(screen.getByTestId("form"));
  });

  it("turns everything off while the host saves", () => {
    render(<Live initial={DEMO_DRAFT} busy />);
    expect(name()).toBeDisabled();
    expect(screen.getByTestId("form-submit")).toBeDisabled();
  });

  it("words itself in Hebrew under Hebrew, the name as written", async () => {
    await i18n.changeLanguage("he");
    render(<Live initial={DEMO_DRAFT} />);
    expect(screen.getByRole("textbox", { name: /^שם/ })).toHaveValue("דנה לוי");
    expect(screen.getByRole("combobox", { name: /^מחלקה/ })).toHaveTextContent("כספים");
  });
});
