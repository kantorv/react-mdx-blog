import { useEffect, useRef, useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import PauseRoundedIcon from '@mui/icons-material/PauseRounded';
import PlayArrowRoundedIcon from '@mui/icons-material/PlayArrowRounded';
import { visuallyHidden } from '../../../design-system/components/a11y';
import { IconAction } from '../../../design-system/components/toolbars';
import { usePrefersReducedMotion } from '../../../design-system/theme';
import { finalFrame, frameAt, type SessionFrame, type SessionLine, type SessionScript } from './agentSession';

/** The transcript's visible rows; older lines leave at the top, as in a terminal. */
const ROWS = 16;
const LINE_HEIGHT = 1.6;

/** One transcript line, drawn as Claude Code draws it. */
const Line = ({ line }: { line: SessionLine }) => {
    const gutter = (mark: string, colour: string, visible = true) => (
        <Box component="span" sx={{ color: colour, visibility: visible ? 'visible' : 'hidden' }}>
            {mark}
        </Box>
    );
    switch (line.kind) {
        case 'blank':
            return <Box sx={{ height: `${LINE_HEIGHT}em` }} />;
        case 'user':
            return (
                <Box sx={{ display: 'grid', gridTemplateColumns: '2ch 1fr', bgcolor: 'action.selected', mx: -1.5, px: 1.5 }}>
                    {gutter('❯', 'text.secondary')}
                    <span>{line.text}</span>
                </Box>
            );
        case 'text':
            return (
                <Box sx={{ display: 'grid', gridTemplateColumns: '2ch 1fr' }}>
                    {gutter('●', 'text.primary')}
                    <span>{line.text}</span>
                </Box>
            );
        case 'tool':
            return (
                <Box sx={{ display: 'grid', gridTemplateColumns: '2ch 1fr' }} data-state={line.tool?.running ? 'running' : 'done'}>
                    {gutter('●', line.tool?.running ? 'text.disabled' : 'success.main', line.tool?.bulletOn ?? true)}
                    <span>
                        <Box component="span" sx={{ fontWeight: 700 }}>
                            {line.tool?.name}
                        </Box>
                        ({line.text})
                    </span>
                </Box>
            );
        case 'result':
            return (
                <Box sx={{ display: 'grid', gridTemplateColumns: '5ch 1fr', color: 'text.secondary', paddingInlineStart: '2ch' }}>
                    <span>⎿</span>
                    <span>{line.text}</span>
                </Box>
            );
        case 'add':
        case 'del':
            return (
                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: '2ch 1fr',
                        paddingInlineStart: '7ch',
                        color: line.kind === 'add' ? 'success.main' : 'error.main',
                        whiteSpace: 'pre',
                    }}
                >
                    <span>{line.kind === 'add' ? '+' : '-'}</span>
                    <span>{line.text}</span>
                </Box>
            );
    }
};

/** The pinned status line: the spinner and its verb while it works, how long it took when done, blank before. */
const Status = ({ frame }: { frame: SessionFrame }) => {
    const { status } = frame;
    if (status.kind === 'idle') return <Box sx={{ height: `${LINE_HEIGHT}em` }} />;
    if (status.kind === 'done') {
        return (
            <Box sx={{ color: 'text.secondary' }} data-testid="agent-status">
                ✻ {status.verb} for {status.seconds}s
            </Box>
        );
    }
    return (
        <Box sx={{ color: 'warning.main' }} data-testid="agent-status">
            <Box component="span" sx={{ display: 'inline-block', width: '2ch' }}>
                {status.glyph}
            </Box>
            {status.verb}…{' '}
            <Box component="span" sx={{ color: 'text.secondary' }}>
                ({status.seconds}s · esc to interrupt)
            </Box>
        </Box>
    );
};

/**
 * **A Claude Code session, replayed as text** — after agent-log-gif's GIFs,
 * but live: a terminal window whose transcript scrolls while the status
 * line and the prompt stay pinned at its foot (`agentSession.ts` says what
 * is on screen at each moment; this draws it). It plays in a loop with a
 * pause button in its title bar (moving content longer than five seconds
 * must be stoppable, WCAG 2.2.2); under `prefers-reduced-motion` it starts
 * paused on the finished session. The moving text is hidden from a screen
 * reader, which reads the whole session once, as a list, instead. Machine
 * text — left to right in every language.
 */
