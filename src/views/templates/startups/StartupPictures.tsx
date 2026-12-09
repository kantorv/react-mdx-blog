import type { ReactNode } from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import ArrowUpwardRoundedIcon from '@mui/icons-material/ArrowUpwardRounded';
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';
import { useTranslation } from 'react-i18next';
import { StateBadge } from '../../../design-system/components/feedback';
import { ForceLTR, seriesColor } from '../../../design-system/theme';
import { AppWindow } from '../product-page/Illustrations';
import { CodeWindow } from '../libraries/LibraryParts';
import { useStartupFormat } from './startupFormat';
import { tint } from './startupSite';
import type { Picture } from './startupTypes';

/*
  The pictures a startup's site shows where a real one has a screenshot: its
  product drawn in the theme's colours, the accent its series slot. Words in
  them are real text (a reader can read the issue titles); machine text —
  ids, addresses, code — is left to right in the monospace.
*/

const mono = { fontFamily: (theme: { typography: { fontFamilyMonospace?: string } }) => theme.typography.fontFamilyMonospace } as const;

/** A row of a picture's list: a hairline under each. */
const Row = ({ children }: { children: ReactNode }) => (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, py: 1, borderBlockEnd: '1px solid', borderColor: 'divider', '&:last-of-type': { borderBlockEnd: 0 } }}>
        {children}
    </Box>
);

const Machine = ({ children, muted = false }: { children: ReactNode; muted?: boolean }) => (
    <Typography component="span" variant="caption" dir="ltr" color={muted ? 'text.secondary' : 'text.primary'} sx={{ ...mono, whiteSpace: 'nowrap' }}>
        {children}
    </Typography>
);

/** A small line chart in the accent, left to right whatever the language (a chart's axis). */
const Line = ({ values, slot, height = 120 }: { values: readonly number[]; slot: number; height?: number }) => {
    const max = Math.max(...values);
    const min = Math.min(...values);
    const points = values.map((value, index) => `${(index / Math.max(1, values.length - 1)) * 100},${100 - ((value - min) / Math.max(1, max - min)) * 90 - 5}`).join(' ');
    return (
        <ForceLTR>
            <Box component="svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden sx={{ display: 'block', width: '100%', height }}>
                <Box component="polygon" points={`0,100 ${points} 100,100`} sx={(theme) => ({ fill: seriesColor(theme, slot), opacity: 0.14 })} />
                <Box component="polyline" points={points} vectorEffect="non-scaling-stroke" sx={(theme) => ({ fill: 'none', stroke: seriesColor(theme, slot), strokeWidth: 2 })} />
            </Box>
        </ForceLTR>
    );
};

