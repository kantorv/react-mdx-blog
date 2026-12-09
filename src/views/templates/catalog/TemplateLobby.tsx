import { useEffect, type ReactNode } from 'react';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { Link as RouterLink } from 'react-router';
import { useOwnPageHeading } from '../../main/pageTitle';
import { forgetLobbyPlace, lobbyPlace, rememberLobbyPlace } from './lobbyReturn';

/** One card of a lobby: a template, or an example of one. */
export type LobbyCard = {
    id: string;
    name: string;
    /** Where its name goes. */
    to: string;
    /** Its picture at the card's top: a drawing or a miniature (decoration, `aria-hidden`). */
    picture: ReactNode;
    /** Beside its name: its mark or icon (decoration). */
    mark?: ReactNode;
    /** What it is, in a line or two. */
    description: ReactNode;
    /** A quieter line under it: what it follows, how many it holds. */
    meta?: ReactNode;
    /** A short tag beside the name ("In the app"). */
    tag?: string;
    /** Its pages, each a link of its own. */
    links?: readonly { to: string; label: string }[];
    /** The name of its pages' list ("Tracewell's pages"). */
    linksLabel?: string;
};

/**
 * **A lobby** — a page of cards, one per template or example: its picture,
 * its name (a link stretched over the card), what it is, and a link to
 * each of its pages above that. The page's own `h1` and words come first.
 * Coming back to it — by the trail above a template page or the history's
 * Back — puts it where it was scrolled and the focus on the card the reader
 * opened, a beat after the shell has put the focus on the page's heading
 * (`lobbyReturn.ts`). `lobby` is its address, the key of that memory.
 */
export const TemplateLobby = ({
    lobby,
    title,
    intro,
    cards,
    footer,
    testId,
}: {
    lobby: string;
    title: string;
    intro: ReactNode;
    cards: readonly LobbyCard[];
    footer?: ReactNode;
    testId: string;
}) => {
    useOwnPageHeading();

    useEffect(() => {
        const place = lobbyPlace(lobby);
        if (place === undefined) return;
        const timer = setTimeout(() => {
            forgetLobbyPlace(lobby);
            window.scrollTo({ top: place.scrollY });
            document.getElementById(`lobby-${place.id}-link`)?.focus({ preventScroll: true });
        }, 30);
        return () => clearTimeout(timer);
    }, [lobby]);

    const remember = (id: string) => () => rememberLobbyPlace(lobby, id, window.scrollY);

    return (
        <Box data-testid={testId} sx={{ width: '100%', maxWidth: 1200, alignSelf: 'center', py: { xs: 2, md: 4 } }}>
            <Box sx={{ maxWidth: 760, mb: { xs: 3, md: 5 } }}>
                <Typography component="h1" sx={{ fontWeight: 800, letterSpacing: '-0.02em', fontSize: { xs: '2rem', md: '2.75rem' }, lineHeight: 1.1, mb: 1.5 }}>
                    {title}
                </Typography>
                <Typography component="div" color="text.secondary" sx={{ fontSize: { md: '1.0625rem' }, lineHeight: 1.6 }}>
                    {intro}
                </Typography>
            </Box>
            <Box
                component="ul"
                sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gap: 3, gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'repeat(2, minmax(0, 1fr))', lg: 'repeat(3, minmax(0, 1fr))' } }}
            >
                {cards.map((card) => {
                    const headingId = `lobby-${card.id}-heading`;
                    return (
                        <li key={card.id}>
                            <Box
                                component="article"
                                aria-labelledby={headingId}
                                data-testid={`lobby-${card.id}`}
                                sx={{
                                    position: 'relative',
                                    height: '100%',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    borderRadius: 3,
                                    border: '1px solid',
                                    borderColor: 'divider',
                                    bgcolor: 'background.paper',
                                    overflow: 'hidden',
                                    transition: (theme) => theme.transitions.create(['box-shadow', 'border-color']),
                                    '&:hover': { boxShadow: 8, borderColor: 'primary.main' },
                                    '&:focus-within': { borderColor: 'primary.main' },
                                }}
                            >
                                <Box aria-hidden sx={{ borderBlockEnd: '1px solid', borderColor: 'divider' }}>
                                    {card.picture}
                                </Box>
                                <Box sx={{ p: 2.5, display: 'flex', flexDirection: 'column', gap: 1, flexGrow: 1 }}>
                                    <Stack direction="row" spacing={1.25} sx={{ alignItems: 'center' }}>
                                        {card.mark}
                                        <Typography id={headingId} component="h2" sx={{ fontWeight: 700, fontSize: '1.25rem', flexGrow: 1 }}>
                                            {/* The name is the card's link; its ::after stretches over the whole card. */}
                                            <Link
                                                component={RouterLink}
                                                to={card.to}
                                                id={`lobby-${card.id}-link`}
                                                onClick={remember(card.id)}
                                                underline="none"
                                                color="inherit"
                                                sx={{
                                                    '&::after': { content: '""', position: 'absolute', inset: 0, borderRadius: 3 },
                                                    '&:focus-visible': { outline: 'none' },
                                                    '&:focus-visible::after': { outline: '2px solid', outlineColor: 'primary.main', outlineOffset: -2 },
                                                }}
                                            >
                                                {card.name}
                                            </Link>
                                        </Typography>
                                        {card.tag !== undefined && <Chip size="small" variant="outlined" label={card.tag} />}
                                    </Stack>
                                    <Typography variant="body2" component="div" sx={{ fontWeight: 500 }}>
                                        {card.description}
                                    </Typography>
                                    {card.meta !== undefined && (
                                        <Typography variant="body2" component="div" color="text.secondary">
                                            {card.meta}
                                        </Typography>
                                    )}
                                    <Box sx={{ flexGrow: 1 }} />
                                    {card.links !== undefined && card.links.length > 0 && (
                                        // Above the stretched link, so each page is a link of its own.
                                        <Box component="nav" aria-label={card.linksLabel} sx={{ position: 'relative', zIndex: 1, mt: 1 }}>
                                            <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                                                {card.links.map((link) => (
                                                    <li key={link.to}>
                                                        <Link
                                                            component={RouterLink}
                                                            to={link.to}
                                                            onClick={remember(card.id)}
                                                            underline="none"
                                                            color="text.secondary"
                                                            sx={{
                                                                display: 'inline-block',
                                                                px: 1.25,
                                                                py: 0.25,
                                                                borderRadius: 99,
                                                                border: '1px solid',
                                                                borderColor: 'divider',
                                                                fontSize: '0.8125rem',
                                                                fontWeight: 500,
                                                                '&:hover': { color: 'text.primary', borderColor: 'text.secondary' },
                                                            }}
                                                        >
                                                            {link.label}
                                                        </Link>
                                                    </li>
                                                ))}
                                            </Box>
                                        </Box>
                                    )}
                                </Box>
                            </Box>
                        </li>
                    );
                })}
            </Box>
            {footer !== undefined && (
                <Typography variant="body2" component="div" color="text.secondary" sx={{ mt: 4 }}>
                    {footer}
                </Typography>
            )}
        </Box>
    );
};
