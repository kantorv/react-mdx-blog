import { useState, type FormEvent } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useTranslation } from 'react-i18next';
import { useSnackbar } from '../../../design-system/components/feedback';
import { TextInputField } from '../../../design-system/components/forms';
import { isEmailAddress } from '../../../lib/credentials';
import { useOwnPageHeading } from '../../main/pageTitle';

/** A sketch of the app — a bar, a sidebar, cards — drawn in the theme's colours. Decoration: hidden from a screen reader. */
const AppSketch = () => (
    <Box
        aria-hidden
        data-testid="marketing-hero-sketch"
        sx={{
            mt: { xs: 6, md: 8 },
            mx: 'auto',
            maxWidth: 960,
            aspectRatio: '16 / 9',
            borderRadius: 3,
            border: '1px solid',
            borderColor: 'divider',
            bgcolor: 'background.paper',
            boxShadow: 6,
            overflow: 'hidden',
            display: 'grid',
            gridTemplateRows: '12% 1fr',
        }}
    >
        <Box sx={{ borderBlockEnd: '1px solid', borderColor: 'divider', display: 'flex', alignItems: 'center', gap: 1, px: 2 }}>
            <Box sx={{ width: 22, height: 22, borderRadius: 1, bgcolor: 'primary.main' }} />
            <Box sx={{ width: '18%', height: 8, borderRadius: 4, bgcolor: 'action.selected' }} />
        </Box>
        <Box sx={{ display: 'grid', gridTemplateColumns: '22% 1fr', minHeight: 0 }}>
            <Box sx={{ bgcolor: 'background.sunken', p: 2, display: 'grid', alignContent: 'start', gap: 1.5 }}>
                {[70, 55, 80, 60, 45].map((width, index) => (
                    <Box key={index} sx={{ width: `${width}%`, height: 8, borderRadius: 4, bgcolor: index === 1 ? 'primary.main' : 'action.selected' }} />
                ))}
            </Box>
            <Box sx={{ p: { xs: 1.5, sm: 3 }, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: { xs: 1, sm: 2 }, alignContent: 'start' }}>
                {[0, 1, 2, 3, 4, 5].map((index) => (
                    <Box key={index} sx={{ aspectRatio: '4 / 3', borderRadius: 2, border: '1px solid', borderColor: 'divider', p: 1.5, display: 'grid', alignContent: 'end', gap: 0.75 }}>
                        <Box sx={{ width: '60%', height: 7, borderRadius: 4, bgcolor: index === 0 ? 'primary.main' : 'action.selected' }} />
                        <Box sx={{ width: '85%', height: 5, borderRadius: 4, bgcolor: 'action.hover' }} />
                    </Box>
                ))}
            </Box>
        </Box>
    </Box>
);

/**
 * **The hero** — the page's `h1` (its second half in the primary colour),
 * what the product is, an email field to start with, and a sketch of the app.
 */
export const Hero = () => {
    const { t } = useTranslation();
    const { show } = useSnackbar();
    useOwnPageHeading();
    const [email, setEmail] = useState('');
    const [tried, setTried] = useState(false);
    const wrong = tried && !isEmailAddress(email);

    const start = (event: FormEvent) => {
        event.preventDefault();
        setTried(true);
        if (!isEmailAddress(email)) return;
        show({ message: t('templates.marketing.hero.subscribed', { email: email.trim() }), severity: 'success' });
        setEmail('');
        setTried(false);
    };

    return (
        <Box component="section" aria-labelledby="marketing-hero-heading" sx={{ pt: { xs: 4, md: 8 }, textAlign: 'center' }}>
            <Typography
                id="marketing-hero-heading"
                component="h1"
                sx={{ fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.1, fontSize: { xs: '2.25rem', sm: '3rem', md: '3.75rem' } }}
            >
                {t('templates.marketing.hero.title')}{' '}
                <Box component="span" sx={{ color: 'primary.main', display: { sm: 'block' } }}>
                    {t('templates.marketing.hero.accent')}
                </Box>
            </Typography>
            <Typography color="text.secondary" sx={{ maxWidth: 640, mx: 'auto', mt: 3, fontSize: { md: '1.125rem' } }}>
                {t('templates.marketing.hero.text')}
            </Typography>
            <Box component="form" noValidate onSubmit={start} sx={{ maxWidth: 480, mx: 'auto', mt: 4 }}>
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ alignItems: { sm: 'flex-start' } }}>
                    <Box sx={{ flex: 1, textAlign: 'start' }}>
                        <TextInputField
                            label={t('auth.email')}
                            value={email}
                            onChange={setEmail}
                            type="email"
                            autoComplete="email"
                            placeholder={t('auth.emailPlaceholder')}
                            error={wrong}
                            helperText={wrong ? t('auth.errors.email') : undefined}
                            testId="marketing-hero-email"
                        />
                    </Box>
                    <Button type="submit" variant="contained" sx={{ flexShrink: 0, minHeight: 40 }} data-testid="marketing-hero-start">
                        {t('templates.marketing.hero.start')}
                    </Button>
                </Stack>
                <Typography variant="caption" color="text.secondary" component="p" sx={{ mt: 1.5 }}>
                    {t('templates.marketing.hero.terms')}
                </Typography>
            </Box>
            <AppSketch />
        </Box>
    );
};
