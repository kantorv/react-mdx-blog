import { lazy, Suspense, useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import ChecklistRoundedIcon from '@mui/icons-material/ChecklistRounded';
import CleaningServicesRoundedIcon from '@mui/icons-material/CleaningServicesRounded';
import FactCheckRoundedIcon from '@mui/icons-material/FactCheckRounded';
import LocalFireDepartmentRoundedIcon from '@mui/icons-material/LocalFireDepartmentRounded';
import MenuBookRoundedIcon from '@mui/icons-material/MenuBookRounded';
import RestaurantRoundedIcon from '@mui/icons-material/RestaurantRounded';
import { Link as RouterLink } from 'react-router';
import { useTranslation } from 'react-i18next';
import { IconCard } from '../../../design-system/components/cards';
import { CodeBlock } from '../../../design-system/components/content';
import { CopyField } from '../../../design-system/components/forms';
import { ExpandableRow } from '../../../design-system/components/lists';
import { useOwnPageHeading } from '../../main/pageTitle';
import { CLIENTS } from './marketplaceData';
import { BROWSE_PATH, useMarketplaceFormat } from './marketplaceFormat';
import { MarketplaceSection } from './MarketplaceParts';
import { SKILL_INSTALL, SKILL_MD, SKILL_PATH } from './skillDemo';

/** The terminal and the library behind it, loaded with the page's picture rather than the app's entry chunk. */
const SkillDemoTerminal = lazy(() => import('./SkillDemoTerminal'));

/** The page's sections, in order: each one's `id` is its anchor and its nav link's key. */
const SECTIONS = ['recipe', 'how', 'faq'] as const;

/** The skill's five steps, as its `SKILL.md` lists them. */
const STATIONS = [
    { id: 'read', icon: <MenuBookRoundedIcon /> },
    { id: 'layout', icon: <ChecklistRoundedIcon /> },
    { id: 'taste', icon: <FactCheckRoundedIcon /> },
    { id: 'cook', icon: <LocalFireDepartmentRoundedIcon /> },
    { id: 'clean', icon: <CleaningServicesRoundedIcon /> },
] as const;

const STEPS = ['install', 'ask', 'follow'] as const;
const QUESTIONS = ['when', 'slower', 'change', 'needs'] as const;

/** The skill's own bar: its name, the page's sections, and the marketplace's other skills. */
const SkillBar = () => {
    const { t } = useTranslation();
    return (
        <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2, py: 1 }}>
            <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                <Box
                    aria-hidden
                    sx={{
                        width: 32,
                        height: 32,
                        borderRadius: 2,
                        display: 'grid',
                        placeItems: 'center',
                        bgcolor: 'primary.main',
                        color: 'primary.contrastText',
                    }}
                >
                    <RestaurantRoundedIcon fontSize="small" />
                </Box>
                <Typography sx={{ fontWeight: 700 }}>{t('templates.skills.skill.name')}</Typography>
            </Stack>
            <Box component="nav" aria-label={t('templates.skills.skill.nav')}>
                <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, display: 'flex', flexWrap: 'wrap', columnGap: 3, rowGap: 1 }}>
                    {SECTIONS.map((id) => (
                        <li key={id}>
                            <Link href={`#${id}`} underline="hover" color="text.secondary" sx={{ fontWeight: 500 }}>
                                {t(`templates.skills.skill.${id}.nav`)}
                            </Link>
                        </li>
                    ))}
                </Box>
            </Box>
            <Button component={RouterLink} to={`${BROWSE_PATH}?kind=skill`} variant="outlined" data-testid="skill-more">
                {t('templates.skills.skill.more')}
            </Button>
        </Stack>
    );
};

/**
 * **A skill's own front page** — a template, on the layout with no sidebar,
 * after the marketplace's product page (`ProductMain`): one made-up skill,
 * *Mise en place*, explained the way a skill works. Its bar (in-page links,
 * the marketplace's other skills), a hero with the `h1`, what it does, the
 * install command to copy, and — on the end side — a Claude Code session in
 * which the skill loads by itself and its recipe plays out
 * (`SkillDemoTerminal`, conversationjs). Then its five steps (`IconCard`s),
 * how a skill works (three numbered steps beside the skill's whole
 * `SKILL.md`), questions (one open at a time) and a last call to install.
 *
 * The skill, its install command and the session are `skillDemo.ts`; the
 * page's words are `templates.skills.skill` in both catalogs.
 */
