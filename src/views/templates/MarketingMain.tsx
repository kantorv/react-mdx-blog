import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import { Link as RouterLink } from 'react-router';
import { useTranslation } from 'react-i18next';
import { Hero } from './marketing/Hero';
import { Faq, Features, Highlights, MARKETING_SECTIONS, Pricing, Testimonials } from './marketing/sections';

/**
 * **A marketing page** — a template: a landing page on the layout with no
 * sidebar. Its own nav (the sections, then sign in and sign up), the hero
 * with the page's `h1`, then features, highlights, testimonials, pricing and
 * questions, each a section named by its `h2` that the nav links to. Built
 * from the design system (`IconCard`, `IconList`, `ExpandableRow`) and the
 * `marketing` block (`PricingCard`); nothing is sent — the email field and
 * the plans' buttons say what a real page would do.
 */
const MarketingMain = () => {
    const { t } = useTranslation();
    return (
        <Box data-testid="marketing" sx={{ width: '100%', maxWidth: 1160, alignSelf: 'center', pb: 4 }}>
            <Stack
                direction="row"
                sx={{ alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2, py: 1 }}
            >
                <Box component="nav" aria-label={t('templates.marketing.nav.label')}>
                    <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, display: 'flex', flexWrap: 'wrap', columnGap: 3, rowGap: 1 }}>
                        {MARKETING_SECTIONS.map((id) => (
                            <li key={id}>
                                <Link href={`#${id}`} underline="hover" color="text.secondary" sx={{ fontWeight: 500 }}>
                                    {t(`templates.marketing.nav.${id}`)}
                                </Link>
                            </li>
                        ))}
                    </Box>
                </Box>
                <Stack direction="row" spacing={1}>
                    <Button component={RouterLink} to="/templates/sign-in" data-testid="marketing-sign-in">
                        {t('auth.signIn')}
                    </Button>
                    <Button component={RouterLink} to="/templates/sign-up" variant="contained" data-testid="marketing-sign-up">
                        {t('auth.signUp')}
                    </Button>
                </Stack>
            </Stack>
            <Hero />
            <Features />
            <Highlights />
            <Testimonials />
            <Pricing />
            <Faq />
        </Box>
    );
};

export default MarketingMain;
