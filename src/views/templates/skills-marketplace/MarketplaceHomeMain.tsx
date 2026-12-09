import { useState, type FormEvent } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { Link as RouterLink, useNavigate } from 'react-router';
import { useTranslation } from 'react-i18next';
import { IconCard } from '../../../design-system/components/cards';
import { useSnackbar } from '../../../design-system/components/feedback';
import { SearchField } from '../../../design-system/components/forms';
import { useOwnPageHeading } from '../../main/pageTitle';
import {
    CATEGORIES,
    countByCategory,
    FEATURED_IDS,
    LISTING_KINDS,
    LISTINGS,
    listingById,
    SEARCH_SUGGESTIONS,
    type Listing,
} from './marketplaceData';
import { BROWSE_PATH, useMarketplaceFormat } from './marketplaceFormat';
import { CategoryIcon, ListingCard, ListingGrid, ListingGridItem, ListingRow, MarketplaceBar, MarketplaceSection } from './MarketplaceParts';

const browseLink = (params: Record<string, string>) => `${BROWSE_PATH}?${new URLSearchParams(params).toString()}`;

/** A "See all" link at a section heading's end. */
const SeeAll = ({ to, testId }: { to: string; testId: string }) => {
    const { t } = useTranslation();
    return (
        <Link component={RouterLink} to={to} underline="hover" sx={{ flexShrink: 0, fontWeight: 500 }} data-testid={testId}>
            {t('templates.skills.home.seeAll')}
        </Link>
    );
};

/**
 * **The hero**: the page's `h1`, what the marketplace holds, a search that
 * opens Browse with the words, and a few suggestions to try — each a link.
 */
