import type { ReactNode } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import SearchOffRoundedIcon from '@mui/icons-material/SearchOffRounded';
import { useSearchParams } from 'react-router';
import { useTranslation } from 'react-i18next';
import { CheckboxField, SearchField, SegmentedToggle, SelectField, SwitchField } from '../../../design-system/components/forms';
import { EmptyState } from '../../../design-system/components/states';
import { useOwnPageHeading } from '../../main/pageTitle';
import {
    CATEGORIES,
    CLIENTS,
    filterListings,
    LISTING_KINDS,
    LISTINGS,
    NO_FILTER,
    SORTS,
    type CategoryId,
    type ClientId,
    type ListingFilter,
    type ListingKind,
    type SortId,
} from './marketplaceData';
import { useMarketplaceFormat } from './marketplaceFormat';
import { ListingCard, ListingGrid, ListingGridItem, MarketplaceBar } from './MarketplaceParts';

const CLIENT_IDS = Object.keys(CLIENTS) as ClientId[];

/** The filter the address holds (`?q=…&category=…&kind=…&client=…&verified=1&sort=…`); anything unknown is dropped. */
const filterOf = (params: URLSearchParams): ListingFilter => {
    const category = params.get('category') ?? '';
    const sort = params.get('sort') ?? '';
    return {
        query: params.get('q') ?? '',
        kinds: params.getAll('kind').filter((kind): kind is ListingKind => (LISTING_KINDS as readonly string[]).includes(kind)),
        category: (CATEGORIES as readonly string[]).includes(category) ? (category as CategoryId) : '',
        clients: params.getAll('client').filter((client): client is ClientId => (CLIENT_IDS as string[]).includes(client)),
        verifiedOnly: params.get('verified') === '1',
        sort: (SORTS as readonly string[]).includes(sort) ? (sort as SortId) : NO_FILTER.sort,
    };
};

/** The address for a filter: only what differs from no filter, so a plain Browse link is a plain address. */
const paramsOf = (filter: ListingFilter): URLSearchParams => {
    const params = new URLSearchParams();
    if (filter.query !== '') params.set('q', filter.query);
    if (filter.category !== '') params.set('category', filter.category);
    filter.kinds.forEach((kind) => params.append('kind', kind));
    filter.clients.forEach((client) => params.append('client', client));
    if (filter.verifiedOnly) params.set('verified', '1');
    if (filter.sort !== NO_FILTER.sort) params.set('sort', filter.sort);
    return params;
};

const toggled = <V,>(list: readonly V[], value: V, on: boolean): V[] => (on ? [...list, value] : list.filter((item) => item !== value));

/** A group of filters under its own heading: a `fieldset`, its `legend` the name. */
const FilterGroup = ({ legend, children }: { legend: string; children: ReactNode }) => (
    <Box component="fieldset" sx={{ border: 0, m: 0, p: 0, minWidth: 0 }}>
        <Typography component="legend" variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5, p: 0 }}>
            {legend}
        </Typography>
        <Stack>{children}</Stack>
    </Box>
);

/**
 * **Browse the marketplace** — a template, on the layout with no sidebar: a
 * search, filters at the start side (kind, category, where it runs,
 * verified publishers only), a sort, and the listings as cards; nothing
 * found is an `EmptyState` that clears the filters. **The filter is the
 * address** (`useSearchParams`, replacing the entry as it changes), so a
 * filtered view is a link — the home page's categories and suggestions are
 * such links. A real marketplace sends the same filter to its server and
 * pages the answer.
 */
