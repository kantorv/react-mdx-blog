import { lazy, Suspense, useState, type ReactNode } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import LinearProgress from '@mui/material/LinearProgress';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import type { SvgIconComponent } from '@mui/icons-material';
import AccessibilityNewRoundedIcon from '@mui/icons-material/AccessibilityNewRounded';
import AutorenewRoundedIcon from '@mui/icons-material/AutorenewRounded';
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';
import BoltRoundedIcon from '@mui/icons-material/BoltRounded';
import BugReportRoundedIcon from '@mui/icons-material/BugReportRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import CloudRoundedIcon from '@mui/icons-material/CloudRounded';
import CodeRoundedIcon from '@mui/icons-material/CodeRounded';
import CompressRoundedIcon from '@mui/icons-material/CompressRounded';
import DataObjectRoundedIcon from '@mui/icons-material/DataObjectRounded';
import ExtensionRoundedIcon from '@mui/icons-material/ExtensionRounded';
import HubRoundedIcon from '@mui/icons-material/HubRounded';
import KeyboardRoundedIcon from '@mui/icons-material/KeyboardRounded';
import LayersRoundedIcon from '@mui/icons-material/LayersRounded';
import LockRoundedIcon from '@mui/icons-material/LockRounded';
import MemoryRoundedIcon from '@mui/icons-material/MemoryRounded';
import MergeRoundedIcon from '@mui/icons-material/MergeRounded';
import PaletteRoundedIcon from '@mui/icons-material/PaletteRounded';
import PublicRoundedIcon from '@mui/icons-material/PublicRounded';
import ReplayRoundedIcon from '@mui/icons-material/ReplayRounded';
import RouteRoundedIcon from '@mui/icons-material/RouteRounded';
import ScheduleRoundedIcon from '@mui/icons-material/ScheduleRounded';
import ShieldRoundedIcon from '@mui/icons-material/ShieldRounded';
import SpeedRoundedIcon from '@mui/icons-material/SpeedRounded';
import SyncRoundedIcon from '@mui/icons-material/SyncRounded';
import TerminalRoundedIcon from '@mui/icons-material/TerminalRounded';
import TimelineRoundedIcon from '@mui/icons-material/TimelineRounded';
import TuneRoundedIcon from '@mui/icons-material/TuneRounded';
import VisibilityRoundedIcon from '@mui/icons-material/VisibilityRounded';
import { useTranslation } from 'react-i18next';
import { IconCard } from '../../../design-system/components/cards';
import { CodeBlock, InlineCode, ProseTable } from '../../../design-system/components/content';
import { useSnackbar } from '../../../design-system/components/feedback';
import { CopyField } from '../../../design-system/components/forms';
import { ExpandableRow, KeyValueList } from '../../../design-system/components/lists';
import { PanelTabs, tabPanelProps } from '../../../design-system/components/tabs';
import { seriesColor } from '../../../design-system/theme';
import { Eyebrow, FeatureRow, FigureList, ProductSection, SplitHero } from '../product-page/ProductPageParts';
import { libraryEntry } from './libraryIndex';
import { useLibraryFormat } from './libraryFormat';
import { BadgeRow, BenchBars, CodeWindow, GitHubButton, InstallCommand } from './LibraryParts';
import type { DemoId, Library, Picture, Section } from './libraryTypes';
import { useOwnPageHeading } from '../../main/pageTitle';

const CrumbDemo = lazy(() => import('./demos/CrumbDemo'));
const CachetDemo = lazy(() => import('./demos/CachetDemo'));
const FacetDemo = lazy(() => import('./demos/FacetDemo'));

