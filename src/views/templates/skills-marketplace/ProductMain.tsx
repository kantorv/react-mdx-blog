import { useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import BugReportRoundedIcon from '@mui/icons-material/BugReportRounded';
import FactCheckRoundedIcon from '@mui/icons-material/FactCheckRounded';
import GavelRoundedIcon from '@mui/icons-material/GavelRounded';
import HistoryRoundedIcon from '@mui/icons-material/HistoryRounded';
import SecurityRoundedIcon from '@mui/icons-material/SecurityRounded';
import { Link as RouterLink } from 'react-router';
import { useTranslation } from 'react-i18next';
import { IconCard } from '../../../design-system/components/cards';
import { CodeBlock } from '../../../design-system/components/content';
import { CopyField } from '../../../design-system/components/forms';
import { ExpandableRow } from '../../../design-system/components/lists';
import { useOwnPageHeading } from '../../main/pageTitle';
import { CLIENTS, installCommand, listingById, PRODUCT_ID, type Listing } from './marketplaceData';
import { listingPath, useMarketplaceFormat } from './marketplaceFormat';
import { ListingIcon, MarketplaceSection } from './MarketplaceParts';

/** The page's sections, in order: each one's `id` is its anchor and its nav link's key. */
const SECTIONS = ['crew', 'how', 'faq'] as const;

const CREW = [
    { id: 'bugs', icon: <BugReportRoundedIcon /> },
    { id: 'security', icon: <SecurityRoundedIcon /> },
    { id: 'tests', icon: <FactCheckRoundedIcon /> },
    { id: 'rules', icon: <GavelRoundedIcon /> },
    { id: 'history', icon: <HistoryRoundedIcon /> },
] as const;

const STEPS = ['install', 'run', 'read'] as const;
const QUESTIONS = ['noise', 'private', 'config', 'cost'] as const;

/** A sample session in the terminal: machine text, as the tool prints it, in every language. */
const SESSION = `> /review
● Reading 14 changed files…
● bug-hunter       2 findings
● security-reader  0 findings
● test-checker     1 finding
● rules-keeper     0 findings
● history-reader   1 finding
✓ Posted 2 comments (confidence ≥ 80)`;

/** The product's own bar: its name, the page's sections, and its listing in the marketplace. */
const ProductBar = ({ listing }: { listing: Listing }) => {
    const { t } = useTranslation();
    return (
        <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2, py: 1 }}>
            <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                <ListingIcon listing={listing} size={32} />
                <Typography sx={{ fontWeight: 700 }}>{listing.name}</Typography>
            </Stack>
            <Box component="nav" aria-label={t('templates.skills.product.nav')}>
                <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, display: 'flex', flexWrap: 'wrap', columnGap: 3, rowGap: 1 }}>
                    {SECTIONS.map((id) => (
                        <li key={id}>
                            <Link href={`#${id}`} underline="hover" color="text.secondary" sx={{ fontWeight: 500 }}>
                                {t(`templates.skills.product.${id}.nav`)}
                            </Link>
                        </li>
                    ))}
                </Box>
            </Box>
            <Button component={RouterLink} to={listingPath(listing.id)} variant="outlined" data-testid="skills-product-listing">
                {t('templates.skills.product.inMarketplace')}
            </Button>
        </Stack>
    );
};

/**
 * **A plugin's own front page** — a template, on the layout with no
 * sidebar: the website of one listing (`PRODUCT_ID`, Review Crew), as a
 * plugin's maker would put it up. Its own bar (in-page links, its
 * listing), a hero with the `h1`, what it is for, the install command to
 * copy and a terminal showing a run; then the crew (`IconCard`s), how it
 * works (three numbered steps), questions (`ExpandableRow`, one open at a
 * time) and a last call to install. Its figures come from the marketplace's
 * data, so they match its listing.
 */
