import { useState } from 'react';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import AccountTreeRoundedIcon from '@mui/icons-material/AccountTreeRounded';
import ArticleRoundedIcon from '@mui/icons-material/ArticleRounded';
import ColorLensRoundedIcon from '@mui/icons-material/ColorLensRounded';
import ContrastRoundedIcon from '@mui/icons-material/ContrastRounded';
import DashboardRoundedIcon from '@mui/icons-material/DashboardRounded';
import FactCheckRoundedIcon from '@mui/icons-material/FactCheckRounded';
import TranslateRoundedIcon from '@mui/icons-material/TranslateRounded';
import TravelExploreRoundedIcon from '@mui/icons-material/TravelExploreRounded';
import WidgetsRoundedIcon from '@mui/icons-material/WidgetsRounded';
import { useTranslation } from 'react-i18next';
import { PricingCard, type PricingPlan } from '../../../blocks/marketing';
import { IconCard } from '../../../design-system/components/cards';
import { useSnackbar } from '../../../design-system/components/feedback';
import { ExpandableRow, IconList } from '../../../design-system/components/lists';
import { MarketingSection } from './MarketingSection';

/** The page's sections, in order: each one's `id` is its anchor and its nav link's key. */
export const MARKETING_SECTIONS = ['features', 'highlights', 'testimonials', 'pricing', 'faq'] as const;

const FEATURES = [
    { id: 'shell', icon: <DashboardRoundedIcon /> },
    { id: 'themes', icon: <ContrastRoundedIcon /> },
    { id: 'languages', icon: <TranslateRoundedIcon /> },
] as const;

export const Features = () => {
    const { t } = useTranslation();
    return (
        <MarketingSection id="features" heading={t('templates.marketing.features.heading')} intro={t('templates.marketing.features.intro')}>
            {/* Three features, three columns from `md`: a card grid of its own would leave an empty fourth on a wide window. */}
            <Box
                role="group"
                aria-label={t('templates.marketing.features.heading')}
                data-testid="marketing-features-grid"
                sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'repeat(3, minmax(0, 1fr))' } }}
            >
                {FEATURES.map(({ id, icon }) => (
                    <IconCard
                        key={id}
                        icon={icon}
                        label={t(`templates.marketing.features.${id}.title`)}
                        description={t(`templates.marketing.features.${id}.text`)}
                        testId={`marketing-feature-${id}`}
                    />
                ))}
            </Box>
        </MarketingSection>
    );
};

const HIGHLIGHTS = [
    { id: 'components', icon: <WidgetsRoundedIcon fontSize="small" /> },
    { id: 'tests', icon: <FactCheckRoundedIcon fontSize="small" /> },
    { id: 'blog', icon: <ArticleRoundedIcon fontSize="small" /> },
    { id: 'seo', icon: <TravelExploreRoundedIcon fontSize="small" /> },
    { id: 'editor', icon: <ColorLensRoundedIcon fontSize="small" /> },
    { id: 'blocks', icon: <AccountTreeRoundedIcon fontSize="small" /> },
] as const;

export const Highlights = () => {
    const { t } = useTranslation();
    const items = HIGHLIGHTS.map(({ id, icon }) => ({
        id,
        icon,
        label: t(`templates.marketing.highlights.${id}.title`),
        description: t(`templates.marketing.highlights.${id}.text`),
    }));
    // Two lists side by side on a wide window, so each column reads top to bottom.
    const half = Math.ceil(items.length / 2);
    return (
        <MarketingSection id="highlights" heading={t('templates.marketing.highlights.heading')} intro={t('templates.marketing.highlights.intro')} band>
            <Box sx={{ display: 'grid', gap: { xs: 0, md: 6 }, gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'repeat(2, minmax(0, 1fr))' }, maxWidth: 880, mx: 'auto' }}>
                {[items.slice(0, half), items.slice(half)].map((column, index) => (
                    <IconList
                        key={index}
                        tone="primary"
                        ariaLabel={t('templates.marketing.highlights.heading')}
                        items={column}
                        testId={`marketing-highlights-${index}`}
                    />
                ))}
            </Box>
        </MarketingSection>
    );
};

/** The people quoted — their names are data, shown as written in every language; their roles and words are the catalog's. */
const TESTIMONIALS = [
    { id: 'lead', name: 'Noa Peretz' },
    { id: 'founder', name: 'Sam Okafor' },
    { id: 'consultant', name: 'Lena Brandt' },
] as const;

