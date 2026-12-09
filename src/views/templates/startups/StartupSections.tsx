import { useState, type ReactNode } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import type { SvgIconComponent } from '@mui/icons-material';
import AccountTreeRoundedIcon from '@mui/icons-material/AccountTreeRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';
import BoltRoundedIcon from '@mui/icons-material/BoltRounded';
import BugReportRoundedIcon from '@mui/icons-material/BugReportRounded';
import CalendarMonthRoundedIcon from '@mui/icons-material/CalendarMonthRounded';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import CloudRoundedIcon from '@mui/icons-material/CloudRounded';
import CodeRoundedIcon from '@mui/icons-material/CodeRounded';
import DataObjectRoundedIcon from '@mui/icons-material/DataObjectRounded';
import DnsRoundedIcon from '@mui/icons-material/DnsRounded';
import EmailRoundedIcon from '@mui/icons-material/EmailRounded';
import ExtensionRoundedIcon from '@mui/icons-material/ExtensionRounded';
import FingerprintRoundedIcon from '@mui/icons-material/FingerprintRounded';
import GavelRoundedIcon from '@mui/icons-material/GavelRounded';
import GroupsRoundedIcon from '@mui/icons-material/GroupsRounded';
import HistoryRoundedIcon from '@mui/icons-material/HistoryRounded';
import HubRoundedIcon from '@mui/icons-material/HubRounded';
import InsightsRoundedIcon from '@mui/icons-material/InsightsRounded';
import KeyRoundedIcon from '@mui/icons-material/KeyRounded';
import LanguageRoundedIcon from '@mui/icons-material/LanguageRounded';
import LockRoundedIcon from '@mui/icons-material/LockRounded';
import MemoryRoundedIcon from '@mui/icons-material/MemoryRounded';
import MicRoundedIcon from '@mui/icons-material/MicRounded';
import NotificationsRoundedIcon from '@mui/icons-material/NotificationsRounded';
import PaletteRoundedIcon from '@mui/icons-material/PaletteRounded';
import PolicyRoundedIcon from '@mui/icons-material/PolicyRounded';
import PublicRoundedIcon from '@mui/icons-material/PublicRounded';
import ReplayRoundedIcon from '@mui/icons-material/ReplayRounded';
import RocketLaunchRoundedIcon from '@mui/icons-material/RocketLaunchRounded';
import RouteRoundedIcon from '@mui/icons-material/RouteRounded';
import ScheduleRoundedIcon from '@mui/icons-material/ScheduleRounded';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import SecurityRoundedIcon from '@mui/icons-material/SecurityRounded';
import ShieldRoundedIcon from '@mui/icons-material/ShieldRounded';
import SpeedRoundedIcon from '@mui/icons-material/SpeedRounded';
import StorageRoundedIcon from '@mui/icons-material/StorageRounded';
import SyncRoundedIcon from '@mui/icons-material/SyncRounded';
import TerminalRoundedIcon from '@mui/icons-material/TerminalRounded';
import TimelineRoundedIcon from '@mui/icons-material/TimelineRounded';
import ToggleOnRoundedIcon from '@mui/icons-material/ToggleOnRounded';
import TuneRoundedIcon from '@mui/icons-material/TuneRounded';
import VisibilityRoundedIcon from '@mui/icons-material/VisibilityRounded';
import WebhookRoundedIcon from '@mui/icons-material/WebhookRounded';
import { visuallyHidden } from '../../../design-system/components/a11y';
import { useTranslation } from 'react-i18next';
import { PricingCard } from '../../../blocks/marketing';
import { CodeBlock, ProseTable } from '../../../design-system/components/content';
import { CopyField, SegmentedToggle, SliderField } from '../../../design-system/components/forms';
import { ExpandableRow } from '../../../design-system/components/lists';
import { PanelTabs, tabPanelProps } from '../../../design-system/components/tabs';
import { seriesColor } from '../../../design-system/theme';
import { FeatureRow, FigureList } from '../product-page/ProductPageParts';
import { Band, EmailCapture, SiteCalls, Wrap } from './StartupParts';
import { headlineFont, radiusOf, tint, useSiteActions, useStartup } from './startupSite';
import { StartupPicture } from './StartupPictures';
import { useStartupFormat } from './startupFormat';
import type { Look, Section, Text } from './startupTypes';

/** The icons a site's sections name, by the name its data uses. */
const ICONS: Record<string, SvgIconComponent> = {
    ai: AutoAwesomeRoundedIcon,
    api: WebhookRoundedIcon,
    bolt: BoltRoundedIcon,
    branch: AccountTreeRoundedIcon,
    bug: BugReportRoundedIcon,
    calendar: CalendarMonthRoundedIcon,
    cloud: CloudRoundedIcon,
    code: CodeRoundedIcon,
    data: DataObjectRoundedIcon,
    database: StorageRoundedIcon,
    email: EmailRoundedIcon,
    extension: ExtensionRoundedIcon,
    fingerprint: FingerprintRoundedIcon,
    flag: ToggleOnRoundedIcon,
    gavel: GavelRoundedIcon,
    globe: PublicRoundedIcon,
    history: HistoryRoundedIcon,
    hub: HubRoundedIcon,
    insights: InsightsRoundedIcon,
    key: KeyRoundedIcon,
    language: LanguageRoundedIcon,
    lock: LockRoundedIcon,
    memory: MemoryRoundedIcon,
    mic: MicRoundedIcon,
    notifications: NotificationsRoundedIcon,
    palette: PaletteRoundedIcon,
    policy: PolicyRoundedIcon,
    replay: ReplayRoundedIcon,
    rocket: RocketLaunchRoundedIcon,
    route: RouteRoundedIcon,
    schedule: ScheduleRoundedIcon,
    search: SearchRoundedIcon,
    security: SecurityRoundedIcon,
    server: DnsRoundedIcon,
    shield: ShieldRoundedIcon,
    speed: SpeedRoundedIcon,
    sync: SyncRoundedIcon,
    team: GroupsRoundedIcon,
    terminal: TerminalRoundedIcon,
    timeline: TimelineRoundedIcon,
    tune: TuneRoundedIcon,
    visibility: VisibilityRoundedIcon,
};

/** An icon on a small tile of the site's accent. Decoration: the words beside it carry the meaning. */
const IconTile = ({ name, look }: { name: string; look: Look }) => {
    const Icon = ICONS[name] ?? BoltRoundedIcon;
    return (
        <Box
            aria-hidden
            sx={(theme) => ({
                width: 40,
                height: 40,
                borderRadius: radiusOf(look),
                display: 'grid',
                placeItems: 'center',
                color: seriesColor(theme, look.slot),
                bgcolor: tint(seriesColor(theme, look.slot), 0.14),
                mb: 2,
            })}
        >
            <Icon fontSize="small" />
        </Box>
    );
};

