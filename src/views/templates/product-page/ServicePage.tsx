import type { ReactNode } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import BoltRoundedIcon from '@mui/icons-material/BoltRounded';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import { useTranslation } from 'react-i18next';
import { CodeBlock } from '../../../design-system/components/content';
import { StateBadge, useSnackbar } from '../../../design-system/components/feedback';
import { CopyField } from '../../../design-system/components/forms';
import { AppWindow, RunSteps } from './Illustrations';
import { BRANDS, CUSTOMERS, QUICKSTART, type StepState } from './productPageData';
import { useStepStateLabel } from './serviceStates';
import { FeatureRow, ProductBar, ProductSection, SplitHero } from './ProductPageParts';

const QUICK_STEPS = ['install', 'define', 'run'] as const;

const RUNS: readonly { id: string; state: StepState; seconds: number }[] = [
    { id: 'run_8f2a', state: 'done', seconds: 4.2 },
    { id: 'run_8f29', state: 'running', seconds: 61 },
    { id: 'run_8f27', state: 'failed', seconds: 12.8 },
    { id: 'run_8f26', state: 'done', seconds: 3.9 },
];

/**
 * **A microservice's product page** — the body both service templates share
 * (`ServiceMain`, `ServiceAgentMain`), after inngest.com and resend.com (this
 * folder's `README.md`): the split hero — what it is, a start button and the
 * command to try it on the start side, `picture` on the end side — then the
 * teams that use it, three features each in the same split (alternating
 * sides), a three-step quick start in code, and a last call. Every button
 * says what a real page would do.
 */
