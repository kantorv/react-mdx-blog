import { useRef, useState, type FormEvent } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import LinearProgress from '@mui/material/LinearProgress';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import CenterFocusStrongRoundedIcon from '@mui/icons-material/CenterFocusStrongRounded';
import { useTranslation } from 'react-i18next';
import { ShareBars } from '../../../design-system/components/charts';
import { CopyField, TextInputField } from '../../../design-system/components/forms';
import { Panel } from '../../../design-system/components/surfaces';
import { asAppLanguage } from '../../../i18n';
import { useTemplateRequest } from '../templateShared';
import { DotRadar, ScoreGauge } from './Illustrations';
import { BRANDS, CHECKS, RECENT_SCANS, SAMPLE_REPORT, SCAN_FIGURES, verdictOf, type Verdict } from './productPageData';
import { FigureList, ProductBar, ProductSection, SplitHero } from './ProductPageParts';

const VERDICT_COLOUR: Record<Verdict, 'success' | 'warning' | 'error'> = { safe: 'success', low: 'warning', dangerous: 'error' };

/** A repository address the scanner takes: `github.com/<owner>/<name>`, with or without `https://`. */
const isRepoAddress = (value: string) => /^(https?:\/\/)?(www\.)?github\.com\/[\w.-]+\/[\w.-]+\/?$/i.test(value.trim());
const repoOf = (value: string) => value.trim().replace(/^(https?:\/\/)?(www\.)?github\.com\//i, '').replace(/\/$/, '');

/** A verdict as a small outlined chip in its colour. */
const VerdictChip = ({ verdict }: { verdict: Verdict }) => {
    const { t } = useTranslation();
    return (
        <Chip
            size="small"
            variant="outlined"
            color={VERDICT_COLOUR[verdict]}
            label={t(`templates.productPage.scanner.verdicts.${verdict}`)}
            sx={{ fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em' }}
        />
    );
};

/**
 * **A utility's product page** — a template, on the layout with no sidebar,
 * after scanrepo.dev (this folder's `README.md`): a live line, then the
 * split hero — what it does and a form to use it on the start side, a radar
 * of dots on the end side — then the figures, a sample report (a score
 * gauge and verdict beside the risk by category), what it checks (numbered
 * cards) and the latest scans. Scanning is pretend: busy, then the report
 * names the repository and a snackbar says what a real scanner would do.
 * Switch to the *Console* theme for the terminal look.
 */
const ScannerMain = () => {
    const { t, i18n } = useTranslation();
    const language = asAppLanguage(i18n.language);
    const { busy, run, show } = useTemplateRequest();
    const [address, setAddress] = useState('');
    const [tried, setTried] = useState(false);
    const [repo, setRepo] = useState<string>(SAMPLE_REPORT.repo);
    const reportHeading = useRef<HTMLHeadingElement>(null);
    const whole = new Intl.NumberFormat(language);
    const ago = new Intl.RelativeTimeFormat(language, { numeric: 'auto' });
    const wrong = tried && !isRepoAddress(address);
    const verdict = verdictOf(SAMPLE_REPORT.score);

    const scan = (event: FormEvent) => {
        event.preventDefault();
        setTried(true);
        if (!isRepoAddress(address)) return;
        const scanned = repoOf(address);
        run(() => {
            setRepo(scanned);
            setAddress('');
            setTried(false);
            show({ message: t('templates.productPage.scanner.scanned', { repo: scanned }), severity: 'info' });
            reportHeading.current?.focus();
        });
    };

    return (
        <Box data-testid="product-scanner" sx={{ width: '100%', maxWidth: 1160, alignSelf: 'center', pb: 4 }}>
            <ProductBar
                mark={<CenterFocusStrongRoundedIcon />}
                name={BRANDS.scanner}
                label={t('templates.productPage.onThisPage')}
                links={[
                    { href: '#checks', label: t('templates.productPage.scanner.checks.nav') },
                    { href: '#report', label: t('templates.productPage.scanner.report.nav') },
                    { href: '#recent', label: t('templates.productPage.scanner.recent.nav') },
                ]}
                actions={
                    <Button variant="contained" href="#scan" data-testid="scanner-bar-scan">
                        {t('templates.productPage.scanner.barAction')}
                    </Button>
                }
            />
            <Stack direction="row" spacing={1} sx={{ alignItems: 'center', color: 'text.secondary', typography: 'caption', letterSpacing: '0.06em' }}>
                <Box aria-hidden sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: 'success.main' }} />
                <span data-testid="scanner-live">
                    {t('templates.productPage.scanner.live', { today: whole.format(SCAN_FIGURES.today), flagged: whole.format(SCAN_FIGURES.flaggedToday) })}
                </span>
            </Stack>

            <SplitHero
                id="scanner"
                eyebrow={t('templates.productPage.scanner.eyebrow')}
                title={t('templates.productPage.scanner.title')}
                accent={t('templates.productPage.scanner.accent')}
                text={t('templates.productPage.scanner.text')}
                picture={<DotRadar />}
            >
                <Box component="form" id="scan" noValidate onSubmit={scan} sx={{ scrollMarginTop: 16 }}>
                    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ alignItems: { sm: 'flex-start' } }}>
                        <Box sx={{ flex: 1 }}>
                            <TextInputField
                                label={t('templates.productPage.scanner.field')}
                                value={address}
                                onChange={setAddress}
                                placeholder="github.com/user/repo"
                                dir="ltr"
                                monospace
                                error={wrong}
                                helperText={wrong ? t('templates.productPage.scanner.fieldError') : undefined}
                                testId="scanner-address"
                            />
                        </Box>
                        <Button type="submit" variant="contained" disabled={busy} sx={{ flexShrink: 0, minHeight: 40, mt: { sm: 3.5 } }} data-testid="scanner-scan">
                            {busy ? t('templates.productPage.scanner.scanning') : t('templates.productPage.scanner.scan')}
                        </Button>
                    </Stack>
                </Box>
                <Box sx={{ mt: 2.5, maxWidth: 460 }}>
                    <CopyField
                        label={t('templates.productPage.scanner.terminal')}
                        value="npx cloneguard github.com/owner/repo"
                        copyLabel={t('templates.productPage.copy')}
                        copiedLabel={t('templates.productPage.copied')}
                        failedLabel={t('templates.productPage.copyFailed')}
                        testId="scanner-cli"
                    />
                </Box>
                <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 1, mt: 2.5 }}>
                    {(['rules', 'categories', 'cached'] as const).map((id) => (
                        <Chip key={id} size="small" variant="outlined" label={t(`templates.productPage.scanner.chips.${id}`)} />
                    ))}
                </Stack>
            </SplitHero>

            <FigureList
                testId="scanner-figures"
                figures={(['today', 'flaggedToday', 'week', 'flaggedWeek'] as const).map((id) => ({
                    id,
                    value: whole.format(SCAN_FIGURES[id]),
                    label: t(`templates.productPage.scanner.figures.${id}`),
                    tone: id.startsWith('flagged') ? ('error' as const) : undefined,
                }))}
            />

            <Box component="section" id="report" aria-labelledby="report-heading" data-testid="product-report" sx={{ py: { xs: 5, md: 7 }, scrollMarginTop: 16 }}>
                <Typography id="report-heading" ref={reportHeading} tabIndex={-1} component="h2" variant="h4" sx={{ fontWeight: 700, mb: 1, outline: 'none' }}>
                    {t('templates.productPage.scanner.report.heading')}
                </Typography>
                <Typography color="text.secondary" sx={{ mb: 4 }}>
                    {t('templates.productPage.scanner.report.intro')}
                </Typography>
                <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 2fr) minmax(0, 1fr)' }, alignItems: 'start' }}>
                    <Paper variant="outlined" sx={{ p: { xs: 2.5, md: 4 }, borderRadius: 3, borderColor: 'primary.main' }} data-testid="scanner-report">
                        <Typography component="h3" variant="h5" dir="ltr" sx={(theme) => ({ fontFamily: theme.typography.fontFamilyMonospace, fontWeight: 700, textAlign: 'start', overflowWrap: 'anywhere' })}>
                            {repo}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                            {t('templates.productPage.scanner.report.meta', {
                                language: SAMPLE_REPORT.language,
                                files: whole.format(SAMPLE_REPORT.files),
                                commit: `⁨${SAMPLE_REPORT.commit}⁩`,
                                when: ago.format(-1, 'day'),
                            })}
                        </Typography>
                        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3.5} sx={{ mt: 3.5, alignItems: { sm: 'center' } }}>
                            <ScoreGauge score={SAMPLE_REPORT.score} label={t('templates.productPage.scanner.report.score', { score: SAMPLE_REPORT.score })} />
                            <Box>
                                <VerdictChip verdict={verdict} />
                                <Typography sx={{ mt: 1.5 }}>{t(`templates.productPage.scanner.report.verdictText.${verdict}`)}</Typography>
                                <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                                    {t('templates.productPage.scanner.report.stars', { figure: whole.format(SAMPLE_REPORT.stars) })}
                                </Typography>
                            </Box>
                        </Stack>
                        <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 1, mt: 3.5 }}>
                            <Button variant="outlined" onClick={() => show({ message: t('templates.productPage.scanner.report.rescanned'), severity: 'info' })}>
                                {t('templates.productPage.scanner.report.rescan')}
                            </Button>
                            <Button variant="outlined" onClick={() => show({ message: t('templates.productPage.scanner.report.shared'), severity: 'info' })}>
                                {t('templates.productPage.scanner.report.share')}
                            </Button>
                        </Stack>
                    </Paper>
                    <Panel title={t('templates.productPage.scanner.report.byCategory')} headingLevel={3} testId="scanner-categories">
                        <ShareBars
                            label={t('templates.productPage.scanner.report.byCategory')}
                            items={SAMPLE_REPORT.categories.map(({ id, percent }, slot) => ({
                                id,
                                label: t(`templates.productPage.scanner.checks.${id}`),
                                value: percent,
                                percent,
                                slot,
                            }))}
                            formatValue={(value) => whole.format(value)}
                            testId="scanner-category-bars"
                        />
                    </Panel>
                </Box>
            </Box>

            <ProductSection id="checks" heading={t('templates.productPage.scanner.checks.heading')} intro={t('templates.productPage.scanner.checks.intro')}>
                <Box component="ol" sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gap: 2, gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'repeat(2, minmax(0, 1fr))', md: 'repeat(3, minmax(0, 1fr))' } }}>
                    {CHECKS.map(({ id, examples }, index) => (
                        <Paper component="li" variant="outlined" key={id} sx={{ p: 2.5, borderRadius: 3 }}>
                            <Typography aria-hidden color="primary" sx={(theme) => ({ fontFamily: theme.typography.fontFamilyMonospace, fontWeight: 700, fontSize: '1.25rem' })}>
                                {String(index + 1).padStart(2, '0')}
                            </Typography>
                            <Typography component="h3" variant="subtitle1" sx={{ fontWeight: 700, mt: 0.5 }}>
                                {t(`templates.productPage.scanner.checks.${id}`)}
                            </Typography>
                            <Typography variant="body2" color="text.secondary" dir="ltr" sx={(theme) => ({ fontFamily: theme.typography.fontFamilyMonospace, textAlign: 'start' })}>
                                {examples}
                            </Typography>
                        </Paper>
                    ))}
                </Box>
            </ProductSection>

            <ProductSection id="recent" heading={t('templates.productPage.scanner.recent.heading')}>
                <Paper variant="outlined" component="ul" aria-labelledby="recent-heading" sx={{ listStyle: 'none', m: 0, p: 0, borderRadius: 3, overflow: 'hidden' }}>
                    {RECENT_SCANS.map((scan) => {
                        const scanVerdict = verdictOf(scan.score);
                        return (
                            <Box
                                component="li"
                                key={scan.repo}
                                data-testid={`scan-${scan.repo}`}
                                sx={{
                                    display: 'grid',
                                    gridTemplateColumns: { xs: 'minmax(0, 1fr) auto', sm: 'minmax(0, 1fr) 140px 120px 110px' },
                                    alignItems: 'center',
                                    gap: 2,
                                    px: 2.5,
                                    py: 1.5,
                                    '& + &': { borderBlockStart: '1px solid', borderColor: 'divider' },
                                }}
                            >
                                <Box component="code" dir="ltr" sx={(theme) => ({ fontFamily: theme.typography.fontFamilyMonospace, fontSize: 14, textAlign: 'start', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' })}>
                                    {scan.repo}
                                </Box>
                                <Stack direction="row" spacing={1} sx={{ alignItems: 'center', display: { xs: 'none', sm: 'flex' } }}>
                                    <LinearProgress
                                        variant="determinate"
                                        value={Math.max(scan.score, 2)}
                                        color={VERDICT_COLOUR[scanVerdict]}
                                        aria-label={t('templates.productPage.scanner.report.score', { score: scan.score })}
                                        sx={{ flex: 1, height: 6, borderRadius: 3 }}
                                    />
                                    <Typography aria-hidden variant="body2" sx={{ fontWeight: 700, minWidth: 24, textAlign: 'end' }}>
                                        {scan.score}
                                    </Typography>
                                </Stack>
                                <Box>
                                    <VerdictChip verdict={scanVerdict} />
                                </Box>
                                <Typography variant="body2" color="text.secondary" sx={{ display: { xs: 'none', sm: 'block' }, textAlign: 'end' }}>
                                    {ago.format(-scan.minutesAgo, 'minute')}
                                </Typography>
                            </Box>
                        );
                    })}
                </Paper>
            </ProductSection>
        </Box>
    );
};

export default ScannerMain;
