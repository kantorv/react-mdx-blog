import { useEffect, useRef, useState } from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { Link as RouterLink, useLoaderData, useNavigationType, useParams } from 'react-router';
import { useTranslation } from 'react-i18next';
import { MissState } from '../../../design-system/components/states';
import { useOwnPageHeading, usePageTitle } from '../../main/pageTitle';
import { StartupHero } from './StartupHero';
import { Band, SiteBar, SiteFooter, Wrap } from './StartupParts';
import { backdropOf, darkScheme, StartupContext } from './startupSite';
import { StartupSection } from './StartupSections';
import { STARTUPS_BASE, startupPagePath } from './startupIndex';
import { useStartupFormat } from './startupFormat';
import type { SitePage, Startup } from './startupTypes';

/**
 * **A startup's mini-site** — a template, on the layout with no sidebar, one
 * route for all of them (`/templates/startups/:startupId/:pageId?`). Ten
 * made-up cloud and AI startups (`data/`), each after one to three real
 * sites, each with its own look (`Look`: scheme, face, backdrop, corners,
 * nav, accent — all the theme's) and two to four pages: its bar (mark, its
 * pages, sign in, its main call), a hero in the layout the page asks for,
 * the page's sections in order (`StartupSection`) and a footer. Moving
 * between a site's pages moves the focus to the new page's `h1` and the
 * window to the top, as a new page would. The page's name and the
 * startup's join the page title. An unknown startup or page is a miss with
 * a way back. The trail above it (`TemplateFrame`) leads to the gallery.
 * The research behind it is in `README.md`.
 */
const StartupMain = () => {
    const { pageId = '' } = useParams();
    // The route's loader brings the one site the address names (`data/load.ts`); `undefined` for an unknown id.
    const startup = useLoaderData<Startup | undefined>();
    const page = startup?.pages.find((entry) => entry.id === pageId);
    const format = useStartupFormat();
    usePageTitle(startup === undefined ? undefined : page === undefined || page.id === '' ? startup.name : `${format.text(page.nav)} · ${startup.name}`);
    if (startup === undefined || page === undefined) return <StartupMiss startup={startup} />;
    // Keyed by the site, so its tabs, open question and billing start afresh on another startup.
    return <StartupSite key={startup.id} startup={startup} page={page} />;
};

const StartupMiss = ({ startup }: { startup: Startup | undefined }) => {
    const { t } = useTranslation();
    useOwnPageHeading();
    // An unknown startup goes back to the gallery; an unknown page of a known one, to its home.
    return (
        <Box sx={{ width: '100%', maxWidth: 1160, alignSelf: 'center', py: 4 }}>
            <Typography component="h1" variant="h4" sx={{ fontWeight: 700, mb: 2 }}>
                {t(startup === undefined ? 'templates.startups.missingTitle' : 'templates.startups.missingPageTitle')}
            </Typography>
            <MissState
                backLabel={startup === undefined ? t('templates.startups.backTo', { name: t('nav.folders.startups') }) : t('templates.startups.backTo', { name: startup.name })}
                backLink={{ component: RouterLink, to: startup === undefined ? STARTUPS_BASE : startupPagePath(startup.id, '') }}
                testId="startup-missing"
            >
                {startup === undefined ? t('templates.startups.missing') : t('templates.startups.missingPage', { name: startup.name })}
            </MissState>
        </Box>
    );
};

const StartupSite = ({ startup, page }: { startup: Startup; page: SitePage }) => {
    const { look } = startup;
    const navigationType = useNavigationType();
    // How the site was reached, kept from its first render: a link, or the history's Back.
    const [openedByLink] = useState(() => navigationType !== 'POP');
    const first = useRef(true);
    // Opened by a link (from the gallery, scrolled down it): at the top. Another page of the same site: at its
    // top, the focus on its heading (the shell moves it only between screens). The history's Back leaves both.
    useEffect(() => {
        if (first.current) {
            first.current = false;
            if (openedByLink) window.scrollTo({ top: 0 });
            return;
        }
        window.scrollTo({ top: 0 });
        document.getElementById('startup-heading')?.focus({ preventScroll: true });
    }, [page.id, openedByLink]);
    const body = (
        <>
            <StartupHero key={page.id} hero={page.hero} />
            {page.sections.map((section) => (
                <StartupSection key={`${page.id}-${section.id}`} section={section} />
            ))}
        </>
    );
    return (
        <StartupContext.Provider value={startup}>
            <Box
                {...(look.scheme === 'dark' ? darkScheme : {})}
                data-testid={`startup-${startup.id}`}
                data-page={page.id === '' ? 'home' : page.id}
                sx={{
                    // The site runs edge to edge under the app's own strip: out to `main`'s padding.
                    alignSelf: 'stretch',
                    mx: { xs: -2, md: -3 },
                    mb: { xs: -4, md: -6 },
                    position: 'relative',
                    isolation: 'isolate',
                    bgcolor: 'background.default',
                    color: 'text.primary',
                    ...(look.scheme === 'dark' ? { colorScheme: 'dark' } : {}),
                }}
            >
                {look.frame === 'window' && <Box aria-hidden sx={[{ position: 'absolute', inset: 0, zIndex: -1, pointerEvents: 'none' }, backdropOf(look)]} />}
                <SiteBar pageId={page.id} />
                {look.frame === 'window' ? (
                    <Wrap sx={{ py: { xs: 2, md: 4 } }}>
                        <WindowFrame startup={startup} page={page}>
                            {body}
                        </WindowFrame>
                    </Wrap>
                ) : (
                    body
                )}
                <Band band={look.footer === 'dark' ? 'dark' : undefined}>
                    <SiteFooter />
                </Band>
            </Box>
        </StartupContext.Provider>
    );
};

/** A page as a desktop's window: a title bar with the site's name and the page's, the page inside it. */
const WindowFrame = ({ startup, page, children }: { startup: Startup; page: SitePage; children: React.ReactNode }) => {
    const format = useStartupFormat();
    return (
        <Box data-testid="startup-window" sx={{ borderRadius: 3, border: '1px solid', borderColor: 'divider', bgcolor: 'background.default', boxShadow: 12, overflow: 'hidden' }}>
            <Stack direction="row" sx={{ alignItems: 'center', gap: 1.5, px: 2, py: 1, bgcolor: 'background.sunken', borderBlockEnd: '1px solid', borderColor: 'divider' }}>
                <Stack direction="row" spacing={0.75} aria-hidden>
                    {['error.main', 'warning.main', 'success.main'].map((colour) => (
                        <Box key={colour} sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: colour }} />
                    ))}
                </Stack>
                <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600 }} aria-hidden>
                    {startup.name} — {format.text(page.nav)}
                </Typography>
            </Stack>
            {children}
        </Box>
    );
};

export default StartupMain;
