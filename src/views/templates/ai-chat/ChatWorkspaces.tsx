import { useEffect, useRef, useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import ButtonBase from '@mui/material/ButtonBase';
import InputBase from '@mui/material/InputBase';
import LinearProgress from '@mui/material/LinearProgress';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import ArrowUpwardRoundedIcon from '@mui/icons-material/ArrowUpwardRounded';
import { useTranslation } from 'react-i18next';
import { useSnackbar } from '../../../design-system/components/feedback';
import { SegmentedToggle } from '../../../design-system/components/forms';
import { MarkdownText } from '../../../design-system/patterns/content';
import { LocalDataTable, type DataTableColumn } from '../../../design-system/patterns/tables';
import { seriesColor, usePrefersReducedMotion } from '../../../design-system/theme';
import { ChatIcon } from './ChatIcon';
import { AppHeading } from './ChatParts';
import { ScreenBody } from './ChatScreens';
import { radiusOf, tint, useChatApp, useChatFormat, CHAT_HEADING_ID } from './chatSite';
import type { Pane, PaneLine, Screen, Standing } from './chatTypes';

type ScreenOf<K extends Screen['kind']> = Extract<Screen, { kind: K }>;

type Verdict = 'a' | 'b' | 'tie' | 'bad';

/**
 * **An arena** (after LMArena): a prompt and two anonymous answers side by
 * side; the reader votes, and only then are the models named, the winner
 * marked; then the next battle. Under it the leaderboard, sortable, filtered
 * by licence.
 */
export const ArenaScreen = ({ screen }: { screen: ScreenOf<'arena'> }) => {
    const { t } = useTranslation();
    const app = useChatApp();
    const format = useChatFormat();
    const [round, setRound] = useState(0);
    const [verdict, setVerdict] = useState<Verdict | null>(null);
    const [licence, setLicence] = useState<'all' | 'open' | 'closed'>('all');
    const battle = screen.battles[round % screen.battles.length];
    const rows = screen.leaderboard.filter((row) => licence === 'all' || row.licence === licence);
    const ranked = [...screen.leaderboard].sort((a, b) => b.score - a.score);
    type Column = 'rank' | 'model' | 'org' | 'score' | 'votes' | 'licence';
    const columns: readonly DataTableColumn<Standing, Column>[] = [
        { id: 'rank', header: t('templates.aiChat.arena.rank'), align: 'end', render: (row) => format.whole(ranked.indexOf(row) + 1), sortable: true, sortValue: (row) => ranked.indexOf(row) },
        { id: 'model', header: t('templates.aiChat.arena.model'), rowHeader: true, dir: 'ltr', render: (row) => row.model, sortable: true, sortValue: (row) => row.model },
        { id: 'org', header: t('templates.aiChat.arena.org'), dir: 'ltr', render: (row) => row.org, sortable: true, sortValue: (row) => row.org },
        { id: 'score', header: t('templates.aiChat.arena.score'), align: 'end', firstDirection: 'desc', render: (row) => format.whole(row.score), sortable: true, sortValue: (row) => row.score },
        { id: 'votes', header: t('templates.aiChat.arena.votes'), align: 'end', firstDirection: 'desc', render: (row) => format.whole(row.votes), sortable: true, sortValue: (row) => row.votes },
        { id: 'licence', header: t('templates.aiChat.arena.licence'), render: (row) => t(`templates.aiChat.arena.${row.licence}`) },
    ];
    if (battle === undefined) return null;
    const side = (key: 'a' | 'b') => {
        const answer = battle[key];
        const won = verdict === key;
        return (
            <Box
                component="section"
                aria-labelledby={`arena-${key}`}
                data-testid={`arena-answer-${key}`}
                sx={(theme) => ({ p: 2, minWidth: 0, borderRadius: radiusOf(app.look), border: '2px solid', borderColor: won ? seriesColor(theme, app.look.slot) : 'divider', bgcolor: 'background.paper' })}
            >
                <Typography component="h3" id={`arena-${key}`} sx={{ fontWeight: 700, mb: 1, display: 'flex', gap: 1, alignItems: 'baseline', flexWrap: 'wrap' }}>
                    {t(key === 'a' ? 'templates.aiChat.arena.modelA' : 'templates.aiChat.arena.modelB')}
                    {verdict !== null && (
                        <Box component="span" dir="ltr" data-testid={`arena-name-${key}`} sx={(theme) => ({ fontFamily: 'monospace', fontSize: '0.875rem', color: won ? seriesColor(theme, app.look.slot) : 'text.secondary' })}>
                            {answer.model}
                        </Box>
                    )}
                </Typography>
                <MarkdownText markdown={format.text(answer.text)} dense headingOffset={3} codeLabel={t('templates.aiChat.code')} testId={`arena-${key}-words`} />
            </Box>
        );
    };
    const vote = (choice: Verdict, label: string) => (
        <Button key={choice} variant={verdict === choice ? 'contained' : 'outlined'} disabled={verdict !== null && verdict !== choice} onClick={() => setVerdict(choice)} data-testid={`arena-vote-${choice}`} sx={{ borderRadius: radiusOf(app.look) }}>
            {label}
        </Button>
    );
    return (
        <ScreenBody title={format.text(screen.title)} intro={screen.intro === undefined ? undefined : format.text(screen.intro)} wide testId="arena-screen">
            <Box component="section" aria-labelledby="arena-battle" sx={{ mb: 6 }}>
                <AppHeading app={app} component="h2" id="arena-battle" sx={{ fontSize: '1.25rem', mb: 1.5 }}>
                    {t('templates.aiChat.arena.battle', { n: format.whole(round + 1) })}
                </AppHeading>
                <Box dir="auto" data-testid="arena-prompt" sx={{ p: 2, mb: 2, borderRadius: radiusOf(app.look), bgcolor: 'action.hover', fontWeight: 500 }}>
                    {format.text(battle.prompt)}
                </Box>
                <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: '1fr 1fr' } }}>
                    {side('a')}
                    {side('b')}
                </Box>
                <Stack direction="row" sx={{ mt: 2, gap: 1, flexWrap: 'wrap', justifyContent: 'center' }} role="group" aria-label={t('templates.aiChat.arena.yourVote')}>
                    {vote('a', t('templates.aiChat.arena.aBetter'))}
                    {vote('tie', t('templates.aiChat.arena.tie'))}
                    {vote('bad', t('templates.aiChat.arena.bothBad'))}
                    {vote('b', t('templates.aiChat.arena.bBetter'))}
                </Stack>
                <Typography role="status" sx={{ mt: 2, textAlign: 'center', fontSize: '0.875rem', color: 'text.secondary', minHeight: '1.5em' }} data-testid="arena-result">
                    {verdict === null ? '' : t('templates.aiChat.arena.revealed', { a: battle.a.model, b: battle.b.model })}
                </Typography>
                {verdict !== null && (
                    <Box sx={{ textAlign: 'center', mt: 1 }}>
                        <Button
                            variant="contained"
                            disableElevation
                            onClick={() => {
                                setRound(round + 1);
                                setVerdict(null);
                            }}
                            data-testid="arena-next"
                        >
                            {t('templates.aiChat.arena.next')}
                        </Button>
                    </Box>
                )}
            </Box>
            <Box component="section" aria-labelledby="arena-board">
                <Stack direction={{ xs: 'column', sm: 'row' }} sx={{ alignItems: { sm: 'center' }, gap: 2, mb: 2 }}>
                    <AppHeading app={app} component="h2" id="arena-board" sx={{ fontSize: '1.25rem', flexGrow: 1 }}>
                        {t('templates.aiChat.arena.leaderboard')}
                    </AppHeading>
                    <SegmentedToggle
                        ariaLabel={t('templates.aiChat.arena.licence')}
                        value={licence}
                        onChange={setLicence}
                        options={[
                            { value: 'all', label: t('templates.aiChat.all') },
                            { value: 'open', label: t('templates.aiChat.arena.open') },
                            { value: 'closed', label: t('templates.aiChat.arena.closed') },
                        ]}
                        testId="arena-licence"
                    />
                </Stack>
                <LocalDataTable<Standing, Column>
                    columns={columns}
                    rows={rows}
                    rowId={(row) => row.model}
                    defaultSort={{ column: 'score', direction: 'desc' }}
                    ariaLabel={t('templates.aiChat.arena.ranking')}
                    hint={t('templates.aiChat.arena.hint')}
                    emptyLabel={t('templates.aiChat.nothingFound')}
                    fitContent
                    testId="arena-table"
                />
            </Box>
        </ScreenBody>
    );
};

