import type { ReactNode } from 'react';
import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useOwnPageHeading } from '../../main/pageTitle';

/*
  What the product pages share: the product's own bar, the split hero (words
  on one side, a picture on the other), a feature row in the same split, a
  section named by its h2, and a list of figures. Each page is one product's
  website; these pieces are its layout.
*/

/**
 * **A product's own bar**: its mark and name, the page's sections as in-page
 * links, and its actions at the end. A `nav` named by `label`.
 */
export const ProductBar = ({
    mark,
    name,
    label,
    links,
    actions,
}: {
    mark: ReactNode;
    name: string;
    label: string;
    links: readonly { href: string; label: string }[];
    actions?: ReactNode;
}) => (
    <Stack
        direction="row"
        data-testid="product-bar"
        sx={{ alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2, py: 1, mb: { xs: 2, md: 3 } }}
    >
        <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
            <Box aria-hidden sx={{ display: 'inline-flex', color: 'primary.main' }}>
                {mark}
            </Box>
            <Typography sx={{ fontWeight: 700 }}>{name}</Typography>
        </Stack>
        <Box component="nav" aria-label={label}>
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
        {actions !== undefined && (
            <Stack direction="row" spacing={1}>
                {actions}
            </Stack>
        )}
    </Stack>
);

/** A small all-caps line above a heading: what kind of thing this is. */
export const Eyebrow = ({ children }: { children: ReactNode }) => (
    <Typography
        component="p"
        variant="overline"
        color="primary"
        sx={{ fontWeight: 700, letterSpacing: '0.12em', lineHeight: 1.6, mb: 1.5 }}
    >
        {children}
    </Typography>
);

/**
 * **The split hero** — the page's `h1` and what the product is on the start
 * side, its picture on the end side (two columns from `md`, the words first
 * under it). `accent` is the title's second half, in the primary colour.
 * `children` is what follows the text: actions, a form, figures. `band`
 * sets it on the sunken background, a stripe across the page. The picture
 * is decoration or has its own name; the words carry the page.
 */
export const SplitHero = ({
    id,
    eyebrow,
    title,
    accent,
    text,
    picture,
    band = false,
    children,
}: {
    id: string;
    eyebrow?: ReactNode;
    title: string;
    accent?: string;
    text: ReactNode;
    picture: ReactNode;
    band?: boolean;
    children?: ReactNode;
}) => {
    useOwnPageHeading();
    return (
        <Box
            component="section"
            aria-labelledby={`${id}-heading`}
            data-testid={`${id}-hero`}
            sx={{
                display: 'grid',
                alignItems: 'center',
                gap: { xs: 5, md: 6 },
                gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 5fr) minmax(0, 6fr)' },
                py: { xs: 4, md: 8 },
                ...(band ? { bgcolor: 'background.sunken', borderRadius: 4, px: { xs: 2.5, sm: 4, md: 6 } } : {}),
            }}
        >
            <Box sx={{ minWidth: 0 }}>
                {eyebrow !== undefined && <Eyebrow>{eyebrow}</Eyebrow>}
                <Typography
                    id={`${id}-heading`}
                    component="h1"
                    sx={{ fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.08, fontSize: { xs: '2.25rem', sm: '2.75rem', md: '3.25rem' } }}
                >
                    {title}
                    {accent !== undefined && (
                        <>
                            {' '}
                            <Box component="span" sx={{ color: 'primary.main' }}>
                                {accent}
                            </Box>
                        </>
                    )}
                </Typography>
                <Typography color="text.secondary" component="div" sx={{ mt: 2.5, fontSize: { md: '1.125rem' }, lineHeight: 1.6 }}>
                    {text}
                </Typography>
                {children !== undefined && <Box sx={{ mt: 3.5 }}>{children}</Box>}
            </Box>
            <Box sx={{ minWidth: 0 }}>{picture}</Box>
        </Box>
    );
};

/**
 * **A feature in the same split** — its `h3` and words on one side, its
 * picture on the other; `flip` puts the picture first on a wide window, so
 * rows can alternate. Under `md` the words always come first.
 */