/** The icons a library's features name, by the name its data uses. */
const ICONS: Record<string, SvgIconComponent> = {
    accessibility: AccessibilityNewRoundedIcon,
    auto: AutoAwesomeRoundedIcon,
    bolt: BoltRoundedIcon,
    bug: BugReportRoundedIcon,
    check: CheckCircleRoundedIcon,
    cloud: CloudRoundedIcon,
    code: CodeRoundedIcon,
    compress: CompressRoundedIcon,
    data: DataObjectRoundedIcon,
    extension: ExtensionRoundedIcon,
    hub: HubRoundedIcon,
    keyboard: KeyboardRoundedIcon,
    layers: LayersRoundedIcon,
    lock: LockRoundedIcon,
    memory: MemoryRoundedIcon,
    merge: MergeRoundedIcon,
    palette: PaletteRoundedIcon,
    public: PublicRoundedIcon,
    refresh: AutorenewRoundedIcon,
    replay: ReplayRoundedIcon,
    route: RouteRoundedIcon,
    schedule: ScheduleRoundedIcon,
    shield: ShieldRoundedIcon,
    speed: SpeedRoundedIcon,
    sync: SyncRoundedIcon,
    terminal: TerminalRoundedIcon,
    timeline: TimelineRoundedIcon,
    tune: TuneRoundedIcon,
    visibility: VisibilityRoundedIcon,
};

/** A live demo, loaded with the page that shows it. */
const Demo = ({ demo }: { demo: DemoId }) => (
    <Suspense fallback={<Box sx={{ minHeight: 280, borderRadius: 3, bgcolor: 'background.sunken' }} />}>
        {demo === 'crumb' ? <CrumbDemo /> : demo === 'cachet' ? <CachetDemo /> : <FacetDemo />}
    </Suspense>
);

/** The split hero's picture: code in a window, a terminal, a live demo or a benchmark. */
const HeroPicture = ({ picture, library }: { picture: Picture; library: Library }) => {
    const { t } = useTranslation();
    const format = useLibraryFormat();
    const slot = libraryEntry(library.id)?.slot ?? 0;
    switch (picture.kind) {
        case 'code':
            return (
                <CodeWindow title={picture.title} language={picture.language} label={t('templates.libraries.example')} testId="library-hero-code">
                    {picture.code}
                </CodeWindow>
            );
        case 'terminal':
            return (
                <CodeWindow title={picture.title} label={t('templates.libraries.terminal')} testId="library-hero-terminal">
                    {picture.text}
                </CodeWindow>
            );
        case 'demo':
            return <Demo demo={picture.demo} />;
        case 'bench':
            return (
                <Box sx={{ p: { xs: 2, md: 3 }, borderRadius: 3, border: '1px solid', borderColor: 'divider', bgcolor: 'background.paper', boxShadow: 6 }}>
                    <Typography component="p" sx={{ fontWeight: 700, mb: 2 }}>
                        {format.text(picture.bench.label)}
                    </Typography>
                    <BenchBars bench={picture.bench} slot={slot} testId="library-hero-bench" />
                </Box>
            );
    }
};

/** The headline: its second half in the library's colour (large text, so its 3:1 against the page is enough). */
const Headline = ({ library, centred }: { library: Library; centred: boolean }) => {
    const format = useLibraryFormat();
    const slot = libraryEntry(library.id)?.slot ?? 0;
    return (
        <Typography
            id="library-heading"
            component="h1"
            sx={{
                fontWeight: 800,
                letterSpacing: '-0.025em',
                lineHeight: 1.05,
                fontSize: centred ? { xs: '2.5rem', sm: '3.5rem', md: '4.25rem' } : { xs: '2.25rem', md: '3rem' },
                textAlign: centred ? 'center' : 'start',
            }}
        >
            {format.text(library.hero.title)}
            {library.hero.accent !== undefined && (
                <>
                    {' '}
                    <Box component="span" sx={(theme) => ({ color: seriesColor(theme, slot) })}>
                        {format.text(library.hero.accent)}
                    </Box>
                </>
            )}
        </Typography>
    );
};

const Announcement = ({ library }: { library: Library }) => {
    const format = useLibraryFormat();
    return library.hero.announcement === undefined ? null : (
        <Chip variant="outlined" color="primary" label={format.text(library.hero.announcement)} sx={{ mb: 3, fontWeight: 500 }} data-testid="library-announcement" />
    );
};

