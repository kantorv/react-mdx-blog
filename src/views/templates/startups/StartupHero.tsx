import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { useTranslation } from 'react-i18next';
import { CopyField } from '../../../design-system/components/forms';
import { seriesColor } from '../../../design-system/theme';
import { useOwnPageHeading } from '../../main/pageTitle';
import { Band, EmailCapture, SiteCalls, Wrap } from './StartupParts';
import { accentSx, backdropOf, headlineFont, tint, useStartup } from './startupSite';
import { StartupPicture } from './StartupPictures';
import { useStartupFormat } from './startupFormat';
import type { Hero } from './startupTypes';

/**
 * **The headline** — the page's `h1`, in the look's face; its accent half
 * in the site's colour (large text, so the series colour's 3:1 is enough),
 * italic under the serif. It takes the focus when the reader moves between
 * the site's pages (`tabIndex -1`).
 */
export const Headline = ({ hero, size }: { hero: Hero; size: 'xl' | 'lg' | 'md' }) => {
    const startup = useStartup();
    const format = useStartupFormat();
    const look = startup.look;
    const serif = look.type === 'serif';
    const fontSize = {
        xl: { xs: '2.5rem', sm: '3.5rem', md: serif ? '4.75rem' : '4.25rem' },
        lg: { xs: '2.25rem', sm: '2.75rem', md: serif ? '3.75rem' : '3.25rem' },
        md: { xs: '2rem', md: serif ? '3rem' : '2.6rem' },
    }[size];
    return (
        <Typography
            id="startup-heading"
            component="h1"
            tabIndex={-1}
            sx={{
                outline: 'none',
                fontFamily: headlineFont(look),
                fontWeight: serif ? 400 : look.type === 'mono' ? 600 : 800,
                letterSpacing: serif ? '-0.01em' : look.type === 'mono' ? '-0.03em' : '-0.035em',
                lineHeight: serif ? 1.02 : look.caps ? 0.98 : 1.06,
                fontSize,
                textWrap: 'balance',
                ...(look.caps ? { textTransform: 'uppercase', fontWeight: 900 } : {}),
            }}
        >
            {format.text(hero.title)}
            {hero.accent !== undefined && (
                <>
                    {' '}
                    <Box component="span" sx={accentSx(look)}>
                        {format.text(hero.accent)}
                    </Box>
                </>
            )}
        </Typography>
    );
};

/** A pill above the headline: a launch, a round. */
const Announcement = ({ text, centred }: { text: string; centred: boolean }) => {
    const startup = useStartup();
    return (
        <Box sx={{ display: 'flex', justifyContent: centred ? 'center' : 'flex-start', mb: 3 }}>
            <Box
                sx={(theme) => ({
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 1,
                    px: 1.5,
                    py: 0.5,
                    borderRadius: 99,
                    border: '1px solid',
                    borderColor: 'divider',
                    bgcolor: 'background.paper',
                    fontSize: '0.8125rem',
                    fontWeight: 600,
                    '&::before': { content: '""', width: 8, height: 8, borderRadius: '50%', bgcolor: seriesColor(theme, startup.look.slot) },
                })}
            >
                {text}
            </Box>
        </Box>
    );
};

/** The buttons (or the waitlist's field) and the short proof under them. */
const HeroActions = ({ hero, centred }: { hero: Hero; centred: boolean }) => {
    const { t } = useTranslation();
    const startup = useStartup();
    const format = useStartupFormat();
    if (hero.noActions) return null;
    return (
        <Box sx={{ mt: 4 }}>
            {hero.email ? <EmailCapture button={format.text(startup.primary)} testId="hero-waitlist" centred={centred} /> : <SiteCalls centred={centred} />}
            {hero.command !== undefined && (
                <Box sx={{ mt: 2, maxWidth: 420, ...(centred ? { mx: 'auto' } : {}) }}>
                    <CopyField label={t('templates.startups.command')} value={hero.command} copyLabel={t('templates.startups.copy')} copiedLabel={t('templates.startups.copied')} failedLabel={t('templates.startups.copyFailed')} testId="hero-command" />
                </Box>
            )}
            {hero.proof !== undefined && (
                <Box
                    component="ul"
                    aria-label={t('templates.startups.proof')}
                    sx={{ listStyle: 'none', m: 0, mt: 2.5, p: 0, display: 'flex', flexWrap: 'wrap', gap: 2, justifyContent: centred ? 'center' : 'flex-start', color: 'text.secondary', fontSize: '0.875rem' }}
                >
                    {hero.proof.map((item) => (
                        <Box component="li" key={format.text(item)} sx={{ display: 'flex', alignItems: 'center', gap: 0.75, '&::before': { content: '"✓"', fontWeight: 700 } }}>
                            {format.text(item)}
                        </Box>
                    ))}
                </Box>
            )}
        </Box>
    );
};