const MarketplaceBrowseMain = () => {
    const { t } = useTranslation();
    const format = useMarketplaceFormat();
    const [params, setParams] = useSearchParams();
    useOwnPageHeading();
    const filter = filterOf(params);
    const found = filterListings(LISTINGS, filter, format.language);
    const set = (change: Partial<ListingFilter>) => setParams(paramsOf({ ...filter, ...change }), { replace: true });
    const filtered = paramsOf({ ...filter, sort: NO_FILTER.sort }).size > 0;
    const clear = () => setParams(paramsOf({ ...NO_FILTER, sort: filter.sort }), { replace: true });

    return (
        <Box data-testid="skills-browse" sx={{ width: '100%', maxWidth: 1160, alignSelf: 'center', pb: 4 }}>
            <MarketplaceBar />
            <Typography component="h1" variant="h4" sx={{ fontWeight: 700 }}>
                {t('templates.skills.browse.title')}
            </Typography>
            <Typography color="text.secondary" sx={{ mt: 0.5, mb: 3 }}>
                {t('templates.skills.browse.intro')}
            </Typography>

            <Box sx={{ display: 'grid', gap: { xs: 3, md: 4 }, gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: '240px minmax(0, 1fr)' } }}>
                <Box component="aside" aria-labelledby="skills-filters-heading" data-testid="skills-browse-filters">
                    <Stack spacing={3}>
                        <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between' }}>
                            <Typography id="skills-filters-heading" component="h2" variant="h6" sx={{ fontWeight: 700 }}>
                                {t('templates.skills.browse.filters')}
                            </Typography>
                            {filtered && (
                                <Button size="small" onClick={clear} data-testid="skills-browse-clear">
                                    {t('templates.skills.browse.clear')}
                                </Button>
                            )}
                        </Stack>
                        <FilterGroup legend={t('templates.skills.browse.kind')}>
                            {LISTING_KINDS.map((kind) => (
                                <CheckboxField
                                    key={kind}
                                    size="small"
                                    label={t(`templates.skills.kindsPlural.${kind}`)}
                                    checked={filter.kinds.includes(kind)}
                                    onChange={(on) => set({ kinds: toggled(filter.kinds, kind, on) })}
                                    testId={`skills-browse-kind-${kind}`}
                                />
                            ))}
                        </FilterGroup>
                        <SelectField
                            label={t('templates.skills.browse.category')}
                            value={filter.category}
                            onChange={(category) => set({ category: category as CategoryId | '' })}
                            emptyOption={t('templates.skills.browse.allCategories')}
                            options={CATEGORIES.map((id) => ({ value: id, label: t(`templates.skills.categories.${id}`) }))}
                            testId="skills-browse-category"
                        />
                        <FilterGroup legend={t('templates.skills.browse.worksWith')}>
                            {CLIENT_IDS.map((client) => (
                                <CheckboxField
                                    key={client}
                                    size="small"
                                    label={CLIENTS[client]}
                                    checked={filter.clients.includes(client)}
                                    onChange={(on) => set({ clients: toggled(filter.clients, client, on) })}
                                    testId={`skills-browse-client-${client}`}
                                />
                            ))}
                        </FilterGroup>
                        <SwitchField
                            size="small"
                            label={t('templates.skills.browse.verifiedOnly')}
                            checked={filter.verifiedOnly}
                            onChange={(verifiedOnly) => set({ verifiedOnly })}
                            testId="skills-browse-verified"
                        />
                    </Stack>
                </Box>

                <Box component="section" aria-labelledby="skills-results-heading" sx={{ minWidth: 0 }}>
                    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ alignItems: { sm: 'center' }, mb: 2 }}>
                        <Box role="search" sx={{ flex: 1, minWidth: 0 }}>
                            <SearchField
                                placeholder={t('templates.skills.searchPlaceholder')}
                                value={filter.query}
                                onChange={(query) => set({ query })}
                                clearLabel={t('templates.skills.clearSearch')}
                                testId="skills-browse-search"
                            />
                        </Box>
                        <SegmentedToggle
                            ariaLabel={t('templates.skills.browse.sort')}
                            options={SORTS.map((id) => ({ value: id, label: t(`templates.skills.browse.sorts.${id}`) }))}
                            value={filter.sort}
                            onChange={(sort) => set({ sort })}
                            size="small"
                            testId="skills-browse-sort"
                        />
                    </Stack>
                    <Typography
                        id="skills-results-heading"
                        component="h2"
                        variant="subtitle1"
                        aria-live="polite"
                        color="text.secondary"
                        sx={{ mb: 2 }}
                        data-testid="skills-browse-count"
                    >
                        {t('templates.skills.browse.results', { count: found.length, figure: format.whole(found.length) })}
                    </Typography>
                    {found.length === 0 ? (
                        <EmptyState
                            icon={<SearchOffRoundedIcon />}
                            action={
                                <Button variant="outlined" onClick={clear}>
                                    {t('templates.skills.browse.clear')}
                                </Button>
                            }
                            testId="skills-browse-empty"
                        >
                            {t('templates.skills.browse.empty')}
                        </EmptyState>
                    ) : (
                        <ListingGrid label={t('templates.skills.browse.listings')} testId="skills-browse-grid">
                            {found.map((listing) => (
                                <ListingGridItem key={listing.id}>
                                    <ListingCard listing={listing} />
                                </ListingGridItem>
                            ))}
                        </ListingGrid>
                    )}
                </Box>
            </Box>
        </Box>
    );
};

export default MarketplaceBrowseMain;
