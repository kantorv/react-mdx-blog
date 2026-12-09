import { useState, type ReactNode } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import GitHubIcon from '@mui/icons-material/GitHub';
import StarRoundedIcon from '@mui/icons-material/StarRounded';
import { useTranslation } from 'react-i18next';
import { CodeBlock } from '../../../design-system/components/content';
import { useSnackbar } from '../../../design-system/components/feedback';
import { CopyField } from '../../../design-system/components/forms';
import { PanelTabs, tabPanelProps } from '../../../design-system/components/tabs';
import { seriesColor } from '../../../design-system/theme';
import { libraryEntry } from './libraryIndex';
import { useLibraryFormat } from './libraryFormat';
import type { Bench, Install, Library } from './libraryTypes';

/** The library's mark: its icon on a tile of its own colour. Decoration; its name is always beside it. */
export const LibraryMark = ({ library, size = 32 }: { library: Library; size?: number }) => {
    const entry = libraryEntry(library.id);
    const Icon = entry?.icon;
    return (
        <Box
            aria-hidden
            sx={(theme) => ({
                width: size,
                height: size,
                flexShrink: 0,
                borderRadius: 2,
                display: 'grid',
                placeItems: 'center',
                color: 'common.white',
                bgcolor: seriesColor(theme, entry?.slot ?? 0),
            })}
        >
            {Icon !== undefined && <Icon sx={{ fontSize: size * 0.6 }} />}
        </Box>
    );
};

/** The GitHub button every library page has: its star count; a template, so a snackbar says where a real one goes. */
export const GitHubButton = ({ library }: { library: Library }) => {
    const { t } = useTranslation();
    const format = useLibraryFormat();
    const { show } = useSnackbar();
    const stars = format.compact(library.stars);
    return (
        <Button
            variant="outlined"
            color="inherit"
            startIcon={<GitHubIcon />}
            endIcon={<StarRoundedIcon />}
            aria-label={t('templates.libraries.githubLabel', { name: library.name, stars })}
            onClick={() => show({ message: t('templates.libraries.githubSnack', { name: library.name }) })}
            sx={{ borderColor: 'divider' }}
            data-testid="library-github"
        >
            <bdi>{stars}</bdi>
        </Button>
    );
};

