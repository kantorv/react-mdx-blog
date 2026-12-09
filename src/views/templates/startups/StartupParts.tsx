import { useState, type ReactNode } from 'react';
import Box from '@mui/material/Box';
import Button, { type ButtonProps } from '@mui/material/Button';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import type { SxProps, Theme } from '@mui/material/styles';
import { Link as RouterLink } from 'react-router';
import { useTranslation } from 'react-i18next';
import { TextInputField } from '../../../design-system/components/forms';
import { isEmailAddress } from '../../../lib/credentials';
import { seriesColor } from '../../../design-system/theme';
import { startupEntry, startupPagePath } from './startupIndex';
import { useStartupFormat } from './startupFormat';
import { darkScheme, headlineFont, radiusOf, useSiteActions, useStartup } from './startupSite';
import type { Look, Startup } from './startupTypes';

/*
  What every startup site shares: the frame that sets its look, the width its
  content keeps, its own bar and footer, its mark, its buttons, and a band
  across the page. The look is all the theme's: the dark scheme on a subtree
  is the theme's own (`data-mui-color-scheme`, the selector the app's theme
  is built with), not a second theme.
*/

/** The content's width inside a full-width band. */
export const Wrap = ({ children, narrow = false, sx }: { children: ReactNode; narrow?: boolean; sx?: SxProps<Theme> }) => (
    <Box sx={[{ width: '100%', maxWidth: narrow ? 760 : 1200, mx: 'auto', px: { xs: 2, md: 3 } }, ...(Array.isArray(sx) ? sx : [sx])]}>{children}</Box>
);

/**
 * **A band across the page** — plain, sunken, or dark whatever the scheme
 * (the theme's dark colours on it alone). Its content keeps the site's
 * width.
 */
export const Band = ({ band, children, sx, testId, ...rest }: { band?: 'sunken' | 'dark'; children: ReactNode; sx?: SxProps<Theme>; testId?: string } & Record<string, unknown>) => (
    <Box
        {...rest}
        {...(band === 'dark' ? darkScheme : {})}
        data-testid={testId}
        sx={[
            band === 'dark' ? { bgcolor: 'background.default', color: 'text.primary', colorScheme: 'dark' } : band === 'sunken' ? { bgcolor: 'background.sunken' } : {},
            ...(Array.isArray(sx) ? sx : [sx]),
        ]}
    >
        {children}
    </Box>
);

/** The startup's mark: its icon on a tile of its accent. Decoration; its name is always beside it. */
export const StartupMark = ({ startup, size = 30 }: { startup: Startup; size?: number }) => {
    const Icon = startupEntry(startup.id)?.icon;
    return (
        <Box
            aria-hidden
            sx={(theme) => ({
                width: size,
                height: size,
                flexShrink: 0,
                borderRadius: startup.look.corners === 'round' ? '50%' : startup.look.corners === 'sharp' ? 0.5 : 1.5,
                display: 'grid',
                placeItems: 'center',
                color: 'common.white',
                bgcolor: seriesColor(theme, startup.look.slot),
            })}
        >
            {Icon !== undefined && <Icon sx={{ fontSize: size * 0.62 }} />}
        </Box>
    );
};

/** The site's main button, in the primary or in ink; `size` large in a hero. */
export const MainButton = ({ look, children, ...props }: ButtonProps & { look: Look }) => (
    <Button
        variant="contained"
        disableElevation
        {...props}
        sx={[
            { borderRadius: look.corners === 'round' ? 99 : radiusOf(look), textTransform: 'none', fontWeight: 600, px: 2.5 },
            look.buttons === 'ink' ? { bgcolor: 'text.primary', color: 'background.default', '&:hover': { bgcolor: 'text.secondary' } } : {},
            ...(Array.isArray(props.sx) ? props.sx : [props.sx]),
        ]}
    >
        {children}
    </Button>
);

