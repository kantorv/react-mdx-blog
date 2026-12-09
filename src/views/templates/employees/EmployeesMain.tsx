import { useCallback, useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded';
import EditRoundedIcon from '@mui/icons-material/EditRounded';
import RefreshRoundedIcon from '@mui/icons-material/RefreshRounded';
import { Link as RouterLink } from 'react-router';
import { useTranslation } from 'react-i18next';
import { ConfirmDialog } from '../../../design-system/components/dialogs';
import { useSnackbar } from '../../../design-system/components/feedback';
import { SearchField } from '../../../design-system/components/forms';
import { LoadingLine } from '../../../design-system/components/states';
import { IconAction } from '../../../design-system/components/toolbars';
import { LocalDataTable, type DataTableColumn } from '../../../design-system/patterns/tables';
import type { Employee } from '../../../lib/employees';
import ScreenHeader from '../../shared/ScreenHeader';
import { formatDay } from './employeeFormat';
import { deleteEmployee, listEmployees } from './employeesClient';

type Column = 'name' | 'age' | 'joinDate' | 'role' | 'fullTime';

/**
 * **Employees** — the CRUD template's list, in the shell: search by name,
 * refresh, add one; a sortable table whose names open each record's page,
 * each row with Edit and Delete (asked first, `ConfirmDialog`). Read through
 * the pretend client (`employeesClient.ts`) with its loading state; every
 * outcome in a snackbar.
 */
const EmployeesMain = () => {
    const { t, i18n } = useTranslation();
    const { show } = useSnackbar();
    const [employees, setEmployees] = useState<Employee[] | null>(null);
    const [query, setQuery] = useState('');
    const [deleting, setDeleting] = useState<Employee | null>(null);
    const [busy, setBusy] = useState(false);
    const [loads, setLoads] = useState(0);
    const reload = useCallback(() => {
        setEmployees(null);
        setLoads((count) => count + 1);
    }, []);

    useEffect(() => {
        let current = true;
        void listEmployees().then((list) => {
            if (current) setEmployees(list);
        });
        return () => {
            current = false;
        };
    }, [loads]);

    const confirmDelete = async () => {
        if (deleting === null) return;
        setBusy(true);
        await deleteEmployee(deleting.id);
        setBusy(false);
        show({ message: t('templates.employees.deleted', { name: deleting.name }), severity: 'success' });
        setDeleting(null);
        reload();
    };

    const needle = query.trim().toLocaleLowerCase(i18n.language);
    const shown = employees?.filter((employee) => employee.name.toLocaleLowerCase(i18n.language).includes(needle)) ?? [];

    const columns: readonly DataTableColumn<Employee, Column>[] = [
        {
            id: 'name',
            header: t('templates.employees.columns.name'),
            rowHeader: true,
            sortable: true,
            dir: 'auto',
            render: (row) => (
                <Link component={RouterLink} to={`/templates/employees/${row.id}`}>
                    {row.name}
                </Link>
            ),
            sortValue: (row) => row.name,
        },
        { id: 'age', header: t('templates.employees.columns.age'), align: 'end', sortable: true, render: (row) => row.age, sortValue: (row) => row.age },
        {
            id: 'joinDate',
            header: t('templates.employees.columns.joinDate'),
            sortable: true,
            firstDirection: 'desc',
            render: (row) => formatDay(row.joinDate, i18n.language),
            sortValue: (row) => row.joinDate,
        },
        { id: 'role', header: t('templates.employees.columns.role'), sortable: true, render: (row) => t(`people.roles.${row.role}`), sortValue: (row) => t(`people.roles.${row.role}`) },
        {
            id: 'fullTime',
            header: t('templates.employees.columns.fullTime'),
            sortable: true,
            render: (row) => t(row.fullTime ? 'templates.employees.yes' : 'templates.employees.no'),
            sortValue: (row) => (row.fullTime ? 0 : 1),
        },
    ];

    return (
        <Box data-testid="employees">
            <ScreenHeader
                title={t('pages.employees')}
                subtitle={t('templates.employees.intro')}
                actions={
                    <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                        <IconAction label={t('templates.employees.refresh')} onClick={reload} testId="employees-refresh">
                            <RefreshRoundedIcon fontSize="small" />
                        </IconAction>
                        <Button component={RouterLink} to="/templates/employees/new" variant="contained" startIcon={<AddRoundedIcon />} data-testid="employees-new">
                            {t('templates.employees.new')}
                        </Button>
                    </Stack>
                }
            />
            <Box sx={{ maxWidth: 360, my: 2 }}>
                <SearchField label={t('templates.employees.search')} value={query} onChange={setQuery} clearLabel={t('templates.employees.clear')} fullWidth testId="employees-search" />
            </Box>
            {employees === null ? (
                <LoadingLine testId="employees-loading">{t('templates.employees.loading')}</LoadingLine>
            ) : (
                <LocalDataTable<Employee, Column>
                    columns={columns}
                    rows={shown}
                    rowId={(row) => row.id}
                    defaultSort={{ column: 'name', direction: 'asc' }}
                    ariaLabel={t('pages.employees')}
                    hint={t('templates.employees.hint')}
                    emptyLabel={needle === '' ? t('templates.employees.empty') : t('templates.employees.noMatch', { query: query.trim() })}
                    actionsLabel={t('templates.employees.actions')}
                    rowActions={(row) => (
                        <>
                            <IconAction
                                label={t('templates.employees.edit', { name: row.name })}
                                link={{ component: RouterLink, to: `/templates/employees/${row.id}/edit` }}
                                testId={`employees-edit-${row.id}`}
                            >
                                <EditRoundedIcon fontSize="small" />
                            </IconAction>
                            <IconAction
                                label={t('templates.employees.delete', { name: row.name })}
                                color="error"
                                onClick={() => setDeleting(row)}
                                testId={`employees-delete-${row.id}`}
                            >
                                <DeleteOutlineRoundedIcon fontSize="small" />
                            </IconAction>
                        </>
                    )}
                    fitContent
                    testId="employees-table"
                />
            )}
            <ConfirmDialog
                open={deleting !== null}
                onClose={() => setDeleting(null)}
                onConfirm={() => void confirmDelete()}
                title={t('templates.employees.deleteTitle', { name: deleting?.name ?? '' })}
                message={t('templates.employees.deleteMessage')}
                confirmLabel={t('templates.employees.deleteConfirm')}
                cancelLabel={t('templates.employees.cancel')}
                tone="destructive"
                busy={busy}
                testId="employees-delete-dialog"
            />
        </Box>
    );
};

export default EmployeesMain;
