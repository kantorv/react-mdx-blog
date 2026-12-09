import { useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import { Link as RouterLink, useNavigate, useParams } from 'react-router';
import { useTranslation } from 'react-i18next';
import { EmployeeForm } from '../../../blocks/people';
import { useSnackbar } from '../../../design-system/components/feedback';
import { LoadingLine, MissState } from '../../../design-system/components/states';
import { draftOf, EMPTY_EMPLOYEE_DRAFT, type Employee, type EmployeeDraft } from '../../../lib/employees';
import { usePageTitle } from '../../main/pageTitle';
import { useUnsavedWorkGuard } from '../../main/unsavedWork';
import ScreenHeader from '../../shared/ScreenHeader';
import { createEmployee, getEmployee, updateEmployee } from './employeesClient';

const sameDraft = (a: EmployeeDraft, b: EmployeeDraft) => JSON.stringify(a) === JSON.stringify(b);

/**
 * **Adding or changing an employee** — the CRUD template's form, in the
 * shell: `/templates/employees/new` starts empty, `…/:employeeId/edit`
 * from the record (read first; a miss for an id that names none). The form
 * is the `people` block's `EmployeeForm`; while it differs from where it
 * started it guards the reader's work. Saved, it says so and opens the
 * record's page.
 */
const EmployeeEditMain = () => {
    const { t } = useTranslation();
    const { show } = useSnackbar();
    const navigate = useNavigate();
    const { employeeId } = useParams();
    const adding = employeeId === undefined;

    /** The record being changed: `undefined` while it is read, `null` for none. Adding, there is none to read. */
    const [employee, setEmployee] = useState<Employee | null | undefined>(adding ? null : undefined);
    const [start, setStart] = useState<EmployeeDraft>(EMPTY_EMPLOYEE_DRAFT);
    const [draft, setDraft] = useState<EmployeeDraft>(EMPTY_EMPLOYEE_DRAFT);
    const [busy, setBusy] = useState(false);
    usePageTitle(adding ? undefined : employee?.name);
    useUnsavedWorkGuard(!busy && !sameDraft(draft, start));

    useEffect(() => {
        if (employeeId === undefined) return;
        let current = true;
        void getEmployee(employeeId).then((found) => {
            if (!current) return;
            setEmployee(found);
            if (found !== null) {
                setStart(draftOf(found));
                setDraft(draftOf(found));
            }
        });
        return () => {
            current = false;
        };
    }, [employeeId]);

    if (!adding && employee === undefined) return <LoadingLine testId="employee-form-loading">{t('templates.employees.loadingOne')}</LoadingLine>;
    if (!adding && employee === null) {
        return (
            <MissState backLabel={t('templates.employees.back')} backLink={{ component: RouterLink, to: '/templates/employees' }} testId="employee-form-missing">
                {t('templates.employees.notFound')}
            </MissState>
        );
    }

    const save = async (fields: Omit<Employee, 'id'>) => {
        setBusy(true);
        const saved = adding ? await createEmployee(fields) : await updateEmployee(employeeId, fields);
        if (saved === null) return;
        show({ message: t(adding ? 'templates.employees.created' : 'templates.employees.updated', { name: saved.name }), severity: 'success' });
        void navigate(`/templates/employees/${saved.id}`);
    };

    return (
        <Box data-testid="employee-edit-screen">
            <ScreenHeader title={t(adding ? 'pages.newEmployee' : 'pages.editEmployee')} subtitle={adding ? undefined : <span dir="auto">{employee?.name}</span>} />
            <Box sx={{ mt: 3 }}>
                <EmployeeForm
                    value={draft}
                    onChange={setDraft}
                    onSubmit={(fields) => void save(fields)}
                    submitLabel={t(adding ? 'templates.employees.create' : 'templates.employees.save')}
                    cancelLink={{ component: RouterLink, to: adding ? '/templates/employees' : `/templates/employees/${employeeId}` }}
                    busy={busy}
                    testId="employee-form"
                />
            </Box>
        </Box>
    );
};

export default EmployeeEditMain;