export const AgentTerminal = ({
    script,
    title,
    label,
    pauseLabel,
    playLabel,
    testId,
}: {
    script: SessionScript;
    title: string;
    label: string;
    pauseLabel: string;
    playLabel: string;
    testId: string;
}) => {
    const reducedMotion = usePrefersReducedMotion();
    const [playing, setPlaying] = useState(!reducedMotion);
    const [ms, setMs] = useState(0);
    const last = useRef<number | undefined>(undefined);

    useEffect(() => {
        if (!playing) return undefined;
        let frame = 0;
        const tick = (now: number) => {
            if (last.current !== undefined) {
                const step = now - last.current;
                if (step >= 33) {
                    setMs((value) => value + step);
                    last.current = now;
                }
            } else {
                last.current = now;
            }
            frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
        return () => {
            cancelAnimationFrame(frame);
            last.current = undefined;
        };
    }, [playing]);

    const frame = playing || ms > 0 ? frameAt(script, ms) : finalFrame(script);
    const whole = finalFrame(script);

    return (
        <Box
            component="figure"
            aria-label={label}
            data-testid={testId}
            sx={{ m: 0, borderRadius: 3, border: '1px solid', borderColor: 'divider', bgcolor: 'background.paper', boxShadow: 8, overflow: 'hidden' }}
        >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, px: 1.5, py: 0.5, borderBlockEnd: '1px solid', borderColor: 'divider' }}>
                {[0, 1, 2].map((dot) => (
                    <Box key={dot} aria-hidden sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: 'action.selected' }} />
                ))}
                <Typography variant="caption" color="text.secondary" dir="ltr" sx={{ flex: 1, textAlign: 'center' }}>
                    {title}
                </Typography>
                <IconAction label={playing ? pauseLabel : playLabel} onClick={() => setPlaying((value) => !value)} testId={`${testId}-play`}>
                    {playing ? <PauseRoundedIcon fontSize="small" /> : <PlayArrowRoundedIcon fontSize="small" />}
                </IconAction>
            </Box>
            <Box
                aria-hidden
                dir="ltr"
                data-testid={`${testId}-screen`}
                sx={(theme) => ({
                    px: 1.5,
                    py: 1,
                    fontFamily: theme.typography.fontFamilyMonospace,
                    fontSize: { xs: 11.5, sm: 13 },
                    lineHeight: LINE_HEIGHT,
                    textAlign: 'start',
                    overflowWrap: 'anywhere',
                })}
            >
                {/* Bottom-aligned; every line keeps its height, so a full screen pushes the oldest out at the top. */}
                <Box sx={{ height: `${ROWS * LINE_HEIGHT}em`, overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', '& > *': { flexShrink: 0 } }}>
                    {frame.lines.map((line, index) => (
                        <Line key={index} line={line} />
                    ))}
                </Box>
                <Status frame={frame} />
                <Box sx={{ height: `${LINE_HEIGHT}em` }} />
                <Box sx={{ display: 'grid', gridTemplateColumns: '2ch 1fr', border: '1px solid', borderColor: 'divider', borderRadius: 1, px: 1, mx: -0.5 }}>
                    <Box component="span" sx={{ color: 'text.secondary' }}>
                        ❯
                    </Box>
                    <span>
                        {frame.input}
                        <Box component="span" sx={{ visibility: frame.cursor ? 'visible' : 'hidden', color: 'text.secondary' }}>
                            ▌
                        </Box>
                    </span>
                </Box>
            </Box>
            <Box component="ol" sx={visuallyHidden} lang="en" data-testid={`${testId}-transcript`}>
                {whole.lines
                    .filter((line) => line.kind !== 'blank')
                    .map((line, index) => (
                        <li key={index}>
                            {line.kind === 'tool' ? `${line.tool?.name}(${line.text})` : line.kind === 'add' ? `+ ${line.text}` : line.kind === 'del' ? `- ${line.text}` : line.text}
                        </li>
                    ))}
                {whole.status.kind === 'done' && <li>{`${whole.status.verb} for ${whole.status.seconds}s`}</li>}
            </Box>
        </Box>
    );
};
