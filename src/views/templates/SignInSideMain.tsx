import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import AccessibilityNewRoundedIcon from '@mui/icons-material/AccessibilityNewRounded';
import BoltRoundedIcon from '@mui/icons-material/BoltRounded';
import ConstructionRoundedIcon from '@mui/icons-material/ConstructionRounded';
import TuneRoundedIcon from '@mui/icons-material/TuneRounded';
import { useTranslation } from 'react-i18next';
import { IconList } from '../../design-system/components/lists';
import { SignInCard } from './SignInCard';

/** The selling points, in order: each a catalog entry (`templates.signInSide.points.<id>`) and an icon. */
const POINTS = [
    { id: 'start', icon: <BoltRoundedIcon fontSize="small" /> },
    { id: 'last', icon: <ConstructionRoundedIcon fontSize="small" /> },
    { id: 'everyone', icon: <AccessibilityNewRoundedIcon fontSize="small" /> },
    { id: 'shape', icon: <TuneRoundedIcon fontSize="small" /> },
] as const;

/**
 * **Sign in, with a word beside it** — a template: the sign-in card next to
 * what the app offers (a heading and its points), on a page with no sidebar.
 * Two columns from the `md` breakpoint, the points at the start side; under
 * it one column, the card first. The card comes first in the source either
 * way, so a screen reader and the keyboard reach the form before the words.
 */
const SignInSideMain = () => {
    const { t } = useTranslation();
    const headingId = 'sign-in-side-heading';
    return (
        <Stack
            direction={{ xs: 'column', md: 'row-reverse' }}
            spacing={{ xs: 4, md: 8 }}
            data-testid="sign-in-side"
            sx={{ width: '100%', maxWidth: 1000, alignItems: 'center', justifyContent: 'center' }}
        >
            <SignInCard />
            <Box component="section" aria-labelledby={headingId} sx={{ maxWidth: 440, flex: 1 }}>
                <Typography id={headingId} component="h2" variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
                    {t('templates.signInSide.heading')}
                </Typography>
                <IconList
                    tone="primary"
                    ariaLabel={t('templates.signInSide.heading')}
                    items={POINTS.map(({ id, icon }) => ({
                        id,
                        icon,
                        label: t(`templates.signInSide.points.${id}.title`),
                        description: t(`templates.signInSide.points.${id}.text`),
                    }))}
                    testId="sign-in-side-points"
                />
            </Box>
        </Stack>
    );
};

export default SignInSideMain;
