import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import { seriesColor } from '../../../design-system/theme';
import { ChatMark } from './ChatParts';
import { backdropOf, darkScheme, headingFont, radiusOf, tint, useChatFormat } from './chatSite';
import type { ChatApp } from './chatTypes';

/** A line of text as a bar, for a miniature. */
const Bar = ({ width, strong = false }: { width: string | number; strong?: boolean }) => (
    <Box sx={{ height: 5, width, borderRadius: 1, bgcolor: strong ? 'text.secondary' : 'divider', opacity: strong ? 0.6 : 1 }} />
);

/**
 * **An app in miniature** — the lobby card's picture: the first screen of
 * the app in its own look (its scheme, face, accent and navigation): a new
 * chat with its greeting, composer and starting points; a front page; a
 * help page with its bubble; or a desk of panes. Decoration
 * (`aria-hidden`): the card's heading and words say what it is.
 */
export const ChatPreview = ({ app }: { app: ChatApp }) => {
    const format = useChatFormat();
    const { look } = app;
    const home = app.screens[0];
    const dark = look.scheme === 'dark';
    const serif = look.type === 'serif';
    const sidebar = look.nav === 'list' ? (
        <Box sx={{ width: 64, flexShrink: 0, p: 1, display: 'grid', gap: 0.75, alignContent: 'start', borderInlineEnd: '1px solid', borderColor: 'divider', bgcolor: look.navTone === 'sunken' ? 'background.sunken' : 'background.default' }}>
            <Stack direction="row" spacing={0.5} sx={{ alignItems: 'center' }}>
                <ChatMark app={app} size={12} />
                <Bar width={30} strong />
            </Stack>
            <Box sx={{ height: 10, borderRadius: 1, border: '1px solid', borderColor: 'divider' }} />
            {[44, 36, 48, 30, 40, 34].map((width, index) => (
                <Bar key={index} width={width} />
            ))}
        </Box>
    ) : look.nav === 'rail' ? (
        <Box sx={{ width: 22, flexShrink: 0, py: 1, display: 'grid', gap: 0.75, justifyItems: 'center', alignContent: 'start', borderInlineEnd: '1px solid', borderColor: 'divider', bgcolor: look.navTone === 'sunken' ? 'background.sunken' : 'background.default' }}>
            <ChatMark app={app} size={12} />
            {[0, 1, 2, 3].map((dot) => (
                <Box key={dot} sx={{ width: 8, height: 8, borderRadius: 0.5, bgcolor: 'divider' }} />
            ))}
        </Box>
    ) : null;
    const greeting = (
        <Box
            sx={(theme) => ({
                fontFamily: headingFont(look)(theme),
                fontWeight: serif ? 500 : look.empty === 'hello' ? 600 : 500,
                fontSize: look.empty === 'hello' ? '1.0625rem' : '0.9375rem',
                lineHeight: 1.2,
                textAlign: look.empty === 'hello' ? 'start' : 'center',
                color: look.empty === 'hello' ? seriesColor(theme, look.slot) : 'text.primary',
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
            })}
        >
            {home.kind === 'landing' || home.kind === 'desk' || home.kind === 'arena' ? format.text(home.title) : home.kind === 'widget' ? format.text(home.host.title) : format.text(app.greeting)}
        </Box>
    );
    const composer = (
        <Box
            sx={{
                height: look.composer === 'box' ? 30 : 18,
                borderRadius: look.composer === 'pill' ? 99 : radiusOf(look),
                border: '1px solid',
                borderColor: 'divider',
                bgcolor: 'background.paper',
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'flex-end',
                p: 0.375,
                boxShadow: 1,
            }}
        >
            <Box sx={(theme) => ({ width: 11, height: 11, borderRadius: look.corners === 'sharp' ? 0.5 : '50%', bgcolor: look.send === 'accent' ? seriesColor(theme, look.slot) : look.send === 'ink' ? 'text.primary' : 'primary.main' })} />
        </Box>
    );
    const chips = (
        <Stack direction="row" sx={{ gap: 0.5, justifyContent: 'center', flexWrap: 'wrap' }}>
            {app.suggestions.slice(0, 3).map((suggestion) => (
                <Box key={suggestion.id} sx={{ px: 0.75, py: 0.25, borderRadius: look.corners === 'round' ? 99 : 0.75, border: '1px solid', borderColor: 'divider', fontSize: '0.5rem', color: 'text.secondary', whiteSpace: 'nowrap', maxWidth: 90, overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {format.text(suggestion.label)}
                </Box>
            ))}
        </Stack>
    );
    let main;
    if (home.kind === 'desk') {
        main = (
            <Box sx={{ flexGrow: 1, p: 1, display: 'grid', gap: 0.75, gridTemplateRows: 'auto 1fr' }}>
                <Box sx={{ fontWeight: 700, fontSize: '0.625rem' }}>{format.text(home.title)}</Box>
                <Box sx={{ display: 'grid', gap: 0.75, gridTemplateColumns: 'repeat(3, 1fr)' }}>
                    {home.panes.slice(0, 6).map((pane) => (
                        <Box key={pane.id} sx={(theme) => ({ borderRadius: 0.75, border: '1px solid', borderColor: pane.status === 'waiting' ? seriesColor(theme, pane.slot) : 'divider', bgcolor: 'background.paper', p: 0.5, display: 'grid', gap: 0.4, alignContent: 'start' })}>
                            <Stack direction="row" spacing={0.4} sx={{ alignItems: 'center' }}>
                                <Box sx={(theme) => ({ width: 6, height: 6, borderRadius: 0.4, bgcolor: seriesColor(theme, pane.slot) })} />
                                <Box sx={{ fontSize: '0.4375rem', fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden' }}>{format.text(pane.name)}</Box>
                            </Stack>
                            {[90, 70, 80].map((width, index) => (
                                <Bar key={index} width={`${width}%`} />
                            ))}
                        </Box>
                    ))}
                </Box>
            </Box>
        );
    } else if (home.kind === 'arena') {
        main = (
            <Box sx={{ flexGrow: 1, minWidth: 0, p: 1.25, display: 'grid', gap: 0.75, alignContent: 'start' }}>
                {greeting}
                <Box sx={{ height: 12, borderRadius: radiusOf(look), bgcolor: 'action.hover' }} />
                <Box sx={{ display: 'grid', gap: 0.75, gridTemplateColumns: '1fr 1fr' }}>
                    {['A', 'B'].map((side) => (
                        <Box key={side} sx={{ p: 0.75, borderRadius: radiusOf(look), border: '1px solid', borderColor: 'divider', bgcolor: 'background.paper', display: 'grid', gap: 0.5 }}>
                            <Box sx={{ fontSize: '0.5rem', fontWeight: 700 }}>{side}</Box>
                            {[90, 75, 85, 60].map((width, index) => (
                                <Bar key={index} width={`${width}%`} />
                            ))}
                        </Box>
                    ))}
                </Box>
                <Stack direction="row" sx={{ gap: 0.5, justifyContent: 'center' }}>
                    {[0, 1, 2, 3].map((vote) => (
                        <Box key={vote} sx={(theme) => ({ width: 26, height: 9, borderRadius: 0.75, border: '1px solid', borderColor: vote === 0 ? seriesColor(theme, look.slot) : 'divider' })} />
                    ))}
                </Stack>
            </Box>
        );
    } else if (home.kind === 'landing' || home.kind === 'widget') {
        main = (
            <Box sx={{ flexGrow: 1, position: 'relative' }}>
                <Stack direction="row" spacing={0.75} sx={{ alignItems: 'center', px: 1.25, py: 0.75, borderBlockEnd: '1px solid', borderColor: 'divider' }}>
                    {home.kind === 'landing' ? <ChatMark app={app} size={12} /> : <Box sx={(theme) => ({ width: 10, height: 10, borderRadius: 0.5, bgcolor: seriesColor(theme, look.slot + 3) })} />}
                    <Box sx={{ fontSize: '0.5625rem', fontWeight: 700 }}>{home.kind === 'landing' ? app.name : home.host.name}</Box>
                    <Box sx={{ flexGrow: 1 }} />
                    <Box sx={{ width: 28, height: 9, borderRadius: 0.75, bgcolor: 'primary.main' }} />
                </Stack>
                <Box sx={{ px: 3, pt: 2, display: 'grid', gap: 1 }}>
                    {greeting}
                    {home.kind === 'landing' ? composer : <Box sx={{ height: 14, borderRadius: 99, border: '1px solid', borderColor: 'divider', bgcolor: 'background.paper' }} />}
                    {home.kind === 'landing' && chips}
                </Box>
                {home.kind === 'widget' && (
                    <Box sx={{ position: 'absolute', insetBlockEnd: 6, insetInlineEnd: 8, width: 82, height: 92, borderRadius: radiusOf(look), border: '1px solid', borderColor: 'divider', bgcolor: 'background.paper', boxShadow: 6, overflow: 'hidden' }}>
                        <Box sx={(theme) => ({ height: 16, bgcolor: tint(seriesColor(theme, look.slot), 0.3) })} />
                        <Box sx={{ p: 0.5, display: 'grid', gap: 0.5 }}>
                            <Box sx={{ height: 14, width: '80%', borderRadius: 1, bgcolor: 'background.sunken' }} />
                            <Box sx={(theme) => ({ height: 9, width: '60%', justifySelf: 'end', borderRadius: 99, border: '1px solid', borderColor: seriesColor(theme, look.slot) })} />
                            <Box sx={(theme) => ({ height: 9, width: '50%', justifySelf: 'end', borderRadius: 99, border: '1px solid', borderColor: seriesColor(theme, look.slot) })} />
                        </Box>
                    </Box>
                )}
            </Box>
        );
    } else {
        main = (
            <Box sx={{ flexGrow: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
                {look.nav === 'top' && (
                    <Stack direction="row" spacing={0.75} sx={{ alignItems: 'center', px: 1, py: 0.5, borderBlockEnd: '1px solid', borderColor: 'divider' }}>
                        <ChatMark app={app} size={12} />
                        <Box sx={{ fontSize: '0.5625rem', fontWeight: 700 }}>{app.name}</Box>
                        <Box sx={{ flexGrow: 1 }} />
                        <Bar width={20} />
                        <Bar width={20} />
                    </Stack>
                )}
                <Box sx={{ flexGrow: 1, px: 2.5, py: 1.5, display: 'flex', flexDirection: 'column', justifyContent: look.empty === 'center' ? 'center' : 'space-between', gap: 1 }}>
                    {greeting}
                    {look.empty === 'center' ? (
                        <>
                            {composer}
                            {chips}
                        </>
                    ) : (
                        <Box sx={{ display: 'grid', gap: 0.75 }}>
                            <Box sx={{ display: 'grid', gap: 0.5, gridTemplateColumns: 'repeat(4, 1fr)' }}>
                                {app.suggestions.slice(0, 4).map((suggestion) => (
                                    <Box key={suggestion.id} sx={{ height: 22, borderRadius: radiusOf(look), border: '1px solid', borderColor: 'divider', bgcolor: 'background.paper' }} />
                                ))}
                            </Box>
                            {composer}
                        </Box>
                    )}
                </Box>
            </Box>
        );
    }
    return (
        <Box
            aria-hidden
            {...(dark ? darkScheme : {})}
            data-testid={`preview-${app.id}`}
            sx={{ position: 'relative', height: 180, overflow: 'hidden', isolation: 'isolate', display: 'flex', bgcolor: 'background.default', color: 'text.primary', ...(dark ? { colorScheme: 'dark' } : {}) }}
        >
            <Box sx={[{ position: 'absolute', inset: 0, zIndex: -1 }, backdropOf(look)]} />
            {home.kind !== 'landing' && home.kind !== 'widget' && sidebar}
            {main}
        </Box>
    );
};
