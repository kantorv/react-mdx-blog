import { useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Link from '@mui/material/Link';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import SearchOffRoundedIcon from '@mui/icons-material/SearchOffRounded';
import SubjectRoundedIcon from '@mui/icons-material/SubjectRounded';
import { Link as RouterLink } from 'react-router';
import { useTranslation } from 'react-i18next';
import { useSnackbar } from '../../../design-system/components/feedback';
import { SearchField } from '../../../design-system/components/forms';
import { EmptyState } from '../../../design-system/components/states';
import { asAppLanguage } from '../../../i18n';
import { localizedText } from '../../../lib/localizedText';
import { AppWindow, DiagramThumb, FlowDiagram, type FlowNode } from './Illustrations';
import { BRANDS, GUIDE_FIGURES, LIBRARY, LIBRARY_TOPICS, type LibraryTopic } from './productPageData';
import { FigureList, ProductBar, ProductSection, SplitHero } from './ProductPageParts';

/** A walkthrough's length as m:ss — machine text, the same in every language. */
const duration = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;

/**
 * **A learning product's page** — a template, on the layout with no
 * sidebar, after sdlc.dev (this folder's `README.md`): the split hero on a
 * sunken band — what it teaches, three figures, two actions and a "new"
 * link on the start side, the product itself in a window (a system
 * diagram) on the end side — then the library: a search, topic filters
 * (toggle chips, `aria-pressed`) and cards with a diagram thumbnail and
 * the walkthrough's length. Opening one says what a real page would do.
 */
const GuideMain = () => {
    const { t, i18n } = useTranslation();
    const language = asAppLanguage(i18n.language);
    const { show } = useSnackbar();
    const whole = new Intl.NumberFormat(language);
    const [query, setQuery] = useState('');
    const [topic, setTopic] = useState<LibraryTopic | ''>('');
    const words = query.trim().toLocaleLowerCase();
    const found = LIBRARY.filter(
        (entry) =>
            (topic === '' || entry.topic === topic) &&
            (words === '' ||
                [entry.title.en, entry.summary.en, localizedText(entry.title, language), localizedText(entry.summary, language)]
                    .join(' ')
                    .toLocaleLowerCase()
                    .includes(words)),
    );

    const nodes: FlowNode[] = [
        { id: 'courier', x: 110, y: 50, label: t('templates.productPage.guide.diagram.courier'), note: t('templates.productPage.guide.diagram.courierNote') },
        { id: 'customer', x: 490, y: 50, label: t('templates.productPage.guide.diagram.customer'), note: t('templates.productPage.guide.diagram.customerNote') },
        { id: 'api', x: 110, y: 180, label: t('templates.productPage.guide.diagram.api'), note: t('templates.productPage.guide.diagram.apiNote') },
        { id: 'stream', x: 300, y: 180, label: t('templates.productPage.guide.diagram.stream'), note: t('templates.productPage.guide.diagram.streamNote'), accent: true },
        { id: 'map', x: 490, y: 180, label: t('templates.productPage.guide.diagram.map'), note: t('templates.productPage.guide.diagram.mapNote') },
        { id: 'store', x: 300, y: 305, label: t('templates.productPage.guide.diagram.store'), note: t('templates.productPage.guide.diagram.storeNote') },
    ];

    return (
        <Box data-testid="product-guide" sx={{ width: '100%', maxWidth: 1160, alignSelf: 'center', pb: 4 }}>
            <ProductBar
                mark={<SubjectRoundedIcon />}
                name={BRANDS.guide}
                label={t('templates.productPage.onThisPage')}
                links={[{ href: '#library', label: t('templates.productPage.guide.library.nav') }]}
                actions={
                    <Button component={RouterLink} to="/templates/sign-in" variant="contained" data-testid="guide-sign-in">
                        {t('auth.signIn')}
                    </Button>
                }
            />

            <SplitHero
                id="guide"
                band
                eyebrow={t('templates.productPage.guide.eyebrow')}
                title={t('templates.productPage.guide.title')}
                accent={t('templates.productPage.guide.accent')}
                text={t('templates.productPage.guide.text')}
                picture={
                    <AppWindow title={t('templates.productPage.guide.windowTitle')} testId="guide-window">
                        <Typography sx={{ fontWeight: 700, mb: 0.5 }}>{t('templates.productPage.guide.windowTitle')}</Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
                            {t('templates.productPage.guide.windowText')}
                        </Typography>
                        <FlowDiagram
                            label={t('templates.productPage.guide.diagram.label')}
                            nodes={nodes}
                            edges={[
                                ['courier', 'api'],
                                ['api', 'stream'],
                                ['stream', 'map'],
                                ['map', 'customer'],
                                ['stream', 'store'],
                            ]}
                        />
                    </AppWindow>
                }
            >
                <FigureList
                    inline
                    testId="guide-figures"
                    figures={(['patterns', 'companies', 'paths'] as const).map((id) => ({
                        id,
                        value: whole.format(GUIDE_FIGURES[id]),
                        label: (
                            <>
                                <Box component="strong" sx={{ color: 'text.primary' }}>
                                    {t(`templates.productPage.guide.figures.${id}`)}
                                </Box>
                                {' · '}
                                {t(`templates.productPage.guide.figures.${id}Text`)}
                            </>
                        ),
                    }))}
                />
                <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 1.5, mt: 3.5 }}>
                    <Button variant="contained" size="large" href="#library" data-testid="guide-start">
                        {t('templates.productPage.guide.start')}
                    </Button>
                    <Button
                        variant="outlined"
                        size="large"
                        onClick={() => show({ message: t('templates.productPage.guide.mapOpened'), severity: 'info' })}
                    >
                        {t('templates.productPage.guide.map')}
                    </Button>
                </Stack>
                <Button
                    size="small"
                    onClick={() => show({ message: t('templates.productPage.guide.newOpened'), severity: 'info' })}
                    endIcon={<ArrowForwardRoundedIcon sx={(theme) => (theme.direction === 'rtl' ? { transform: 'scaleX(-1)' } : {})} />}
                    sx={{ mt: 2, borderRadius: 99, border: '1px solid', borderColor: 'divider', px: 1, color: 'text.primary' }}
                    data-testid="guide-new"
                >
                    <Chip size="small" color="primary" label={t('templates.productPage.guide.newBadge')} sx={{ marginInlineEnd: 1, height: 20, fontWeight: 700 }} />
                    {t('templates.productPage.guide.newText')}
                </Button>
            </SplitHero>

            <ProductSection id="library" heading={t('templates.productPage.guide.library.heading')} intro={t('templates.productPage.guide.library.intro')}>
                <Box role="search" sx={{ maxWidth: 560, mb: 2.5 }}>
                    <SearchField
                        placeholder={t('templates.productPage.guide.library.search')}
                        value={query}
                        onChange={setQuery}
                        clearLabel={t('templates.productPage.guide.library.clear')}
                        testId="guide-search"
                    />
                </Box>
                <Stack direction="row" role="group" aria-label={t('templates.productPage.guide.library.topics')} sx={{ flexWrap: 'wrap', gap: 1, mb: 3 }}>
                    {(['', ...LIBRARY_TOPICS] as const).map((id) => (
                        <Chip
                            key={id || 'all'}
                            clickable
                            component="button"
                            aria-pressed={topic === id}
                            color={topic === id ? 'primary' : 'default'}
                            variant={topic === id ? 'filled' : 'outlined'}
                            label={t(`templates.productPage.guide.topics.${id || 'all'}`)}
                            onClick={() => setTopic(id)}
                            data-testid={`guide-topic-${id || 'all'}`}
                        />
                    ))}
                </Stack>
                <Typography aria-live="polite" variant="body2" color="text.secondary" sx={{ mb: 2 }} data-testid="guide-count">
                    {t('templates.productPage.guide.library.count', { count: found.length, figure: whole.format(found.length) })}
                </Typography>
                {found.length === 0 ? (
                    <EmptyState icon={<SearchOffRoundedIcon />} testId="guide-empty">
                        {t('templates.productPage.guide.library.empty')}
                    </EmptyState>
                ) : (
                    <Box
                        component="ul"
                        aria-label={t('templates.productPage.guide.library.heading')}
                        sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gap: 2, gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 240px), 1fr))' }}
                    >
                        {found.map((entry) => (
                            <Paper component="li" variant="outlined" key={entry.id} sx={{ position: 'relative', borderRadius: 3, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                                <Box sx={{ position: 'relative' }}>
                                    <DiagramThumb shape={entry.shape} />
                                    <Box
                                        dir="ltr"
                                        aria-label={t('templates.productPage.guide.library.length', { minutes: Math.round(entry.seconds / 60) })}
                                        role="img"
                                        sx={{
                                            position: 'absolute',
                                            insetBlockEnd: 8,
                                            insetInlineEnd: 8,
                                            px: 0.75,
                                            borderRadius: 1,
                                            bgcolor: 'text.primary',
                                            color: 'background.paper',
                                            typography: 'caption',
                                            fontWeight: 700,
                                        }}
                                    >
                                        {duration(entry.seconds)}
                                    </Box>
                                </Box>
                                <Box sx={{ p: 2 }}>
                                    <Typography variant="caption" color="secondary" sx={{ fontWeight: 700 }}>
                                        {t(`templates.productPage.guide.topics.${entry.topic}`)} · {t(`templates.productPage.guide.levels.${entry.level}`)}
                                    </Typography>
                                    <Typography component="h3" variant="subtitle1" sx={{ fontWeight: 700, lineHeight: 1.3, mt: 0.25 }}>
                                        <Link
                                            component="button"
                                            underline="hover"
                                            color="text.primary"
                                            onClick={() =>
                                                show({ message: t('templates.productPage.guide.library.opened', { title: localizedText(entry.title, language) }), severity: 'info' })
                                            }
                                            sx={{ font: 'inherit', textAlign: 'start', '&::after': { content: '""', position: 'absolute', inset: 0 } }}
                                        >
                                            {localizedText(entry.title, language)}
                                        </Link>
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                                        {localizedText(entry.summary, language)}
                                    </Typography>
                                </Box>
                            </Paper>
                        ))}
                    </Box>
                )}
            </ProductSection>
        </Box>
    );
};

export default GuideMain;
