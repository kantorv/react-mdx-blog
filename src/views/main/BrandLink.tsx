import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Typography from '@mui/material/Typography';
import type { Theme } from '@mui/material/styles';
import AutoStoriesRoundedIcon from '@mui/icons-material/AutoStoriesRounded';
import { Link as RouterLink } from 'react-router';
import { useTranslation } from 'react-i18next';
import { visuallyHidden } from '../../design-system/components/a11y';
import { monospaceOf } from '../../design-system/theme';
import { SHELL_OPTIONS } from './shellOptions';

/**
 * **The brand** — the app's mark and name, a link home, at the start of both
 * layouts' headers (`Layout.tsx`, `FullPageLayout.tsx`). It pushes whatever
 * follows it to the bar's far end, in whichever direction that is. The mark
 * is the site's logo, an open book on an ink tile — the text colour, so it is
 * dark on a light page and light on a dark one, in every theme. Replace
 * `AutoStoriesRoundedIcon` (and `public/favicon.svg`, the share image) when a
 * site starts from the template (`CLAUDE.md`, "Starting a project's docs site").
 *
 * Beside the name, the site's version (`package.json`'s, which `release.yml`
 * sets on each release — `__APP_VERSION__`): a link to the repository's
 * releases when `SHELL_OPTIONS.repositoryUrl` names one, plain text when not.
 * Under the breakpoint it goes, with the name.
 */
export const BrandLink = ({ compact }: { compact: boolean }) => {
    const { t } = useTranslation();
    return (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, minWidth: 0, marginInlineEnd: 'auto' }}>
            <Box
                component={RouterLink}
                to="/"
                data-testid="layout-brand-link"
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1.25,
                    color: 'text.primary',
                    textDecoration: 'none',
                    minWidth: 0,
                }}
            >
                <Box
                    aria-hidden
                    sx={{
                        width: 30,
                        height: 30,
                        borderRadius: 1,
                        display: 'grid',
                        placeItems: 'center',
                        flexShrink: 0,
                        bgcolor: 'text.primary',
                        color: 'background.paper',
                    }}
                >
                    <AutoStoriesRoundedIcon fontSize="small" />
                </Box>
                {/*
                    Under the breakpoint the name goes out of sight rather than
                    away: the mark alone is the home link, and the words stay its
                    accessible name.
                */}
                <Typography
                    component="span"
                    sx={{
                        fontWeight: 800,
                        letterSpacing: '-0.01em',
                        ...(compact ? visuallyHidden : {}),
                    }}
                >
                    {t('app.brandText')}
                </Typography>
            </Box>
            {!compact && <SiteVersion />}
        </Box>
    );
};

/** The version chip's look: small, quiet, machine text read left to right in either language. */
const VERSION_SX = {
    typography: 'caption',
    fontFamily: (theme: Theme) => monospaceOf(theme),
    color: 'text.secondary',
    border: '1px solid',
    borderColor: 'divider',
    borderRadius: 1,
    paddingInline: 0.75,
    lineHeight: 1.6,
    whiteSpace: 'nowrap',
};

const SiteVersion = () => {
    const { t } = useTranslation();
    const version = `v${__APP_VERSION__}`;
    if (SHELL_OPTIONS.repositoryUrl === undefined) {
        return (
            <Box component="span" dir="ltr" data-testid="layout-version" sx={VERSION_SX}>
                {version}
            </Box>
        );
    }
    /* The name starts with what the link is for and ends with the words shown (WCAG 2.5.3). */
    return (
        <Link
            href={`${SHELL_OPTIONS.repositoryUrl}/releases`}
            target="_blank"
            rel="noopener noreferrer"
            underline="hover"
            data-testid="layout-version"
            sx={VERSION_SX}
        >
            <Box component="span" sx={visuallyHidden}>
                {t('shell.releaseNotes')}
            </Box>{' '}
            <span dir="ltr">{version}</span>
        </Link>
    );
};
