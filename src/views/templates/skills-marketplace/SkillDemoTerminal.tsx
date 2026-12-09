import { TranscriptPlayer, scriptToJsonl } from '@conversationjs/react';
import '@conversationjs/react/styles.css';
import Box from '@mui/material/Box';
import { useTheme, type Theme } from '@mui/material/styles';
import { useTranslation } from 'react-i18next';
import { paletteVar } from '../../../design-system/theme';
import { SESSION_TITLE, SKILL_SESSION } from './skillDemo';

/** The session as the log Claude Code would have written; made once, so the player keeps its place across renders. */
const SESSION_LOG = scriptToJsonl(SKILL_SESSION);

/**
 * The library's colours (`--cvj-*`, `@conversationjs/react/styles.css`) from
 * the app's palette, so the window follows light and dark and every theme
 * with no script (the Console theme gives it a terminal's look); the
 * spinner and its verb in the warning colour, the nearest to Claude Code's
 * orange that every theme holds at text contrast.
 */
const terminalColours = (theme: Theme) => {
    const colour = (key: string) => paletteVar(theme, key);
    const tint = (key: string, percent: number) => `color-mix(in srgb, ${colour(key)} ${percent}%, transparent)`;
    return {
        '--cvj-bg': colour('background.paper'),
        '--cvj-titlebar-bg': colour('background.sunken'),
        '--cvj-fg': colour('text.primary'),
        '--cvj-dim': colour('text.secondary'),
        '--cvj-border': colour('divider'),
        '--cvj-accent': colour('warning.main'),
        '--cvj-accent-light': colour('text.primary'),
        '--cvj-success': colour('success.main'),
        '--cvj-error': colour('error.main'),
        '--cvj-prompt-bg': colour('action.selected'),
        '--cvj-add-bg': tint('success.main', 16),
        '--cvj-del-bg': tint('error.main', 16),
        '--cvj-code': colour('primary.main'),
        '--cvj-shadow': theme.shadows[6],
        colorScheme: 'inherit',
    };
};

/** Rows of transcript in the window: older lines leave at the top. */
const SESSION_ROWS = 18;

/**
 * **The skill at work** — a Claude Code session replayed in a terminal by
 * [conversationjs](https://github.com/sdlctools/conversationjs)
 * (`@conversationjs/react`, vendored in `vendor/conversationjs/` until it is on
 * npm). The request is typed, the spinner runs, the skill loads and its
 * steps play out, the turn ends on the time taken, rests and plays again.
 *
 * The library carries the accessibility: a pause button in the title bar
 * (WCAG 2.2.2), paused on the finished session under reduced motion, its
 * moving text `aria-hidden` and the settled session a hidden list in English
 * (`lang="en"`), the screen left to right. Here: the app's colours
 * (`terminalColours`) and monospace face, the play and pause
 * buttons named in the page's language, and the window kept left to right
 * under Hebrew, as a terminal is (`dir`). `scrollback={false}`: a picture on a
 * landing page, so a wheel over it scrolls the page, not the transcript.
 *
 * Loaded on demand by `SkillMain` (`lazy`), so the library stays out of the
 * entry chunk.
 */
const SkillDemoTerminal = () => {
    const { t } = useTranslation();
    const theme = useTheme();
    return (
        <Box
            dir="ltr"
            data-testid="skill-demo-terminal"
            sx={{
                '& .cvj-terminal': {
                    ...terminalColours(theme),
                    '--cvj-font': theme.typography.fontFamilyMonospace ?? 'monospace',
                    '--cvj-font-size': { xs: '12px', sm: '13px' },
                    '--cvj-radius': '12px',
                },
            }}
        >
            <TranscriptPlayer
                source={SESSION_LOG}
                title={SESSION_TITLE}
                rows={SESSION_ROWS}
                scrollback={false}
                loop
                label={t('templates.skills.skill.session')}
                labels={{ play: t('templates.skills.skill.play'), pause: t('templates.skills.skill.pause') }}
            />
        </Box>
    );
};

export default SkillDemoTerminal;