/** The words under the headline. */
const Lede = ({ hero, centred }: { hero: Hero; centred: boolean }) => {
    const format = useStartupFormat();
    return (
        <Typography color="text.secondary" sx={{ mt: 2.5, fontSize: { xs: '1.0625rem', md: '1.1875rem' }, lineHeight: 1.6, maxWidth: centred ? 640 : 560, ...(centred ? { mx: 'auto' } : {}) }}>
            {format.text(hero.text)}
        </Typography>
    );
};

/**
 * **A page's hero**, in the layout its data asks for (`Hero.layout`), on the
 * look's band and backdrop. The page's only `h1`.
 */
export const StartupHero = ({ hero }: { hero: Hero }) => {
    useOwnPageHeading();
    const startup = useStartup();
    const format = useStartupFormat();
    const look = startup.look;
    const slot = look.slot;
    const inner = (() => {
        switch (hero.layout) {
            case 'centered':
            case 'prompt':
                return (
                    <Box sx={{ textAlign: 'center', pt: { xs: 6, md: 11 }, pb: { xs: 5, md: 8 } }}>
                        {hero.announcement !== undefined && <Announcement text={format.text(hero.announcement)} centred />}
                        {hero.eyebrow !== undefined && (
                            <Typography variant="overline" component="p" color="text.secondary" sx={{ fontWeight: 700, letterSpacing: '0.14em', mb: 1.5 }}>
                                {format.text(hero.eyebrow)}
                            </Typography>
                        )}
                        <Box sx={{ maxWidth: 940, mx: 'auto' }}>
                            <Headline hero={hero} size="xl" />
                        </Box>
                        <Lede hero={hero} centred />
                        {hero.layout === 'prompt' && hero.picture !== undefined ? (
                            <Box sx={{ maxWidth: 720, mx: 'auto', mt: 5, textAlign: 'start' }}>
                                <StartupPicture picture={hero.picture} slot={slot} testId="startup-hero-picture" />
                            </Box>
                        ) : (
                            <HeroActions hero={hero} centred />
                        )}
                        {hero.layout === 'centered' && hero.picture !== undefined && (
                            <Box sx={{ mt: { xs: 6, md: 9 }, textAlign: 'start', maxWidth: 1040, mx: 'auto' }}>
                                <StartupPicture picture={hero.picture} slot={slot} testId="startup-hero-picture" />
                            </Box>
                        )}
                    </Box>
                );
            case 'split':
                return (
                    <Box sx={{ display: 'grid', alignItems: 'center', gap: { xs: 5, md: 7 }, gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 5fr) minmax(0, 6fr)' }, py: { xs: 6, md: 10 } }}>
                        <Box sx={{ minWidth: 0 }}>
                            {hero.announcement !== undefined && <Announcement text={format.text(hero.announcement)} centred={false} />}
                            <Headline hero={hero} size="lg" />
                            <Lede hero={hero} centred={false} />
                            <HeroActions hero={hero} centred={false} />
                        </Box>
                        <Box sx={{ minWidth: 0 }}>{hero.picture !== undefined && <StartupPicture picture={hero.picture} slot={slot} testId="startup-hero-picture" />}</Box>
                    </Box>
                );
            case 'stage':
                return (
                    <Box sx={{ pt: { xs: 6, md: 11 }, pb: { xs: 5, md: 8 } }}>
                        <Box sx={{ display: 'grid', gap: { xs: 2, md: 6 }, alignItems: 'end', gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 3fr) minmax(0, 2fr)' } }}>
                            <Box sx={{ minWidth: 0 }}>
                                {hero.announcement !== undefined && <Announcement text={format.text(hero.announcement)} centred={false} />}
                                <Headline hero={hero} size="xl" />
                            </Box>
                            <Box sx={{ minWidth: 0 }}>
                                <Typography color="text.secondary" sx={{ fontSize: { xs: '1.0625rem', md: '1.125rem' }, lineHeight: 1.6 }}>
                                    {format.text(hero.text)}
                                </Typography>
                                <HeroActions hero={hero} centred={false} />
                            </Box>
                        </Box>
                        {hero.picture !== undefined && (
                            <Box sx={(theme) => ({ mt: { xs: 6, md: 9 }, position: 'relative', '&::before': { content: '""', position: 'absolute', inset: '-10% -5% auto', height: '70%', zIndex: -1, backgroundImage: `radial-gradient(ellipse at 50% 50%, ${tint(seriesColor(theme, look.slot), 0.22)}, transparent 70%)` } })}>
                                <StartupPicture picture={hero.picture} slot={slot} testId="startup-hero-picture" />
                            </Box>
                        )}
                    </Box>
                );
            case 'editorial':
                return (
                    <Box sx={{ py: { xs: 5, md: 8 } }}>
                        {hero.spec !== undefined && (
                            <Box
                                component="dl"
                                data-testid="startup-spec"
                                sx={(theme) => ({
                                    m: 0,
                                    mb: { xs: 4, md: 6 },
                                    display: 'inline-grid',
                                    gridAutoFlow: { sm: 'column' },
                                    border: '1px solid',
                                    borderColor: 'divider',
                                    bgcolor: 'background.paper',
                                    fontFamily: theme.typography.fontFamilyMonospace,
                                    fontSize: '0.75rem',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.06em',
                                })}
                            >
                                {hero.spec.map((item) => (
                                    <Box key={item.value} sx={{ display: 'flex', flexDirection: 'column', px: 1.75, py: 1, borderInlineEnd: { sm: '1px solid' }, borderBlockEnd: { xs: '1px solid', sm: 0 }, borderColor: 'divider', '&:last-of-type': { borderInlineEnd: 0, borderBlockEnd: 0 } }}>
                                        <Box component="dt" sx={{ color: 'text.secondary' }}>
                                            {format.text(item.label)}
                                        </Box>
                                        <Box component="dd" sx={{ m: 0, fontWeight: 700 }} dir="ltr">
                                            {item.value}
                                        </Box>
                                    </Box>
                                ))}
                            </Box>
                        )}
                        <Box sx={{ display: 'grid', alignItems: 'start', gap: { xs: 5, md: 8 }, gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 1fr) minmax(0, 1fr)' } }}>
                            <Box sx={{ minWidth: 0 }}>
                                <Headline hero={hero} size="xl" />
                                <Lede hero={hero} centred={false} />
                                <HeroActions hero={hero} centred={false} />
                            </Box>
                            <Box sx={{ minWidth: 0 }}>{hero.picture !== undefined && <StartupPicture picture={hero.picture} slot={slot} testId="startup-hero-picture" />}</Box>
                        </Box>
                    </Box>
                );
            case 'minimal':
                return (
                    <Box sx={{ pt: { xs: 7, md: 14 }, pb: { xs: 5, md: 9 }, maxWidth: 900 }}>
                        {hero.eyebrow !== undefined && (
                            <Typography component="p" color="text.secondary" sx={{ fontFamily: (theme) => theme.typography.fontFamilyMonospace, fontSize: '0.875rem', mb: 2 }}>
                                {format.text(hero.eyebrow)}
                            </Typography>
                        )}
                        <Headline hero={hero} size="xl" />
                        <Lede hero={hero} centred={false} />
                        <HeroActions hero={hero} centred={false} />
                    </Box>
                );
            case 'page':
                return (
                    <Box sx={{ textAlign: look.align === 'center' ? 'center' : 'start', pt: { xs: 5, md: 9 }, pb: { xs: 3, md: 5 } }}>
                        {hero.eyebrow !== undefined && (
                            <Typography variant="overline" component="p" color="text.secondary" sx={{ fontWeight: 700, letterSpacing: '0.14em', mb: 1 }}>
                                {format.text(hero.eyebrow)}
                            </Typography>
                        )}
                        <Box sx={{ maxWidth: 820, ...(look.align === 'center' ? { mx: 'auto' } : {}) }}>
                            <Headline hero={hero} size="md" />
                        </Box>
                        <Lede hero={hero} centred={look.align === 'center'} />
                        {!hero.noActions && <HeroActions hero={hero} centred={look.align === 'center'} />}
                        {hero.picture !== undefined && (
                            <Box sx={{ mt: 5, textAlign: 'start' }}>
                                <StartupPicture picture={hero.picture} slot={slot} testId="startup-hero-picture" />
                            </Box>
                        )}
                    </Box>
                );
        }
    })();
    // An inner page's hero sits on the plain page; a home page's takes the look's band and backdrop.
    // In a window frame the wallpaper is the page's, so the hero adds neither band nor backdrop.
    const open = hero.layout !== 'page' && look.frame === 'none';
    const band = !open || look.heroBand === 'none' ? undefined : look.heroBand;
    return (
        <Band
            band={band}
            component="section"
            aria-labelledby="startup-heading"
            testId="startup-hero"
            sx={{ position: 'relative', overflow: 'hidden', isolation: 'isolate' }}
        >
            {open && <Box aria-hidden data-testid="startup-backdrop" sx={[{ position: 'absolute', inset: 0, zIndex: -1, pointerEvents: 'none' }, backdropOf(look)]} />}
            <Wrap>{inner}</Wrap>
        </Band>
    );
};
