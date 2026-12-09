import { useState, type ReactNode } from 'react';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import RateReviewRoundedIcon from '@mui/icons-material/RateReviewRounded';
import StarRoundedIcon from '@mui/icons-material/StarRounded';
import { Link as RouterLink, useParams } from 'react-router';
import { useTranslation } from 'react-i18next';
import { CopyField, SegmentedToggle } from '../../../design-system/components/forms';
import { KeyValueList } from '../../../design-system/components/lists';
import { Breadcrumbs } from '../../../design-system/components/navigation';
import { EmptyState, MissState } from '../../../design-system/components/states';
import { PanelTabs, tabPanelProps } from '../../../design-system/components/tabs';
import { useOwnPageHeading, usePageTitle } from '../../main/pageTitle';
import { CLIENTS, installCommand, LISTINGS, listingById, type ClientId, type Listing } from './marketplaceData';
import { BROWSE_PATH, isolate, MARKETPLACE_BASE, useMarketplaceFormat } from './marketplaceFormat';
import { KindChip, ListingCard, ListingGrid, ListingGridItem, ListingIcon, MarketplaceBar, MarketplaceSection, VerifiedMark } from './MarketplaceParts';

const TABS = ['overview', 'contents', 'changes', 'reviews'] as const;
type TabId = (typeof TABS)[number];
const PANEL_ID = 'skills-listing';

/** Stars out of five, drawn; the words say the number. */
const Stars = ({ stars }: { stars: number }) => {
    const { t } = useTranslation();
    return (
        <Box component="span" role="img" aria-label={t('templates.skills.listing.stars', { count: stars })} sx={{ display: 'inline-flex' }}>
            {[1, 2, 3, 4, 5].map((n) => (
                <StarRoundedIcon key={n} sx={{ fontSize: 18, color: n <= stars ? 'warning.main' : 'action.disabled' }} />
            ))}
        </Box>
    );
};

/** The figures under the header, as a `dl`: installs, rating, version, last release. */
const Figures = ({ listing }: { listing: Listing }) => {
    const { t } = useTranslation();
    const format = useMarketplaceFormat();
    const figures: { id: string; value: ReactNode }[] = [
        { id: 'installs', value: <bdi>{format.whole(listing.installs)}</bdi> },
        {
            id: 'rating',
            value: (
                <>
                    <bdi>{format.rating(listing.rating)}</bdi>{' '}
                    <Typography component="span" variant="body2" color="text.secondary">
                        {t('templates.skills.listing.ratings', { figure: isolate(format.compact(listing.ratings)) })}
                    </Typography>
                </>
            ),
        },
        { id: 'version', value: <bdi dir="ltr">{listing.version}</bdi> },
        { id: 'released', value: <bdi>{format.day(listing.released)}</bdi> },
    ];
    return (
        <Box
            component="dl"
            data-testid="skills-listing-figures"
            sx={{ m: 0, mt: 3, display: 'flex', flexWrap: 'wrap', columnGap: { xs: 3, md: 5 }, rowGap: 2 }}
        >
            {figures.map(({ id, value }) => (
                <Box key={id} sx={{ display: 'flex', flexDirection: 'column-reverse' }}>
                    <Typography component="dt" variant="body2" color="text.secondary">
                        {t(`templates.skills.listing.figures.${id}`)}
                    </Typography>
                    <Typography component="dd" sx={{ m: 0, fontWeight: 700, fontSize: '1.125rem' }}>
                        {value}
                    </Typography>
                </Box>
            ))}
        </Box>
    );
};

/**
 * **How to install it**, in a card at the side: a choice of client (only
 * those it runs in), and the command for it with a copy button.
 */