const Chips = ({ chips }: { chips?: readonly string[] }) =>
    chips === undefined ? null : (
        <Stack direction="row" useFlexGap sx={{ flexWrap: 'wrap', gap: 1, mb: 3, justifyContent: 'center' }} component="ul" data-testid="library-chips">
            {chips.map((chip) => (
                <Box component="li" key={chip} sx={{ listStyle: 'none' }}>
                    <Chip size="small" label={<bdi dir="ltr">{chip}</bdi>} />
                </Box>
            ))}
        </Stack>
    );

/** **The hero**, in the layout the library's data names. Every layout has the `h1`, what the library is, and how to install it. */
export const LibraryHero = ({ library }: { library: Library }) => {
    const format = useLibraryFormat();
    const { hero } = library;
    if (hero.layout === 'split' && hero.picture !== undefined) {
        return (
            <SplitHero
                id="library"
                eyebrow={format.text(library.kind)}
                title={format.text(hero.title)}
                accent={hero.accent === undefined ? undefined : format.text(hero.accent)}
                text={format.text(hero.text)}
                picture={<HeroPicture picture={hero.picture} library={library} />}
            >
                <Box sx={{ maxWidth: 520 }}>
                    <InstallCommand install={library.install} idPrefix="hero" />
                </Box>
            </SplitHero>
        );
    }
    return <StackedHero library={library} centred={hero.layout === 'centered'} />;
};

/** The centred and the docs-home heroes: one column, centred or at the start side. */
const StackedHero = ({ library, centred }: { library: Library; centred: boolean }) => {
    useOwnPageHeading();
    const { t } = useTranslation();
    const format = useLibraryFormat();
    return (
        <Box
            component="section"
            aria-labelledby="library-heading"
            data-testid="library-hero"
            sx={{ py: { xs: 5, md: 9 }, display: 'flex', flexDirection: 'column', alignItems: centred ? 'center' : 'flex-start', textAlign: centred ? 'center' : 'start' }}
        >
            <Announcement library={library} />
            <Chips chips={library.hero.chips} />
            {!centred && <Eyebrow>{format.text(library.kind)}</Eyebrow>}
            <Box sx={{ maxWidth: centred ? 900 : 760 }}>
                <Headline library={library} centred={centred} />
            </Box>
            {!centred && (
                <Box sx={{ mt: 2.5 }}>
                    <BadgeRow library={library} />
                </Box>
            )}
            <Typography color="text.secondary" sx={{ mt: 2.5, maxWidth: 680, fontSize: { md: '1.1875rem' }, lineHeight: 1.6 }}>
                {format.text(library.hero.text)}
            </Typography>
            {centred && (
                <Stack direction="row" useFlexGap sx={{ mt: 4, gap: 1.5, flexWrap: 'wrap', justifyContent: 'center' }}>
                    <Button variant="contained" size="large" href="#get-started">
                        {t('templates.libraries.getStarted')}
                    </Button>
                    <GitHubButton library={library} />
                </Stack>
            )}
            <Box sx={{ mt: 4, width: '100%', maxWidth: 520, textAlign: 'start' }}>
                <InstallCommand install={library.install} idPrefix="hero" />
            </Box>
        </Box>
    );
};

const ResultCell = ({ value }: { value: 'yes' | 'no' | 'partial' }) => {
    const { t } = useTranslation();
    const mark = value === 'yes' ? '✓' : value === 'partial' ? '◐' : '—';
    return (
        <Box component="span" sx={{ color: value === 'yes' ? 'success.main' : 'text.secondary', fontWeight: 700 }}>
            <span aria-hidden>{mark} </span>
            <Box component="span" sx={{ fontWeight: 400, color: 'text.secondary', fontSize: '0.875rem' }}>
                {t(`templates.libraries.result.${value}`)}
            </Box>
        </Box>
    );
};