const SkillMain = () => {
    const { t } = useTranslation();
    const format = useMarketplaceFormat();
    const [open, setOpen] = useState<string | null>(QUESTIONS[0]);
    useOwnPageHeading();

    return (
        <Box data-testid="skill-page" sx={{ width: '100%', maxWidth: 1160, alignSelf: 'center', pb: 4 }}>
            <SkillBar />

            <Box
                component="section"
                aria-labelledby="skill-heading"
                sx={{
                    pt: { xs: 4, md: 8 },
                    pb: { xs: 4, md: 6 },
                    display: 'grid',
                    gap: { xs: 4, md: 6 },
                    alignItems: 'center',
                    gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 1fr) minmax(0, 1.1fr)' },
                }}
            >
                <Box>
                    <Chip
                        color="primary"
                        variant="outlined"
                        label={t('templates.skills.skill.eyebrow', { client: CLIENTS.code })}
                        sx={{ mb: 3, fontWeight: 500 }}
                    />
                    <Typography
                        id="skill-heading"
                        component="h1"
                        sx={{ fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.1, fontSize: { xs: '2.25rem', sm: '3rem', md: '3.25rem' } }}
                    >
                        {t('templates.skills.skill.title')}
                    </Typography>
                    <Typography color="text.secondary" sx={{ mt: 2.5, fontSize: { md: '1.125rem' } }}>
                        {t('templates.skills.skill.description')}
                    </Typography>
                    <Box id="install" sx={{ mt: 4, maxWidth: 520, scrollMarginTop: 16 }}>
                        <CopyField
                            label={t('templates.skills.skill.installLabel')}
                            value={SKILL_INSTALL}
                            copyLabel={t('templates.skills.copy')}
                            copiedLabel={t('templates.skills.copied')}
                            failedLabel={t('templates.skills.copyFailed')}
                            testId="skill-command"
                        />
                    </Box>
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }} data-testid="skill-figures">
                        {t('templates.skills.skill.figures', { steps: format.whole(STATIONS.length) })}
                    </Typography>
                </Box>
                <Suspense fallback={<Box data-testid="skill-demo-loading" sx={{ minHeight: 470, borderRadius: 3, bgcolor: 'background.sunken' }} />}>
                    <SkillDemoTerminal />
                </Suspense>
            </Box>

            <MarketplaceSection id="recipe" heading={t('templates.skills.skill.recipe.heading')} intro={t('templates.skills.skill.recipe.intro')}>
                <Box
                    role="list"
                    aria-label={t('templates.skills.skill.recipe.heading')}
                    sx={{ display: 'grid', gap: 2, gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 200px), 1fr))' }}
                >
                    {STATIONS.map(({ id, icon }) => (
                        <Box role="listitem" key={id} sx={{ display: 'flex', '& > *': { flex: 1 } }}>
                            <IconCard
                                icon={icon}
                                label={t(`templates.skills.skill.recipe.${id}.title`)}
                                description={t(`templates.skills.skill.recipe.${id}.text`)}
                                testId={`skill-station-${id}`}
                            />
                        </Box>
                    ))}
                </Box>
            </MarketplaceSection>

            <MarketplaceSection id="how" heading={t('templates.skills.skill.how.heading')} intro={t('templates.skills.skill.how.intro')}>
                <Box
                    sx={{
                        display: 'grid',
                        gap: { xs: 3, md: 5 },
                        alignItems: 'start',
                        gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 1fr) minmax(0, 1.2fr)' },
                    }}
                >
                    <Box component="ol" sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gap: 3 }}>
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
                                        {t(`templates.skills.skill.how.${id}.title`)}
                                    </Typography>
                                    <Typography color="text.secondary">{t(`templates.skills.skill.how.${id}.text`)}</Typography>
                                </Box>
                            </Box>
                        ))}
                    </Box>
                    <CodeBlock
                        language="SKILL.md"
                        label={t('templates.skills.skill.how.file')}
                        caption={
                            <>
                                {t('templates.skills.skill.how.byHand')}{' '}
                                <Box component="code" dir="ltr" sx={{ fontFamily: (theme) => theme.typography.fontFamilyMonospace }}>
                                    {SKILL_PATH}
                                </Box>
                            </>
                        }
                        testId="skill-file"
                    >
                        {SKILL_MD}
                    </CodeBlock>
                </Box>
            </MarketplaceSection>

            <MarketplaceSection id="faq" heading={t('templates.skills.skill.faq.heading')}>
                <Stack spacing={1}>
                    {QUESTIONS.map((id) => (
                        <ExpandableRow
                            key={id}
                            title={t(`templates.skills.skill.faq.${id}.q`)}
                            expanded={open === id}
                            onChange={(expanded) => setOpen(expanded ? id : null)}
                            headingLevel={3}
                            testId={`skill-faq-${id}`}
                        >
                            <Typography color="text.secondary">{t(`templates.skills.skill.faq.${id}.a`)}</Typography>
                        </ExpandableRow>
                    ))}
                </Stack>
            </MarketplaceSection>

            <Box
                component="section"
                aria-labelledby="skill-cta-heading"
                sx={{ mt: 3, p: { xs: 3, md: 6 }, borderRadius: 3, bgcolor: 'background.sunken', textAlign: 'center' }}
            >
                <Typography id="skill-cta-heading" component="h2" variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
                    {t('templates.skills.skill.cta.heading')}
                </Typography>
                <Typography color="text.secondary" sx={{ maxWidth: 560, mx: 'auto', mb: 3 }}>
                    {t('templates.skills.skill.cta.text')}
                </Typography>
                <Button href="#install" variant="contained" data-testid="skill-cta">
                    {t('templates.skills.skill.cta.button')}
                </Button>
            </Box>
        </Box>
    );
};

export default SkillMain;
