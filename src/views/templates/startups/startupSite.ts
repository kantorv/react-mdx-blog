import { createContext, useContext } from 'react';
import type { Theme } from '@mui/material/styles';
import type { SystemStyleObject } from '@mui/system';
import { useTranslation } from 'react-i18next';
import { useSnackbar } from '../../../design-system/components/feedback';
import { seriesColor } from '../../../design-system/theme';
import { useStartupFormat } from './startupFormat';
import type { Look, Startup } from './startupTypes';

/*
  What a startup site's pieces share besides components: the site being
  drawn, the look turned into styles (corners, the headline's face, the dark
  scheme on a subtree, the backdrop), and what its calls do.
*/

/**
 * **A colour faded to `opacity`**, by `color-mix`: it takes a CSS variable as
 * it is. (`theme.alpha` wants the colour's channel variable, which the
 * series colours don't have.)
 */
export const tint = (colour: string, opacity: number): string => `color-mix(in srgb, ${colour} ${Math.round(opacity * 100)}%, transparent)`;

/** The site being drawn: the pieces under it read its look and its name from here. */
export const StartupContext = createContext<Startup | null>(null);

export const useStartup = (): Startup => {
    const startup = useContext(StartupContext);
    if (startup === null) throw new Error('useStartup outside a startup site');
    return startup;
};

/** Card corners by the look's `corners`, in the theme's shape units. */
export const radiusOf = (look: Look): number => ({ sharp: 0.5, soft: 2, round: 4 })[look.corners];

/** The headlines' face by the look's `type`. */
export const headlineFont = (look: Look) => (theme: Theme) =>
    look.type === 'serif'
        ? '"Instrument Serif", "Iowan Old Style", "Palatino Linotype", Georgia, "Times New Roman", serif'
        : look.type === 'mono'
          ? theme.typography.fontFamilyMonospace
          : theme.typography.fontFamily;

/** The dark scheme on one subtree: the theme's own dark colours, whatever the reader picked. */
export const darkScheme = { 'data-mui-color-scheme': 'dark' } as const;

/** The divider's colour as a CSS value, for drawn backgrounds. */
const dividerOf = (theme: Theme): string => theme.vars?.palette.divider ?? theme.palette.divider;

/**
 * **What sits behind a hero**, by the look's `backdrop`: graph paper, dots, a
 * glow of the accent from above, a diagonal wash of it, beams, or nothing.
 * All of it from the theme, so it follows the scheme.
 */
export const backdropOf = (look: Look) => (theme: Theme) => {
    const accent = seriesColor(theme, look.slot);
    const fade = { maskImage: 'linear-gradient(to bottom, black 55%, transparent)' };
    switch (look.backdrop) {
        case 'grid':
            return { backgroundImage: `linear-gradient(${dividerOf(theme)} 1px, transparent 1px), linear-gradient(90deg, ${dividerOf(theme)} 1px, transparent 1px)`, backgroundSize: '36px 36px', ...fade };
        case 'dots':
            return { backgroundImage: `radial-gradient(${dividerOf(theme)} 1.2px, transparent 1.6px)`, backgroundSize: '18px 18px', ...fade };
        case 'glow':
            return { backgroundImage: `radial-gradient(ellipse 70% 60% at 50% -5%, ${tint(accent, 0.38)}, transparent 70%)` };
        case 'wash':
            return { backgroundImage: `linear-gradient(120deg, ${tint(accent, 0.5)}, transparent 55%), radial-gradient(ellipse 60% 80% at 100% 100%, ${tint(accent, 0.28)}, transparent 70%)` };
        case 'beams':
            return {
                backgroundImage: `radial-gradient(ellipse 50% 40% at 50% 0%, ${tint(accent, 0.3)}, transparent 70%), repeating-linear-gradient(90deg, transparent 0 119px, ${dividerOf(theme)} 119px 120px)`,
                ...fade,
            };
        case 'sky': {
            // The text colour, faded: `color-mix` takes the CSS variable as it is.
            const star = (opacity: number) => `color-mix(in srgb, ${theme.vars?.palette.text.primary ?? theme.palette.text.primary} ${opacity * 100}%, transparent)`;
            // A twilight: the accent deepening towards the top, a scatter of stars, a haze at the horizon.
            return {
                backgroundImage: `radial-gradient(1.5px 1.5px at 12% 18%, ${star(0.7)}, transparent), radial-gradient(1px 1px at 28% 42%, ${star(0.5)}, transparent), radial-gradient(1.5px 1.5px at 66% 14%, ${star(0.6)}, transparent), radial-gradient(1px 1px at 84% 36%, ${star(0.5)}, transparent), radial-gradient(1px 1px at 47% 26%, ${star(0.4)}, transparent), radial-gradient(ellipse 90% 45% at 50% 100%, ${tint(seriesColor(theme, look.slot + 3), 0.35)}, transparent 70%), linear-gradient(to bottom, ${tint(accent, 0.45)}, ${tint(accent, 0.12)} 60%, transparent)`,
            };
        }
        case 'plain':
            return {};
    }
};

/** What the site's calls do in a template: a snackbar says where a real site would take the reader. */
export const useSiteActions = () => {
    const { t } = useTranslation();
    const { show } = useSnackbar();
    const startup = useStartup();
    const format = useStartupFormat();
    return {
        primary: () => show({ message: t('templates.startups.primarySnack', { name: startup.name, action: format.text(startup.primary) }) }),
        secondary: () => show({ message: t('templates.startups.secondarySnack', { name: startup.name }) }),
        signIn: () => show({ message: t('templates.startups.signInSnack', { name: startup.name }) }),
        say: (message: string) => show({ message }),
    };
};

/** The headline's accent part, set as the look's `accent` says. */
export const accentSx = (look: Look) => (theme: Theme): SystemStyleObject<Theme> => {
    const colour = seriesColor(theme, look.slot);
    switch (look.accent) {
        case 'color':
            return { color: colour };
        case 'italic':
            return { color: colour, fontStyle: 'italic' };
        case 'outline':
            // Drawn letters: the stroke in the accent, the inside clear. Large type, so the accent's 3:1 carries it.
            return { color: 'transparent', WebkitTextStroke: `2px ${colour}` };
        case 'marker':
            return { backgroundImage: `linear-gradient(transparent 58%, ${tint(colour, 0.45)} 58%, ${tint(colour, 0.45)} 92%, transparent 92%)`, boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone' };
        case 'dim':
            return { color: 'text.secondary' };
    }
};