const STATUS_DOT = { working: 'warning.main', waiting: 'info.main', done: 'success.main', idle: 'text.disabled' } as const;

/** One line of a pane, drawn as the terminal draws it. */
const Line = ({ line }: { line: PaneLine }) => {
    const format = useChatFormat();
    const text = format.text(line.text);
    switch (line.kind) {
        case 'tool':
            return (
                <Box dir="ltr" sx={{ textAlign: 'start' }}>
                    <Box component="span" sx={{ color: 'success.main' }} aria-hidden>
                        ●{' '}
                    </Box>
                    <Box component="span" sx={{ fontWeight: 700 }}>
                        {text}
                    </Box>
                </Box>
            );
        case 'ok':
            return (
                <Box dir="ltr" sx={{ color: 'success.main', textAlign: 'start' }}>
                    ✓ {text}
                </Box>
            );
        case 'diff':
            return (
                <Box dir="ltr" sx={{ color: 'text.secondary', textAlign: 'start' }}>
                    ⎿ {text}
                </Box>
            );
        case 'user':
            return (
                <Box dir="auto" sx={{ color: 'text.primary', bgcolor: 'action.hover', px: 0.75, borderRadius: 0.5 }}>
                    <span aria-hidden>{'> '}</span>
                    {text}
                </Box>
            );
        case 'text':
            return <Box dir="auto">{text}</Box>;
    }
};

