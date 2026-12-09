import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import InsightsRoundedIcon from '@mui/icons-material/InsightsRounded';
import { useTranslation } from 'react-i18next';
import { StatTile } from '../../design-system/components/cards';
import { SeriesChart, ShareBars, StackedChart } from '../../design-system/components/charts';
import { StateBadge, useSnackbar } from '../../design-system/components/feedback';
import { Panel } from '../../design-system/components/surfaces';
import { LocalDataTable, type DataTableColumn } from '../../design-system/patterns/tables';
import ScreenHeader from '../shared/ScreenHeader';
import { DASHBOARD_COUNTRIES, DASHBOARD_MONTHLY, DASHBOARD_PAGES, DASHBOARD_SESSIONS, DASHBOARD_STATS } from './dashboardData';

type Page = (typeof DASHBOARD_PAGES)[number];
type PageColumn = 'page' | 'status' | 'users' | 'events' | 'viewsPerUser' | 'time';

/** Seconds as `m:ss` — a token, the same in every language. */
const minutesOf = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;

/**
 * **A dashboard** — a template, in the shell (a dashboard is the app's own
 * page, sidebar and all): three figures with their change and their 30 days,
 * a card that leads further, sessions per day, page views and downloads per
 * month, the site's pages as a sortable table, and users by country. Built
 * from the design system alone (`StatTile`, the charts, `LocalDataTable`);
 * every number goes through `Intl` in the reader's language, and the
 * countries are named by `Intl.DisplayNames`. The figures are made up
 * (`dashboardData.ts`): a real dashboard reads its client.
 */
