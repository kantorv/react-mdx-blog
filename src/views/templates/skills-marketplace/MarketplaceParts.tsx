import type { ReactNode } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Link from '@mui/material/Link';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import CampaignRoundedIcon from '@mui/icons-material/CampaignRounded';
import CodeRoundedIcon from '@mui/icons-material/CodeRounded';
import DownloadRoundedIcon from '@mui/icons-material/DownloadRounded';
import EditNoteRoundedIcon from '@mui/icons-material/EditNoteRounded';
import MonitorHeartRoundedIcon from '@mui/icons-material/MonitorHeartRounded';
import PaletteRoundedIcon from '@mui/icons-material/PaletteRounded';
import StarRoundedIcon from '@mui/icons-material/StarRounded';
import StorageRoundedIcon from '@mui/icons-material/StorageRounded';
import StorefrontRoundedIcon from '@mui/icons-material/StorefrontRounded';
import VerifiedRoundedIcon from '@mui/icons-material/VerifiedRounded';
import { Link as RouterLink, useLocation } from 'react-router';
import { useTranslation } from 'react-i18next';
import { useSnackbar } from '../../../design-system/components/feedback';
import { seriesColor } from '../../../design-system/theme';
import { CATEGORIES, type CategoryId, type Listing } from './marketplaceData';
import { BROWSE_PATH, isolate, listingPath, MARKETPLACE_BASE, PRODUCT_PATH, useMarketplaceFormat } from './marketplaceFormat';

/*
  The pieces the skills marketplace's pages share: the marketplace's own bar,
  a listing's icon, its verified mark and figures, and the two ways a listing
  is shown in a list — a card (a grid) and a row (a ranked list).
*/

const CATEGORY_ICONS: Record<CategoryId, typeof CodeRoundedIcon> = {
    engineering: CodeRoundedIcon,
    writing: EditNoteRoundedIcon,
    data: StorageRoundedIcon,
    design: PaletteRoundedIcon,
    marketing: CampaignRoundedIcon,
    operations: MonitorHeartRoundedIcon,
};

/** A category's icon, in its own series colour — the same hue for the same shelf on every page. */
export const CategoryIcon = ({ category, fontSize = 'medium' }: { category: CategoryId; fontSize?: 'small' | 'medium' | 'large' }) => {
    const Icon = CATEGORY_ICONS[category];
    return <Icon fontSize={fontSize} sx={(theme) => ({ color: seriesColor(theme, CATEGORIES.indexOf(category)) })} />;
};

/** **A listing's icon**: its category's, on a tile. Decoration — the name beside it says what it is. */
export const ListingIcon = ({ listing, size = 48 }: { listing: Listing; size?: number }) => (
    <Box
        aria-hidden
        sx={{
            width: size,
            height: size,
            flexShrink: 0,
            borderRadius: 2,
            border: '1px solid',
            borderColor: 'divider',
            bgcolor: 'background.sunken',
            display: 'grid',
            placeItems: 'center',
        }}
    >
        <CategoryIcon category={listing.category} fontSize={size >= 64 ? 'large' : 'medium'} />
    </Box>
);

/** The publisher is verified: a tick, named for a screen reader and by its tooltip. */
export const VerifiedMark = () => {
    const { t } = useTranslation();
    return (
        <Box
            component="span"
            role="img"
            aria-label={t('templates.skills.verified')}
            title={t('templates.skills.verified')}
            sx={{ display: 'inline-flex', verticalAlign: 'middle', color: 'primary.main', marginInlineStart: 0.5 }}
        >
            <VerifiedRoundedIcon sx={{ fontSize: '1em' }} />
        </Box>
    );
};

/** What kind of listing it is, as a small outlined chip. */
export const KindChip = ({ listing }: { listing: Listing }) => {
    const { t } = useTranslation();
    return <Chip size="small" variant="outlined" label={t(`templates.skills.kinds.${listing.kind}`)} />;
};

/** Installs and the rating, short: "↓ 438K · ★ 4.8". */
export const ListingFigures = ({ listing }: { listing: Listing }) => {
    const { t } = useTranslation();
    const format = useMarketplaceFormat();
    return (
        <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center', color: 'text.secondary', typography: 'body2' }}>
            <Box component="span" sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5 }}>
                <DownloadRoundedIcon aria-hidden sx={{ fontSize: 16 }} />
                <span>{t('templates.skills.installs', { figure: format.compact(listing.installs) })}</span>
            </Box>
            <Box component="span" sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5 }}>
                <StarRoundedIcon aria-hidden sx={{ fontSize: 16, color: 'warning.main' }} />
                <span aria-label={t('templates.skills.rated', { rating: format.rating(listing.rating) })}>
                    <bdi>{format.rating(listing.rating)}</bdi>
                </span>
            </Box>
        </Stack>
    );
};