/** **An agent's pane**: its header, its terminal, a permission to answer, and its own composer. */
const PaneCard = ({ pane, live, onSend, onPermission }: { pane: Pane; live: LivePane; onSend: (text: string) => void; onPermission: (answer: 'once' | 'always' | 'reject') => void }) => {
    const { t } = useTranslation();
    const app = useChatApp();
    const format = useChatFormat();
    const [text, setText] = useState('');
        const body = useRef<HTMLDivElement>(null);
    const name = format.text(pane.name);
    useEffect(() => {
        if (body.current !== null) body.current.scrollTop = body.current.scrollHeight;
    }, [live.lines.length]);
    const send = () => {
        if (text.trim() === '' || live.status === 'working') return;
        onSend(text.trim());
        setText('');
    };
    return (
        <Box
            component="section"
            aria-labelledby={`pane-${pane.id}`}
            data-testid={`pane-${pane.id}`}
            data-status={live.status}
            sx={(theme) => ({
                display: 'flex',
                flexDirection: 'column',
                minWidth: 0,
                minHeight: 260,
                borderRadius: radiusOf(app.look),
                border: '1px solid',
                borderColor: live.status === 'waiting' ? seriesColor(theme, pane.slot) : 'divider',
                bgcolor: 'background.paper',
                overflow: 'hidden',
            })}
        >
            <Stack direction="row" sx={{ alignItems: 'center', gap: 1, px: 1.25, py: 0.75, borderBlockEnd: '1px solid', borderColor: 'divider', minWidth: 0 }}>
                <Box sx={(theme) => ({ width: 22, height: 22, flexShrink: 0, display: 'grid', placeItems: 'center', borderRadius: 0.75, bgcolor: tint(seriesColor(theme, pane.slot), 0.25), color: seriesColor(theme, pane.slot) })} aria-hidden>
                    <ChatIcon name={pane.icon} sx={{ fontSize: 15 }} />
                </Box>
                <Typography component="h2" id={`pane-${pane.id}`} sx={{ fontWeight: 700, fontSize: '0.875rem', whiteSpace: 'nowrap' }}>
                    {name}
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, fontSize: '0.75rem', color: 'text.secondary', whiteSpace: 'nowrap' }} data-testid={`pane-${pane.id}-status`}>
                    <Box sx={{ width: 7, height: 7, borderRadius: '50%', bgcolor: STATUS_DOT[live.status] }} aria-hidden />
                    {t(`templates.aiChat.desk.${live.status}`)}
                </Box>
                <Box sx={{ flexGrow: 1 }} />
                <Box dir="ltr" sx={{ display: { xs: 'none', sm: 'block' }, fontFamily: 'monospace', fontSize: '0.6875rem', px: 0.75, borderRadius: 0.5, bgcolor: 'action.hover', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', minWidth: 0 }}>
                    {pane.branch}
                </Box>
                <Box dir="ltr" sx={{ fontFamily: 'monospace', fontSize: '0.6875rem', color: 'text.secondary' }}>
                    {pane.tokens}
                </Box>
            </Stack>
            <Box
                ref={body}
                aria-label={t('templates.aiChat.desk.output', { name })}
                role="region"
                tabIndex={0}
                sx={{ flexGrow: 1, minHeight: 0, maxHeight: 260, overflowY: 'auto', px: 1.25, py: 1, fontFamily: 'monospace', fontSize: '0.75rem', lineHeight: 1.6, display: 'grid', gap: 0.25, alignContent: 'start' }}
            >
                {live.lines.map((line, index) => (
                    <Line key={index} line={line} />
                ))}
                {live.status === 'waiting' && pane.permission !== undefined && (
                    <Box sx={(theme) => ({ mt: 1, p: 1, borderRadius: 1, border: '1px solid', borderColor: seriesColor(theme, pane.slot), fontFamily: 'inherit' })} data-testid={`pane-${pane.id}-permission`}>
                        <Box dir="auto" sx={{ mb: 1 }}>
                            {t('templates.aiChat.desk.permission')}: {format.text(pane.permission)}
                        </Box>
                        <Stack direction="row" sx={{ gap: 0.75, flexWrap: 'wrap' }}>
                            <Button size="small" variant="contained" disableElevation onClick={() => onPermission('once')}>
                                {t('templates.aiChat.desk.allowOnce')}
                            </Button>
                            <Button size="small" variant="outlined" onClick={() => onPermission('always')}>
                                {t('templates.aiChat.desk.allowAlways')}
                            </Button>
                            <Button size="small" color="error" onClick={() => onPermission('reject')}>
                                {t('templates.aiChat.desk.reject')}
                            </Button>
                        </Stack>
                    </Box>
                )}
            </Box>
            <Stack direction="row" sx={{ alignItems: 'center', gap: 0.5, px: 1, py: 0.5, borderBlockStart: '1px solid', borderColor: 'divider' }}>
                <InputBase
                    value={text}
                    onChange={(event) => setText(event.target.value)}
                    onKeyDown={(event) => {
                        if (event.key === 'Enter') {
                            event.preventDefault();
                            send();
                        }
                    }}
                    placeholder={t('templates.aiChat.desk.writeTo', { name })}
                    inputProps={{ 'aria-label': t('templates.aiChat.desk.writeTo', { name }), dir: 'auto', 'data-testid': `pane-${pane.id}-input` }}
                    sx={{ flexGrow: 1, fontSize: '0.8125rem' }}
                />
                <ButtonBase
                    aria-label={t('templates.aiChat.desk.sendTo', { name })}
                    disabled={text.trim() === '' || live.status === 'working'}
                    onClick={send}
                    data-testid={`pane-${pane.id}-send`}
                    sx={{ width: 28, height: 28, borderRadius: '50%', bgcolor: 'primary.main', color: 'primary.contrastText', '&.Mui-disabled': { bgcolor: 'action.disabledBackground', color: 'action.disabled' } }}
                >
                    <ArrowUpwardRoundedIcon sx={{ fontSize: 16 }} />
                </ButtonBase>
            </Stack>
        </Box>
    );
};