/** A card in the site's corners. */
const Card = ({ children, sx, testId, component = 'div' }: { children: ReactNode; sx?: object; testId?: string; component?: React.ElementType }) => {
    const { look } = useStartup();
    return (
        <Box component={component} data-testid={testId} sx={{ p: { xs: 2.5, md: 3 }, borderRadius: radiusOf(look), border: '1px solid', borderColor: 'divider', bgcolor: 'background.paper', height: '100%', minWidth: 0, ...sx }}>
            {children}
        </Box>
    );
};

/** A grid of so many columns from `md` (two from `sm`, one under it). */
const Grid = ({ columns, children, component = 'div', gap = 2 }: { columns: number; children: ReactNode; component?: React.ElementType; gap?: number }) => (
    <Box
        component={component}
        sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gap, gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: columns > 1 ? 'repeat(2, minmax(0, 1fr))' : 'minmax(0, 1fr)', md: `repeat(${columns}, minmax(0, 1fr))` } }}
    >
        {children}
    </Box>
);

const H3 = ({ children, sx }: { children: ReactNode; sx?: object }) => {
    const { look } = useStartup();
    return (
        <Typography component="h3" sx={{ fontFamily: headlineFont(look), fontWeight: look.type === 'serif' ? 400 : 700, fontSize: look.type === 'serif' ? '1.5rem' : '1.125rem', lineHeight: 1.25, mb: 1, ...sx }}>
            {children}
        </Typography>
    );
};

/**
 * **A section's frame** — a `section` named by its `h2` (an anchor), on its
 * band, the heading centred or at the start by the look, a line over it and
 * one under it.
 */
const Frame = ({ section, children, small = false, narrow = false }: { section: Section; children: ReactNode; small?: boolean; narrow?: boolean }) => {
    const { look } = useStartup();
    const format = useStartupFormat();
    const centred = look.align === 'center';
    const serif = look.type === 'serif';
    return (
        <Band
            band={section.band}
            component="section"
            id={section.id}
            aria-labelledby={`${section.id}-heading`}
            testId={`startup-${section.id}`}
            sx={{ py: small ? { xs: 4, md: 5 } : { xs: 6, md: 10 }, scrollMarginTop: 72 }}
        >
            <Wrap narrow={narrow}>
                <Box sx={{ mb: small ? 3 : { xs: 4, md: 6 }, ...(centred || small ? { textAlign: 'center', maxWidth: 720, mx: 'auto' } : { maxWidth: 760 }) }}>
                    {section.eyebrow !== undefined && (
                        <Typography component="p" variant="overline" sx={(theme) => ({ color: 'text.secondary', fontWeight: 700, letterSpacing: '0.14em', mb: 1, ...(look.type !== 'sans' ? { fontFamily: theme.typography.fontFamilyMonospace } : {}) })}>
                            {format.text(section.eyebrow)}
                        </Typography>
                    )}
                    <Typography
                        id={`${section.id}-heading`}
                        component="h2"
                        sx={
                            small
                                ? { fontSize: '0.9375rem', fontWeight: 600, color: 'text.secondary' }
                                : { fontFamily: headlineFont(look), fontWeight: serif ? 400 : look.type === 'mono' ? 600 : 800, letterSpacing: serif ? 0 : '-0.025em', lineHeight: 1.1, fontSize: { xs: '1.875rem', md: serif ? '3rem' : '2.5rem' }, textWrap: 'balance', ...(look.caps ? { textTransform: 'uppercase', fontWeight: 900 } : {}) }
                        }
                    >
                        {format.text(section.heading)}
                    </Typography>
                    {section.intro !== undefined && (
                        <Typography color="text.secondary" sx={{ mt: 1.5, fontSize: { md: '1.0625rem' }, lineHeight: 1.6 }}>
                            {format.text(section.intro)}
                        </Typography>
                    )}
                </Box>
                {children}
            </Wrap>
        </Band>
    );
};

/** A yes, a no, or words in a comparison's cell; a tick and a cross are named in words. */
const Cell = ({ value }: { value: boolean | Text }) => {
    const { t } = useTranslation();
    const format = useStartupFormat();
    if (typeof value !== 'boolean') return <>{format.text(value)}</>;
    const Icon = value ? CheckRoundedIcon : CloseRoundedIcon;
    return (
        <Box component="span" sx={{ display: 'inline-flex', color: value ? 'success.main' : 'text.disabled' }}>
            <Icon fontSize="small" aria-hidden />
            <Box component="span" sx={visuallyHidden}>
                {value ? t('templates.startups.yes') : t('templates.startups.no')}
            </Box>
        </Box>
    );
};