const Hero = () => {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const format = useMarketplaceFormat();
    const [query, setQuery] = useState('');
    useOwnPageHeading();

    const search = (event: FormEvent) => {
        event.preventDefault();
        const words = query.trim();
        void navigate(words === '' ? BROWSE_PATH : browseLink({ q: words }));
    };

    return (
        <Box component="section" aria-labelledby="skills-hero-heading" sx={{ pt: { xs: 3, md: 7 }, pb: { xs: 3, md: 5 }, textAlign: 'center' }}>
            <Chip
                color="primary"
                variant="outlined"
                label={t('templates.skills.home.eyebrow', { figure: format.whole(LISTINGS.length) })}
                sx={{ mb: 3, fontWeight: 500 }}
            />
            <Typography
                id="skills-hero-heading"
                component="h1"
                sx={{ fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.1, fontSize: { xs: '2.25rem', sm: '3rem', md: '3.5rem' } }}
            >
                {t('templates.skills.home.title')}{' '}
                <Box component="span" sx={{ color: 'primary.main', display: { sm: 'block' } }}>
                    {t('templates.skills.home.accent')}
                </Box>
            </Typography>
            <Typography color="text.secondary" sx={{ maxWidth: 620, mx: 'auto', mt: 2.5, fontSize: { md: '1.125rem' } }}>
                {t('templates.skills.home.text')}
            </Typography>
            <Box component="form" role="search" onSubmit={search} sx={{ maxWidth: 620, mx: 'auto', mt: 4 }}>
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
                    <SearchField
                        placeholder={t('templates.skills.searchPlaceholder')}
                        value={query}
                        onChange={setQuery}
                        clearLabel={t('templates.skills.clearSearch')}
                        testId="skills-home-search"
                    />
                    <Button type="submit" variant="contained" sx={{ flexShrink: 0 }} data-testid="skills-home-search-go">
                        {t('templates.skills.home.search')}
                    </Button>
                </Stack>
            </Box>
            <Stack
                direction="row"
                aria-label={t('templates.skills.home.try')}
                role="group"
                sx={{ justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap', gap: 1, mt: 2 }}
            >
                <Typography variant="body2" color="text.secondary" aria-hidden>
                    {t('templates.skills.home.try')}
                </Typography>
                {SEARCH_SUGGESTIONS.map((words) => (
                    <Chip key={words} size="small" clickable component={RouterLink} to={browseLink({ q: words })} label={<bdi>{words}</bdi>} />
                ))}
            </Stack>
        </Box>
    );
};

/** The marketplace in three figures: listings, publishers, installs. A `dl`: each figure named by its words. */
const Figures = () => {
    const { t } = useTranslation();
    const format = useMarketplaceFormat();
    const figures = [
        { id: 'listings', value: format.whole(LISTINGS.length) },
        { id: 'publishers', value: format.whole(new Set(LISTINGS.map((listing) => listing.publisher)).size) },
        { id: 'installs', value: format.compact(LISTINGS.reduce((sum, listing) => sum + listing.installs, 0)) },
    ] as const;
    return (
        <Box
            component="dl"
            data-testid="skills-home-figures"
            sx={{
                m: 0,
                display: 'grid',
                gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                borderBlock: '1px solid',
                borderColor: 'divider',
                py: 3,
                textAlign: 'center',
            }}
        >
            {figures.map(({ id, value }) => (
                <Box key={id} sx={{ display: 'flex', flexDirection: 'column-reverse' }}>
                    <Typography component="dt" variant="body2" color="text.secondary">
                        {t(`templates.skills.home.figures.${id}`)}
                    </Typography>
                    <Typography component="dd" sx={{ m: 0, fontWeight: 700, fontSize: { xs: '1.5rem', md: '2rem' } }}>
                        <bdi>{value}</bdi>
                    </Typography>
                </Box>
            ))}
        </Box>
    );
};

/**
 * **The skills marketplace's front page** — a template, on the layout with
 * no sidebar: the marketplace's bar, a hero with search and suggestions,
 * its figures, the featured listings (cards), the shelves (`IconCard`s that
 * open Browse on one category), this week's most installed (a ranked list),
 * the newest of each kind side by side, and a call to publish. After the
 * marketplaces in this folder's `README.md`. Its data is
 * `marketplaceData.ts`; a real one reads its listings from the app's client.
 */
const MarketplaceHomeMain = () => {
    const { t } = useTranslation();
    const { show } = useSnackbar();
    const format = useMarketplaceFormat();
    const featured = FEATURED_IDS.map(listingById).filter((listing): listing is Listing => listing !== undefined);
    const trending = [...LISTINGS].sort((a, b) => b.weekly - a.weekly).slice(0, 6);
    const counts = countByCategory(LISTINGS);
    const newestOf = (kind: Listing['kind']) =>
        LISTINGS.filter((listing) => listing.kind === kind)
            .sort((a, b) => b.released.localeCompare(a.released))
            .slice(0, 3);

    return (
        <Box data-testid="skills-home" sx={{ width: '100%', maxWidth: 1160, alignSelf: 'center', pb: 4 }}>
            <MarketplaceBar />
            <Hero />
            <Figures />

            <MarketplaceSection
                id="featured"
                heading={t('templates.skills.home.featured')}
                intro={t('templates.skills.home.featuredIntro')}
            >
                <ListingGrid three label={t('templates.skills.home.featured')} testId="skills-home-featured">
                    {featured.map((listing) => (
                        <ListingGridItem key={listing.id}>
                            <ListingCard listing={listing} />
                        </ListingGridItem>
                    ))}
                </ListingGrid>
            </MarketplaceSection>

            <MarketplaceSection id="categories" heading={t('templates.skills.home.categories')}>
                <Box
                    role="list"
                    aria-label={t('templates.skills.home.categories')}
                    sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'repeat(2, minmax(0, 1fr))', md: 'repeat(3, minmax(0, 1fr))' } }}
                >
                    {CATEGORIES.map((id) => (
                        <Box role="listitem" key={id} sx={{ display: 'flex', '& > *': { flex: 1 } }}>
                            <IconCard
                                icon={<CategoryIcon category={id} />}
                                label={t(`templates.skills.categories.${id}`)}
                                description={t('templates.skills.home.categoryCount', { count: counts[id], figure: format.whole(counts[id]) })}
                                link={{ component: RouterLink, to: browseLink({ category: id }) }}
                                testId={`skills-home-category-${id}`}
                            />
                        </Box>
                    ))}
                </Box>
            </MarketplaceSection>

            <MarketplaceSection
                id="trending"
                heading={t('templates.skills.home.trending')}
                action={<SeeAll to={browseLink({ sort: 'trending' })} testId="skills-home-trending-all" />}
            >
                <Box component="ol" sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gap: 0.5, gridTemplateColumns: { md: 'repeat(2, minmax(0, 1fr))' } }}>
                    {trending.map((listing, index) => (
                        <ListingRow
                            key={listing.id}
                            listing={listing}
                            rank={index + 1}
                            end={t('templates.skills.home.thisWeek', { figure: format.compact(listing.weekly) })}
                        />
                    ))}
                </Box>
            </MarketplaceSection>

            <MarketplaceSection id="newest" heading={t('templates.skills.home.newest')}>
                <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'repeat(3, minmax(0, 1fr))' } }}>
                    {LISTING_KINDS.map((kind) => (
                        <Box key={kind} sx={{ minWidth: 0 }} data-testid={`skills-home-newest-${kind}`}>
                            <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'baseline', mb: 1, px: 1.5 }}>
                                <Typography component="h3" variant="subtitle1" sx={{ fontWeight: 600 }}>
                                    {t(`templates.skills.kindsPlural.${kind}`)}
                                </Typography>
                                <SeeAll to={browseLink({ kind, sort: 'newest' })} testId={`skills-home-newest-${kind}-all`} />
                            </Stack>
                            <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0 }}>
                                {newestOf(kind).map((listing) => (
                                    <ListingRow key={listing.id} compact listing={listing} end={format.day(listing.released)} />
                                ))}
                            </Box>
                        </Box>
                    ))}
                </Box>
            </MarketplaceSection>

            <Box
                component="section"
                aria-labelledby="skills-publish-heading"
                sx={{ mt: 3, p: { xs: 3, md: 6 }, borderRadius: 3, bgcolor: 'background.sunken', textAlign: 'center' }}
            >
                <Typography id="skills-publish-heading" component="h2" variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
                    {t('templates.skills.home.publish')}
                </Typography>
                <Typography color="text.secondary" sx={{ maxWidth: 560, mx: 'auto', mb: 3 }}>
                    {t('templates.skills.home.publishText')}
                </Typography>
                <Button
                    variant="contained"
                    onClick={() => show({ message: t('templates.skills.bar.submitted'), severity: 'info' })}
                    data-testid="skills-home-publish"
                >
                    {t('templates.skills.bar.submit')}
                </Button>
            </Box>
        </Box>
    );
};

export default MarketplaceHomeMain;