type LivePane = { status: Pane['status']; lines: readonly PaneLine[]; pending: readonly PaneLine[] };

/**
 * **A desk of agents** (after AgentVera): every agent in a pane of its own,
 * side by side — its state, branch and tokens, its terminal, a permission
 * it waits on, its own composer. Writing to one sets it working and its
 * reply comes line by line; a filter by state, two or three columns, and a
 * bar of what is working and what the accounts have used.
 */
export const DeskScreen = ({ screen }: { screen: ScreenOf<'desk'> }) => {
    const { t } = useTranslation();
    const app = useChatApp();
    const format = useChatFormat();
    const { show } = useSnackbar();
    const reduced = usePrefersReducedMotion();
    const [panes, setPanes] = useState<Readonly<Record<string, LivePane>>>(() => Object.fromEntries(screen.panes.map((pane) => [pane.id, { status: pane.status, lines: pane.lines, pending: [] }])));
    const [filter, setFilter] = useState<'all' | Pane['status']>('all');
    const [columns, setColumns] = useState<'2' | '3'>('3');
    const working = Object.values(panes).filter((pane) => pane.status === 'working').length;
    const waiting = Object.values(panes).filter((pane) => pane.status === 'waiting').length;
    const pendingCount = Object.values(panes).reduce((sum, pane) => sum + pane.pending.length, 0);

    // Each working pane's next line, a beat apart; the last one leaves it done.
    useEffect(() => {
        if (pendingCount === 0) return;
        const timer = setTimeout(
            () =>
                setPanes((current) =>
                    Object.fromEntries(
                        Object.entries(current).map(([id, pane]) => {
                            if (pane.pending.length === 0) return [id, pane];
                            const [next, ...rest] = pane.pending;
                            return [id, { status: rest.length === 0 ? 'done' : 'working', lines: [...pane.lines, next], pending: rest }];
                        }),
                    ),
                ),
            reduced ? 0 : 650,
        );
        return () => clearTimeout(timer);
    }, [panes, pendingCount, reduced]);

    const write = (pane: Pane, text: string) =>
        setPanes((current) => ({
            ...current,
            [pane.id]: reduced
                ? { status: 'done', lines: [...current[pane.id].lines, { kind: 'user', text: { en: text, he: text } }, ...pane.reply], pending: [] }
                : { status: 'working', lines: [...current[pane.id].lines, { kind: 'user', text: { en: text, he: text } }], pending: pane.reply },
        }));
    const answer = (pane: Pane, choice: 'once' | 'always' | 'reject') => {
        setPanes((current) => ({
            ...current,
            [pane.id]: {
                ...current[pane.id],
                status: choice === 'reject' ? 'idle' : 'working',
                pending: choice === 'reject' ? [] : pane.reply,
                lines: [...current[pane.id].lines, { kind: choice === 'reject' ? 'text' : 'ok', text: { en: t(choice === 'reject' ? 'templates.aiChat.desk.rejectedLine' : 'templates.aiChat.desk.allowedLine') } }],
            },
        }));
        show({ message: t(`templates.aiChat.desk.${choice}Snack`, { name: format.text(pane.name) }) });
    };
    const shown = screen.panes.filter((pane) => filter === 'all' || panes[pane.id]?.status === filter);
    return (
        <Box data-testid="desk-screen" sx={{ flexGrow: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
            <Stack direction="row" sx={{ alignItems: 'center', gap: 1.5, px: 2, py: 1, borderBlockEnd: '1px solid', borderColor: 'divider', flexWrap: 'wrap' }}>
                <AppHeading app={app} component="h1" id={CHAT_HEADING_ID} tabIndex={-1} sx={{ outline: 'none', m: 0, fontSize: '1.0625rem' }}>
                    {format.text(screen.title)}
                </AppHeading>
                <Box dir="ltr" sx={{ fontFamily: 'monospace', fontSize: '0.75rem', px: 1, py: 0.25, borderRadius: 1, border: '1px solid', borderColor: 'divider' }}>
                    {screen.project}
                </Box>
                <Box dir="ltr" sx={{ fontFamily: 'monospace', fontSize: '0.75rem', px: 1, py: 0.25, borderRadius: 1, bgcolor: 'action.hover' }}>
                    {screen.branch}
                </Box>
                <Box sx={{ flexGrow: 1 }} />
                <SegmentedToggle
                    ariaLabel={t('templates.aiChat.desk.show')}
                    value={filter}
                    onChange={setFilter}
                    options={[
                        { value: 'all', label: t('templates.aiChat.all') },
                        { value: 'working', label: t('templates.aiChat.desk.working') },
                        { value: 'waiting', label: t('templates.aiChat.desk.waiting') },
                        { value: 'done', label: t('templates.aiChat.desk.done') },
                    ]}
                    testId="desk-filter"
                />
                <Box sx={{ display: { xs: 'none', lg: 'block' } }}>
                    <SegmentedToggle
                        ariaLabel={t('templates.aiChat.desk.columns')}
                        value={columns}
                        onChange={setColumns}
                        options={[
                            { value: '2', label: t('templates.aiChat.desk.twoColumns') },
                            { value: '3', label: t('templates.aiChat.desk.threeColumns') },
                        ]}
                        testId="desk-columns"
                    />
                </Box>
            </Stack>
            <Box sx={{ flexGrow: 1, minHeight: 0, overflowY: 'auto', p: 1.5 }}>
                {shown.length === 0 ? (
                    <Typography sx={{ p: 3, textAlign: 'center', color: 'text.secondary' }} data-testid="desk-empty">
                        {t('templates.aiChat.desk.none')}
                    </Typography>
                ) : (
                    <Box sx={{ display: 'grid', gap: 1.5, gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'repeat(2, minmax(0, 1fr))', lg: `repeat(${columns}, minmax(0, 1fr))` } }}>
                        {shown.map((pane) => (
                            <PaneCard key={pane.id} pane={pane} live={panes[pane.id]} onSend={(text) => write(pane, text)} onPermission={(choice) => answer(pane, choice)} />
                        ))}
                    </Box>
                )}
            </Box>
            <Stack direction="row" sx={{ alignItems: 'center', gap: 2, px: 2, py: 0.75, borderBlockStart: '1px solid', borderColor: 'divider', fontSize: '0.75rem', color: 'text.secondary', flexWrap: 'wrap' }}>
                <Box role="status" data-testid="desk-summary">
                    {t('templates.aiChat.desk.summary', { working: format.whole(working), waiting: format.whole(waiting) })}
                </Box>
                <Box sx={{ flexGrow: 1 }} />
                {screen.usage.map((meter) => (
                    <Box key={meter.id} sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                        <span id={`usage-${meter.id}`}>{format.text(meter.label)}</span>
                        <LinearProgress variant="determinate" value={meter.value} aria-labelledby={`usage-${meter.id}`} sx={{ width: 60, borderRadius: 1 }} color={meter.value > 90 ? 'warning' : 'primary'} />
                        <span dir="ltr">{format.whole(meter.value)}%</span>
                    </Box>
                ))}
            </Stack>
        </Box>
    );
};