const InstallCard = ({ listing }: { listing: Listing }) => {
    const { t } = useTranslation();
    const [client, setClient] = useState<ClientId>(listing.worksWith[0]);
    return (
        <Paper variant="outlined" component="section" aria-labelledby="skills-install-heading" sx={{ p: 2.5, borderRadius: 3 }} data-testid="skills-listing-install">
            <Typography id="skills-install-heading" component="h2" variant="h6" sx={{ fontWeight: 700, mb: 1.5 }}>
                {t('templates.skills.listing.install')}
            </Typography>
            {listing.worksWith.length > 1 && (
                <Box sx={{ mb: 2 }}>
                    <SegmentedToggle
                        ariaLabel={t('templates.skills.listing.client')}
                        options={listing.worksWith.map((id) => ({ value: id, label: CLIENTS[id] }))}
                        value={client}
                        onChange={setClient}
                        size="small"
                        fullWidth
                        testId="skills-listing-client"
                    />
                </Box>
            )}
            <CopyField
                label={t('templates.skills.listing.command', { client: CLIENTS[client] })}
                value={installCommand(listing, client)}
                copyLabel={t('templates.skills.copy')}
                copiedLabel={t('templates.skills.copied')}
                failedLabel={t('templates.skills.copyFailed')}
                testId="skills-listing-command"
            />
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1.5 }}>
                {t(client === 'code' ? 'templates.skills.listing.installHintCode' : 'templates.skills.listing.installHint')}
            </Typography>
        </Paper>
    );
};

/** The details at the side: publisher, category, licence, where it runs, its tags. */
const Details = ({ listing }: { listing: Listing }) => {
    const { t } = useTranslation();
    return (
        <Box component="section" aria-labelledby="skills-details-heading" data-testid="skills-listing-details">
            <Typography id="skills-details-heading" component="h2" variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                {t('templates.skills.listing.details')}
            </Typography>
            <KeyValueList
                dense
                testId="skills-listing-facts"
                rows={[
                    { id: 'publisher', label: t('templates.skills.listing.publisher'), value: <bdi>{listing.publisher}</bdi> },
                    {
                        id: 'category',
                        label: t('templates.skills.listing.category'),
                        value: t(`templates.skills.categories.${listing.category}`),
                    },
                    { id: 'license', label: t('templates.skills.listing.license'), value: <bdi>{listing.license}</bdi> },
                    {
                        id: 'worksWith',
                        label: t('templates.skills.browse.worksWith'),
                        value: listing.worksWith.map((id) => CLIENTS[id]).join(', '),
                    },
                ]}
            />
            <Stack direction="row" aria-label={t('templates.skills.listing.tags')} role="list" sx={{ flexWrap: 'wrap', gap: 1, mt: 2 }}>
                {listing.tags.map((tag) => (
                    <Chip
                        key={tag}
                        role="listitem"
                        size="small"
                        clickable
                        component={RouterLink}
                        to={`${BROWSE_PATH}?${new URLSearchParams({ q: tag }).toString()}`}
                        label={<bdi>{`#${tag}`}</bdi>}
                    />
                ))}
            </Stack>
        </Box>
    );
};

/** What is inside: its skills, commands and agents, each a list of machine names. */
const Contents = ({ listing }: { listing: Listing }) => {
    const { t } = useTranslation();
    const groups = (['skills', 'commands', 'agents'] as const).filter((id) => listing.contents[id].length > 0);
    if (groups.length === 0) {
        return <Typography color="text.secondary">{t(`templates.skills.listing.contentsNone.${listing.kind === 'mcp' ? 'mcp' : 'other'}`)}</Typography>;
    }
    return (
        <Stack spacing={3}>
            {groups.map((id) => (
                <Box key={id}>
                    <Typography component="h3" variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
                        {t(`templates.skills.listing.contents.${id}`)}
                    </Typography>
                    <Stack direction="row" component="ul" sx={{ listStyle: 'none', m: 0, p: 0, flexWrap: 'wrap', gap: 1 }}>
                        {listing.contents[id].map((name) => (
                            <li key={name}>
                                <Chip variant="outlined" label={name} dir="ltr" sx={(theme) => ({ fontFamily: theme.typography.fontFamilyMonospace })} />
                            </li>
                        ))}
                    </Stack>
                </Box>
            ))}
        </Stack>
    );
};