/** A listing's name as a link to its page — stretched over its card, so the whole card opens it. */
const ListingLink = ({ listing, stretch }: { listing: Listing; stretch?: boolean }) => (
    <Link
        component={RouterLink}
        to={listingPath(listing.id)}
        underline="hover"
        color="text.primary"
        sx={stretch ? { '&::after': { content: '""', position: 'absolute', inset: 0, borderRadius: 'inherit' } } : undefined}
    >
        {listing.name}
    </Link>
);

/**
 * **A listing as a card**: icon, name (its `h3`, a link that covers the
 * card), publisher, summary, kind and figures. An `article`, so a list of
 * them reads as one entry each.
 */
export const ListingCard = ({ listing, headingLevel = 3 }: { listing: Listing; headingLevel?: 2 | 3 }) => {
    const { t } = useTranslation();
    const format = useMarketplaceFormat();
    return (
        <Paper
            component="article"
            variant="outlined"
            data-testid={`listing-card-${listing.id}`}
            sx={(theme) => ({
                position: 'relative',
                p: 2.5,
                display: 'flex',
                flexDirection: 'column',
                gap: 1.5,
                borderRadius: 3,
                transition: theme.transitions.create(['border-color', 'box-shadow']),
                '&:hover': { borderColor: 'primary.main', boxShadow: 2 },
                '&:focus-within': { borderColor: 'primary.main' },
            })}
        >
            <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center', minWidth: 0 }}>
                <ListingIcon listing={listing} />
                <Box sx={{ minWidth: 0 }}>
                    <Typography component={`h${headingLevel}`} variant="subtitle1" sx={{ fontWeight: 600, lineHeight: 1.3 }}>
                        <ListingLink listing={listing} stretch />
                        {listing.verified && <VerifiedMark />}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" noWrap>
                        {t('templates.skills.by', { publisher: isolate(listing.publisher) })}
                    </Typography>
                </Box>
            </Stack>
            <Typography
                variant="body2"
                color="text.secondary"
                sx={{ flex: 1, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}
            >
                {format.text(listing.summary)}
            </Typography>
            <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between', gap: 1, flexWrap: 'wrap' }}>
                <KindChip listing={listing} />
                <ListingFigures listing={listing} />
            </Stack>
        </Paper>
    );
};

/**
 * **A listing as a row of a ranked list** (an `ol`'s `li`): its rank, icon,
 * name and publisher (not when `compact`), summary on one line, and at the end a figure (`end`).
 */
export const ListingRow = ({ listing, rank, end, compact = false }: { listing: Listing; rank?: number; end?: ReactNode; compact?: boolean }) => {
    const format = useMarketplaceFormat();
    return (
        <Box
            component="li"
            data-testid={`listing-row-${listing.id}`}
            sx={(theme) => ({
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                gap: 1.5,
                px: 1.5,
                py: 1.25,
                borderRadius: 2,
                transition: theme.transitions.create('background-color'),
                '&:hover, &:focus-within': { bgcolor: 'action.hover' },
            })}
        >
            {rank !== undefined && (
                <Typography aria-hidden color="text.secondary" sx={{ width: 20, textAlign: 'center', flexShrink: 0 }}>
                    {format.whole(rank)}
                </Typography>
            )}
            <ListingIcon listing={listing} size={40} />
            <Box sx={{ minWidth: 0, flex: 1 }}>
                <Typography component="span" sx={{ fontWeight: 600, display: 'block' }}>
                    <Link
                        component={RouterLink}
                        to={listingPath(listing.id)}
                        underline="hover"
                        color="text.primary"
                        sx={{ '&::after': { content: '""', position: 'absolute', inset: 0, borderRadius: 'inherit' } }}
                    >
                        {listing.name}
                    </Link>
                    {listing.verified && <VerifiedMark />}
                    {!compact && (
                        <Typography component="span" variant="body2" color="text.secondary" sx={{ marginInlineStart: 1 }}>
                            <bdi>{listing.publisher}</bdi>
                        </Typography>
                    )}
                </Typography>
                <Typography variant="body2" color="text.secondary" noWrap>
                    {format.text(listing.summary)}
                </Typography>
            </Box>
            {end !== undefined && (
                <Box sx={{ flexShrink: 0, textAlign: 'end', typography: 'body2', color: 'text.secondary' }}>{end}</Box>
            )}
        </Box>
    );
};

const BAR_LINKS = [
    { id: 'home', to: MARKETPLACE_BASE },
    { id: 'browse', to: BROWSE_PATH },
    { id: 'product', to: PRODUCT_PATH },
] as const;

/**
 * **The marketplace's own bar**, above each of its pages: its name, its
 * pages (the one on screen marked `aria-current`) and "Submit a plugin",
 * which says what a real marketplace would do.
 */
export const MarketplaceBar = () => {
    const { t } = useTranslation();
    const { show } = useSnackbar();
    const { pathname } = useLocation();
    return (
        <Stack
            direction="row"
            data-testid="marketplace-bar"
            sx={{ alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2, py: 1, mb: 2 }}
        >
            <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                <StorefrontRoundedIcon aria-hidden color="primary" />
                <Typography sx={{ fontWeight: 700 }}>{t('templates.skills.brand')}</Typography>
            </Stack>
            <Box component="nav" aria-label={t('templates.skills.bar.label')}>
                <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, display: 'flex', flexWrap: 'wrap', columnGap: 3, rowGap: 1 }}>
                    {BAR_LINKS.map(({ id, to }) => {
                        const current = pathname === to;
                        return (
                            <li key={id}>
                                <Link
                                    component={RouterLink}
                                    to={to}
                                    underline="hover"
                                    aria-current={current ? 'page' : undefined}
                                    color={current ? 'text.primary' : 'text.secondary'}
                                    sx={{ fontWeight: current ? 700 : 500 }}
                                >
                                    {t(`templates.skills.bar.${id}`)}
                                </Link>
                            </li>
                        );
                    })}
                </Box>
            </Box>
            <Button
                variant="contained"
                onClick={() => show({ message: t('templates.skills.bar.submitted'), severity: 'info' })}
                data-testid="marketplace-submit"
            >
                {t('templates.skills.bar.submit')}
            </Button>
        </Stack>
    );
};