const ProductMain = () => {
    const { t } = useTranslation();
    const format = useMarketplaceFormat();
    const [open, setOpen] = useState<string | null>(QUESTIONS[0]);
    useOwnPageHeading();
    const listing = listingById(PRODUCT_ID);
    if (listing === undefined) throw new Error(`The product page's listing "${PRODUCT_ID}" is not in the catalog.`);

    return (
        <Box data-testid="skills-product" sx={{ width: '100%', maxWidth: 1160, alignSelf: 'center', pb: 4 }}>
            <ProductBar listing={listing} />

            <Box
                component="section"
                aria-labelledby="skills-product-heading"
                sx={{
                    pt: { xs: 4, md: 8 },
                    pb: { xs: 4, md: 6 },
                    display: 'grid',
                    gap: { xs: 4, md: 6 },
                    alignItems: 'center',
                    gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 1fr) minmax(0, 1fr)' },
                }}
            >
                <Box>
                    <Chip
                        color="primary"
                        variant="outlined"
                        label={t('templates.skills.product.eyebrow', { client: CLIENTS.code })}
                        sx={{ mb: 3, fontWeight: 500 }}
                    />
                    <Typography
                        id="skills-product-heading"
                        component="h1"
                        sx={{ fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.1, fontSize: { xs: '2.25rem', sm: '3rem', md: '3.25rem' } }}
                    >
                        {t('templates.skills.product.title')}
                    </Typography>
                    <Typography color="text.secondary" sx={{ mt: 2.5, fontSize: { md: '1.125rem' } }}>
                        {format.text(listing.description)}
                    </Typography>
                    <Box id="install" sx={{ mt: 4, maxWidth: 520, scrollMarginTop: 16 }}>
                        <CopyField
                            label={t('templates.skills.product.installLabel')}
                            value={installCommand(listing, 'code')}
                            copyLabel={t('templates.skills.copy')}
                            copiedLabel={t('templates.skills.copied')}
                            failedLabel={t('templates.skills.copyFailed')}
                            testId="skills-product-command"
                        />
                    </Box>
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }} data-testid="skills-product-figures">
                        {t('templates.skills.product.figures', {
                            installs: format.compact(listing.installs),
                            rating: format.rating(listing.rating),
                            license: listing.license,
                        })}
                    </Typography>
                </Box>
                <Box sx={{ borderRadius: 3, border: '1px solid', borderColor: 'divider', bgcolor: 'background.paper', boxShadow: 6, p: 1.5 }}>
                    <Stack direction="row" spacing={0.75} aria-hidden sx={{ px: 0.5, pb: 1.25 }}>
                        {[0, 1, 2].map((dot) => (
                            <Box key={dot} sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: 'action.selected' }} />
                        ))}
                    </Stack>
                    <CodeBlock label={t('templates.skills.product.session')} testId="skills-product-session">
                        {SESSION}
                    </CodeBlock>
                </Box>
            </Box>

            <MarketplaceSection id="crew" heading={t('templates.skills.product.crew.heading')} intro={t('templates.skills.product.crew.intro')}>
                <Box
                    role="list"
                    aria-label={t('templates.skills.product.crew.heading')}
                    sx={{ display: 'grid', gap: 2, gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 200px), 1fr))' }}
                >
                    {CREW.map(({ id, icon }) => (
                        <Box role="listitem" key={id} sx={{ display: 'flex', '& > *': { flex: 1 } }}>
                            <IconCard
                                icon={icon}
                                label={t(`templates.skills.product.crew.${id}.title`)}
                                description={t(`templates.skills.product.crew.${id}.text`)}
                                testId={`skills-product-crew-${id}`}
                            />
                        </Box>
                    ))}
                </Box>
            </MarketplaceSection>

            <MarketplaceSection id="how" heading={t('templates.skills.product.how.heading')}>
                <Box
                    component="ol"
                    sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gap: 3, gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'repeat(3, minmax(0, 1fr))' } }}
                >
                    {STEPS.map((id, index) => (
                        <Box component="li" key={id} sx={{ display: 'flex', gap: 2 }}>
                            <Box
                                aria-hidden
                                sx={{
                                    width: 36,
                                    height: 36,
                                    flexShrink: 0,
                                    borderRadius: '50%',
                                    display: 'grid',
                                    placeItems: 'center',
                                    fontWeight: 700,
                                    bgcolor: 'primary.main',
                                    color: 'primary.contrastText',
                                }}
                            >
                                {format.whole(index + 1)}
                            </Box>
                            <Box>
                                <Typography component="h3" variant="subtitle1" sx={{ fontWeight: 600 }}>
                                    {t(`templates.skills.product.how.${id}.title`)}
                                </Typography>
                                <Typography color="text.secondary">{t(`templates.skills.product.how.${id}.text`)}</Typography>
                            </Box>
                        </Box>
                    ))}
                </Box>
            </MarketplaceSection>

            <MarketplaceSection id="faq" heading={t('templates.skills.product.faq.heading')}>
                <Stack spacing={1}>
                    {QUESTIONS.map((id) => (
                        <ExpandableRow
                            key={id}
                            title={t(`templates.skills.product.faq.${id}.q`)}
                            expanded={open === id}
                            onChange={(expanded) => setOpen(expanded ? id : null)}
                            headingLevel={3}
                            testId={`skills-product-faq-${id}`}
                        >
                            <Typography color="text.secondary">{t(`templates.skills.product.faq.${id}.a`)}</Typography>
                        </ExpandableRow>
                    ))}
                </Stack>
            </MarketplaceSection>

            <Box
                component="section"
                aria-labelledby="skills-product-cta-heading"
                sx={{ mt: 3, p: { xs: 3, md: 6 }, borderRadius: 3, bgcolor: 'background.sunken', textAlign: 'center' }}
            >
                <Typography id="skills-product-cta-heading" component="h2" variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
                    {t('templates.skills.product.cta.heading')}
                </Typography>
                <Typography color="text.secondary" sx={{ maxWidth: 560, mx: 'auto', mb: 3 }}>
                    {t('templates.skills.product.cta.text')}
                </Typography>
                <Button href="#install" variant="contained" data-testid="skills-product-cta">
                    {t('templates.skills.product.cta.button')}
                </Button>
            </Box>
        </Box>
    );
};

export default ProductMain;
