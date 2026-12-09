/**
 * **An employee, and what the form checks before saving one** — the CRUD
 * template's record (`views/templates/employees/`, `blocks/people/`). Pure,
 * so the form, the screens and their tests agree. A real app takes the type
 * from its server's schema instead.
 */

export const EMPLOYEE_ROLES = ["development", "finance", "market"] as const;
export type EmployeeRole = (typeof EMPLOYEE_ROLES)[number];

export type Employee = {
  id: string;
  name: string;
  age: number;
  /** `YYYY-MM-DD`. */
  joinDate: string;
  role: EmployeeRole;
  fullTime: boolean;
};

/** What the form holds while it is edited: the age as typed. */
export type EmployeeDraft = Omit<Employee, "id" | "age"> & { age: string };

export const EMPLOYEE_AGE = { min: 18, max: 100 } as const;

export const EMPTY_EMPLOYEE_DRAFT: EmployeeDraft = { name: "", age: "", joinDate: "", role: "development", fullTime: true };

/** An employee as the form edits it. */
export const draftOf = (employee: Employee): EmployeeDraft => ({
  name: employee.name,
  age: String(employee.age),
  joinDate: employee.joinDate,
  role: employee.role,
  fullTime: employee.fullTime,
});

const isDate = (value: string): boolean => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
};

/** Which fields are wrong: a name, a whole age from 18 to 100, a real date. */
export const employeeErrors = (draft: EmployeeDraft): ("name" | "age" | "joinDate")[] => {
  const wrong: ("name" | "age" | "joinDate")[] = [];
  if (draft.name.trim() === "") wrong.push("name");
  const age = Number(draft.age);
  if (draft.age.trim() === "" || !Number.isInteger(age) || age < EMPLOYEE_AGE.min || age > EMPLOYEE_AGE.max) wrong.push("age");
  if (!isDate(draft.joinDate)) wrong.push("joinDate");
  return wrong;
};

/** The record a valid draft makes, without its id. */
export const employeeFields = (draft: EmployeeDraft): Omit<Employee, "id"> => ({
  name: draft.name.trim(),
  age: Number(draft.age),
  joinDate: draft.joinDate,
  role: draft.role,
  fullTime: draft.fullTime,
});