/** The site's second button, outlined. */
export const SecondButton = ({ look, children, ...props }: ButtonProps & { look: Look }) => (
    <Button
        variant="outlined"
        color="inherit"
        {...props}
        sx={[{ borderRadius: look.corners === 'round' ? 99 : radiusOf(look), textTransform: 'none', fontWeight: 600, borderColor: 'divider', px: 2.5 }, ...(Array.isArray(props.sx) ? props.sx : [props.sx])]}
    >
        {children}
    </Button>
);

/** The site's two calls side by side: its main one and its second. */
export const SiteCalls = ({ size = 'large', centred = false }: { size?: ButtonProps['size']; centred?: boolean }) => {
    const startup = useStartup();
    const format = useStartupFormat();
    const actions = useSiteActions();
    return (
        <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 1.5, justifyContent: centred ? 'center' : 'flex-start' }}>
            <MainButton look={startup.look} size={size} onClick={actions.primary} data-testid="startup-primary">
                {format.text(startup.primary)}
            </MainButton>
            {startup.secondary !== undefined && (
                <SecondButton look={startup.look} size={size} onClick={actions.secondary} data-testid="startup-secondary">
                    {format.text(startup.secondary)}
                </SecondButton>
            )}
        </Stack>
    );
};

/**
 * **The site's own bar** — its mark and name (a link to its home), its
 * pages (the current one `aria-current`), "Sign in" and its main call.
 * Sticky, on a blurred surface; `pill` floats it as a capsule. On a narrow
 * window the pages wrap under the name.
 */
export const SiteBar = ({ pageId }: { pageId: string }) => {
    const { t } = useTranslation();
    const startup = useStartup();
    const format = useStartupFormat();
    const actions = useSiteActions();
    const pill = startup.look.nav === 'pill';
    return (
        <Box
            data-testid="startup-bar"
            sx={(theme) => ({
                position: 'sticky',
                top: 0,
                zIndex: 5,
                ...(pill ? { pt: 1.5 } : { bgcolor: theme.alpha(theme.vars?.palette.background.default ?? theme.palette.background.default, 0.82), backdropFilter: 'blur(12px)', borderBlockEnd: '1px solid', borderColor: 'divider' }),
            })}
        >
            <Wrap>
                <Stack
                    direction="row"
                    sx={(theme) => ({
                        alignItems: 'center',
                        flexWrap: 'wrap',
                        columnGap: 3,
                        rowGap: 1,
                        py: 1.25,
                        ...(pill
                            ? {
                                  px: 2,
                                  borderRadius: 99,
                                  border: '1px solid',
                                  borderColor: 'divider',
                                  bgcolor: theme.alpha(theme.vars?.palette.background.paper ?? theme.palette.background.paper, 0.85),
                                  backdropFilter: 'blur(12px)',
                                  boxShadow: 3,
                              }
                            : {}),
                    })}
                >
                    <Link component={RouterLink} to={startupPagePath(startup.id, '')} underline="none" color="inherit" sx={{ display: 'inline-flex', alignItems: 'center', gap: 1 }} data-testid="startup-home">
                        <StartupMark startup={startup} size={26} />
                        <Typography component="span" sx={{ fontWeight: 700, fontSize: '1.0625rem', fontFamily: headlineFont(startup.look), letterSpacing: startup.look.type === 'serif' ? 0 : '-0.01em' }}>
                            {startup.name}
                        </Typography>
                    </Link>
                    <Box component="nav" aria-label={t('templates.startups.siteNav', { name: startup.name })} sx={{ flexGrow: 1 }}>
                        <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, display: 'flex', flexWrap: 'wrap', columnGap: 2.5, rowGap: 0.5 }}>
                            {/* The home page is the mark's link, as on a real site. */}
                            {startup.pages
                                .filter((page) => page.id !== '')
                                .map((page) => (
                                <li key={page.id}>
                                    <Link
                                        component={RouterLink}
                                        to={startupPagePath(startup.id, page.id)}
                                        aria-current={page.id === pageId ? 'page' : undefined}
                                        underline="hover"
                                        color={page.id === pageId ? 'text.primary' : 'text.secondary'}
                                        sx={{ fontWeight: page.id === pageId ? 700 : 500, fontSize: '0.9375rem' }}
                                    >
                                        {format.text(page.nav)}
                                    </Link>
                                </li>
                            ))}
                        </Box>
                    </Box>
                    <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                        <Button color="inherit" onClick={actions.signIn} sx={{ textTransform: 'none', fontWeight: 600 }} data-testid="startup-sign-in">
                            {t('templates.startups.signIn')}
                        </Button>
                        <MainButton look={startup.look} size="small" onClick={actions.primary}>
                            {format.text(startup.primary)}
                        </MainButton>
                    </Stack>
                </Stack>
            </Wrap>
        </Box>
    );
};

