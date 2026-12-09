import type { ReactNode } from 'react';
import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';
import Typography from '@mui/material/Typography';
import { useTheme } from '@mui/material/styles';
import { StateBadge } from '../../../design-system/components/feedback';
import { paletteVar, seriesColor } from '../../../design-system/theme';
import type { StepState } from './productPageData';

/*
  The product pages' pictures — drawn, not images, in the theme's colours
  (`paletteVar`, `seriesColor`), so they follow light and dark and every
  theme. Pure decoration is `aria-hidden`; a picture that carries words (the
  code, the gauge) names itself.
*/

/**
 * **A radar of dots** — rings of dots around a dense core, fading outwards,
 * with a sweep: the scanner's "always watching". Decoration.
 */
export const DotRadar = () => {
    const theme = useTheme();
    const dot = paletteVar(theme, 'primary.main');
    const rings = [28, 52, 76, 100, 124, 148, 172];
    return (
        <Box aria-hidden data-testid="illustration-radar" sx={{ maxWidth: 440, mx: 'auto' }}>
            <svg viewBox="0 0 400 400" width="100%" role="presentation">
                <path d="M200 200 L200 20 A180 180 0 0 1 356 110 Z" style={{ fill: dot, opacity: 0.08 }} />
                {rings.map((radius, ring) => {
                    const count = Math.round((2 * Math.PI * radius) / 11);
                    return Array.from({ length: count }, (_, index) => {
                        const angle = (index / count) * 2 * Math.PI;
                        return (
                            <circle
                                key={`${ring}-${index}`}
                                cx={200 + radius * Math.cos(angle)}
                                cy={200 + radius * Math.sin(angle)}
                                r={ring < 2 ? 3 : 2.2}
                                style={{ fill: dot, opacity: Math.max(0.12, 0.9 - ring * 0.12) * (index % 7 === 0 ? 1 : 0.75) }}
                            />
                        );
                    });
                })}
                <circle cx={200} cy={200} r={14} style={{ fill: dot }} />
            </svg>
        </Box>
    );
};

/**
 * **A risk score as a gauge**: a ring filled to the score, the number in
 * its middle. One image, named by `label` ("Risk score 15 of 100").
 */
export const ScoreGauge = ({ score, label, size = 136 }: { score: number; label: string; size?: number }) => (
    <Box role="img" aria-label={label} sx={{ position: 'relative', width: size, height: size, flexShrink: 0 }} data-testid="score-gauge">
        <CircularProgress aria-hidden variant="determinate" value={100} size={size} thickness={3} sx={{ color: 'action.selected', position: 'absolute', inset: 0 }} />
        <CircularProgress
            aria-hidden
            variant="determinate"
            value={Math.max(score, 2)}
            size={size}
            thickness={3}
            color={score < 10 ? 'success' : score < 50 ? 'warning' : 'error'}
            sx={{ position: 'absolute', inset: 0, '& circle': { strokeLinecap: 'round' } }}
        />
        <Box aria-hidden sx={{ position: 'absolute', inset: 0, display: 'grid', placeContent: 'center', textAlign: 'center' }}>
            <Typography sx={{ fontWeight: 800, fontSize: size / 3.2, lineHeight: 1 }}>{score}</Typography>
            <Typography variant="caption" color="text.secondary" dir="ltr">
                /100
            </Typography>
        </Box>
    </Box>
);

/**
 * **An app's window**: a frame with a title bar (three dots, a title) round
 * a picture of the product — a screenshot stand-in. `children` is the
 * window's content.
 */
export const AppWindow = ({ title, children, testId }: { title?: string; children: ReactNode; testId: string }) => (
    <Box
        data-testid={testId}
        sx={{ borderRadius: 3, border: '1px solid', borderColor: 'divider', bgcolor: 'background.paper', boxShadow: 8, overflow: 'hidden' }}
    >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, px: 1.5, py: 1, borderBlockEnd: '1px solid', borderColor: 'divider' }}>
            {[0, 1, 2].map((dot) => (
                <Box key={dot} aria-hidden sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: 'action.selected' }} />
            ))}
            {title !== undefined && (
                <Typography variant="caption" color="text.secondary" sx={{ marginInlineStart: 1 }}>
                    {title}
                </Typography>
            )}
        </Box>
        <Box sx={{ p: { xs: 1.5, sm: 2.5 } }}>{children}</Box>
    </Box>
);