/** The benchmark section: one benchmark, or tabs between several. */
const Benchmarks = ({ section, library }: { section: Extract<Section, { kind: 'benchmark' }>; library: Library }) => {
    const format = useLibraryFormat();
    const [tab, setTab] = useState(section.benches[0].id);
    const slot = libraryEntry(library.id)?.slot ?? 0;
    const current = section.benches.find((bench) => bench.id === tab) ?? section.benches[0];
    return (
        <Box sx={{ p: { xs: 2, md: 4 }, borderRadius: 3, border: '1px solid', borderColor: 'divider', bgcolor: 'background.paper' }}>
            {section.benches.length > 1 && (
                <PanelTabs
                    tabs={section.benches.map((bench) => ({ id: bench.id, label: format.text(bench.label) }))}
                    value={current.id}
                    onChange={setTab}
                    size="compact"
                    ariaLabel={format.text(section.heading)}
                    idPrefix={`${section.id}-bench`}
                    testId={`${section.id}-tabs`}
                />
            )}
            <Box {...(section.benches.length > 1 ? tabPanelProps(`${section.id}-bench`, current.id) : {})} sx={{ pt: section.benches.length > 1 ? 3 : 0 }}>
                <BenchBars bench={current} slot={slot} testId={`${section.id}-bars`} />
            </Box>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
                {format.text(section.note)}
            </Typography>
        </Box>
    );
};

/** The "replaces" tools: a tab per command, each with what it does, what it replaces and its output. */
const Tools = ({ section }: { section: Extract<Section, { kind: 'tools' }> }) => {
    const { t } = useTranslation();
    const format = useLibraryFormat();
    const [tab, setTab] = useState(section.items[0].id);
    const current = section.items.find((item) => item.id === tab) ?? section.items[0];
    return (
        <Box>
            <PanelTabs
                tabs={section.items.map((item) => ({ id: item.id, label: item.command }))}
                value={current.id}
                onChange={setTab}
                ariaLabel={format.text(section.heading)}
                idPrefix={`${section.id}-tool`}
                testId={`${section.id}-tabs`}
            />
            <Box
                {...tabPanelProps(`${section.id}-tool`, current.id)}
                sx={{ pt: 3, display: 'grid', gap: 3, gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 2fr) minmax(0, 3fr)' }, alignItems: 'start' }}
            >
                <Box>
                    <Typography sx={{ lineHeight: 1.7 }}>{format.text(current.text)}</Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 2, mb: 1 }}>
                        {t('templates.libraries.replaces')}
                    </Typography>
                    <Stack direction="row" useFlexGap sx={{ flexWrap: 'wrap', gap: 1 }}>
                        {current.replaces.map((name) => (
                            <Chip key={name} size="small" variant="outlined" label={<bdi dir="ltr">{name}</bdi>} />
                        ))}
                    </Stack>
                </Box>
                <CodeWindow title={`$ ${current.command}`} label={t('templates.libraries.terminal')} testId={`${section.id}-output`}>
                    {current.output}
                </CodeWindow>
            </Box>
        </Box>
    );
};

const TIER_SIZE = { platinum: '1.5rem', gold: '1.25rem', silver: '1.0625rem', bronze: '0.9375rem' } as const;