export const FeatureRow = ({
    id,
    title,
    text,
    picture,
    flip = false,
    children,
}: {
    id: string;
    title: string;
    text: string;
    picture: ReactNode;
    flip?: boolean;
    children?: ReactNode;
}) => (
    <Box
        data-testid={`feature-${id}`}
        sx={{
            display: 'grid',
            alignItems: 'center',
            gap: { xs: 3, md: 6 },
            gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'repeat(2, minmax(0, 1fr))' },
            py: { xs: 3, md: 4 },
        }}
    >
        <Box sx={{ minWidth: 0, order: { md: flip ? 2 : 1 } }}>
            <Typography component="h3" variant="h5" sx={{ fontWeight: 700, mb: 1.5 }}>
                {title}
            </Typography>
            <Typography color="text.secondary" sx={{ lineHeight: 1.7 }}>
                {text}
            </Typography>
            {children}
        </Box>
        <Box sx={{ minWidth: 0, order: { md: flip ? 1 : 2 } }}>{picture}</Box>
    </Box>
);

/** A section of a product page, named by its `h2` (an anchor the bar links to), with a line of intro. */
export const ProductSection = ({
    id,
    heading,
    intro,
    centred = false,
    children,
}: {
    id: string;
    heading: string;
    intro?: string;
    centred?: boolean;
    children: ReactNode;
}) => (
    <Box component="section" id={id} aria-labelledby={`${id}-heading`} data-testid={`product-${id}`} sx={{ py: { xs: 5, md: 7 }, scrollMarginTop: 16 }}>
        <Box sx={{ mb: { xs: 3, md: 4 }, ...(centred ? { textAlign: 'center', maxWidth: 680, mx: 'auto' } : {}) }}>
            <Typography id={`${id}-heading`} component="h2" variant="h4" sx={{ fontWeight: 700, mb: intro ? 1 : 0 }}>
                {heading}
            </Typography>
            {intro !== undefined && <Typography color="text.secondary">{intro}</Typography>}
        </Box>
        {children}
    </Box>
);

/**
 * **Figures as a `dl`**: each a big number over its words (or beside them,
 * `inline`). The number is isolated (`<bdi>`), so `Intl`'s direction marks
 * don't reorder it among Hebrew words.
 */
export const FigureList = ({
    figures,
    inline = false,
    testId,
}: {
    figures: readonly { id: string; value: string; label: ReactNode; tone?: 'error' }[];
    inline?: boolean;
    testId: string;
}) =>
    inline ? (
        <Box component="dl" data-testid={testId} sx={{ m: 0, display: 'grid', gap: 1.25 }}>
            {figures.map(({ id, value, label }) => (
                <Box key={id} sx={{ display: 'flex', gap: 1.5, alignItems: 'baseline' }}>
                    {/* The words are the term, the number its value — drawn number first. */}
                    <Typography component="dt" color="text.secondary" sx={{ order: 2 }}>
                        {label}
                    </Typography>
                    <Typography component="dd" sx={{ m: 0, order: 1, fontWeight: 800, fontSize: '1.25rem', minWidth: 32, textAlign: 'end', color: 'text.primary' }}>
                        <bdi>{value}</bdi>
                    </Typography>
                </Box>
            ))}
        </Box>
    ) : (
        <Box
            component="dl"
            data-testid={testId}
            sx={{
                m: 0,
                display: 'grid',
                gridTemplateColumns: { xs: 'repeat(2, minmax(0, 1fr))', md: `repeat(${figures.length}, minmax(0, 1fr))` },
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: 3,
                overflow: 'hidden',
            }}
        >
            {figures.map(({ id, value, label, tone }) => (
                <Box
                    key={id}
                    sx={{
                        display: 'flex',
                        flexDirection: 'column-reverse',
                        alignItems: 'center',
                        py: 3,
                        px: 1,
                        borderInlineEnd: '1px solid',
                        borderBlockEnd: { xs: '1px solid', md: 0 },
                        borderColor: 'divider',
                    }}
                >
                    <Typography component="dt" variant="body2" color="text.secondary" sx={{ textAlign: 'center' }}>
                        {label}
                    </Typography>
                    <Typography component="dd" sx={{ m: 0, fontWeight: 800, fontSize: { xs: '1.75rem', md: '2.25rem' }, color: tone === 'error' ? 'error.main' : 'text.primary' }}>
                        <bdi>{value}</bdi>
                    </Typography>
                </Box>
            ))}
        </Box>
    );