export type FlowNode = { id: string; x: number; y: number; label: string; note?: string; accent?: boolean };

/**
 * **A system diagram**: boxes (`nodes`, each its name and a note under it)
 * and arrows between them (`edges`), on a 600 × 360 grid laid out left to
 * right — mirrored under a right-to-left language, so the flow reads the
 * way the words do. Its words are the caller's; the whole is one image
 * named by `label`.
 */
export const FlowDiagram = ({
    nodes,
    edges,
    label,
}: {
    nodes: readonly FlowNode[];
    edges: readonly (readonly [string, string])[];
    label: string;
}) => {
    const theme = useTheme();
    const line = paletteVar(theme, 'text.secondary');
    const box = paletteVar(theme, 'background.paper');
    const border = paletteVar(theme, 'divider');
    const accent = paletteVar(theme, 'primary.main');
    const text = paletteVar(theme, 'text.primary');
    const mirrored = theme.direction === 'rtl';
    const placed = mirrored ? nodes.map((node) => ({ ...node, x: 600 - node.x })) : nodes;
    const at = (id: string) => placed.find((node) => node.id === id)!;
    const W = 132;
    const H = 46;
    return (
        <Box role="img" aria-label={label} data-testid="illustration-flow" sx={{ bgcolor: 'background.sunken', borderRadius: 2, p: 1 }}>
            <svg viewBox="0 0 600 360" width="100%">
                <defs>
                    <marker id="flow-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                        <path d="M0 0 L10 5 L0 10 z" style={{ fill: line }} />
                    </marker>
                </defs>
                {edges.map(([from, to]) => {
                    const a = at(from);
                    const b = at(to);
                    const horizontal = Math.abs(a.y - b.y) < 10;
                    const [x1, y1, x2, y2] = horizontal
                        ? [a.x + (b.x > a.x ? W / 2 : -W / 2), a.y, b.x + (b.x > a.x ? -W / 2 : W / 2), b.y]
                        : [a.x, a.y + (b.y > a.y ? H / 2 : -H / 2), b.x, b.y + (b.y > a.y ? -H / 2 : H / 2)];
                    return (
                        <path
                            key={`${from}-${to}`}
                            d={horizontal ? `M${x1} ${y1} L${x2} ${y2}` : `M${x1} ${y1} L${x1} ${(y1 + y2) / 2} L${x2} ${(y1 + y2) / 2} L${x2} ${y2}`}
                            style={{ stroke: line, strokeWidth: 1.5, fill: 'none' }}
                            markerEnd="url(#flow-arrow)"
                        />
                    );
                })}
                {placed.map((node) => (
                    <g key={node.id}>
                        <rect
                            x={node.x - W / 2}
                            y={node.y - H / 2}
                            width={W}
                            height={H}
                            rx={8}
                            style={{ fill: box, stroke: node.accent ? accent : border, strokeWidth: node.accent ? 2 : 1.5 }}
                        />
                        <text x={node.x} y={node.note ? node.y - 3 : node.y + 5} textAnchor="middle" style={{ fill: text, fontSize: 14, fontWeight: 600 }}>
                            {node.label}
                        </text>
                        {node.note && (
                            <text x={node.x} y={node.y + 14} textAnchor="middle" style={{ fill: line, fontSize: 11 }}>
                                {node.note}
                            </text>
                        )}
                    </g>
                ))}
            </svg>
        </Box>
    );
};

/** A card's thumbnail: a few boxes and lines in one of four shapes, in the series colours. Decoration. */
export const DiagramThumb = ({ shape }: { shape: number }) => {
    const theme = useTheme();
    const line = paletteVar(theme, 'divider');
    const layouts: readonly (readonly [number, number])[][] = [
        [[100, 20], [40, 75], [100, 75], [160, 75], [100, 125]],
        [[40, 30], [160, 30], [100, 80], [100, 130]],
        [[30, 75], [100, 30], [100, 75], [100, 120], [170, 75]],
        [[60, 30], [140, 30], [60, 90], [140, 90], [100, 135]],
    ];
    const boxes = layouts[shape % layouts.length];
    return (
        <Box aria-hidden sx={{ bgcolor: 'background.sunken', display: 'grid', placeItems: 'center', py: 1 }}>
            <svg viewBox="0 0 200 150" width="100%" style={{ maxHeight: 130 }}>
                {boxes.slice(1).map(([x, y], index) => (
                    <line key={`l${index}`} x1={boxes[0][0]} y1={boxes[0][1]} x2={x} y2={y} style={{ stroke: line, strokeWidth: 1.5 }} />
                ))}
                {boxes.map(([x, y], index) => (
                    <rect
                        key={index}
                        x={x - 22}
                        y={y - 10}
                        width={44}
                        height={20}
                        rx={5}
                        style={{ fill: paletteVar(theme, 'background.paper'), stroke: seriesColor(theme, (shape + index) % 8), strokeWidth: 1.5 }}
                    />
                ))}
            </svg>
        </Box>
    );
};