/**
 * **The site's footer**: the mark, what the company does, its pages again,
 * and a line saying all of it is invented.
 */
export const SiteFooter = () => {
    const { t } = useTranslation();
    const startup = useStartup();
    const format = useStartupFormat();
    return (
        <Box component="footer" data-testid="startup-footer" sx={{ borderBlockStart: '1px solid', borderColor: 'divider', mt: 2 }}>
            <Wrap sx={{ py: { xs: 4, md: 6 } }}>
                <Box sx={{ display: 'grid', gap: 4, gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 2fr) minmax(0, 1fr) minmax(0, 2fr)' } }}>
                    <Stack spacing={1.5}>
                        <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                            <StartupMark startup={startup} size={24} />
                            <Typography sx={{ fontWeight: 700, fontFamily: headlineFont(startup.look) }}>{startup.name}</Typography>
                        </Stack>
                        <Typography variant="body2" color="text.secondary">
                            {format.text(startup.kind)}
                        </Typography>
                    </Stack>
                    <Box component="nav" aria-label={t('templates.startups.footerNav', { name: startup.name })}>
                        <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gap: 1 }}>
                            {startup.pages.map((page) => (
                                <li key={page.id}>
                                    <Link component={RouterLink} to={startupPagePath(startup.id, page.id)} underline="hover" color="text.secondary" variant="body2">
                                        {format.text(page.nav)}
                                    </Link>
                                </li>
                            ))}
                        </Box>
                    </Box>
                    <Stack spacing={1}>
                        <Typography variant="body2" color="text.secondary">
                            {t('templates.startups.invented')}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            {t('templates.startups.copyright', { name: startup.name })}
                        </Typography>
                    </Stack>
                </Box>
            </Wrap>
        </Box>
    );
};

/** An email field and a button: a waitlist or a newsletter. Nothing is sent; a snackbar says so. */
export const EmailCapture = ({ button, testId, centred = false }: { button: string; testId: string; centred?: boolean }) => {
    const { t } = useTranslation();
    const startup = useStartup();
    const actions = useSiteActions();
    const [value, setValue] = useState('');
    const [error, setError] = useState(false);
    return (
        <Box
            component="form"
            noValidate
            data-testid={testId}
            onSubmit={(event) => {
                event.preventDefault();
                const ok = isEmailAddress(value.trim());
                setError(!ok);
                if (ok) {
                    actions.say(t('templates.startups.emailSnack', { name: startup.name }));
                    setValue('');
                }
            }}
            sx={{ maxWidth: 480, ...(centred ? { mx: 'auto' } : {}) }}
        >
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1} sx={{ alignItems: { sm: 'flex-start' } }}>
                <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                    <TextInputField
                        label={t('templates.startups.emailLabel')}
                        type="email"
                        autoComplete="email"
                        value={value}
                        onChange={(next) => {
                            setValue(next);
                            if (error) setError(false);
                        }}
                        error={error}
                        helperText={error ? t('templates.startups.emailError') : undefined}
                        testId={`${testId}-email`}
                    />
                </Box>
                <MainButton look={startup.look} type="submit" sx={{ mt: { sm: 3.25 }, py: 1 }}>
                    {button}
                </MainButton>
            </Stack>
        </Box>
    );
};