/** **The library's own bar**: mark, name and version; the page's sections; GitHub and "Get started". */
export const LibraryBar = ({ library, links }: { library: Library; links: readonly { href: string; label: string }[] }) => {
    const { t } = useTranslation();
    return (
        <Stack
            direction="row"
            data-testid="library-bar"
            sx={{ alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2, py: 1, mb: { xs: 1, md: 2 } }}
        >
            <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                <LibraryMark library={library} />
                <Typography sx={{ fontWeight: 700 }}>{library.name}</Typography>
                <Chip size="small" variant="outlined" label={<bdi dir="ltr">v{library.version}</bdi>} sx={{ fontFamily: (theme) => theme.typography.fontFamilyMonospace }} />
            </Stack>
            {links.length > 0 && (
                <Box component="nav" aria-label={t('templates.libraries.nav')}>
                    <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, display: 'flex', flexWrap: 'wrap', columnGap: 3, rowGap: 1 }}>
                        {links.map((link) => (
                            <li key={link.href}>
                                <Link href={link.href} underline="hover" color="text.secondary" sx={{ fontWeight: 500 }}>
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </Box>
                </Box>
            )}
            <Stack direction="row" spacing={1}>
                <GitHubButton library={library} />
                <Button variant="contained" href="#get-started" data-testid="library-start">
                    {t('templates.libraries.getStarted')}
                </Button>
            </Stack>
        </Stack>
    );
};

const MANAGERS = ['npm', 'pnpm', 'yarn', 'bun'] as const;

/**
 * **The install command**: one per package manager (or per system) in tabs
 * above a field to copy, as most library sites have it; a single command in
 * the field alone. `idPrefix` keeps two of them on one page apart.
 */
export const InstallCommand = ({ install, idPrefix }: { install: Install; idPrefix: string }) => {
    const { t } = useTranslation();
    const tabs =
        install.kind === 'managers'
            ? MANAGERS.map((id) => ({ id, label: id, command: install.commands[id] }))
            : install.kind === 'os'
              ? [
                    { id: 'unix', label: t('templates.libraries.os.unix'), command: install.unix },
                    { id: 'windows', label: t('templates.libraries.os.windows'), command: install.windows },
                ]
              : [];
    const [tab, setTab] = useState<string>(tabs[0]?.id ?? '');
    const field = (command: string) => (
        <CopyField
            label={t('templates.libraries.installLabel')}
            value={command}
            copyLabel={t('templates.libraries.copy')}
            copiedLabel={t('templates.libraries.copied')}
            failedLabel={t('templates.libraries.copyFailed')}
            testId={`${idPrefix}-command`}
        />
    );
    if (install.kind === 'single') return <Box data-testid={`${idPrefix}-install`}>{field(install.command)}</Box>;
    const current = tabs.find((entry) => entry.id === tab) ?? tabs[0];
    return (
        <Box data-testid={`${idPrefix}-install`}>
            <PanelTabs
                tabs={tabs.map(({ id, label }) => ({ id, label }))}
                value={current.id}
                onChange={setTab}
                size="compact"
                ariaLabel={install.kind === 'os' ? t('templates.libraries.osTabs') : t('templates.libraries.managerTabs')}
                idPrefix={idPrefix}
                testId={`${idPrefix}-tabs`}
            />
            <Box {...tabPanelProps(idPrefix, current.id)} sx={{ pt: 1.5 }}>
                {field(current.command)}
            </Box>
        </Box>
    );
};

/** A window around code: three dots and a title in a bar, the code under it. */
export const CodeWindow = ({ title, language, label, children, testId }: { title: string; language?: string; label: string; children: string; testId: string }) => (
    <Box data-testid={testId} sx={{ borderRadius: 3, border: '1px solid', borderColor: 'divider', bgcolor: 'background.paper', boxShadow: 6, overflow: 'hidden' }}>
        <Stack direction="row" sx={{ alignItems: 'center', gap: 1.5, px: 1.5, py: 1, borderBottom: '1px solid', borderColor: 'divider', bgcolor: 'background.sunken' }}>
            <Stack direction="row" spacing={0.75} aria-hidden>
                {[0, 1, 2].map((dot) => (
                    <Box key={dot} sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: 'action.selected' }} />
                ))}
            </Stack>
            <Typography variant="caption" color="text.secondary" dir="ltr" sx={{ fontFamily: (theme) => theme.typography.fontFamilyMonospace }}>
                {title}
            </Typography>
        </Stack>
        <Box sx={{ p: 1.5 }}>
            <CodeBlock label={label} language={language} testId={`${testId}-code`}>
                {children}
            </CodeBlock>
        </Box>
    </Box>
);

/**
 * **A benchmark as bars**: each contender's result, its bar as long as its
 * share of the largest, the library's in its colour and the rest muted. A
 * list named by the benchmark; every figure is text beside its bar, and the
 * caption says which way is better.
 */
