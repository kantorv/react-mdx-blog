import type { Employee } from '../../../lib/employees';

/*
  **A pretend client** for the CRUD template: the shape a real one has
  (`src/api/`, `screens.md` §5) — async functions per action, each answering
  after a moment — over a list kept in memory for the visit. Replace the
  bodies with calls to the app's server; the screens need no change.
*/

/** How long each call takes, so the loading and busy states show. */
export const EMPLOYEES_DELAY_MS = 250;

/** The list a visit starts with. Names are data: shown as written, in any script. */
const SEED: readonly Employee[] = [
    { id: 'e1', name: 'Noa Peretz', age: 34, joinDate: '2021-03-15', role: 'development', fullTime: true },
    { id: 'e2', name: 'Sam Okafor', age: 41, joinDate: '2019-09-02', role: 'finance', fullTime: true },
    { id: 'e3', name: 'Lena Brandt', age: 29, joinDate: '2023-01-09', role: 'market', fullTime: false },
    { id: 'e4', name: 'דנה לוי', age: 37, joinDate: '2020-06-21', role: 'development', fullTime: true },
    { id: 'e5', name: 'Ravi Menon', age: 52, joinDate: '2015-11-30', role: 'finance', fullTime: true },
    { id: 'e6', name: 'Chloé Martin', age: 26, joinDate: '2024-04-01', role: 'market', fullTime: true },
    { id: 'e7', name: 'יוסי כהן', age: 45, joinDate: '2018-02-12', role: 'development', fullTime: false },
];

let employees: Employee[] = [...SEED];
let nextId = 100;

/** Answer after the delay, with a copy — as a server would, the caller never holds the list itself. */
const answer = <T>(value: T): Promise<T> => new Promise((resolve) => setTimeout(() => resolve(structuredClone(value)), EMPLOYEES_DELAY_MS));

export const listEmployees = (): Promise<Employee[]> => answer(employees);

/** The employee, or `null` for an id that names none. */
export const getEmployee = (id: string): Promise<Employee | null> => answer(employees.find((employee) => employee.id === id) ?? null);

export const createEmployee = (fields: Omit<Employee, 'id'>): Promise<Employee> => {
    const created = { id: `e${nextId++}`, ...fields };
    employees = [...employees, created];
    return answer(created);
};

/** The employee as saved, or `null` when it is gone. */
export const updateEmployee = (id: string, fields: Omit<Employee, 'id'>): Promise<Employee | null> => {
    const index = employees.findIndex((employee) => employee.id === id);
    if (index === -1) return answer(null);
    const updated = { id, ...fields };
    employees = employees.map((employee) => (employee.id === id ? updated : employee));
    return answer(updated);
};

export const deleteEmployee = (id: string): Promise<void> => {
    employees = employees.filter((employee) => employee.id !== id);
    return answer(undefined);
};

/** Back to the list a visit starts with — for the tests, which share this module. */
export const resetEmployees = (): void => {
    employees = [...SEED];
    nextId = 100;
};