/** Its releases, newest first; a listing with none says so. */
const Changes = ({ listing }: { listing: Listing }) => {
    const { t } = useTranslation();
    const format = useMarketplaceFormat();
    const changes = listing.changes.length > 0 ? listing.changes : [{ version: listing.version, date: listing.released, note: undefined }];
    return (
        <Box component="ol" sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gap: 2.5 }}>
            {changes.map((change) => (
                <Box component="li" key={change.version} sx={{ borderInlineStart: '2px solid', borderColor: 'divider', paddingInlineStart: 2 }}>
                    <Typography component="h3" sx={{ fontWeight: 600 }}>
                        <bdi dir="ltr">{change.version}</bdi>
                        <Typography component="span" variant="body2" color="text.secondary" sx={{ marginInlineStart: 1 }}>
                            {format.day(change.date)}
                        </Typography>
                    </Typography>
                    <Typography color="text.secondary">
                        {change.note === undefined ? t('templates.skills.listing.noNotes') : format.text(change.note)}
                    </Typography>
                </Box>
            ))}
        </Box>
    );
};

/** What its users said: each review a `figure` (its stars, its words, who and when); none yet is an `EmptyState`. */
const Reviews = ({ listing }: { listing: Listing }) => {
    const { t } = useTranslation();
    const format = useMarketplaceFormat();
    if (listing.reviews.length === 0) {
        return (
            <EmptyState icon={<RateReviewRoundedIcon />} testId="skills-listing-no-reviews">
                {t('templates.skills.listing.noReviews')}
            </EmptyState>
        );
    }
    return (
        <Stack component="ul" spacing={2} sx={{ listStyle: 'none', m: 0, p: 0 }}>
            {listing.reviews.map((review) => (
                <li key={review.id}>
                    <Paper component="figure" variant="outlined" sx={{ m: 0, p: 2, borderRadius: 2 }}>
                        <Stars stars={review.stars} />
                        <Typography component="blockquote" dir="auto" sx={{ m: 0, mt: 1 }}>
                            {format.text(review.text)}
                        </Typography>
                        <Typography component="figcaption" variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                            <bdi>{review.author}</bdi> · {format.day(review.date)}
                        </Typography>
                    </Paper>
                </li>
            ))}
        </Stack>
    );
};

/**
 * **A listing's page in the marketplace** — a template, on the layout with
 * no sidebar: breadcrumbs back to Browse and its category; a header with its
 * icon, its name as the `h1` and in the page title (`usePageTitle`), its
 * publisher (verified or not), summary and figures; tabs for the overview,
 * what is inside, the releases and the reviews (`PanelTabs` and their
 * panels); at the side, how to install it (a command per client, copied
 * with a click) and its details; then more from its shelf. An id that names
 * no listing is a `MissState`. After the listing pages in `README.md`.
 */