const initialsOf = (name: string) =>
    name
        .split(/\s+/)
        .map((part) => part[0])
        .join('')
        .slice(0, 2);

export const Testimonials = () => {
    const { t } = useTranslation();
    return (
        <MarketingSection id="testimonials" heading={t('templates.marketing.testimonials.heading')} intro={t('templates.marketing.testimonials.intro')}>
            <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'repeat(3, minmax(0, 1fr))' } }}>
                {TESTIMONIALS.map(({ id, name }) => (
                    <Paper
                        key={id}
                        component="figure"
                        variant="outlined"
                        data-testid={`marketing-testimonial-${id}`}
                        sx={{ m: 0, p: 3, borderRadius: 2, display: 'flex', flexDirection: 'column', gap: 2.5 }}
                    >
                        <Box component="blockquote" sx={{ m: 0, flexGrow: 1 }}>
                            <Typography component="p">“{t(`templates.marketing.testimonials.${id}.quote`)}”</Typography>
                        </Box>
                        <Stack component="figcaption" direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
                            <Avatar aria-hidden sx={{ bgcolor: 'primary.main', color: 'primary.contrastText', width: 40, height: 40, fontSize: '0.9375rem' }}>
                                {initialsOf(name)}
                            </Avatar>
                            <Box>
                                <Typography component="span" dir="auto" sx={{ display: 'block', fontWeight: 600 }}>
                                    {name}
                                </Typography>
                                <Typography component="span" variant="body2" color="text.secondary" sx={{ display: 'block' }}>
                                    {t(`templates.marketing.testimonials.${id}.role`)}
                                </Typography>
                            </Box>
                        </Stack>
                    </Paper>
                ))}
            </Box>
        </MarketingSection>
    );
};

/** The plans: a month's price in dollars (`null` — agreed case by case), the one recommended. Their words are the catalog's. */
const PLANS = [
    { id: 'free', price: 0 },
    { id: 'pro', price: 15, recommended: true },
    { id: 'enterprise', price: null },
] as const;

export const Pricing = () => {
    const { t } = useTranslation();
    const { show } = useSnackbar();
    return (
        <MarketingSection id="pricing" heading={t('templates.marketing.pricing.heading')} intro={t('templates.marketing.pricing.intro')}>
            <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'repeat(3, minmax(0, 1fr))' }, alignItems: 'stretch' }}>
                {PLANS.map((entry) => {
                    const key = `templates.marketing.pricing.${entry.id}`;
                    const plan: PricingPlan = {
                        id: entry.id,
                        name: t(`${key}.name`),
                        price: entry.price,
                        currency: 'USD',
                        description: t(`${key}.description`),
                        features: t(`${key}.features`).split('|'),
                        recommended: 'recommended' in entry && entry.recommended,
                    };
                    return (
                        <PricingCard
                            key={entry.id}
                            plan={plan}
                            actionLabel={t(`${key}.action`)}
                            onAction={() => show({ message: t('templates.marketing.pricing.chosen', { plan: plan.name }), severity: 'info' })}
                            testId={`marketing-plan-${entry.id}`}
                        />
                    );
                })}
            </Box>
        </MarketingSection>
    );
};

const QUESTIONS = ['commercial', 'hebrew', 'browsers', 'help'] as const;

export const Faq = () => {
    const { t } = useTranslation();
    const [open, setOpen] = useState<string | null>(null);
    return (
        <MarketingSection id="faq" heading={t('templates.marketing.faq.heading')} intro={t('templates.marketing.faq.intro')}>
            <Stack spacing={1.5} sx={{ maxWidth: 760, mx: 'auto' }}>
                {QUESTIONS.map((id) => (
                    <ExpandableRow
                        key={id}
                        title={t(`templates.marketing.faq.${id}.q`)}
                        expanded={open === id}
                        onChange={(expanded) => setOpen(expanded ? id : null)}
                        headingLevel={3}
                        testId={`marketing-faq-${id}`}
                    >
                        <Typography color="text.secondary">{t(`templates.marketing.faq.${id}.a`)}</Typography>
                    </ExpandableRow>
                ))}
            </Stack>
        </MarketingSection>
    );
};
