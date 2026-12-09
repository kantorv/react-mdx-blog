import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import { seriesColor } from '../../../design-system/theme';
import { libraryEntry } from './libraryIndex';
import { useLibraryFormat } from './libraryFormat';
import { LibraryMark } from './LibraryParts';
import type { Library } from './libraryTypes';

/**
 * **A library's page in miniature** — the lobby card's picture: its bar
 * (mark, name, version), its headline with the accent half in its colour,
 * and its install command, laid out as its hero is (centred, split or a
 * documentation home). Decoration: the card's words say what it is.
 */
export const LibraryPreview = ({ library }: { library: Library }) => {
    const format = useLibraryFormat();
    const slot = libraryEntry(library.id)?.slot ?? 0;
    const centred = library.hero.layout === 'centered';
    const command = library.install.kind === 'managers' ? library.install.commands.npm : library.install.kind === 'os' ? library.install.unix : library.install.command;
    return (
        <Box data-testid={`preview-${library.id}`} sx={{ height: 180, overflow: 'hidden', bgcolor: 'background.default' }}>
            <Stack direction="row" spacing={1} sx={{ alignItems: 'center', px: 1.5, py: 1, borderBlockEnd: '1px solid', borderColor: 'divider' }}>
                <LibraryMark library={library} size={16} />
                <Box sx={{ fontWeight: 700, fontSize: '0.75rem' }}>{library.name}</Box>
                <Box dir="ltr" sx={{ fontSize: '0.625rem', color: 'text.secondary', fontFamily: (theme) => theme.typography.fontFamilyMonospace }}>
                    v{library.version}
                </Box>
            </Stack>
            <Box sx={{ px: 2, pt: 2, textAlign: centred ? 'center' : 'start', ...(library.hero.layout === 'split' ? { maxWidth: '70%' } : {}) }}>
                <Box sx={{ fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.1, fontSize: library.hero.layout === 'docs' ? '1.1rem' : '1.3rem', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {format.text(library.hero.title)}
                    {library.hero.accent !== undefined && (
                        <>
                            {' '}
                            <Box component="span" sx={(theme) => ({ color: seriesColor(theme, slot) })}>
                                {format.text(library.hero.accent)}
                            </Box>
                        </>
                    )}
                </Box>
                <Box
                    dir="ltr"
                    sx={{
                        display: 'inline-block',
                        mt: 1.5,
                        px: 1,
                        py: 0.5,
                        borderRadius: 1,
                        border: '1px solid',
                        borderColor: 'divider',
                        bgcolor: 'background.sunken',
                        fontSize: '0.6875rem',
                        fontFamily: (theme) => theme.typography.fontFamilyMonospace,
                        maxWidth: '100%',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                    }}
                >
                    $ {command}
                </Box>
            </Box>
        </Box>
    );
};