const DashboardMain = () => {
    const { t, i18n } = useTranslation();
    const { show } = useSnackbar();
    const language = i18n.language;
    const compact = new Intl.NumberFormat(language, { notation: 'compact', maximumFractionDigits: 1 });
    const whole = new Intl.NumberFormat(language);
    const decimal = new Intl.NumberFormat(language, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    const directions = {
        rise: t('templates.dashboard.directions.rise'),
        fall: t('templates.dashboard.directions.fall'),
        flat: t('templates.dashboard.directions.flat'),
    };

    // The last 12 months' short names, the oldest first, as the reader's language writes them.
    const monthName = new Intl.DateTimeFormat(language, { month: 'short' });
    const now = new Date();
    const months = Array.from({ length: 12 }, (_, index) => monthName.format(new Date(now.getFullYear(), now.getMonth() - 11 + index, 1)));

    const countryName = new Intl.DisplayNames([language], { type: 'region' });
    const countryTotal = DASHBOARD_COUNTRIES.reduce((sum, country) => sum + country.users, 0);

    const columns: readonly DataTableColumn<Page, PageColumn>[] = [
        { id: 'page', header: t('templates.dashboard.pages.page'), dir: 'ltr', rowHeader: true, sortable: true, render: (row) => row.path, sortValue: (row) => row.path },
        {
            id: 'status',
            header: t('templates.dashboard.pages.status'),
            sortable: true,
            render: (row) => (
                <StateBadge
                    state={row.online ? 'done' : 'idle'}
                    label={t(row.online ? 'templates.dashboard.pages.online' : 'templates.dashboard.pages.offline')}
                    testId={`dashboard-page-status-${row.path}`}
                />
            ),
            sortValue: (row) => (row.online ? 0 : 1),
        },
        { id: 'users', header: t('templates.dashboard.pages.users'), align: 'end', sortable: true, firstDirection: 'desc', render: (row) => whole.format(row.users), sortValue: (row) => row.users },
        { id: 'events', header: t('templates.dashboard.pages.events'), align: 'end', sortable: true, firstDirection: 'desc', render: (row) => whole.format(row.events), sortValue: (row) => row.events },
        {
            id: 'viewsPerUser',
            header: t('templates.dashboard.pages.viewsPerUser'),
            align: 'end',
            sortable: true,
            firstDirection: 'desc',
            render: (row) => decimal.format(row.viewsPerUser),
            sortValue: (row) => row.viewsPerUser,
        },
        { id: 'time', header: t('templates.dashboard.pages.time'), align: 'end', dir: 'ltr', sortable: true, firstDirection: 'desc', render: (row) => minutesOf(row.seconds), sortValue: (row) => row.seconds },
    ];

    const grid = { display: 'grid', gap: 2 } as const;

    return (
        <Box data-testid="dashboard" sx={{ maxWidth: 1400 }}>
            <ScreenHeader title={t('pages.dashboard')} subtitle={t('templates.dashboard.intro')} />

            <Box sx={{ ...grid, mt: 3, gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'repeat(2, minmax(0, 1fr))', lg: 'repeat(4, minmax(0, 1fr))' } }}>
                {DASHBOARD_STATS.map((stat) => {
                    const label = t(`templates.dashboard.stats.${stat.id}`);
                    return (
                        <StatTile
                            key={stat.id}
                            label={label}
                            value={compact.format(stat.value)}
                            change={{ percent: stat.change, label: t('templates.dashboard.against'), riseIsGood: stat.riseIsGood }}
                            trend={{ values: stat.days, label: t('templates.dashboard.perDay', { what: label }), directionLabels: directions }}
                            testId={`dashboard-stat-${stat.id}`}
                        />
                    );
                })}
                <Paper variant="outlined" data-testid="dashboard-explore" sx={{ p: 2, borderRadius: 2, display: 'flex', flexDirection: 'column', gap: 1, alignItems: 'flex-start' }}>
                    <InsightsRoundedIcon aria-hidden sx={{ color: 'primary.main' }} />
                    <Typography component="h2" variant="subtitle1" sx={{ fontWeight: 700 }}>
                        {t('templates.dashboard.explore.title')}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ flexGrow: 1 }}>
                        {t('templates.dashboard.explore.text')}
                    </Typography>
                    <Button
                        variant="contained"
                        size="small"
                        onClick={() => show({ message: t('templates.dashboard.explore.opened'), severity: 'info' })}
                        data-testid="dashboard-explore-action"
                    >
                        {t('templates.dashboard.explore.action')}
                    </Button>
                </Paper>
            </Box>

            <Box sx={{ ...grid, mt: 2, gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'repeat(2, minmax(0, 1fr))' } }}>
                <Panel title={t('templates.dashboard.sessions.title')} testId="dashboard-sessions">
                    <SeriesChart
                        values={DASHBOARD_SESSIONS}
                        label={t('templates.dashboard.sessions.label')}
                        formatValue={(value) => compact.format(value)}
                        peakLabel={t('templates.dashboard.sessions.peak')}
                        endLabel={t('templates.dashboard.sessions.end')}
                        height={180}
                        testId="dashboard-sessions-chart"
                    />
                </Panel>
                <Panel title={t('templates.dashboard.monthly.title')} testId="dashboard-monthly">
                    <StackedChart
                        axis={months}
                        series={[
                            { id: 'views', label: t('templates.dashboard.monthly.views'), values: DASHBOARD_MONTHLY.views, slot: 0 },
                            { id: 'downloads', label: t('templates.dashboard.monthly.downloads'), values: DASHBOARD_MONTHLY.downloads, slot: 1 },
                        ]}
                        variant="bars"
                        label={t('templates.dashboard.monthly.label')}
                        axisLabel={t('templates.dashboard.monthly.axis')}
                        formatValue={(value) => whole.format(value)}
                        height={180}
                        testId="dashboard-monthly-chart"
                    />
                </Panel>
            </Box>

            <Box sx={{ ...grid, mt: 2, gridTemplateColumns: { xs: 'minmax(0, 1fr)', xl: 'minmax(0, 2fr) minmax(0, 1fr)' }, alignItems: 'start' }}>
                <Panel title={t('templates.dashboard.pages.title')} testId="dashboard-pages">
                    <LocalDataTable<Page, PageColumn>
                        columns={columns}
                        rows={DASHBOARD_PAGES}
                        rowId={(row) => row.path}
                        defaultSort={{ column: 'users', direction: 'desc' }}
                        ariaLabel={t('templates.dashboard.pages.title')}
                        hint={t('templates.dashboard.pages.hint')}
                        emptyLabel={t('templates.dashboard.pages.empty')}
                        fitContent
                        testId="dashboard-pages-table"
                    />
                </Panel>
                <Panel title={t('templates.dashboard.countries.title')} testId="dashboard-countries">
                    <ShareBars
                        items={DASHBOARD_COUNTRIES.map((country, index) => ({
                            id: country.code,
                            label: countryName.of(country.code) ?? country.code,
                            value: country.users,
                            percent: Math.round((country.users / countryTotal) * 100),
                            slot: index,
                        }))}
                        label={t('templates.dashboard.countries.label')}
                        formatValue={(value) => compact.format(value)}
                        testId="dashboard-countries-bars"
                    />
                </Panel>
            </Box>
        </Box>
    );
};

export default DashboardMain;