const ListingPage = ({ listingId }: { listingId: string }) => {
    const { t } = useTranslation();
    const format = useMarketplaceFormat();
    const listing = listingById(listingId);
    const [tab, setTab] = useState<TabId>('overview');
    usePageTitle(listing?.name);
    useOwnPageHeading();

    if (listing === undefined) {
        return (
            <Box sx={{ width: '100%', maxWidth: 1160, alignSelf: 'center' }}>
                <MarketplaceBar />
                <Typography component="h1" variant="h4" sx={{ fontWeight: 700, mb: 2 }}>
                    {t('templates.skills.listing.missingTitle')}
                </Typography>
                <MissState backLabel={t('templates.skills.listing.backToBrowse')} backLink={{ component: RouterLink, to: BROWSE_PATH }} testId="skills-listing-missing">
                    {t('templates.skills.listing.missing')}
                </MissState>
            </Box>
        );
    }

    const shelf = LISTINGS.filter((other) => other.category === listing.category && other.id !== listing.id);
    const more = (shelf.length > 0 ? shelf : LISTINGS.filter((other) => other.id !== listing.id)).slice(0, 3);
    const tabs = TABS.map((id) => ({
        id,
        label: id === 'reviews' ? t('templates.skills.listing.tabs.reviewsCount', { figure: format.whole(listing.reviews.length) }) : t(`templates.skills.listing.tabs.${id}`),
    }));

    return (
        <Box data-testid="skills-listing" sx={{ width: '100%', maxWidth: 1160, alignSelf: 'center', pb: 4 }}>
            <MarketplaceBar />
            <Breadcrumbs
                ariaLabel={t('templates.skills.listing.breadcrumbs')}
                crumbs={[
                    { id: 'home', label: t('templates.skills.brand'), link: { component: RouterLink, to: MARKETPLACE_BASE } },
                    {
                        id: 'category',
                        label: t(`templates.skills.categories.${listing.category}`),
                        link: { component: RouterLink, to: `${BROWSE_PATH}?category=${listing.category}` },
                    },
                ]}
                current={listing.name}
                testId="skills-listing-crumbs"
            />

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3} sx={{ mt: 3, alignItems: { sm: 'flex-start' } }}>
                <ListingIcon listing={listing} size={80} />
                <Box sx={{ minWidth: 0 }}>
                    <Typography component="h1" sx={{ fontWeight: 800, letterSpacing: '-0.01em', lineHeight: 1.15, fontSize: { xs: '2rem', md: '2.75rem' } }}>
                        {listing.name}
                        {listing.verified && <VerifiedMark />}
                    </Typography>
                    <Stack direction="row" spacing={1} sx={{ alignItems: 'center', mt: 1, flexWrap: 'wrap' }}>
                        <Typography color="text.secondary">{t('templates.skills.by', { publisher: isolate(listing.publisher) })}</Typography>
                        <KindChip listing={listing} />
                    </Stack>
                    <Typography sx={{ mt: 2, maxWidth: 720, fontSize: { md: '1.125rem' } }}>{format.text(listing.summary)}</Typography>
                    <Figures listing={listing} />
                </Box>
            </Stack>

            <Box sx={{ mt: 4, display: 'grid', gap: 4, gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 1fr) 340px' } }}>
                <Box sx={{ minWidth: 0 }}>
                    <PanelTabs
                        tabs={tabs}
                        value={tab}
                        onChange={(id) => setTab(id as TabId)}
                        ariaLabel={t('templates.skills.listing.tabs.label')}
                        idPrefix={PANEL_ID}
                        testId="skills-listing-tabs"
                    />
                    <Box {...tabPanelProps(PANEL_ID, tab)} data-testid={`skills-listing-panel-${tab}`} sx={{ pt: 3 }}>
                        {tab === 'overview' && (
                            <Typography sx={{ lineHeight: 1.7, maxWidth: 720 }}>{format.text(listing.description)}</Typography>
                        )}
                        {tab === 'contents' && <Contents listing={listing} />}
                        {tab === 'changes' && <Changes listing={listing} />}
                        {tab === 'reviews' && <Reviews listing={listing} />}
                    </Box>
                </Box>
                <Stack spacing={3}>
                    <InstallCard listing={listing} />
                    <Details listing={listing} />
                </Stack>
            </Box>

            <MarketplaceSection id="more" heading={t('templates.skills.listing.more')}>
                <ListingGrid three label={t('templates.skills.listing.more')} testId="skills-listing-more">
                    {more.map((other) => (
                        <ListingGridItem key={other.id}>
                            <ListingCard listing={other} />
                        </ListingGridItem>
                    ))}
                </ListingGrid>
            </MarketplaceSection>
        </Box>
    );
};

/** Keyed on the id, so moving to another listing (its shelf's cards) starts on its overview, with its own client picked. */
const ListingMain = () => {
    const { listingId = '' } = useParams();
    return <ListingPage key={listingId} listingId={listingId} />;
};

export default ListingMain;