/** One section of a library page, drawn as its kind asks. */
export const LibrarySection = ({ section, library, flipStart = false }: { section: Section; library: Library; flipStart?: boolean }) => {
    const { t } = useTranslation();
    const format = useLibraryFormat();
    const { show } = useSnackbar();
    const slot = libraryEntry(library.id)?.slot ?? 0;
    const heading = format.text(section.heading);
    const intro = section.intro === undefined ? undefined : format.text(section.intro);
    const wrap = (children: ReactNode, centred = false) => (
        <ProductSection id={section.id} heading={heading} intro={intro} centred={centred}>
            {children}
        </ProductSection>
    );

    switch (section.kind) {
        case 'features':
            return wrap(
                <Box role="list" aria-label={heading} sx={{ display: 'grid', gap: 2, gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 240px), 1fr))' }}>
                    {section.items.map((item, index) => {
                        const Icon = ICONS[item.icon] ?? CodeRoundedIcon;
                        return (
                            <Box role="listitem" key={index} sx={{ display: 'flex', '& > *': { flex: 1 } }}>
                                <IconCard icon={<Icon />} label={format.text(item.title)} description={format.text(item.text)} testId={`${section.id}-${index}`} />
                            </Box>
                        );
                    })}
                </Box>,
            );
        case 'featureCode':
            return wrap(
                section.items.map((item, index) => (
                    <FeatureRow
                        key={index}
                        id={`${section.id}-${index}`}
                        title={format.text(item.title)}
                        text={format.text(item.text)}
                        flip={(index % 2 === 1) !== flipStart}
                        picture={
                            <CodeBlock label={t('templates.libraries.example')} language={item.language} testId={`${section.id}-${index}-code`}>
                                {item.code}
                            </CodeBlock>
                        }
                    />
                )),
            );
        case 'logos':
            return (
                <Box component="section" aria-labelledby={`${section.id}-heading`} data-testid={`product-${section.id}`} sx={{ py: { xs: 3, md: 4 }, textAlign: 'center' }}>
                    <Typography id={`${section.id}-heading`} component="h2" variant="body2" color="text.secondary" sx={{ fontWeight: 600, mb: 2.5 }}>
                        {heading}
                    </Typography>
                    <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', columnGap: { xs: 3, md: 6 }, rowGap: 2 }}>
                        {section.names.map((name) => (
                            <Typography component="li" key={name} dir="ltr" sx={{ fontWeight: 800, fontSize: '1.25rem', letterSpacing: '-0.02em', color: 'text.secondary' }}>
                                {name}
                            </Typography>
                        ))}
                    </Box>
                </Box>
            );
        case 'stats':
            return wrap(
                <FigureList
                    figures={section.figures.map((figure) => ({ id: figure.id, value: format.figure(figure.value, figure.unit), label: format.text(figure.label) }))}
                    testId={`${section.id}-figures`}
                />,
                true,
            );
        case 'benchmark':
            return wrap(<Benchmarks section={section} library={library} />);
        case 'compare':
            return wrap(
                <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'repeat(2, minmax(0, 1fr))' } }}>
                    {[section.before, section.after].map((side, index) => (
                        <Box key={index} data-testid={`${section.id}-${index === 0 ? 'before' : 'after'}`}>
                            <Typography component="h3" variant="subtitle1" sx={{ fontWeight: 700, mb: 1 }}>
                                {format.text(side.label)}
                            </Typography>
                            <CodeBlock label={format.text(side.label)} language={section.language} testId={`${section.id}-${index}-code`}>
                                {side.code}
                            </CodeBlock>
                        </Box>
                    ))}
                </Box>,
            );
        case 'table':
            return wrap(
                <ProseTable label={heading} testId={`${section.id}-table`}>
                    <thead>
                        <tr>
                            <th scope="col">{t('templates.libraries.feature')}</th>
                            {section.columns.map((column) => (
                                <th scope="col" key={column} dir="ltr">
                                    {column}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {section.rows.map((row, index) => (
                            <tr key={index}>
                                <th scope="row">{format.text(row.feature)}</th>
                                {row.values.map((value, column) => (
                                    <td key={column}>
                                        <ResultCell value={value} />
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </ProseTable>,
            );
        case 'steps':
            return wrap(
                <Box
                    component="ol"
                    sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gap: 3, gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: `repeat(${Math.min(section.items.length, 4)}, minmax(0, 1fr))` } }}
                >
                    {section.items.map((item, index) => (
                        <Box component="li" key={index} sx={{ borderTop: '3px solid', borderColor: (theme) => seriesColor(theme, slot), pt: 2 }}>
                            <Typography variant="overline" color="text.secondary" sx={{ fontWeight: 700 }} aria-hidden>
                                {String(index + 1).padStart(2, '0')}
                            </Typography>
                            <Typography component="h3" variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                                {format.text(item.title)}
                            </Typography>
                            <Typography color="text.secondary">{format.text(item.text)}</Typography>
                        </Box>
                    ))}
                </Box>,
            );
        case 'quotes':
            return wrap(
                <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: `repeat(${Math.min(section.items.length, 3)}, minmax(0, 1fr))` } }}>
                    {section.items.map((item, index) => (
                        <Box component="figure" key={index} sx={{ m: 0, p: 3, borderRadius: 3, border: '1px solid', borderColor: 'divider', bgcolor: 'background.paper' }}>
                            <Box component="blockquote" sx={{ m: 0 }}>
                                <Typography sx={{ lineHeight: 1.7 }}>“{format.text(item.quote)}”</Typography>
                            </Box>
                            <Typography component="figcaption" variant="body2" color="text.secondary" sx={{ mt: 2 }}>
                                <Box component="span" dir="auto" sx={{ fontWeight: 700, color: 'text.primary' }}>
                                    {item.name}
                                </Box>
                                {' · '}
                                {format.text(item.role)}
                            </Typography>
                        </Box>
                    ))}
                </Box>,
            );
        case 'sponsors':
            return wrap(
                <Stack spacing={3} sx={{ textAlign: 'center' }}>
                    {section.tiers.map((tier) => (
                        <Box key={tier.tier}>
                            <Typography component="h3" variant="overline" color="text.secondary" sx={{ fontWeight: 700 }}>
                                {t(`templates.libraries.tiers.${tier.tier}`)}
                            </Typography>
                            <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', columnGap: 4, rowGap: 1 }}>
                                {tier.names.map((name) => (
                                    <Typography component="li" key={name} dir="ltr" sx={{ fontWeight: 700, fontSize: TIER_SIZE[tier.tier] }}>
                                        {name}
                                    </Typography>
                                ))}
                            </Box>
                        </Box>
                    ))}
                    <Box>
                        <Button variant="outlined" onClick={() => show({ message: t('templates.libraries.sponsorSnack', { name: library.name }) })}>
                            {t('templates.libraries.sponsor')}
                        </Button>
                    </Box>
                </Stack>,
                true,
            );
        case 'faq':
            return <Faq section={section} heading={heading} />;
        case 'releases':
            return wrap(
                <Box component="ol" sx={{ listStyle: 'none', m: 0, p: 0, borderInlineStart: '2px solid', borderColor: 'divider' }}>
                    {section.items.map((item) => (
                        <Box component="li" key={item.version} sx={{ position: 'relative', paddingInlineStart: 3, pb: 3 }}>
                            <Box
                                aria-hidden
                                sx={(theme) => ({ position: 'absolute', insetInlineStart: -7, top: 6, width: 12, height: 12, borderRadius: '50%', bgcolor: seriesColor(theme, slot) })}
                            />
                            <Typography component="h3" variant="subtitle1" sx={{ fontWeight: 700 }}>
                                <bdi dir="ltr">{item.version}</bdi>{' '}
                                <Typography component="span" variant="body2" color="text.secondary">
                                    <time dateTime={item.date}>{format.day(item.date)}</time>
                                </Typography>
                            </Typography>
                            <Box component="ul" sx={{ m: 0, mt: 0.5, paddingInlineStart: 2.5, color: 'text.secondary' }}>
                                {item.notes.map((note, index) => (
                                    <li key={index}>{format.text(note)}</li>
                                ))}
                            </Box>
                        </Box>
                    ))}
                </Box>,
            );
        case 'sizes':
            return wrap(
                <KeyValueList
                    ariaLabel={heading}
                    rows={section.items.map((item) => ({ id: item.name, label: <InlineCode>{item.name}</InlineCode>, value: <bdi>{format.figure(item.kb, 'kb')}</bdi> }))}
                    testId={`${section.id}-sizes`}
                />,
            );
        case 'requirements':
            return wrap(
                <KeyValueList
                    ariaLabel={heading}
                    rows={section.items.map((item, index) => ({ id: String(index), label: format.text(item.label), value: item.value, dir: 'ltr' as const }))}
                    testId={`${section.id}-requirements`}
                />,
            );
        case 'ecosystem':
            return wrap(
                <Box role="list" aria-label={heading} sx={{ display: 'grid', gap: 2, gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 200px), 1fr))' }}>
                    {section.items.map((item) => (
                        <Box role="listitem" key={item.name} sx={{ p: 2, borderRadius: 2, border: '1px solid', borderColor: 'divider', bgcolor: 'background.paper' }}>
                            <Typography dir="ltr" sx={{ fontWeight: 700, fontFamily: (theme) => theme.typography.fontFamilyMonospace, fontSize: '0.9375rem', textAlign: 'start' }}>
                                {item.name}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                {format.text(item.text)}
                            </Typography>
                        </Box>
                    ))}
                </Box>,
            );
        case 'agents':
            return wrap(
                <Box sx={{ display: 'grid', gap: 4, gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'repeat(2, minmax(0, 1fr))' }, alignItems: 'start' }}>
                    <Box component="ol" sx={{ m: 0, paddingInlineStart: 3, display: 'grid', gap: 1.5 }}>
                        {section.points.map((point, index) => (
                            <Typography component="li" key={index} sx={{ lineHeight: 1.7 }}>
                                {format.text(point)}
                            </Typography>
                        ))}
                    </Box>
                    <CopyField
                        label={t('templates.libraries.prompt')}
                        value={section.prompt}
                        copyLabel={t('templates.libraries.copy')}
                        copiedLabel={t('templates.libraries.copied')}
                        failedLabel={t('templates.libraries.copyFailed')}
                        testId={`${section.id}-prompt`}
                    />
                </Box>,
            );
        case 'tools':
            return wrap(<Tools section={section} />);
        case 'roadmap':
            return wrap(
                <Box sx={{ maxWidth: 720 }}>
                    <Stack direction="row" sx={{ justifyContent: 'space-between', mb: 1 }}>
                        <Typography sx={{ fontWeight: 600 }}>{format.text(section.text)}</Typography>
                        <Typography sx={{ fontWeight: 800 }}>
                            <bdi>{format.figure(section.percent, 'percent')}</bdi>
                        </Typography>
                    </Stack>
                    <LinearProgress
                        variant="determinate"
                        value={section.percent}
                        aria-label={format.text(section.text)}
                        sx={(theme) => ({ height: 10, borderRadius: 5, '& .MuiLinearProgress-bar': { bgcolor: seriesColor(theme, slot) } })}
                    />
                </Box>,
            );
        case 'demo':
            return wrap(
                <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: section.code === undefined ? 'minmax(0, 1fr)' : 'repeat(2, minmax(0, 1fr))' }, alignItems: 'start' }}>
                    <Demo demo={section.demo} />
                    {section.code !== undefined && (
                        <CodeBlock label={t('templates.libraries.example')} language="tsx" testId={`${section.id}-code`}>
                            {section.code}
                        </CodeBlock>
                    )}
                </Box>,
            );
        case 'cta':
            return (
                <Box
                    component="section"
                    id={section.id}
                    aria-labelledby={`${section.id}-heading`}
                    data-testid={`product-${section.id}`}
                    sx={{ mt: 4, p: { xs: 3, md: 6 }, borderRadius: 4, bgcolor: 'background.sunken', textAlign: 'center', scrollMarginTop: 16 }}
                >
                    <Typography id={`${section.id}-heading`} component="h2" variant="h4" sx={{ fontWeight: 800, mb: 1 }}>
                        {heading}
                    </Typography>
                    <Typography color="text.secondary" sx={{ maxWidth: 600, mx: 'auto', mb: 3 }}>
                        {format.text(section.text)}
                    </Typography>
                    <Box sx={{ maxWidth: 520, mx: 'auto', textAlign: 'start' }}>
                        <InstallCommand install={library.install} idPrefix="cta" />
                    </Box>
                </Box>
            );
    }
};

/** The questions: one open at a time. */
const Faq = ({ section, heading }: { section: Extract<Section, { kind: 'faq' }>; heading: string }) => {
    const format = useLibraryFormat();
    const [open, setOpen] = useState<string | null>(section.items[0]?.id ?? null);
    return (
        <ProductSection id={section.id} heading={heading} intro={section.intro === undefined ? undefined : format.text(section.intro)}>
            <Stack spacing={1}>
                {section.items.map((item) => (
                    <ExpandableRow
                        key={item.id}
                        title={format.text(item.q)}
                        expanded={open === item.id}
                        onChange={(expanded) => setOpen(expanded ? item.id : null)}
                        headingLevel={3}
                        testId={`${section.id}-${item.id}`}
                    >
                        <Typography color="text.secondary">{format.text(item.a)}</Typography>
                    </ExpandableRow>
                ))}
            </Stack>
        </ProductSection>
    );
};