export const BenchBars = ({ bench, slot, testId }: { bench: Bench; slot: number; testId: string }) => {
    const { t } = useTranslation();
    const format = useLibraryFormat();
    const max = Math.max(...bench.rows.map((row) => row.value));
    return (
        <Box data-testid={testId}>
            <Box component="ul" aria-label={format.text(bench.label)} sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gap: 1.25 }}>
                {bench.rows.map((row, index) => (
                    <Box
                        component="li"
                        key={row.name}
                        sx={{ display: 'grid', gridTemplateColumns: 'minmax(0, 9rem) minmax(0, 1fr) auto', alignItems: 'center', gap: 1.5 }}
                    >
                        <Typography variant="body2" dir="ltr" sx={{ fontWeight: index === 0 ? 700 : 400, textAlign: 'start', fontFamily: (theme) => theme.typography.fontFamilyMonospace }}>
                            {row.name}
                        </Typography>
                        <Box aria-hidden sx={{ height: 12, borderRadius: 1, bgcolor: 'action.hover', overflow: 'hidden' }}>
                            <Box
                                sx={(theme) => ({
                                    height: '100%',
                                    width: `${Math.max(2, (row.value / max) * 100)}%`,
                                    borderRadius: 1,
                                    bgcolor: index === 0 ? seriesColor(theme, slot) : 'text.disabled',
                                })}
                            />
                        </Box>
                        <Typography variant="body2" sx={{ fontWeight: index === 0 ? 700 : 400, minWidth: '5ch', textAlign: 'end' }}>
                            <bdi>{format.decimal(row.value)}</bdi>
                        </Typography>
                    </Box>
                ))}
            </Box>
            <Typography variant="caption" color="text.secondary" component="p" sx={{ mt: 1.5 }}>
                {t(bench.lowerIsBetter ? 'templates.libraries.lowerBetter' : 'templates.libraries.higherBetter', { unit: format.text(bench.unit) })}
            </Typography>
        </Box>
    );
};

/** The figures a library page shows as badges (a docs home's row): version, licence, downloads, size. */
export const BadgeRow = ({ library }: { library: Library }) => {
    const { t } = useTranslation();
    const format = useLibraryFormat();
    const badges: { id: string; label: string; value: ReactNode }[] = [
        { id: 'version', label: t('templates.libraries.badges.version'), value: <bdi dir="ltr">v{library.version}</bdi> },
        { id: 'license', label: t('templates.libraries.badges.license'), value: <bdi dir="ltr">{library.license}</bdi> },
        { id: 'downloads', label: t('templates.libraries.badges.downloads'), value: <bdi>{format.compact(library.weeklyDownloads)}</bdi> },
        { id: 'stars', label: t('templates.libraries.badges.stars'), value: <bdi>{format.compact(library.stars)}</bdi> },
        ...(library.sizeKb !== undefined ? [{ id: 'size', label: t('templates.libraries.badges.size'), value: <bdi>{format.figure(library.sizeKb, 'kb')}</bdi> }] : []),
    ];
    return (
        <Box
            component="dl"
            data-testid="library-badges"
            sx={{ m: 0, display: 'flex', flexWrap: 'wrap', gap: 1, fontSize: '0.8125rem', fontFamily: (theme) => theme.typography.fontFamilyMonospace }}
        >
            {badges.map((badge) => (
                <Box key={badge.id} sx={{ display: 'inline-flex', borderRadius: 1, overflow: 'hidden', border: '1px solid', borderColor: 'divider' }}>
                    <Box component="dt" sx={{ px: 1, py: 0.25, bgcolor: 'background.sunken', color: 'text.secondary' }}>
                        {badge.label}
                    </Box>
                    <Box component="dd" sx={{ m: 0, px: 1, py: 0.25, fontWeight: 700 }}>
                        {badge.value}
                    </Box>
                </Box>
            ))}
        </Box>
    );
};

/** **The footer**: the mark and what the library is, its licence and makers, and a line saying all of it is invented. */
export const LibraryFooter = ({ library }: { library: Library }) => {
    const { t } = useTranslation();
    const format = useLibraryFormat();
    return (
        <Box component="footer" data-testid="library-footer" sx={{ mt: 4, pt: 4, borderTop: '1px solid', borderColor: 'divider' }}>
            <Stack direction={{ xs: 'column', sm: 'row' }} sx={{ justifyContent: 'space-between', gap: 2 }}>
                <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
                    <LibraryMark library={library} size={28} />
                    <Box>
                        <Typography sx={{ fontWeight: 700 }}>{library.name}</Typography>
                        <Typography variant="body2" color="text.secondary">
                            {format.text(library.kind)}
                        </Typography>
                    </Box>
                </Stack>
                <Box sx={{ maxWidth: 440 }}>
                    <Typography variant="body2" color="text.secondary">
                        {t('templates.libraries.footer', { license: library.license, who: library.maintainers })}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        {t('templates.libraries.invented')}
                    </Typography>
                </Box>
            </Stack>
        </Box>
    );
};