export const ServicePage = ({ picture, testId }: { picture: ReactNode; testId: string }) => {
    const { t, i18n } = useTranslation();
    const { show } = useSnackbar();
    const seconds = new Intl.NumberFormat(i18n.language, { style: 'unit', unit: 'second', unitDisplay: 'narrow', maximumFractionDigits: 1 });
    const stateLabel = useStepStateLabel();
    const start = () => show({ message: t('templates.productPage.service.started'), severity: 'info' });

    return (
        <Box data-testid={testId} sx={{ width: '100%', maxWidth: 1160, alignSelf: 'center', pb: 4 }}>
            <ProductBar
                mark={<BoltRoundedIcon />}
                name={BRANDS.service}
                label={t('templates.productPage.onThisPage')}
                links={[
                    { href: '#features', label: t('templates.productPage.service.features.nav') },
                    { href: '#quickstart', label: t('templates.productPage.service.quickstart.nav') },
                ]}
                actions={
                    <>
                        <Button onClick={() => show({ message: t('templates.productPage.service.docsOpened'), severity: 'info' })}>
                            {t('templates.productPage.service.docs')}
                        </Button>
                        <Button variant="contained" onClick={start} data-testid="service-bar-start">
                            {t('templates.productPage.service.start')}
                        </Button>
                    </>
                }
            />

            <SplitHero
                id="service"
                eyebrow={t('templates.productPage.service.eyebrow')}
                title={t('templates.productPage.service.title')}
                accent={t('templates.productPage.service.accent')}
                text={t('templates.productPage.service.text')}
                picture={picture}
            >
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ alignItems: { sm: 'flex-end' } }}>
                    <Button variant="contained" size="large" onClick={start} sx={{ flexShrink: 0 }} data-testid="service-start">
                        {t('templates.productPage.service.start')}
                    </Button>
                    <Box sx={{ flex: 1, maxWidth: 320 }}>
                        <CopyField
                            label={t('templates.productPage.service.tryLocally')}
                            value={QUICKSTART.run}
                            copyLabel={t('templates.productPage.copy')}
                            copiedLabel={t('templates.productPage.copied')}
                            failedLabel={t('templates.productPage.copyFailed')}
                            testId="service-cli"
                        />
                    </Box>
                </Stack>
                <Stack component="ul" direction="row" sx={{ listStyle: 'none', m: 0, p: 0, mt: 3, flexWrap: 'wrap', columnGap: 2.5, rowGap: 1 }}>
                    {(['infra', 'retries', 'anywhere'] as const).map((id) => (
                        <Stack component="li" direction="row" key={id} spacing={0.75} sx={{ alignItems: 'center', color: 'text.secondary', typography: 'body2' }}>
                            <CheckRoundedIcon aria-hidden fontSize="small" color="success" />
                            <span>{t(`templates.productPage.service.promises.${id}`)}</span>
                        </Stack>
                    ))}
                </Stack>
            </SplitHero>

            <Box component="section" aria-labelledby="customers-heading" sx={{ py: 3, borderBlock: '1px solid', borderColor: 'divider', textAlign: 'center' }}>
                <Typography id="customers-heading" component="h2" variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    {t('templates.productPage.service.customers')}
                </Typography>
                <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', columnGap: { xs: 3, md: 6 }, rowGap: 1.5 }}>
                    {CUSTOMERS.map((name) => (
                        <Typography component="li" key={name} sx={{ fontWeight: 800, fontSize: '1.25rem', color: 'text.secondary', letterSpacing: '-0.01em' }}>
                            <bdi>{name}</bdi>
                        </Typography>
                    ))}
                </Box>
            </Box>

            <ProductSection id="features" heading={t('templates.productPage.service.features.heading')} intro={t('templates.productPage.service.features.intro')}>
                <FeatureRow
                    id="memory"
                    title={t('templates.productPage.service.features.memory.title')}
                    text={t('templates.productPage.service.features.memory.text')}
                    picture={
                        <AppWindow title={t('templates.productPage.service.features.memory.window')} testId="service-run-window">
                            <RunSteps
                                label={t('templates.productPage.service.features.memory.window')}
                                steps={[
                                    { id: 'copy', name: 'copy-images', ms: 1200, state: 'done', stateLabel: stateLabel('done') },
                                    { id: 'resize', name: 'resize', ms: 3400, state: 'running', stateLabel: stateLabel('running', '2/4') },
                                    { id: 'review', name: 'wait-for-review', ms: 600, state: 'waiting', stateLabel: stateLabel('waiting') },
                                    { id: 'publish', name: 'publish', ms: 300, state: 'waiting', stateLabel: stateLabel('waiting') },
                                ]}
                            />
                        </AppWindow>
                    }
                />
                <FeatureRow
                    id="retries"
                    flip
                    title={t('templates.productPage.service.features.retries.title')}
                    text={t('templates.productPage.service.features.retries.text')}
                    picture={
                        <AppWindow title="stepline.config.ts" testId="service-config-window">
                            <CodeBlock language="ts" label={t('templates.productPage.service.features.retries.title')} testId="service-config">
                                {"export default {\n  retries: 4,\n  backoff: 'exponential',\n  timeout: '15m',\n  concurrency: { limit: 10, key: 'event.data.userId' },\n};"}
                            </CodeBlock>
                        </AppWindow>
                    }
                />
                <FeatureRow
                    id="runs"
                    title={t('templates.productPage.service.features.runs.title')}
                    text={t('templates.productPage.service.features.runs.text')}
                    picture={
                        <AppWindow title={t('templates.productPage.service.features.runs.window')} testId="service-runs-window">
                            <Box component="ul" aria-label={t('templates.productPage.service.features.runs.window')} sx={{ listStyle: 'none', m: 0, p: 0 }}>
                                {RUNS.map((runRow) => (
                                    <Box
                                        component="li"
                                        key={runRow.id}
                                        sx={{ display: 'flex', alignItems: 'center', gap: 2, py: 1.25, '& + &': { borderBlockStart: '1px solid', borderColor: 'divider' } }}
                                    >
                                        <Box component="code" dir="ltr" sx={(theme) => ({ fontFamily: theme.typography.fontFamilyMonospace, fontSize: 13, flex: 1, textAlign: 'start' })}>
                                            {runRow.id}
                                        </Box>
                                        <StateBadge state={runRow.state} label={stateLabel(runRow.state)} size="small" testId={`service-run-${runRow.id}`} />
                                        <Typography variant="body2" color="text.secondary" sx={{ minWidth: 48, textAlign: 'end' }}>
                                            <bdi>{seconds.format(runRow.seconds)}</bdi>
                                        </Typography>
                                    </Box>
                                ))}
                            </Box>
                        </AppWindow>
                    }
                />
            </ProductSection>

            <ProductSection id="quickstart" heading={t('templates.productPage.service.quickstart.heading')}>
                <Box component="ol" sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gap: 3, gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'repeat(3, minmax(0, 1fr))' } }}>
                    {QUICK_STEPS.map((id, index) => (
                        <Box component="li" key={id} sx={{ minWidth: 0 }}>
                            <Typography component="h3" variant="subtitle1" sx={{ fontWeight: 700, mb: 1 }}>
                                <Box component="span" aria-hidden sx={{ color: 'primary.main', marginInlineEnd: 1 }}>
                                    {index + 1}.
                                </Box>
                                {t(`templates.productPage.service.quickstart.${id}`)}
                            </Typography>
                            <CodeBlock language={id === 'define' ? 'ts' : 'bash'} label={t(`templates.productPage.service.quickstart.${id}`)} testId={`service-quick-${id}`}>
                                {QUICKSTART[id]}
                            </CodeBlock>
                        </Box>
                    ))}
                </Box>
            </ProductSection>

            <Box
                component="section"
                aria-labelledby="service-cta-heading"
                sx={{ mt: 2, p: { xs: 3, md: 6 }, borderRadius: 4, bgcolor: 'background.sunken', textAlign: 'center' }}
            >
                <Typography id="service-cta-heading" component="h2" variant="h4" sx={{ fontWeight: 800, mb: 1 }}>
                    {t('templates.productPage.service.cta.heading')}
                </Typography>
                <Typography color="text.secondary" sx={{ maxWidth: 560, mx: 'auto', mb: 3 }}>
                    {t('templates.productPage.service.cta.text')}
                </Typography>
                <Button variant="contained" size="large" onClick={start}>
                    {t('templates.productPage.service.start')}
                </Button>
            </Box>
        </Box>
    );
};