/** **One section of a startup's page**, by its kind. `flip` starts its word-beside-picture rows on the other side. */
export const StartupSection = ({ section }: { section: Section }) => {
    const { t } = useTranslation();
    const startup = useStartup();
    const format = useStartupFormat();
    const actions = useSiteActions();
    const { look } = startup;
    const slot = look.slot;
    switch (section.kind) {
        case 'logos':
            if (section.grid)
                return (
                    <Frame section={section} small>
                        <Box
                            component="ul"
                            aria-labelledby={`${section.id}-heading`}
                            sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gridTemplateColumns: { xs: 'repeat(2, minmax(0, 1fr))', md: 'repeat(5, minmax(0, 1fr))' }, borderTop: '1px solid', borderInlineStart: '1px solid', borderColor: 'divider' }}
                        >
                            {section.names.map((name) => (
                                <Box component="li" key={name} sx={{ display: 'grid', placeItems: 'center', minHeight: 96, px: 2, borderBottom: '1px solid', borderInlineEnd: '1px solid', borderColor: 'divider', fontWeight: 700, fontSize: '1.0625rem', textAlign: 'center' }}>
                                    <bdi>{name}</bdi>
                                </Box>
                            ))}
                        </Box>
                    </Frame>
                );
            return (
                <Frame section={section} small>
                    <Box component="ul" aria-labelledby={`${section.id}-heading`} sx={{ listStyle: 'none', m: 0, p: 0, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', columnGap: { xs: 4, md: 7 }, rowGap: 2 }}>
                        {section.names.map((name, index) => (
                            <Box
                                component="li"
                                key={name}
                                sx={{
                                    color: 'text.secondary',
                                    fontWeight: 800,
                                    fontSize: '1.25rem',
                                    letterSpacing: index % 3 === 0 ? '-0.04em' : index % 3 === 1 ? '0.08em' : 0,
                                    textTransform: index % 3 === 1 ? 'uppercase' : 'none',
                                    fontFamily: (theme) => (index % 4 === 2 ? 'Georgia, serif' : index % 4 === 3 ? theme.typography.fontFamilyMonospace : theme.typography.fontFamily),
                                }}
                            >
                                <bdi>{name}</bdi>
                            </Box>
                        ))}
                    </Box>
                </Frame>
            );
        case 'statement':
            return (
                <Band band={section.band} component="section" id={section.id} aria-labelledby={`${section.id}-heading`} testId={`startup-${section.id}`} sx={{ py: { xs: 7, md: 12 }, scrollMarginTop: 72 }}>
                    <Wrap>
                        {section.eyebrow !== undefined && (
                            <Typography component="p" sx={(theme) => ({ fontFamily: theme.typography.fontFamilyMonospace, textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: '0.8125rem', color: 'text.secondary', mb: 2 })}>
                                {format.text(section.eyebrow)}
                            </Typography>
                        )}
                        <Typography
                            id={`${section.id}-heading`}
                            component="h2"
                            sx={{ maxWidth: 980, fontFamily: headlineFont(look), fontWeight: look.type === 'serif' ? 400 : 700, letterSpacing: look.type === 'serif' ? 0 : '-0.03em', lineHeight: 1.15, fontSize: { xs: '1.75rem', md: look.type === 'serif' ? '3.25rem' : '2.75rem' }, textWrap: 'pretty' }}
                        >
                            {format.text(section.heading)}{' '}
                            <Box component="span" sx={{ color: 'text.secondary' }}>
                                {format.text(section.dim)}
                            </Box>
                        </Typography>
                    </Wrap>
                </Band>
            );
        case 'values':
            return (
                <Frame section={section}>
                    <Grid columns={Math.min(3, section.items.length)} component="ul">
                        {section.items.map((item) => (
                            <li key={item.id}>
                                <Card component="article" testId={`value-${item.id}`} sx={{ p: 0, overflow: 'hidden' }}>
                                    <Box component="dl" sx={{ m: 0, px: 2.5, py: 1.5, display: 'grid', gridTemplateColumns: 'auto minmax(0, 1fr)', columnGap: 1.5, rowGap: 0.25, bgcolor: 'background.sunken', borderBlockEnd: '1px solid', borderColor: 'divider', fontSize: '0.8125rem' }}>
                                        <Box component="dt" sx={{ color: 'text.secondary' }}>
                                            {t('templates.startups.from')}
                                        </Box>
                                        <Box component="dd" sx={{ m: 0 }} dir="ltr">
                                            <bdi>{item.from}</bdi>
                                        </Box>
                                        <Box component="dt" sx={{ color: 'text.secondary' }}>
                                            {t('templates.startups.date')}
                                        </Box>
                                        <Box component="dd" sx={{ m: 0 }}>
                                            <time dateTime={item.date}>{format.day(item.date)}</time>
                                        </Box>
                                    </Box>
                                    <Box sx={{ p: 2.5 }}>
                                        <H3>{format.text(item.title)}</H3>
                                        <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                                            {format.text(item.text)}
                                        </Typography>
                                    </Box>
                                </Card>
                            </li>
                        ))}
                    </Grid>
                </Frame>
            );
        case 'agentPrompt':
            return (
                <Frame section={section} narrow>
                    <Card>
                        <CopyField label={t('templates.startups.prompt')} value={section.prompt} copyLabel={t('templates.startups.copy')} copiedLabel={t('templates.startups.copied')} failedLabel={t('templates.startups.copyFailed')} testId={`${section.id}-prompt`} />
                        {section.points !== undefined && (
                            <Box component="ul" sx={{ listStyle: 'none', m: 0, mt: 2.5, p: 0, display: 'grid', gap: 1 }}>
                                {section.points.map((point) => (
                                    <Box component="li" key={format.text(point)} sx={{ display: 'flex', gap: 1, alignItems: 'flex-start' }}>
                                        <CheckRoundedIcon fontSize="small" aria-hidden sx={(theme) => ({ color: seriesColor(theme, slot), mt: 0.25 })} />
                                        <Typography variant="body2">{format.text(point)}</Typography>
                                    </Box>
                                ))}
                            </Box>
                        )}
                    </Card>
                </Frame>
            );
        case 'bento':
            return (
                <Frame section={section}>
                    <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gap: 2, gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'repeat(3, minmax(0, 1fr))' } }}>
                        {section.tiles.map((tile) => (
                            <Box component="li" key={tile.id} sx={{ gridColumn: { md: tile.wide ? 'span 2' : 'span 1' }, minWidth: 0 }}>
                                <Card testId={`bento-${tile.id}`} sx={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                                    {tile.icon !== undefined && <IconTile name={tile.icon} look={look} />}
                                    {tile.figure !== undefined && (
                                        <Typography sx={(theme) => ({ fontFamily: headlineFont(look), fontWeight: 800, fontSize: '2.75rem', lineHeight: 1, mb: 1.5, color: seriesColor(theme, slot) })}>
                                            <bdi>{tile.figure}</bdi>
                                        </Typography>
                                    )}
                                    <H3>{format.text(tile.title)}</H3>
                                    <Typography color="text.secondary" variant="body2" sx={{ lineHeight: 1.65 }}>
                                        {format.text(tile.text)}
                                    </Typography>
                                    {tile.picture !== undefined && (
                                        <Box sx={{ mt: 3, mb: { xs: -1, md: -1.5 }, flexGrow: 1, display: 'flex', alignItems: 'flex-end' }}>
                                            <Box sx={{ width: '100%' }}>
                                                <StartupPicture picture={tile.picture} slot={slot} testId={`bento-${tile.id}-picture`} />
                                            </Box>
                                        </Box>
                                    )}
                                </Card>
                            </Box>
                        ))}
                    </Box>
                </Frame>
            );
        case 'features':
            return (
                <Frame section={section}>
                    <Grid columns={section.items.length % 4 === 0 ? 4 : 3} component="ul">
                        {section.items.map((item) => (
                            <li key={format.text(item.title)}>
                                <Card>
                                    <IconTile name={item.icon} look={look} />
                                    <H3>{format.text(item.title)}</H3>
                                    <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.65 }}>
                                        {format.text(item.text)}
                                    </Typography>
                                </Card>
                            </li>
                        ))}
                    </Grid>
                </Frame>
            );
        case 'featureRows':
            return (
                <Frame section={section}>
                    {section.items.map((item, index) => (
                        <FeatureRow key={item.id} id={item.id} title={format.text(item.title)} text={format.text(item.text)} flip={index % 2 === 1} picture={<StartupPicture picture={item.picture} slot={slot} testId={`row-${item.id}-picture`} />}>
                            {item.points !== undefined && (
                                <Box component="ul" sx={{ listStyle: 'none', m: 0, mt: 2, p: 0, display: 'grid', gap: 1 }}>
                                    {item.points.map((point) => (
                                        <Box component="li" key={format.text(point)} sx={{ display: 'flex', gap: 1, alignItems: 'flex-start' }}>
                                            <CheckRoundedIcon fontSize="small" aria-hidden sx={(theme) => ({ color: seriesColor(theme, slot), mt: 0.25 })} />
                                            <Typography variant="body2">{format.text(point)}</Typography>
                                        </Box>
                                    ))}
                                </Box>
                            )}
                        </FeatureRow>
                    ))}
                </Frame>
            );
        case 'featureTabs':
            return <FeatureTabs section={section} />;
        case 'stats':
            return (
                <Frame section={section}>
                    <FigureList figures={section.figures.map((figure) => ({ id: figure.id, value: figure.value, label: format.text(figure.label) }))} testId={`${section.id}-figures`} />
                </Frame>
            );
        case 'quote':
            return (
                <Frame section={section} narrow>
                    <Box component="figure" sx={{ m: 0, textAlign: look.align === 'center' ? 'center' : 'start' }}>
                        <Typography component="blockquote" sx={{ m: 0, fontFamily: headlineFont(look), fontSize: { xs: '1.5rem', md: look.type === 'serif' ? '2.25rem' : '1.875rem' }, lineHeight: 1.3, fontWeight: look.type === 'serif' ? 400 : 600, fontStyle: look.type === 'serif' ? 'italic' : 'normal' }}>
                            “{format.text(section.quote)}”
                        </Typography>
                        <Typography component="figcaption" color="text.secondary" sx={{ mt: 3 }}>
                            <Box component="span" sx={{ fontWeight: 700, color: 'text.primary' }}>
                                <bdi>{section.name}</bdi>
                            </Box>
                            {' · '}
                            {format.text(section.role)}
                        </Typography>
                    </Box>
                </Frame>
            );
        case 'quotes':
            return (
                <Frame section={section}>
                    <Box sx={{ columnCount: { xs: 1, sm: 2, md: 3 }, columnGap: 2 }}>
                        {section.items.map((item) => (
                            <Box key={item.name} sx={{ breakInside: 'avoid', mb: 2 }}>
                                <Card component="figure" sx={{ m: 0 }}>
                                    <Typography component="blockquote" sx={{ m: 0, lineHeight: 1.6 }}>
                                        {format.text(item.quote)}
                                    </Typography>
                                    <Stack component="figcaption" direction="row" spacing={1.5} sx={{ mt: 2, alignItems: 'center' }}>
                                        <Box aria-hidden sx={(theme) => ({ width: 32, height: 32, borderRadius: '50%', display: 'grid', placeItems: 'center', fontWeight: 700, fontSize: '0.8125rem', color: 'common.white', bgcolor: seriesColor(theme, slot + (item.name.length % 3)) })}>
                                            {item.name.slice(0, 1)}
                                        </Box>
                                        <Box>
                                            <Typography variant="body2" sx={{ fontWeight: 700 }}>
                                                <bdi>{item.name}</bdi>
                                            </Typography>
                                            <Typography variant="caption" color="text.secondary">
                                                {format.text(item.role)}
                                            </Typography>
                                        </Box>
                                    </Stack>
                                </Card>
                            </Box>
                        ))}
                    </Box>
                </Frame>
            );
        case 'steps':
            return (
                <Frame section={section}>
                    <Box component="ol" sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gap: 3, gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: `repeat(${Math.min(section.items.length, 4)}, minmax(0, 1fr))` } }}>
                        {section.items.map((item, index) => (
                            <Box component="li" key={index} sx={{ borderTop: '3px solid', borderColor: (theme) => seriesColor(theme, slot), pt: 2, minWidth: 0 }}>
                                <Typography variant="overline" color="text.secondary" sx={{ fontWeight: 700 }} aria-hidden>
                                    {String(index + 1).padStart(2, '0')}
                                </Typography>
                                <H3>{format.text(item.title)}</H3>
                                <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.65 }}>
                                    {format.text(item.text)}
                                </Typography>
                                {item.code !== undefined && (
                                    <Box sx={{ mt: 1.5 }}>
                                        <CodeBlock label={format.text(item.title)} testId={`${section.id}-step-${index}`}>
                                            {item.code}
                                        </CodeBlock>
                                    </Box>
                                )}
                            </Box>
                        ))}
                    </Box>
                </Frame>
            );
        case 'code':
            return <CodeTabs section={section} />;
        case 'pricing':
            return <Pricing section={section} />;
        case 'calculator':
            return <Calculator section={section} />;
        case 'compare':
            return (
                <Frame section={section}>
                    <ProseTable label={format.text(section.heading)} testId={`${section.id}-table`}>
                        <thead>
                            <tr>
                                <th scope="col">{t('templates.startups.feature')}</th>
                                {section.columns.map((column) => (
                                    <th scope="col" key={format.text(column)}>
                                        {format.text(column)}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        {section.groups.map((group) => (
                            <tbody key={format.text(group.title)}>
                                <tr>
                                    <th scope="colgroup" colSpan={section.columns.length + 1} style={{ paddingTop: 20 }}>
                                        {format.text(group.title)}
                                    </th>
                                </tr>
                                {group.rows.map((row) => (
                                    <tr key={format.text(row.feature)}>
                                        <th scope="row" style={{ fontWeight: 400 }}>
                                            {format.text(row.feature)}
                                        </th>
                                        {row.values.map((value, column) => (
                                            <td key={column}>
                                                <Cell value={value} />
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        ))}
                    </ProseTable>
                </Frame>
            );
        case 'faq':
            return <Faq section={section} />;
        case 'cta':
            return (
                <Band band={section.band} component="section" id={section.id} aria-labelledby={`${section.id}-heading`} testId={`startup-${section.id}`} sx={{ py: { xs: 6, md: 10 }, scrollMarginTop: 72 }}>
                    <Wrap>
                        <Box
                            sx={(theme) => ({
                                textAlign: 'center',
                                px: { xs: 3, md: 6 },
                                py: { xs: 6, md: 9 },
                                borderRadius: radiusOf(look) * 2,
                                border: '1px solid',
                                borderColor: 'divider',
                                backgroundImage: `radial-gradient(ellipse 60% 90% at 50% 120%, ${tint(seriesColor(theme, slot), 0.3)}, transparent 70%)`,
                            })}
                        >
                            <Typography id={`${section.id}-heading`} component="h2" sx={{ fontFamily: headlineFont(look), fontWeight: look.type === 'serif' ? 400 : 800, letterSpacing: look.type === 'serif' ? 0 : '-0.025em', fontSize: { xs: '2rem', md: '3rem' }, lineHeight: 1.1, mb: 2, textWrap: 'balance' }}>
                                {format.text(section.heading)}
                            </Typography>
                            <Typography color="text.secondary" sx={{ maxWidth: 560, mx: 'auto', mb: 4, fontSize: { md: '1.0625rem' } }}>
                                {format.text(section.text)}
                            </Typography>
                            <SiteCalls centred />
                        </Box>
                    </Wrap>
                </Band>
            );
        case 'changelog':
            return (
                <Frame section={section} narrow>
                    <Box component="ol" sx={{ listStyle: 'none', m: 0, p: 0 }}>
                        {section.entries.map((entry) => (
                            <Box
                                component="li"
                                key={entry.id}
                                data-testid={`changelog-${entry.id}`}
                                sx={{ display: 'grid', gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: '9rem minmax(0, 1fr)' }, gap: { xs: 1, sm: 3 }, py: 4, borderBlockStart: '1px solid', borderColor: 'divider' }}
                            >
                                <Box>
                                    <Typography variant="body2" color="text.secondary" component="p">
                                        <time dateTime={entry.date}>{format.day(entry.date)}</time>
                                    </Typography>
                                    {entry.version !== undefined && (
                                        <Chip size="small" variant="outlined" label={<bdi dir="ltr">{entry.version}</bdi>} sx={{ mt: 0.75, fontFamily: (theme) => theme.typography.fontFamilyMonospace }} />
                                    )}
                                </Box>
                                <Box sx={{ minWidth: 0 }}>
                                    <H3 sx={{ fontSize: look.type === 'serif' ? '1.75rem' : '1.375rem' }}>{format.text(entry.title)}</H3>
                                    {entry.tags !== undefined && (
                                        <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 0.75, mb: 1.5 }}>
                                            {entry.tags.map((tag) => (
                                                <Chip key={format.text(tag)} size="small" label={format.text(tag)} />
                                            ))}
                                        </Stack>
                                    )}
                                    <Typography color="text.secondary" sx={{ lineHeight: 1.7 }}>
                                        {format.text(entry.text)}
                                    </Typography>
                                    {entry.items !== undefined && (
                                        <Box component="ul" sx={{ m: 0, mt: 1.5, paddingInlineStart: 2.5, color: 'text.secondary', display: 'grid', gap: 0.5 }}>
                                            {entry.items.map((item) => (
                                                <li key={format.text(item)}>{format.text(item)}</li>
                                            ))}
                                        </Box>
                                    )}
                                </Box>
                            </Box>
                        ))}
                    </Box>
                </Frame>
            );
        case 'customers':
            return (
                <Frame section={section}>
                    <Grid columns={Math.min(3, section.stories.length)} component="ul">
                        {section.stories.map((story) => (
                            <li key={story.company}>
                                <Card component="article" sx={{ display: 'flex', flexDirection: 'column' }}>
                                    <Typography component="h3" sx={{ fontWeight: 800, fontSize: '1.25rem', letterSpacing: '-0.02em' }}>
                                        <bdi>{story.company}</bdi>
                                    </Typography>
                                    <Typography variant="caption" color="text.secondary" sx={{ mb: 2 }}>
                                        {format.text(story.industry)}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.65, flexGrow: 1 }}>
                                        {format.text(story.text)}
                                    </Typography>
                                    <Box component="dl" sx={{ m: 0, mt: 3, pt: 2, borderBlockStart: '1px solid', borderColor: 'divider', display: 'flex', flexDirection: 'column-reverse' }}>
                                        <Typography component="dt" variant="body2" color="text.secondary">
                                            {format.text(story.figureLabel)}
                                        </Typography>
                                        <Typography component="dd" sx={{ m: 0, fontFamily: headlineFont(look), fontWeight: 800, fontSize: '2rem' }}>
                                            <bdi>{story.figure}</bdi>
                                        </Typography>
                                    </Box>
                                </Card>
                            </li>
                        ))}
                    </Grid>
                </Frame>
            );
        case 'team':
            return (
                <Frame section={section}>
                    <Grid columns={4} component="ul">
                        {section.people.map((person, index) => (
                            <Stack component="li" key={person.name} direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
                                <Box aria-hidden sx={(theme) => ({ width: 48, height: 48, flexShrink: 0, borderRadius: look.corners === 'sharp' ? 1 : '50%', display: 'grid', placeItems: 'center', fontWeight: 700, color: 'common.white', bgcolor: seriesColor(theme, slot + index) })}>
                                    {person.name
                                        .split(' ')
                                        .map((part) => part.slice(0, 1))
                                        .join('')
                                        .slice(0, 2)}
                                </Box>
                                <Box sx={{ minWidth: 0 }}>
                                    <Typography sx={{ fontWeight: 700 }}>
                                        <bdi>{person.name}</bdi>
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        {format.text(person.role)}
                                    </Typography>
                                </Box>
                            </Stack>
                        ))}
                    </Grid>
                </Frame>
            );
        case 'story':
            return (
                <Frame section={section} narrow>
                    <Stack spacing={2.5}>
                        {section.paragraphs.map((paragraph, index) => (
                            <Typography key={index} sx={{ fontSize: { md: '1.125rem' }, lineHeight: 1.8, ...(look.type === 'serif' ? { fontFamily: headlineFont(look), fontSize: { md: '1.375rem' } } : {}) }}>
                                {format.text(paragraph)}
                            </Typography>
                        ))}
                    </Stack>
                </Frame>
            );
        case 'jobs':
            return (
                <Frame section={section} narrow>
                    <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0 }}>
                        {section.roles.map((role) => (
                            <Stack component="li" key={role.id} direction={{ xs: 'column', sm: 'row' }} sx={{ py: 2.5, gap: 1.5, alignItems: { sm: 'center' }, borderBlockEnd: '1px solid', borderColor: 'divider' }}>
                                <Box sx={{ flexGrow: 1 }}>
                                    <H3 sx={{ mb: 0.25 }}>{format.text(role.title)}</H3>
                                    <Typography variant="body2" color="text.secondary">
                                        {format.text(role.team)} · {format.text(role.place)}
                                    </Typography>
                                </Box>
                                <Button
                                    variant="outlined"
                                    color="inherit"
                                    endIcon={<ArrowForwardRoundedIcon sx={{ '[dir=rtl] &': { transform: 'scaleX(-1)' } }} />}
                                    onClick={() => actions.say(t('templates.startups.applySnack', { role: format.text(role.title) }))}
                                    aria-label={t('templates.startups.applyFor', { role: format.text(role.title) })}
                                    sx={{ borderColor: 'divider', textTransform: 'none' }}
                                >
                                    {t('templates.startups.apply')}
                                </Button>
                            </Stack>
                        ))}
                    </Box>
                </Frame>
            );
        case 'security':
            return (
                <Frame section={section}>
                    <Box component="ul" aria-label={t('templates.startups.certifications')} sx={{ listStyle: 'none', m: 0, mb: 4, p: 0, display: 'flex', flexWrap: 'wrap', gap: 1.5, justifyContent: look.align === 'center' ? 'center' : 'flex-start' }}>
                        {section.badges.map((badge) => (
                            <Box component="li" key={badge} sx={{ display: 'flex', alignItems: 'center', gap: 1, px: 2, py: 1, borderRadius: radiusOf(look), border: '1px solid', borderColor: 'divider', bgcolor: 'background.paper', fontWeight: 700 }}>
                                <ShieldRoundedIcon fontSize="small" aria-hidden sx={(theme) => ({ color: seriesColor(theme, slot) })} />
                                <bdi>{badge}</bdi>
                            </Box>
                        ))}
                    </Box>
                    <Grid columns={3} component="ul">
                        {section.items.map((item) => (
                            <li key={format.text(item.title)}>
                                <Card>
                                    <IconTile name={item.icon} look={look} />
                                    <H3>{format.text(item.title)}</H3>
                                    <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.65 }}>
                                        {format.text(item.text)}
                                    </Typography>
                                </Card>
                            </li>
                        ))}
                    </Grid>
                </Frame>
            );
        case 'integrations':
            return (
                <Frame section={section}>
                    <Grid columns={4} component="ul" gap={1.5}>
                        {section.items.map((item, index) => (
                            <Stack component="li" key={item.name} direction="row" spacing={1.5} sx={{ alignItems: 'center', p: 1.5, borderRadius: radiusOf(look), border: '1px solid', borderColor: 'divider', bgcolor: 'background.paper' }}>
                                <Box aria-hidden sx={(theme) => ({ width: 36, height: 36, flexShrink: 0, borderRadius: radiusOf(look), display: 'grid', placeItems: 'center', fontWeight: 800, color: 'common.white', bgcolor: seriesColor(theme, index) })}>
                                    {item.name.slice(0, 1)}
                                </Box>
                                <Box sx={{ minWidth: 0 }}>
                                    <Typography variant="body2" sx={{ fontWeight: 700 }}>
                                        <bdi>{item.name}</bdi>
                                    </Typography>
                                    <Typography variant="caption" color="text.secondary">
                                        {format.text(item.category)}
                                    </Typography>
                                </Box>
                            </Stack>
                        ))}
                    </Grid>
                </Frame>
            );
        case 'articles':
            return (
                <Frame section={section}>
                    <Grid columns={section.columns ?? 3} component="ul">
                        {section.items.map((item) => (
                            <li key={item.id}>
                                <Card component="article" sx={{ display: 'flex', flexDirection: 'column' }}>
                                    <Typography variant="overline" sx={(theme) => ({ fontWeight: 700, color: 'text.secondary', lineHeight: 1.6, mb: 1, '&::before': { content: '""', display: 'inline-block', width: 8, height: 8, borderRadius: '50%', bgcolor: seriesColor(theme, slot), marginInlineEnd: 1 } })}>
                                        {format.text(item.kind)}
                                    </Typography>
                                    <H3>{format.text(item.title)}</H3>
                                    <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.65, flexGrow: 1 }}>
                                        {format.text(item.text)}
                                    </Typography>
                                    <Stack direction="row" sx={{ mt: 2.5, alignItems: 'center', justifyContent: 'space-between', gap: 1 }}>
                                        {item.date !== undefined ? (
                                            <Typography variant="caption" color="text.secondary">
                                                <time dateTime={item.date}>{format.day(item.date)}</time>
                                            </Typography>
                                        ) : (
                                            <span />
                                        )}
                                        <Button
                                            size="small"
                                            endIcon={<ArrowForwardRoundedIcon sx={{ '[dir=rtl] &': { transform: 'scaleX(-1)' } }} />}
                                            onClick={() => actions.say(t('templates.startups.readSnack', { title: format.text(item.title) }))}
                                            aria-label={t('templates.startups.readNamed', { title: format.text(item.title) })}
                                            sx={{ textTransform: 'none', fontWeight: 600 }}
                                        >
                                            {t('templates.startups.read')}
                                        </Button>
                                    </Stack>
                                </Card>
                            </li>
                        ))}
                    </Grid>
                </Frame>
            );
        case 'newsletter':
            return (
                <Band band={section.band} component="section" id={section.id} aria-labelledby={`${section.id}-heading`} testId={`startup-${section.id}`} sx={{ py: { xs: 5, md: 8 }, scrollMarginTop: 72 }}>
                    <Wrap>
                        <Card sx={{ p: { xs: 3, md: 5 }, display: 'grid', gap: 4, alignItems: 'center', gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 1fr) minmax(0, 1fr)' } }}>
                            <Box>
                                <Typography id={`${section.id}-heading`} component="h2" sx={{ fontFamily: headlineFont(look), fontWeight: look.type === 'serif' ? 400 : 700, fontSize: { xs: '1.5rem', md: '1.875rem' }, lineHeight: 1.2, mb: 1.5 }}>
                                    {format.text(section.heading)}
                                </Typography>
                                <Typography color="text.secondary">{format.text(section.text)}</Typography>
                            </Box>
                            <Box>
                                <EmailCapture button={t('templates.startups.subscribe')} testId={`${section.id}-form`} />
                                {section.note !== undefined && (
                                    <Typography variant="caption" color="text.secondary" component="p" sx={{ mt: 1 }}>
                                        {format.text(section.note)}
                                    </Typography>
                                )}
                            </Box>
                        </Card>
                    </Wrap>
                </Band>
            );
        case 'regions':
            return (
                <Frame section={section}>
                    <Grid columns={4} component="ul" gap={1.5}>
                        {section.items.map((item) => (
                            <Stack component="li" key={item.code} direction="row" sx={{ justifyContent: 'space-between', alignItems: 'baseline', gap: 1, px: 2, py: 1.5, borderRadius: radiusOf(look), border: '1px solid', borderColor: 'divider', bgcolor: 'background.paper' }}>
                                <Box sx={{ minWidth: 0 }}>
                                    <Typography variant="body2" sx={{ fontWeight: 700 }}>
                                        {format.text(item.city)}
                                    </Typography>
                                    <Typography variant="caption" color="text.secondary" dir="ltr" sx={{ fontFamily: (theme) => theme.typography.fontFamilyMonospace }}>
                                        {item.code}
                                    </Typography>
                                </Box>
                                <Typography variant="body2" color="text.secondary">
                                    {t('templates.startups.pictures.ms', { ms: format.whole(item.ms) })}
                                </Typography>
                            </Stack>
                        ))}
                    </Grid>
                </Frame>
            );
        case 'beforeAfter':
            return (
                <Frame section={section}>
                    <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'repeat(2, minmax(0, 1fr))' } }}>
                        {(['before', 'after'] as const).map((side) => {
                            const column = section[side];
                            const after = side === 'after';
                            return (
                                <Card key={side} testId={`${section.id}-${side}`} sx={(theme: Parameters<typeof seriesColor>[0]) => ({ ...(after ? { borderColor: seriesColor(theme, slot), borderWidth: 2 } : { bgcolor: 'background.sunken' }) })}>
                                    <Typography component="h3" variant="overline" sx={{ fontWeight: 700, letterSpacing: '0.12em', color: after ? 'text.primary' : 'text.secondary', mb: 2, display: 'block' }}>
                                        {format.text(column.label)}
                                    </Typography>
                                    <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gap: 1.5 }}>
                                        {column.points.map((point) => (
                                            <Box component="li" key={format.text(point)} sx={{ display: 'flex', gap: 1.25, alignItems: 'flex-start' }}>
                                                {after ? (
                                                    <CheckRoundedIcon fontSize="small" aria-hidden sx={(theme) => ({ color: seriesColor(theme, slot), mt: 0.25 })} />
                                                ) : (
                                                    <CloseRoundedIcon fontSize="small" aria-hidden sx={{ color: 'text.disabled', mt: 0.25 }} />
                                                )}
                                                <Typography color={after ? 'text.primary' : 'text.secondary'}>{format.text(point)}</Typography>
                                            </Box>
                                        ))}
                                    </Box>
                                </Card>
                            );
                        })}
                    </Box>
                </Frame>
            );
        case 'prompts':
            return (
                <Frame section={section}>
                    <Box sx={{ display: 'grid', gap: { xs: 4, md: 6 }, alignItems: 'start', gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 1fr) minmax(0, 1fr)' } }}>
                        <Box component="ul" aria-label={t('templates.startups.asks')} sx={{ listStyle: 'none', m: 0, p: 0 }}>
                            {section.asks.map((ask) => (
                                <Box component="li" key={format.text(ask)} sx={(theme) => ({ py: 2, borderBlockEnd: '1px solid', borderColor: 'divider', '&::before': { content: '"→"', color: seriesColor(theme, slot), marginInlineEnd: 1.5, display: 'inline-block', '[dir=rtl] &': { transform: 'scaleX(-1)' } } })}>
                                    <Typography component="q" sx={{ fontSize: '1.125rem', fontFamily: headlineFont(look) }}>
                                        {format.text(ask)}
                                    </Typography>
                                </Box>
                            ))}
                        </Box>
                        <StartupPicture picture={section.reply} slot={slot} testId={`${section.id}-reply`} />
                    </Box>
                </Frame>
            );
        case 'investors':
            return (
                <Frame section={section} small>
                    {section.text !== undefined && (
                        <Typography color="text.secondary" sx={{ textAlign: 'center', maxWidth: 620, mx: 'auto', mb: 3 }}>
                            {format.text(section.text)}
                        </Typography>
                    )}
                    <Box component="ul" aria-labelledby={`${section.id}-heading`} sx={{ listStyle: 'none', m: 0, p: 0, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 1.5 }}>
                        {section.names.map((name) => (
                            <Box component="li" key={name} sx={{ px: 2, py: 1, borderRadius: radiusOf(look), border: '1px solid', borderColor: 'divider', fontWeight: 700 }}>
                                <bdi>{name}</bdi>
                            </Box>
                        ))}
                    </Box>
                </Frame>
            );
        case 'milestones':
            return (
                <Frame section={section}>
                    <Box component="ol" sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gap: 2, gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: `repeat(${Math.min(section.items.length, 5)}, minmax(0, 1fr))` } }}>
                        {section.items.map((item) => (
                            <Box component="li" key={item.id} sx={(theme) => ({ position: 'relative', pt: 3, borderBlockStart: '2px solid', borderColor: 'divider', '&::before': { content: '""', position: 'absolute', top: -7, insetInlineStart: 0, width: 12, height: 12, borderRadius: '50%', bgcolor: seriesColor(theme, slot) } })}>
                                <Typography variant="body2" sx={{ fontWeight: 700, mb: 0.5 }}>
                                    <time dateTime={item.date}>{format.day(item.date)}</time>
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    {format.text(item.text)}
                                </Typography>
                            </Box>
                        ))}
                    </Box>
                </Frame>
            );
    }
};