/** A section of a marketplace page, named by its `h2`, with an optional link at the heading's end ("See all"). */
export const MarketplaceSection = ({
    id,
    heading,
    intro,
    action,
    children,
}: {
    id: string;
    heading: string;
    intro?: string;
    action?: ReactNode;
    children: ReactNode;
}) => (
    <Box component="section" aria-labelledby={`${id}-heading`} data-testid={`marketplace-${id}`} sx={{ py: { xs: 4, md: 5 } }}>
        <Stack direction="row" sx={{ alignItems: 'baseline', justifyContent: 'space-between', gap: 2, mb: intro ? 0.5 : 2 }}>
            <Typography id={`${id}-heading`} component="h2" variant="h5" sx={{ fontWeight: 700 }}>
                {heading}
            </Typography>
            {action}
        </Stack>
        {intro && (
            <Typography color="text.secondary" sx={{ mb: 2.5 }}>
                {intro}
            </Typography>
        )}
        {children}
    </Box>
);

/**
 * A grid of listing cards: as many columns as fit, each at least 260 px —
 * or, with `three`, three from `md` (two from `sm`), for a short row that
 * should fill the width (the featured, the shelf).
 */
export const ListingGrid = ({ label, three = false, children, testId }: { label: string; three?: boolean; children: ReactNode; testId: string }) => (
    <Box
        component="div"
        role="list"
        aria-label={label}
        data-testid={testId}
        sx={{
            display: 'grid',
            gap: 2,
            gridTemplateColumns: three
                ? { xs: 'minmax(0, 1fr)', sm: 'repeat(2, minmax(0, 1fr))', md: 'repeat(3, minmax(0, 1fr))' }
                : 'repeat(auto-fill, minmax(min(100%, 260px), 1fr))',
            '& > *': { minWidth: 0 },
        }}
    >
        {children}
    </Box>
);

/** One cell of a `ListingGrid`. */
export const ListingGridItem = ({ children }: { children: ReactNode }) => (
    <Box role="listitem" sx={{ display: 'flex', '& > *': { flex: 1 } }}>
        {children}
    </Box>
);
