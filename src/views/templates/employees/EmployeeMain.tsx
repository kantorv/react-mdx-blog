import { useEffect, useState } from 'react';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded';
import EditRoundedIcon from '@mui/icons-material/EditRounded';
import { Link as RouterLink, useNavigate, useParams } from 'react-router';
import { useTranslation } from 'react-i18next';
import { ConfirmDialog } from '../../../design-system/components/dialogs';
import { useSnackbar } from '../../../design-system/components/feedback';
import { KeyValueList } from '../../../design-system/components/lists';
import { LoadingLine, MissState } from '../../../design-system/components/states';
import type { Employee } from '../../../lib/employees';
import { usePageTitle } from '../../main/pageTitle';
import ScreenHeader from '../../shared/ScreenHeader';
import { BackIcon, formatDay } from './employeeFormat';
import { deleteEmployee, getEmployee } from './employeesClient';

/**
 * **An employee's page** — the CRUD template's record, in the shell: the
 * name as the page's `h1` and in its title (`usePageTitle`), the details,
 * and Back, Edit and Delete (asked first; then back to the list). A loading
 * state while it is read, and a miss for an id that names none.
 */
const EmployeeMain = () => {
    const { t, i18n } = useTranslation();
    const { show } = useSnackbar();
    const navigate = useNavigate();
    const { employeeId = '' } = useParams();
    /** `undefined` while it is read; `null` for an id that names none. */
    const [employee, setEmployee] = useState<Employee | null | undefined>(undefined);
    const [deleting, setDeleting] = useState(false);
    const [busy, setBusy] = useState(false);
    usePageTitle(employee?.name);

    useEffect(() => {
        let current = true;
        void getEmployee(employeeId).then((found) => {
            if (current) setEmployee(found);
        });
        return () => {
            current = false;
        };
    }, [employeeId]);

    const back = (
        <Button component={RouterLink} to="/templates/employees" startIcon={<BackIcon />} data-testid="employee-back">
            {t('templates.employees.back')}
        </Button>
    );

    if (employee === undefined) return <LoadingLine testId="employee-loading">{t('templates.employees.loadingOne')}</LoadingLine>;
    if (employee === null) {
        return (
            <MissState backLabel={t('templates.employees.back')} backLink={{ component: RouterLink, to: '/templates/employees' }} testId="employee-missing">
                {t('templates.employees.notFound')}
            </MissState>
        );
    }

    const remove = async () => {
        setBusy(true);
        await deleteEmployee(employee.id);
        show({ message: t('templates.employees.deleted', { name: employee.name }), severity: 'success' });
        void navigate('/templates/employees');
    };

    return (
        <>
            <ScreenHeader
                title={employee.name}
                actions={
                    <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap' }}>
                        {back}
                        <Button
                            component={RouterLink}
                            to={`/templates/employees/${employee.id}/edit`}
                            variant="outlined"
                            startIcon={<EditRoundedIcon />}
                            data-testid="employee-edit"
                        >
                            {t('templates.employees.editButton')}
                        </Button>
                        <Button color="error" variant="outlined" startIcon={<DeleteOutlineRoundedIcon />} onClick={() => setDeleting(true)} data-testid="employee-delete">
                            {t('templates.employees.deleteButton')}
                        </Button>
                    </Stack>
                }
            />
            <Paper variant="outlined" sx={{ p: 3, mt: 2, maxWidth: 560 }}>
                <KeyValueList
                    ariaLabel={t('templates.employees.details')}
                    rows={[
                        { id: 'age', label: t('templates.employees.columns.age'), value: employee.age },
                        { id: 'joinDate', label: t('templates.employees.columns.joinDate'), value: formatDay(employee.joinDate, i18n.language) },
                        { id: 'role', label: t('templates.employees.columns.role'), value: t(`people.roles.${employee.role}`) },
                        { id: 'fullTime', label: t('templates.employees.columns.fullTime'), value: t(employee.fullTime ? 'templates.employees.yes' : 'templates.employees.no') },
                    ]}
                    testId="employee-details"
                />
            </Paper>
            <ConfirmDialog
                open={deleting}
                onClose={() => setDeleting(false)}
                onConfirm={() => void remove()}
                title={t('templates.employees.deleteTitle', { name: employee.name })}
                message={t('templates.employees.deleteMessage')}
                confirmLabel={t('templates.employees.deleteConfirm')}
                cancelLabel={t('templates.employees.cancel')}
                tone="destructive"
                busy={busy}
                testId="employee-delete-dialog"
            />
        </>
    );
};

export default EmployeeMain;