/** **A picture of the product**, by its kind. `slot` is the site's accent. */
export const StartupPicture = ({ picture, slot, testId }: { picture: Picture; slot: number; testId: string }) => {
    const { t } = useTranslation();
    const format = useStartupFormat();
    switch (picture.kind) {
        case 'issues': {
            const state = { todo: 'idle', doing: 'running', review: 'waiting', done: 'done' } as const;
            return (
                <AppWindow title={picture.title} testId={testId}>
                    {picture.rows.map((row) => (
                        <Row key={row.id}>
                            <Machine muted>{row.id}</Machine>
                            <Typography variant="body2" sx={{ flexGrow: 1, minWidth: 0 }} noWrap>
                                {format.text(row.title)}
                            </Typography>
                            <StateBadge state={state[row.status]} label={t(`templates.startups.pictures.issue.${row.status}`)} variant="text" size="small" testId={`${testId}-${row.id}`} />
                        </Row>
                    ))}
                </AppWindow>
            );
        }
        case 'dashboard':
            return (
                <AppWindow title={picture.title} testId={testId}>
                    <Box component="dl" sx={{ m: 0, mb: 2, display: 'grid', gridTemplateColumns: `repeat(${picture.figures.length}, minmax(0, 1fr))`, gap: 1.5 }}>
                        {picture.figures.map((figure) => (
                            <Box key={figure.value + format.text(figure.label)} sx={{ display: 'flex', flexDirection: 'column-reverse', p: 1.5, borderRadius: 2, bgcolor: 'background.sunken' }}>
                                <Typography component="dt" variant="caption" color="text.secondary">
                                    {format.text(figure.label)}
                                </Typography>
                                <Typography component="dd" sx={{ m: 0, fontWeight: 700, fontSize: '1.25rem' }}>
                                    <bdi>{figure.value}</bdi>
                                </Typography>
                            </Box>
                        ))}
                    </Box>
                    <Line values={picture.series} slot={slot} />
                </AppWindow>
            );
        case 'inbox': {
            const state = { delivered: 'done', opened: 'done', bounced: 'failed', queued: 'waiting' } as const;
            return (
                <AppWindow title={picture.title} testId={testId}>
                    {picture.rows.map((row) => (
                        <Row key={row.to + format.text(row.subject)}>
                            <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                                <Machine muted>{row.to}</Machine>
                                <Typography variant="body2" noWrap>
                                    {format.text(row.subject)}
                                </Typography>
                            </Box>
                            <StateBadge state={state[row.state]} label={t(`templates.startups.pictures.mail.${row.state}`)} size="small" testId={`${testId}-${row.to}`} />
                        </Row>
                    ))}
                </AppWindow>
            );
        }
        case 'traces': {
            const end = Math.max(...picture.spans.map((span) => span.start + span.length));
            return (
                <AppWindow title={picture.title} testId={testId}>
                    <ForceLTR>
                        <Box sx={{ display: 'grid', gap: 0.75 }}>
                            {picture.spans.map((span) => (
                                <Box key={span.name + span.start} sx={{ display: 'grid', gridTemplateColumns: 'minmax(0, 10rem) minmax(0, 1fr) 4.5rem', alignItems: 'center', gap: 1 }}>
                                    <Typography variant="caption" noWrap sx={{ ...mono, paddingInlineStart: span.depth * 1.5 }}>
                                        {span.name}
                                    </Typography>
                                    <Box sx={{ position: 'relative', height: 14 }}>
                                        <Box
                                            sx={(theme) => ({
                                                position: 'absolute',
                                                insetBlock: 0,
                                                insetInlineStart: `${(span.start / end) * 100}%`,
                                                width: `${Math.max(1.5, (span.length / end) * 100)}%`,
                                                borderRadius: 1,
                                                bgcolor: span.error ? 'error.main' : seriesColor(theme, slot + span.depth),
                                            })}
                                        />
                                    </Box>
                                    <Typography variant="caption" color={span.error ? 'error' : 'text.secondary'} sx={{ textAlign: 'end', whiteSpace: 'nowrap' }}>
                                        {t('templates.startups.pictures.ms', { ms: format.whole(span.length) })}
                                    </Typography>
                                </Box>
                            ))}
                        </Box>
                    </ForceLTR>
                </AppWindow>
            );
        }
        case 'table':
            return (
                <AppWindow title={picture.title} testId={testId}>
                    <Box dir="ltr" sx={{ ...mono, fontSize: '0.8125rem', p: 1.25, mb: 1.5, borderRadius: 2, bgcolor: 'background.sunken', whiteSpace: 'pre-wrap' }}>
                        {picture.query}
                    </Box>
                    <Box dir="ltr" sx={{ overflowX: 'auto' }}>
                        <Box component="table" sx={{ width: '100%', borderCollapse: 'collapse', ...mono, fontSize: '0.75rem', '& th, & td': { textAlign: 'start', py: 0.75, px: 1, borderBlockEnd: '1px solid', borderColor: 'divider', whiteSpace: 'nowrap' }, '& th': { color: 'text.secondary', fontWeight: 600 } }}>
                            <thead>
                                <tr>
                                    {picture.columns.map((column) => (
                                        <th key={column} scope="col">
                                            {column}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {picture.rows.map((row) => (
                                    <tr key={row.join('|')}>
                                        {row.map((cell, index) => (
                                            <td key={`${index}-${cell}`}>{cell}</td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </Box>
                    </Box>
                </AppWindow>
            );
        case 'chat':
            return (
                <AppWindow title={picture.title} testId={testId}>
                    <Stack spacing={1.25}>
                        {picture.messages.map((message, index) => (
                            <Box
                                key={index}
                                sx={{
                                    alignSelf: message.from === 'user' ? 'flex-end' : 'flex-start',
                                    maxWidth: '85%',
                                    px: 1.5,
                                    py: 1,
                                    borderRadius: 3,
                                    ...(message.from === 'user'
                                        ? { bgcolor: 'primary.main', color: 'primary.contrastText' }
                                        : message.from === 'tool'
                                          ? { border: '1px dashed', borderColor: 'divider', color: 'text.secondary' }
                                          : { bgcolor: 'background.sunken' }),
                                }}
                            >
                                <Typography variant="caption" component="p" sx={{ fontWeight: 700, opacity: 0.85 }}>
                                    {t(`templates.startups.pictures.from.${message.from}`)}
                                </Typography>
                                <Typography variant="body2" sx={message.from === 'tool' ? mono : undefined} dir="auto">
                                    {format.text(message.text)}
                                </Typography>
                            </Box>
                        ))}
                    </Stack>
                </AppWindow>
            );
        case 'calendar':
            return (
                <AppWindow title={picture.title} testId={testId}>
                    <Box sx={{ display: 'grid', gridTemplateColumns: `repeat(${picture.days.length}, minmax(0, 1fr))`, gap: 1 }}>
                        {picture.days.map((day, index) => (
                            <Box key={format.text(day)}>
                                <Typography variant="caption" component="p" color="text.secondary" sx={{ fontWeight: 700, textAlign: 'center', mb: 1 }}>
                                    {format.text(day)}
                                </Typography>
                                <Stack spacing={0.75}>
                                    {(picture.slots[index] ?? []).map((slotTime, slotIndex) => (
                                        <Box
                                            key={slotTime}
                                            sx={(theme) => ({
                                                textAlign: 'center',
                                                py: 0.5,
                                                borderRadius: 1.5,
                                                border: '1px solid',
                                                borderColor: index === 1 && slotIndex === 0 ? seriesColor(theme, slot) : 'divider',
                                                bgcolor: index === 1 && slotIndex === 0 ? tint(seriesColor(theme, slot), 0.16) : 'transparent',
                                            })}
                                        >
                                            <Machine>{slotTime}</Machine>
                                        </Box>
                                    ))}
                                </Stack>
                            </Box>
                        ))}
                    </Box>
                </AppWindow>
            );
        case 'flags':
            return (
                <AppWindow title={picture.title} testId={testId}>
                    {picture.flags.map((flag) => (
                        <Row key={flag.key}>
                            <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                                <Machine>{flag.key}</Machine>
                                <Box aria-hidden sx={{ mt: 0.75, height: 6, borderRadius: 3, bgcolor: 'action.hover', overflow: 'hidden' }}>
                                    <Box sx={(theme) => ({ height: '100%', width: `${flag.rollout}%`, bgcolor: flag.on ? seriesColor(theme, slot) : 'text.disabled' })} />
                                </Box>
                            </Box>
                            <Typography variant="caption" color="text.secondary" sx={{ minWidth: '9ch', textAlign: 'end' }}>
                                {flag.on ? t('templates.startups.pictures.flagOn', { percent: format.whole(flag.rollout) }) : t('templates.startups.pictures.flagOff')}
                            </Typography>
                        </Row>
                    ))}
                </AppWindow>
            );
        case 'pipeline': {
            const state = { passed: 'done', running: 'running', failed: 'failed', queued: 'waiting' } as const;
            return (
                <AppWindow title={picture.title} testId={testId}>
                    <Box component="ol" sx={{ listStyle: 'none', m: 0, p: 0 }}>
                        {picture.steps.map((step, index) => (
                            <Box component="li" key={index} sx={{ display: 'flex', alignItems: 'center', gap: 1.5, py: 1, borderBlockEnd: '1px solid', borderColor: 'divider', '&:last-of-type': { borderBlockEnd: 0 } }}>
                                <StateBadge state={state[step.state]} label={t(`templates.startups.pictures.step.${step.state}`)} variant="icon" testId={`${testId}-${index}`} />
                                <Typography variant="body2" sx={{ flexGrow: 1 }}>
                                    {format.text(step.name)}
                                </Typography>
                                <Typography variant="caption" color="text.secondary">
                                    {step.state === 'queued' ? '—' : t('templates.startups.pictures.seconds', { seconds: format.whole(step.seconds) })}
                                </Typography>
                            </Box>
                        ))}
                    </Box>
                </AppWindow>
            );
        }
        case 'regions':
            return (
                <Box data-testid={testId} sx={{ position: 'relative', borderRadius: 4, border: '1px solid', borderColor: 'divider', bgcolor: 'background.paper', overflow: 'hidden', aspectRatio: '2 / 1' }}>
                    <ForceLTR sx={{ position: 'absolute', inset: 0 }}>
                        {/* The world as a field of dots, the regions lit in the accent. */}
                        <Box
                            aria-hidden
                            sx={(theme) => ({
                                position: 'absolute',
                                inset: 0,
                                backgroundImage: `radial-gradient(${theme.vars?.palette.divider ?? theme.palette.divider} 1.2px, transparent 1.4px)`,
                                backgroundSize: '12px 12px',
                                maskImage: 'radial-gradient(ellipse 60% 55% at 50% 50%, black 60%, transparent 100%)',
                            })}
                        />
                        {picture.regions.map((region) => (
                            <Box key={region.code} sx={{ position: 'absolute', left: `${region.x}%`, top: `${region.y}%`, transform: 'translate(-50%, -50%)', display: 'flex', alignItems: 'center', gap: 0.75 }}>
                                <Box aria-hidden sx={(theme) => ({ width: 12, height: 12, borderRadius: '50%', bgcolor: seriesColor(theme, slot), boxShadow: `0 0 0 6px ${tint(seriesColor(theme, slot), 0.22)}` })} />
                                <Box sx={{ px: 0.75, borderRadius: 1, bgcolor: 'background.paper', border: '1px solid', borderColor: 'divider' }}>
                                    <Machine>
                                        {region.code} · {t('templates.startups.pictures.ms', { ms: format.whole(region.ms) })}
                                    </Machine>
                                </Box>
                            </Box>
                        ))}
                    </ForceLTR>
                </Box>
            );
        case 'code':
            return (
                <CodeWindow title={picture.title} language={picture.language} label={t('templates.startups.example')} testId={testId}>
                    {picture.code}
                </CodeWindow>
            );
        case 'terminal':
            return (
                <CodeWindow title={picture.title} label={t('templates.startups.terminal')} testId={testId}>
                    {picture.text}
                </CodeWindow>
            );
        case 'prompt':
            return (
                <Box data-testid={testId}>
                    <Box sx={(theme) => ({ p: 2, borderRadius: 4, border: '1px solid', borderColor: 'divider', bgcolor: 'background.paper', boxShadow: `0 12px 48px ${tint(seriesColor(theme, slot), 0.25)}` })}>
                        <Typography color="text.secondary" sx={{ minHeight: 56 }}>
                            {format.text(picture.placeholder)}
                        </Typography>
                        <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
                            <AutoAwesomeRoundedIcon aria-hidden sx={(theme) => ({ color: seriesColor(theme, slot) })} />
                            <Box aria-hidden sx={{ width: 32, height: 32, borderRadius: '50%', display: 'grid', placeItems: 'center', bgcolor: 'text.primary', color: 'background.paper' }}>
                                <ArrowUpwardRoundedIcon fontSize="small" />
                            </Box>
                        </Stack>
                    </Box>
                    <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 1, mt: 2, justifyContent: 'center' }}>
                        {picture.suggestions.map((suggestion) => (
                            <Box key={format.text(suggestion)} sx={{ px: 1.5, py: 0.5, borderRadius: 4, border: '1px solid', borderColor: 'divider', bgcolor: 'background.paper' }}>
                                <Typography variant="body2" color="text.secondary">
                                    {format.text(suggestion)}
                                </Typography>
                            </Box>
                        ))}
                    </Stack>
                </Box>
            );
        case 'flow':
            return (
                <Box data-testid={testId} sx={{ p: { xs: 2, md: 3 }, borderRadius: 4, border: '1px solid', borderColor: 'divider', bgcolor: 'background.paper' }}>
                    <Box component="ol" sx={{ listStyle: 'none', m: 0, p: 0, display: 'flex', flexWrap: 'wrap', alignItems: 'stretch', gap: 1 }}>
                        {picture.nodes.map((node, index) => (
                            <Box component="li" key={node.id} sx={{ display: 'flex', alignItems: 'center', gap: 1, flex: '1 1 8rem' }}>
                                <Box
                                    sx={(theme) => ({
                                        flexGrow: 1,
                                        p: 1.25,
                                        borderRadius: 2,
                                        border: '1px solid',
                                        borderColor: node.accent ? seriesColor(theme, slot) : 'divider',
                                        bgcolor: node.accent ? tint(seriesColor(theme, slot), 0.12) : 'background.sunken',
                                    })}
                                >
                                    <Typography variant="body2" sx={{ fontWeight: 700 }}>
                                        {node.label}
                                    </Typography>
                                    {node.note !== undefined && (
                                        <Typography variant="caption" color="text.secondary">
                                            {format.text(node.note)}
                                        </Typography>
                                    )}
                                </Box>
                                {index < picture.nodes.length - 1 && (
                                    <Box aria-hidden sx={{ color: 'text.secondary', '[dir=rtl] &': { transform: 'scaleX(-1)' } }}>
                                        →
                                    </Box>
                                )}
                            </Box>
                        ))}
                    </Box>
                </Box>
            );
        case 'layers':
            return (
                <Box component="figure" data-testid={testId} sx={{ m: 0, p: { xs: 2, md: 3 }, border: '1px solid', borderColor: 'divider', bgcolor: 'background.paper' }}>
                    <Stack spacing={1.25} sx={{ perspective: '800px' }}>
                        {picture.layers.map((layer, index) => (
                            <Box key={layer.label} sx={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', alignItems: 'center', gap: 2 }}>
                                <Box
                                    aria-hidden
                                    sx={(theme) => ({
                                        height: 44,
                                        transform: 'rotateX(55deg) rotateZ(-35deg)',
                                        border: '1.5px solid',
                                        borderColor: layer.accent ? seriesColor(theme, slot) : 'text.secondary',
                                        bgcolor: layer.accent ? tint(seriesColor(theme, slot), 0.2) : 'background.sunken',
                                        backgroundImage: `repeating-linear-gradient(0deg, transparent 0 9px, ${theme.vars?.palette.divider ?? theme.palette.divider} 9px 10px), repeating-linear-gradient(90deg, transparent 0 9px, ${theme.vars?.palette.divider ?? theme.palette.divider} 9px 10px)`,
                                        marginInlineStart: `${index * 4}%`,
                                    })}
                                />
                                <Box>
                                    <Typography variant="body2" sx={{ fontWeight: 700 }}>
                                        {layer.label}
                                    </Typography>
                                    <Typography variant="caption" color="text.secondary">
                                        {format.text(layer.note)}
                                    </Typography>
                                </Box>
                            </Box>
                        ))}
                    </Stack>
                    <Typography component="figcaption" variant="caption" color="text.secondary" sx={{ ...mono, display: 'block', mt: 2, pt: 1, borderBlockStart: '1px solid', borderColor: 'divider', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                        {format.text(picture.caption)}
                    </Typography>
                </Box>
            );
        case 'signin':
            // The auth product's own card, drawn: providers, an address, the button. Nothing in it is live.
            return (
                <Box data-testid={testId} sx={(theme) => ({ maxWidth: 380, mx: 'auto', p: 3.5, borderRadius: 4, border: '1px solid', borderColor: 'divider', bgcolor: 'background.paper', boxShadow: `0 24px 64px ${tint(seriesColor(theme, slot), 0.22)}` })}>
                    <Typography sx={{ fontWeight: 700, fontSize: '1.125rem', textAlign: 'center' }}>{format.text(picture.title)}</Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', mb: 2.5 }}>
                        {t('templates.startups.pictures.signinLine')}
                    </Typography>
                    <Box sx={{ display: 'grid', gridTemplateColumns: `repeat(${picture.providers.length}, minmax(0, 1fr))`, gap: 1, mb: 2 }}>
                        {picture.providers.map((provider) => (
                            <Box key={provider} sx={{ py: 0.75, borderRadius: 2, border: '1px solid', borderColor: 'divider', textAlign: 'center', fontSize: '0.8125rem', fontWeight: 600 }}>
                                <bdi>{provider}</bdi>
                            </Box>
                        ))}
                    </Box>
                    <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 0.5 }}>
                        {t('templates.startups.pictures.signinEmail')}
                    </Typography>
                    <Box sx={{ px: 1.5, py: 1, borderRadius: 2, border: '1px solid', borderColor: 'divider', mb: 2 }}>
                        <Machine muted>ada@example.com</Machine>
                    </Box>
                    <Box sx={{ py: 1, borderRadius: 2, textAlign: 'center', fontWeight: 600, fontSize: '0.875rem', bgcolor: 'text.primary', color: 'background.paper' }}>{t('templates.startups.pictures.signinContinue')}</Box>
                </Box>
            );
        case 'otp':
            return (
                <Box data-testid={testId}>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5, textAlign: 'center' }}>
                        {format.text(picture.label)}
                    </Typography>
                    <Box dir="ltr" sx={{ display: 'flex', justifyContent: 'center', gap: 1 }}>
                        {picture.code.split('').map((digit, index) => (
                            <Box
                                key={index}
                                sx={(theme) => ({
                                    width: 40,
                                    height: 48,
                                    display: 'grid',
                                    placeItems: 'center',
                                    borderRadius: 2,
                                    border: '1.5px solid',
                                    borderColor: index === picture.code.length - 1 ? seriesColor(theme, slot) : 'divider',
                                    bgcolor: 'background.paper',
                                    fontWeight: 700,
                                    fontSize: '1.25rem',
                                    ...mono,
                                })}
                            >
                                {digit}
                            </Box>
                        ))}
                    </Box>
                </Box>
            );
        case 'notes':
            return (
                <AppWindow testId={testId}>
                    <Typography sx={{ fontWeight: 700, mb: 1.5 }}>{format.text(picture.title)}</Typography>
                    <Stack spacing={0.75}>
                        {picture.lines.map((line, index) =>
                            line.heading ? (
                                <Typography key={index} variant="body2" sx={{ fontWeight: 700, pt: 1 }}>
                                    {format.text(line.text)}
                                </Typography>
                            ) : (
                                <Typography
                                    key={index}
                                    variant="body2"
                                    sx={(theme) => ({
                                        paddingInlineStart: 1.5,
                                        borderInlineStart: '2px solid',
                                        borderColor: line.ai ? seriesColor(theme, slot) : 'divider',
                                        color: line.ai ? 'text.primary' : 'text.secondary',
                                    })}
                                >
                                    {format.text(line.text)}
                                </Typography>
                            ),
                        )}
                    </Stack>
                </AppWindow>
            );
    }
};