/** A picture per tab, its words beside it. */
const FeatureTabs = ({ section }: { section: Extract<Section, { kind: 'featureTabs' }> }) => {
    const { look } = useStartup();
    const format = useStartupFormat();
    const [tab, setTab] = useState(section.tabs[0]?.id ?? '');
    const current = section.tabs.find((entry) => entry.id === tab) ?? section.tabs[0];
    const prefix = `${section.id}-tab`;
    return (
        <Frame section={section}>
            <Box sx={{ display: 'flex', justifyContent: look.align === 'center' ? 'center' : 'flex-start', mb: 3 }}>
                <PanelTabs tabs={section.tabs.map((entry) => ({ id: entry.id, label: format.text(entry.label) }))} value={current.id} onChange={setTab} ariaLabel={format.text(section.heading)} idPrefix={prefix} testId={`${section.id}-tabs`} />
            </Box>
            <Box {...tabPanelProps(prefix, current.id)} sx={{ display: 'grid', gap: { xs: 3, md: 6 }, alignItems: 'center', gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 2fr) minmax(0, 3fr)' } }}>
                <Box>
                    <H3 sx={{ fontSize: '1.5rem' }}>{format.text(current.title)}</H3>
                    <Typography color="text.secondary" sx={{ lineHeight: 1.7 }}>
                        {format.text(current.text)}
                    </Typography>
                </Box>
                <StartupPicture picture={current.picture} slot={look.slot} testId={`${section.id}-picture`} />
            </Box>
        </Frame>
    );
};

/** The same call in several languages, a tab each; code is left to right in every language. */
const CodeTabs = ({ section }: { section: Extract<Section, { kind: 'code' }> }) => {
    const format = useStartupFormat();
    const { t } = useTranslation();
    const [tab, setTab] = useState(section.tabs[0]?.id ?? '');
    const current = section.tabs.find((entry) => entry.id === tab) ?? section.tabs[0];
    const prefix = `${section.id}-lang`;
    return (
        <Frame section={section} narrow>
            <PanelTabs tabs={section.tabs.map((entry) => ({ id: entry.id, label: entry.label }))} value={current.id} onChange={setTab} size="compact" ariaLabel={t('templates.startups.languages')} idPrefix={prefix} testId={`${section.id}-tabs`} />
            <Box {...tabPanelProps(prefix, current.id)} sx={{ pt: 1.5 }}>
                <CodeBlock label={format.text(section.heading)} language={current.language} testId={`${section.id}-code`}>
                    {current.code}
                </CodeBlock>
            </Box>
        </Frame>
    );
};

/** The plans as cards; a monthly / yearly switch when any plan's yearly price differs. */
const Pricing = ({ section }: { section: Extract<Section, { kind: 'pricing' }> }) => {
    const { t } = useTranslation();
    const format = useStartupFormat();
    const actions = useSiteActions();
    const startup = useStartup();
    const yearlyDiffers = section.plans.some((plan) => plan.yearly !== undefined && plan.yearly !== plan.monthly);
    const [billing, setBilling] = useState<'monthly' | 'yearly'>('monthly');
    return (
        <Frame section={section}>
            {yearlyDiffers && (
                <Box sx={{ display: 'flex', justifyContent: 'center', mb: 4 }}>
                    <SegmentedToggle
                        options={[
                            { value: 'monthly', label: t('templates.startups.monthly') },
                            { value: 'yearly', label: t('templates.startups.yearly') },
                        ]}
                        value={billing}
                        onChange={setBilling}
                        ariaLabel={t('templates.startups.billing')}
                        testId={`${section.id}-billing`}
                    />
                </Box>
            )}
            <Box sx={{ display: 'grid', gap: 2, alignItems: 'stretch', gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'repeat(2, minmax(0, 1fr))', md: `repeat(${Math.min(section.plans.length, 4)}, minmax(0, 1fr))` } }}>
                {section.plans.map((plan) => {
                    const price = billing === 'yearly' && plan.yearly !== undefined ? plan.yearly : plan.monthly;
                    return (
                        <PricingCard
                            key={plan.id}
                            plan={{ id: plan.id, name: format.text(plan.name), price, currency: 'USD', description: format.text(plan.description), features: plan.features.map(format.text), recommended: plan.recommended }}
                            actionLabel={format.text(plan.action)}
                            onAction={() => actions.say(t('templates.startups.planSnack', { name: startup.name, plan: format.text(plan.name) }))}
                            testId={`plan-${plan.id}`}
                        />
                    );
                })}
            </Box>
            {section.note !== undefined && (
                <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', mt: 3 }}>
                    {format.text(section.note)}
                </Typography>
            )}
        </Frame>
    );
};