/**
 * **Code with its steps' states** — a function, a line at a time, left to
 * right in every language; a line that opens a step carries a badge saying
 * how that step went (done, retrying, waiting). A `figure` named by `label`.
 */
export const StepCode = ({
    lines,
    label,
    stateLabel,
}: {
    lines: readonly { text: string; step?: { state: StepState; attempt?: string } }[];
    label: string;
    stateLabel: (state: StepState, attempt?: string) => string;
}) => (
    <Box
        component="figure"
        aria-label={label}
        data-testid="illustration-code"
        sx={{ m: 0, borderRadius: 3, border: '1px solid', borderColor: 'divider', bgcolor: 'background.paper', boxShadow: 8, overflow: 'hidden' }}
    >
        <Box
            dir="ltr"
            sx={(theme) => ({
                py: 2,
                overflowX: 'auto',
                fontFamily: theme.typography.fontFamilyMonospace,
                fontSize: { xs: 12, sm: 13 },
                lineHeight: 1.75,
            })}
        >
            {lines.map((line, index) => (
                <Box
                    key={index}
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 2,
                        px: 2,
                        minHeight: '1.75em',
                        ...(line.step ? { bgcolor: line.step.state === 'running' ? 'action.selected' : 'action.hover' } : {}),
                    }}
                >
                    <Box component="span" aria-hidden sx={{ color: 'text.disabled', width: 20, textAlign: 'end', flexShrink: 0, userSelect: 'none' }}>
                        {index + 1}
                    </Box>
                    <Box component="code" sx={{ flex: 1, whiteSpace: 'pre', fontFamily: 'inherit' }}>
                        {line.text}
                    </Box>
                    {line.step && (
                        <StateBadge
                            state={line.step.state}
                            label={stateLabel(line.step.state, line.step.attempt)}
                            size="small"
                            testId={`step-state-${index}`}
                        />
                    )}
                </Box>
            ))}
        </Box>
    </Box>
);

/**
 * **A run, step by step**: each step's name, a bar for how long it took, and
 * its state — a run's page in miniature. A list named by `label`.
 */
export const RunSteps = ({
    steps,
    label,
}: {
    steps: readonly { id: string; name: string; ms: number; state: StepState; stateLabel: string }[];
    label: string;
}) => {
    const longest = Math.max(...steps.map((step) => step.ms));
    return (
        <Box component="ul" aria-label={label} sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gap: 1.25 }}>
            {steps.map((step) => (
                <Box component="li" key={step.id} sx={{ display: 'grid', gridTemplateColumns: 'minmax(90px, 1fr) 2fr auto', alignItems: 'center', gap: 1.5 }}>
                    <Box component="code" dir="ltr" sx={(theme) => ({ fontFamily: theme.typography.fontFamilyMonospace, fontSize: 13, textAlign: 'start' })}>
                        {step.name}
                    </Box>
                    <Box aria-hidden sx={{ height: 8, borderRadius: 4, bgcolor: 'action.hover', overflow: 'hidden' }}>
                        <Box
                            sx={{
                                height: '100%',
                                width: `${Math.max(6, (step.ms / longest) * 100)}%`,
                                borderRadius: 4,
                                bgcolor: step.state === 'failed' ? 'error.main' : step.state === 'waiting' ? 'action.disabled' : 'primary.main',
                            }}
                        />
                    </Box>
                    <StateBadge state={step.state} label={step.stateLabel} size="small" testId={`run-step-${step.id}`} />
                </Box>
            ))}
        </Box>
    );
};
