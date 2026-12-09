import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import { useStartupFormat } from './startupFormat';
import { StartupMark } from './StartupParts';
import { accentSx, backdropOf, darkScheme, headlineFont } from './startupSite';
import type { Startup } from './startupTypes';

/**
 * **A site in miniature** — the gallery card's picture: the top of its home
 * page in its own look (its scheme, backdrop, face and accent, its bar with
 * its pages and its main call, its headline). Decoration (`aria-hidden`):
 * the card's heading and words say what it is.
 */
export const StartupPreview = ({ startup }: { startup: Startup }) => {
    const format = useStartupFormat();
    const { look } = startup;
    const home = startup.pages[0];
    const dark = look.scheme === 'dark' || look.heroBand === 'dark';
    const centred = ['centered', 'prompt'].includes(home.hero.layout);
    const serif = look.type === 'serif';
    const inner = (
        <>
            <Stack direction="row" spacing={1} sx={{ alignItems: 'center', px: 1.5, py: 1, borderBlockEnd: '1px solid', borderColor: 'divider' }}>
                <StartupMark startup={startup} size={16} />
                <Box sx={{ fontWeight: 700, fontSize: '0.75rem', fontFamily: headlineFont(look) }}>{startup.name}</Box>
                <Stack direction="row" spacing={1} sx={{ flexGrow: 1, color: 'text.secondary', fontSize: '0.625rem', overflow: 'hidden', whiteSpace: 'nowrap' }}>
                    {startup.pages.slice(1).map((page) => (
                        <span key={page.id}>{format.text(page.nav)}</span>
                    ))}
                </Stack>
                <Box
                    sx={{
                        width: 40,
                        height: 14,
                        flexShrink: 0,
                        borderRadius: look.corners === 'round' ? 99 : look.corners === 'sharp' ? 0.25 : 1,
                        bgcolor: look.buttons === 'ink' ? 'text.primary' : 'primary.main',
                    }}
                />
            </Stack>
            <Box sx={{ px: 2, pt: 2.5, textAlign: centred ? 'center' : 'start' }}>
                <Box
                    sx={{
                        fontFamily: headlineFont(look),
                        fontWeight: serif ? 400 : look.type === 'mono' ? 600 : 800,
                        letterSpacing: serif ? 0 : '-0.03em',
                        lineHeight: 1.08,
                        fontSize: serif ? '1.55rem' : '1.35rem',
                        display: '-webkit-box',
                        WebkitLineClamp: 3,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                        ...(look.caps ? { textTransform: 'uppercase', fontWeight: 900 } : {}),
                    }}
                >
                    {format.text(home.hero.title)}
                    {home.hero.accent !== undefined && (
                        <>
                            {' '}
                            <Box component="span" sx={accentSx(look)}>
                                {format.text(home.hero.accent)}
                            </Box>
                        </>
                    )}
                </Box>
                <Stack direction="row" spacing={0.75} sx={{ mt: 1.75, justifyContent: centred ? 'center' : 'flex-start' }}>
                    <Box sx={{ width: 56, height: 16, borderRadius: look.corners === 'round' ? 99 : 1, bgcolor: look.buttons === 'ink' ? 'text.primary' : 'primary.main' }} />
                    <Box sx={{ width: 56, height: 16, borderRadius: look.corners === 'round' ? 99 : 1, border: '1px solid', borderColor: 'divider' }} />
                </Stack>
            </Box>
        </>
    );
    return (
        <Box
            aria-hidden
            {...(dark ? darkScheme : {})}
            data-testid={`preview-${startup.id}`}
            sx={{ position: 'relative', height: 180, overflow: 'hidden', isolation: 'isolate', bgcolor: 'background.default', color: 'text.primary', ...(dark ? { colorScheme: 'dark' } : {}) }}
        >
            <Box sx={[{ position: 'absolute', inset: 0, zIndex: -1 }, backdropOf(look)]} />
            {look.frame === 'window' ? (
                // A desktop's window on its wallpaper, as the site draws every page.
                <Box sx={{ m: 1.5, borderRadius: 1.5, border: '1px solid', borderColor: 'divider', bgcolor: 'background.default', overflow: 'hidden', height: 'calc(100% - 12px)' }}>{inner}</Box>
            ) : (
                inner
            )}
        </Box>
    );
};