/** A month's bill from the reader's own use: a slider per meter, each line and the total said as they change. */
const Calculator = ({ section }: { section: Extract<Section, { kind: 'calculator' }> }) => {
    const { t } = useTranslation();
    const format = useStartupFormat();
    const { look } = useStartup();
    const [values, setValues] = useState<Record<string, number>>(() => Object.fromEntries(section.meters.map((meter) => [meter.id, meter.start])));
    const lines = section.meters.map((meter) => {
        const value = values[meter.id] ?? meter.start;
        const billable = Math.max(0, value - meter.included);
        return { meter, value, cost: Math.ceil(billable / meter.per) * meter.price };
    });
    const total = section.base + lines.reduce((sum, line) => sum + line.cost, 0);
    return (
        <Frame section={section}>
            <Box sx={{ display: 'grid', gap: 4, gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 3fr) minmax(0, 2fr)' }, alignItems: 'start' }}>
                <Card>
                    <Stack spacing={3}>
                        {lines.map(({ meter, value }) => (
                            <SliderField
                                key={meter.id}
                                label={format.text(meter.label)}
                                value={value}
                                onChange={(next) => setValues((previous) => ({ ...previous, [meter.id]: next }))}
                                min={meter.min}
                                max={meter.max}
                                step={meter.step}
                                valueLabel={`${format.whole(value)} ${format.text(meter.unit)}`}
                                valueText={`${format.whole(value)} ${format.text(meter.unit)}`}
                                testId={`${section.id}-${meter.id}`}
                            />
                        ))}
                    </Stack>
                </Card>
                <Card sx={{ bgcolor: 'background.sunken' }}>
                    <Box component="dl" sx={{ m: 0, display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) auto', rowGap: 1.25, columnGap: 2 }}>
                        <Typography component="dt" variant="body2" color="text.secondary">
                            {t('templates.startups.calculator.base')}
                        </Typography>
                        <Typography component="dd" variant="body2" sx={{ m: 0, textAlign: 'end' }}>
                            <bdi>{format.money(section.base)}</bdi>
                        </Typography>
                        {lines.map(({ meter, cost }) => (
                            <Box key={meter.id} sx={{ display: 'contents' }}>
                                <Typography component="dt" variant="body2" color="text.secondary">
                                    {format.text(meter.label)}
                                    <Typography component="span" variant="caption" sx={{ display: 'block' }}>
                                        {t('templates.startups.calculator.rate', { included: format.whole(meter.included), price: format.money(meter.price), per: format.whole(meter.per), unit: format.text(meter.unit) })}
                                    </Typography>
                                </Typography>
                                <Typography component="dd" variant="body2" sx={{ m: 0, textAlign: 'end' }}>
                                    <bdi>{format.money(cost)}</bdi>
                                </Typography>
                            </Box>
                        ))}
                    </Box>
                    <Box sx={{ mt: 2.5, pt: 2, borderBlockStart: '1px solid', borderColor: 'divider' }} aria-live="polite" data-testid={`${section.id}-total`}>
                        <Typography variant="body2" color="text.secondary">
                            {t('templates.startups.calculator.total')}
                        </Typography>
                        <Typography sx={{ fontFamily: headlineFont(look), fontWeight: 800, fontSize: '2.5rem', lineHeight: 1.1 }}>
                            <bdi>{format.money(total)}</bdi>
                        </Typography>
                    </Box>
                </Card>
            </Box>
        </Frame>
    );
};

/** The questions: one open at a time. */
const Faq = ({ section }: { section: Extract<Section, { kind: 'faq' }> }) => {
    const format = useStartupFormat();
    const [open, setOpen] = useState<string | null>(section.items[0]?.id ?? null);
    return (
        <Frame section={section} narrow>
            <Stack spacing={1}>
                {section.items.map((item) => (
                    <ExpandableRow key={item.id} title={format.text(item.q)} expanded={open === item.id} onChange={(expanded) => setOpen(expanded ? item.id : null)} headingLevel={3} testId={`${section.id}-${item.id}`}>
                        <Typography color="text.secondary">{format.text(item.a)}</Typography>
                    </ExpandableRow>
                ))}
            </Stack>
        </Frame>
    );
};
