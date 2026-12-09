import { describe, expect, it } from "vitest";

import { draftOf, EMPTY_EMPLOYEE_DRAFT, employeeErrors, employeeFields, type EmployeeDraft } from "./employees";

const GOOD: EmployeeDraft = { name: " Dana Levi ", age: "34", joinDate: "2024-02-29", role: "finance", fullTime: false };

describe("employeeErrors", () => {
  it("passes a whole draft", () => {
    expect(employeeErrors(GOOD)).toEqual([]);
  });

  it("names every field wrong in an empty draft", () => {
    expect(employeeErrors(EMPTY_EMPLOYEE_DRAFT)).toEqual(["name", "age", "joinDate"]);
  });

  it.each(["17", "101", "34.5", "abc", " "])("refuses the age %j", (age) => {
    expect(employeeErrors({ ...GOOD, age })).toEqual(["age"]);
  });

  it.each(["2023-02-29", "2024-13-01", "24-01-01", "yesterday"])("refuses the date %j", (joinDate) => {
    expect(employeeErrors({ ...GOOD, joinDate })).toEqual(["joinDate"]);
  });
});

describe("a draft and its record", () => {
  it("makes the record from a draft, trimmed, and the draft from a record", () => {
    const fields = employeeFields(GOOD);
    expect(fields).toEqual({ name: "Dana Levi", age: 34, joinDate: "2024-02-29", role: "finance", fullTime: false });
    expect(draftOf({ id: "e1", ...fields })).toEqual({ ...GOOD, name: "Dana Levi" });
  });
});
