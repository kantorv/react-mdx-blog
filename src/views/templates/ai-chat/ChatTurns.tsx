import { useEffect, useEffectEvent, useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import ButtonBase from '@mui/material/ButtonBase';
import CircularProgress from '@mui/material/CircularProgress';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import AttachFileRoundedIcon from '@mui/icons-material/AttachFileRounded';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import ChevronLeftRoundedIcon from '@mui/icons-material/ChevronLeftRounded';
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded';
import ContentCopyRoundedIcon from '@mui/icons-material/ContentCopyRounded';
import EditRoundedIcon from '@mui/icons-material/EditRounded';
import OpenInFullRoundedIcon from '@mui/icons-material/OpenInFullRounded';
import PsychologyRoundedIcon from '@mui/icons-material/PsychologyRounded';
import ReplayRoundedIcon from '@mui/icons-material/ReplayRounded';
import ThumbDownOffAltRoundedIcon from '@mui/icons-material/ThumbDownOffAltRounded';
import ThumbUpOffAltRoundedIcon from '@mui/icons-material/ThumbUpOffAltRounded';
import TuneRoundedIcon from '@mui/icons-material/TuneRounded';
import { useTranslation } from 'react-i18next';
import { visuallyHidden } from '../../../design-system/components/a11y';
import { useSnackbar } from '../../../design-system/components/feedback';
import { TextInputField } from '../../../design-system/components/forms';
import { IconAction } from '../../../design-system/components/toolbars';
import { MarkdownText } from '../../../design-system/patterns/content';
import { seriesColor, usePrefersReducedMotion } from '../../../design-system/theme';
import { ChatIcon } from './ChatIcon';
import { ChatMark, Fold, ReaderAvatar } from './ChatParts';
import { bubbleRadiusOf, headingFont, radiusOf, tint, useChatApp, useChatFormat } from './chatSite';
import { doneFrame, streamAt, type StreamFrame } from './chatStream';
import { draftText, isArriving, type LiveTurn } from './chatStore';
import type { Answer, Artifact } from './chatTypes';

type AssistantTurnData = Extract<LiveTurn, { role: 'assistant' }>;
type UserTurnData = Extract<LiveTurn, { role: 'user' }>;

/**
 * **What of an answer shows now** — the clock ticks while it arrives
 * (`chatStream.ts`); stopped, it is frozen where it was; under reduced
 * motion it is all there at once. When the timeline ends, the store hears
 * the answer has arrived.
 */
const useStreamFrame = (turn: AssistantTurnData, words: string, onArrived: () => void): StreamFrame => {
    const reduced = usePrefersReducedMotion();
    const arriving = isArriving(turn) && !reduced;
    const [now, setNow] = useState(() => Date.now());
    useEffect(() => {
        if (!arriving) return;
        const timer = setInterval(() => setNow(Date.now()), 50);
        return () => clearInterval(timer);
    }, [arriving]);
    const frame =
        turn.startedAt === undefined || reduced
            ? doneFrame(turn.answer, words)
            : turn.stoppedAfter !== undefined
              ? streamAt(turn.answer, words, turn.stoppedAfter)
              : streamAt(turn.answer, words, Math.max(0, now - turn.startedAt));
    const arrived = frame.phase === 'done' && isArriving(turn);
    const tellArrived = useEffectEvent(onArrived);
    useEffect(() => {
        if (arrived) tellArrived();
    }, [arrived]);
    return frame;
};

const copyText = async (text: string): Promise<boolean> => {
    try {
        await navigator.clipboard.writeText(text);
        return true;
    } catch {
        return false;
    }
};

/** **The reader's turn** — its words as written, files sent with it, and Copy and Edit. */
export const UserTurn = ({ turn, onEdit, editable }: { turn: UserTurnData; onEdit: (text: string) => void; editable: boolean }) => {
    const { t } = useTranslation();
    const app = useChatApp();
    const format = useChatFormat();
    const { show } = useSnackbar();
    const { look } = app;
    const words = format.text(turn.text);
    const [editing, setEditing] = useState<string | null>(null);
    const question = look.turns === 'question';
    const files =
        turn.files !== undefined && turn.files.length > 0 ? (
            <Stack component="ul" aria-label={t('templates.aiChat.files')} direction="row" sx={{ listStyle: 'none', m: 0, p: 0, gap: 0.75, flexWrap: 'wrap', justifyContent: look.turns === 'rows' || question ? 'flex-start' : 'flex-end' }}>
                {turn.files.map((file) => (
                    <Box component="li" key={file.name} sx={{ display: 'flex', alignItems: 'center', gap: 0.75, px: 1.25, py: 0.5, borderRadius: radiusOf(look), border: '1px solid', borderColor: 'divider', bgcolor: 'background.paper', fontSize: '0.8125rem' }}>
                        <AttachFileRoundedIcon fontSize="inherit" />
                        <bdi>{file.name}</bdi>
                        <Box component="span" sx={{ color: 'text.secondary' }} dir="ltr">
                            {file.size}
                        </Box>
                    </Box>
                ))}
            </Stack>
        ) : null;
    const actions = (
        <Stack direction="row" sx={{ gap: 0.25, justifyContent: look.turns === 'rows' || question ? 'flex-start' : 'flex-end', color: 'text.secondary' }}>
            <IconAction
                label={t('templates.aiChat.copyMessage')}
                onClick={async () => show({ message: t((await copyText(words)) ? 'templates.aiChat.copied' : 'templates.aiChat.copyFailed') })}
                testId={`turn-${turn.id}-copy`}
            >
                <ContentCopyRoundedIcon fontSize="small" />
            </IconAction>
            {editable && (
                <IconAction label={t('templates.aiChat.editMessage')} onClick={() => setEditing(words)} testId={`turn-${turn.id}-edit`}>
                    <EditRoundedIcon fontSize="small" />
                </IconAction>
            )}
        </Stack>
    );
    if (editing !== null) {
        return (
            <Box component="section" aria-labelledby={`turn-${turn.id}-heading`} data-testid={`turn-${turn.id}`} sx={{ display: 'grid', gap: 1 }}>
                <Typography id={`turn-${turn.id}-heading`} component="h2" sx={visuallyHidden}>
                    {t('templates.aiChat.youSaid')}
                </Typography>
                <TextInputField label={t('templates.aiChat.editLabel')} value={editing} onChange={setEditing} multiline dir="auto" testId={`turn-${turn.id}-field`} />
                <Stack direction="row" spacing={1} sx={{ justifyContent: 'flex-end' }}>
                    <Button onClick={() => setEditing(null)}>{t('templates.aiChat.cancel')}</Button>
                    <Button
                        variant="contained"
                        disabled={editing.trim() === ''}
                        onClick={() => {
                            onEdit(editing.trim());
                            setEditing(null);
                        }}
                    >
                        {t('templates.aiChat.sendEdit')}
                    </Button>
                </Stack>
            </Box>
        );
    }
    if (question) {
        // The answer engines: the question is the heading its answer sits under.
        return (
            <Box component="section" aria-labelledby={`turn-${turn.id}-heading`} data-testid={`turn-${turn.id}`} sx={{ display: 'grid', gap: 1, pt: 2, borderBlockStart: '1px solid', borderColor: 'divider', '&:first-of-type': { borderBlockStart: 'none', pt: 0 } }}>
                <Typography
                    id={`turn-${turn.id}-heading`}
                    component="h2"
                    dir="auto"
                    sx={{ fontFamily: headingFont(look), fontSize: { xs: '1.375rem', md: '1.75rem' }, fontWeight: look.type === 'serif' ? 500 : 600, lineHeight: 1.25, whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}
                >
                    {words}
                </Typography>
                {files}
                {actions}
            </Box>
        );
    }
    const bubble = (
        <Box
            dir="auto"
            sx={[
                { whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', lineHeight: 1.6, fontSize: look.density === 'compact' ? '0.875rem' : '0.9375rem' },
                look.turns === 'rows'
                    ? {}
                    : look.turns === 'bubbles'
                      ? { px: 2, py: 1.25, borderRadius: bubbleRadiusOf(look), borderEndEndRadius: look.corners === 'sharp' ? 0 : 6, bgcolor: 'primary.main', color: 'primary.contrastText' }
                      : { px: 2, py: 1.25, borderRadius: bubbleRadiusOf(look), bgcolor: 'action.hover' },
            ]}
        >
            {words}
        </Box>
    );
    return (
        <Box component="section" aria-labelledby={`turn-${turn.id}-heading`} data-testid={`turn-${turn.id}`} sx={{ display: 'flex', gap: 1.5, flexDirection: look.turns === 'rows' ? 'row' : 'column', alignItems: look.turns === 'rows' ? 'flex-start' : 'flex-end' }}>
            <Typography id={`turn-${turn.id}-heading`} component="h2" sx={visuallyHidden}>
                {t('templates.aiChat.youSaid')}
            </Typography>
            {look.turns === 'rows' && <ReaderAvatar name={app.user.name} />}
            <Box sx={{ display: 'grid', gap: 0.75, maxWidth: look.turns === 'rows' ? '100%' : '85%', minWidth: 0, flexGrow: look.turns === 'rows' ? 1 : 0 }}>
                {look.turns === 'rows' && (
                    <Typography aria-hidden sx={{ fontWeight: 700, fontSize: '0.875rem' }}>
                        {t('templates.aiChat.you')}
                    </Typography>
                )}
                {files}
                {bubble}
                {actions}
            </Box>
        </Box>
    );
};

/** **The answer's reasoning**, folded: "Thought for 12 s", its lines under it. */
const Thought = ({ answer, frame, testId }: { answer: Answer; frame: StreamFrame; testId: string }) => {
    const { t } = useTranslation();
    const format = useChatFormat();
    const thought = answer.thought;
    if (thought === undefined || frame.phase === 'waiting') return null;
    if (frame.phase === 'thinking') {
        return (
            <Stack direction="row" spacing={1} sx={{ alignItems: 'center', color: 'text.secondary', fontSize: '0.875rem' }} data-testid={`${testId}-thinking`}>
                <PsychologyRoundedIcon fontSize="small" />
                <span>{t('templates.aiChat.thinking')}</span>
            </Stack>
        );
    }
    return (
        <Fold label={t('templates.aiChat.thoughtFor', { seconds: format.whole(thought.seconds) })} icon={<PsychologyRoundedIcon fontSize="small" />} testId={`${testId}-thought`}>
            <Box component="ul" sx={{ m: 0, paddingInlineStart: 2.5, borderInlineStart: '2px solid', borderColor: 'divider', listStyle: 'none', display: 'grid', gap: 0.75, color: 'text.secondary', fontSize: '0.875rem' }}>
                {thought.lines.map((line, index) => (
                    <li key={index} dir="auto">
                        {format.text(line)}
                    </li>
                ))}
            </Box>
        </Fold>
    );
};

/** **The steps the answer took**: each ticked when done, the running one turning; open, each with what it did and found. */
const Steps = ({ answer, frame, testId }: { answer: Answer; frame: StreamFrame; testId: string }) => {
    const { t } = useTranslation();
    const format = useChatFormat();
    const app = useChatApp();
    const steps = answer.steps ?? [];
    if (steps.length === 0 || frame.phase === 'waiting' || frame.phase === 'thinking') return null;
    const working = frame.phase === 'steps';
    const list = (all: boolean) => (
        <Box component="ol" sx={{ m: 0, p: 0, listStyle: 'none', display: 'grid', gap: 1 }}>
            {steps.slice(0, all ? steps.length : frame.stepsDone + 1).map((step, index) => {
                                const done = index < frame.stepsDone;
                return (
                    <Box component="li" key={step.id} sx={{ display: 'grid', gridTemplateColumns: 'auto minmax(0, 1fr)', columnGap: 1.25, alignItems: 'start' }}>
                        <Box
                            sx={(theme) => ({
                                width: 26,
                                height: 26,
                                display: 'grid',
                                placeItems: 'center',
                                borderRadius: radiusOf(app.look),
                                bgcolor: tint(seriesColor(theme, app.look.slot), 0.14),
                                color: 'text.secondary',
                            })}
                        >
                            {done ? <ChatIcon name={step.icon} sx={{ fontSize: 16 }} /> : <CircularProgress size={14} aria-hidden />}
                        </Box>
                        <Box sx={{ minWidth: 0, fontSize: '0.875rem' }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, fontWeight: 600 }}>
                                {format.text(step.label)}
                                {done && <CheckRoundedIcon sx={{ fontSize: 16, color: 'success.main' }} titleAccess={t('templates.aiChat.stepDone')} />}
                            </Box>
                            {step.detail !== undefined && (
                                <Box dir="ltr" sx={{ fontFamily: 'monospace', fontSize: '0.75rem', color: 'text.secondary', overflowWrap: 'anywhere', textAlign: 'start' }}>
                                    {step.detail}
                                </Box>
                            )}
                            {all && step.result !== undefined && (
                                <Box dir="auto" sx={{ color: 'text.secondary', mt: 0.25 }}>
                                    {format.text(step.result)}
                                </Box>
                            )}
                        </Box>
                    </Box>
                );
            })}
        </Box>
    );
    if (working) {
        return (
            <Box data-testid={`${testId}-working`} sx={{ display: 'grid', gap: 1 }}>
                <Typography sx={{ fontSize: '0.875rem', color: 'text.secondary' }}>{t('templates.aiChat.working')}</Typography>
                {list(false)}
            </Box>
        );
    }
    return (
        <Fold label={t('templates.aiChat.stepsTaken', { count: steps.length, n: format.whole(steps.length) })} icon={<TuneRoundedIcon fontSize="small" />} testId={`${testId}-steps`}>
            {list(true)}
        </Fold>
    );
};

/** **The sources the answer read**: numbered cards, as the answer cites them (`[1]`). */
const Sources = ({ answer, testId }: { answer: Answer; testId: string }) => {
    const { t } = useTranslation();
    const format = useChatFormat();
    const app = useChatApp();
    const { show } = useSnackbar();
    const sources = answer.sources ?? [];
    if (sources.length === 0) return null;
    return (
        <Box data-testid={`${testId}-sources`}>
            <Typography sx={{ fontSize: '0.8125rem', fontWeight: 600, color: 'text.secondary', mb: 0.75 }} id={`${testId}-sources-label`}>
                {t('templates.aiChat.sources')}
            </Typography>
            <Box component="ol" aria-labelledby={`${testId}-sources-label`} sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gap: 1, gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'repeat(auto-fill, minmax(180px, 1fr))' } }}>
                {sources.map((source, index) => (
                    <li key={source.id}>
                        <ButtonBase
                            onClick={() => show({ message: t('templates.aiChat.sourceSnack', { site: source.site }) })}
                            sx={{ width: '100%', height: '100%', display: 'grid', justifyItems: 'start', alignContent: 'start', gap: 0.5, p: 1.25, textAlign: 'start', borderRadius: radiusOf(app.look), border: '1px solid', borderColor: 'divider', bgcolor: 'background.paper', '&:hover': { borderColor: 'text.secondary' } }}
                        >
                            <Box sx={{ display: 'flex', gap: 0.75, alignItems: 'center', fontSize: '0.75rem', color: 'text.secondary' }}>
                                <Box component="span" sx={{ fontWeight: 700 }}>
                                    {format.whole(index + 1)}
                                </Box>
                                <span dir="ltr">{source.site}</span>
                            </Box>
                            <Box dir="auto" sx={{ fontSize: '0.8125rem', fontWeight: 600, lineHeight: 1.35 }}>
                                {format.text(source.title)}
                            </Box>
                        </ButtonBase>
                    </li>
                ))}
            </Box>
        </Box>
    );
};

/** **The piece of work an answer made**, as a card that opens it beside the chat. */
const ArtifactCard = ({ artifact, onOpen, open }: { artifact: Artifact; onOpen: () => void; open: boolean }) => {
    const { t } = useTranslation();
    const format = useChatFormat();
    const app = useChatApp();
    return (
        <ButtonBase
            onClick={onOpen}
            aria-pressed={open}
            data-testid={`artifact-card-${artifact.id}`}
            sx={(theme) => ({
                justifyContent: 'flex-start',
                gap: 1.5,
                p: 1.5,
                width: '100%',
                maxWidth: 420,
                textAlign: 'start',
                borderRadius: radiusOf(app.look),
                border: '1px solid',
                borderColor: open ? seriesColor(theme, app.look.slot) : 'divider',
                bgcolor: 'background.paper',
                '&:hover': { borderColor: 'text.secondary' },
            })}
        >
            <Box sx={{ width: 40, height: 40, display: 'grid', placeItems: 'center', borderRadius: radiusOf(app.look), bgcolor: 'action.hover' }}>
                <ChatIcon name={artifact.kind === 'code' ? 'code' : 'doc'} fontSize="small" />
            </Box>
            <Box sx={{ minWidth: 0, flexGrow: 1 }}>
                <Box dir="auto" sx={{ fontWeight: 600, fontSize: '0.9375rem' }}>
                    {format.text(artifact.title)}
                </Box>
                <Box dir="ltr" sx={{ fontSize: '0.75rem', color: 'text.secondary', textAlign: 'start' }}>
                    {artifact.file}
                </Box>
            </Box>
            <Box component="span" sx={{ display: 'flex', alignItems: 'center', gap: 0.5, fontSize: '0.8125rem', color: 'text.secondary' }}>
                <OpenInFullRoundedIcon sx={{ fontSize: 16 }} />
                {t('templates.aiChat.openArtifact')}
            </Box>
        </ButtonBase>
    );
};

/**
 * **An answer's turn** — its heading for a screen reader ("Vera said"), the
 * assistant's mark where the look shows one, then what has arrived: the
 * reasoning, the steps, the words (Markdown), the sources, the piece of work,
 * the follow-ups; under it Copy, Regenerate, the two votes and the drafts.
 */
export const AssistantTurn = ({
    turn,
    onArrived,
    onRegenerate,
    onDraft,
    onVote,
    onFollowUp,
    onOpenArtifact,
    artifactOpen,
    last,
}: {
    turn: AssistantTurnData;
    onArrived: () => void;
    onRegenerate: () => void;
    onDraft: (draft: number) => void;
    onVote: (vote: 'up' | 'down') => void;
    onFollowUp: (prompt: string) => void;
    onOpenArtifact: (artifact: Artifact) => void;
    artifactOpen: string | null;
    last: boolean;
}) => {
    const { t } = useTranslation();
    const app = useChatApp();
    const format = useChatFormat();
    const { show } = useSnackbar();
    const { look } = app;
    const words = format.text(draftText(turn.answer, turn.draft));
    const frame = useStreamFrame(turn, words, onArrived);
    const arrived = frame.phase === 'done';
    const stopped = turn.stoppedAfter !== undefined;
    const drafts = 1 + (turn.answer.drafts?.length ?? 0);
    const testId = `turn-${turn.id}`;
    const model = app.models.find((entry) => entry.id === turn.model);
    const shown = frame.chars >= words.length ? words : words.slice(0, frame.chars);
    const body = (
        <Box sx={{ display: 'grid', gap: 1.5, minWidth: 0, flexGrow: 1 }}>
            {look.turns === 'rows' && (
                <Typography aria-hidden sx={{ fontWeight: 700, fontSize: '0.875rem', display: 'flex', gap: 1, alignItems: 'baseline' }}>
                    {app.assistant}
                    {model !== undefined && (
                        <Box component="span" dir="ltr" sx={{ fontWeight: 400, color: 'text.secondary', fontSize: '0.75rem' }}>
                            {model.name}
                        </Box>
                    )}
                </Typography>
            )}
            <Thought answer={turn.answer} frame={frame} testId={testId} />
            <Steps answer={turn.answer} frame={frame} testId={testId} />
            {frame.phase === 'waiting' && (
                <Box data-testid={`${testId}-waiting`} sx={{ display: 'flex', gap: 0.5, py: 1 }} aria-hidden>
                    {[0, 1, 2].map((dot) => (
                        <Box key={dot} sx={{ width: 7, height: 7, borderRadius: '50%', bgcolor: 'text.disabled' }} />
                    ))}
                </Box>
            )}
            {look.turns === 'question' && arrived && <Sources answer={turn.answer} testId={testId} />}
            {shown !== '' && (
                <Box
                    data-testid={`${testId}-words`}
                    sx={[
                        { minWidth: 0, '& > :last-child': { mb: 0 } },
                        look.turns === 'bubbles' ? { px: 2, py: 1.25, borderRadius: bubbleRadiusOf(look), borderEndStartRadius: look.corners === 'sharp' ? 0 : 6, bgcolor: 'background.sunken', justifySelf: 'start', maxWidth: '100%' } : {},
                        look.type === 'serif' && look.turns !== 'bubbles' ? { '& p, & li': { fontFamily: headingFont(look), fontSize: '1.0625rem' } } : {},
                    ]}
                >
                    <MarkdownText
                        markdown={shown}
                        dense={look.density === 'compact'}
                        headingOffset={2}
                        codeLabel={t('templates.aiChat.code')}
                        tableLabel={t('templates.aiChat.table')}
                        testId={`${testId}-markdown`}
                    />
                </Box>
            )}
            {stopped && (
                <Typography sx={{ fontSize: '0.8125rem', color: 'text.secondary', fontStyle: 'italic' }} data-testid={`${testId}-stopped`}>
                    {t('templates.aiChat.stopped')}
                </Typography>
            )}
            {look.turns !== 'question' && arrived && <Sources answer={turn.answer} testId={testId} />}
            {arrived && turn.answer.artifact !== undefined && (
                <ArtifactCard artifact={turn.answer.artifact} open={artifactOpen === turn.answer.artifact.id} onOpen={() => turn.answer.artifact !== undefined && onOpenArtifact(turn.answer.artifact)} />
            )}
            {(arrived || stopped) && (
                <Stack direction="row" sx={{ alignItems: 'center', gap: 0.25, color: 'text.secondary', flexWrap: 'wrap' }} data-testid={`${testId}-actions`}>
                    <IconAction
                        label={t('templates.aiChat.copyAnswer')}
                        onClick={async () => show({ message: t((await copyText(shown)) ? 'templates.aiChat.copied' : 'templates.aiChat.copyFailed') })}
                        testId={`${testId}-copy`}
                    >
                        <ContentCopyRoundedIcon fontSize="small" />
                    </IconAction>
                    <IconAction label={t('templates.aiChat.goodAnswer')} pressed={turn.vote === 'up'} onClick={() => onVote('up')} testId={`${testId}-up`}>
                        <ThumbUpOffAltRoundedIcon fontSize="small" />
                    </IconAction>
                    <IconAction label={t('templates.aiChat.badAnswer')} pressed={turn.vote === 'down'} onClick={() => onVote('down')} testId={`${testId}-down`}>
                        <ThumbDownOffAltRoundedIcon fontSize="small" />
                    </IconAction>
                    <IconAction label={t('templates.aiChat.regenerate')} onClick={onRegenerate} testId={`${testId}-regenerate`}>
                        <ReplayRoundedIcon fontSize="small" />
                    </IconAction>
                    {drafts > 1 && (
                        <Stack direction="row" sx={{ alignItems: 'center' }} role="group" aria-label={t('templates.aiChat.drafts')}>
                            <IconAction label={t('templates.aiChat.previousDraft')} disabled={turn.draft === 0} onClick={() => onDraft(turn.draft - 1)} testId={`${testId}-previous`}>
                                <ChevronLeftRoundedIcon fontSize="small" sx={{ '[dir=rtl] &': { transform: 'scaleX(-1)' } }} />
                            </IconAction>
                            <Typography component="span" sx={{ fontSize: '0.8125rem', minWidth: 32, textAlign: 'center' }} data-testid={`${testId}-draft`}>
                                {t('templates.aiChat.draftOf', { n: format.whole(turn.draft + 1), count: format.whole(drafts) })}
                            </Typography>
                            <IconAction label={t('templates.aiChat.nextDraft')} disabled={turn.draft === drafts - 1} onClick={() => onDraft(turn.draft + 1)} testId={`${testId}-next`}>
                                <ChevronRightRoundedIcon fontSize="small" sx={{ '[dir=rtl] &': { transform: 'scaleX(-1)' } }} />
                            </IconAction>
                        </Stack>
                    )}
                    {look.turns !== 'rows' && model !== undefined && (
                        <Typography component="span" dir="ltr" sx={{ fontSize: '0.75rem', color: 'text.secondary', marginInlineStart: 1 }}>
                            {model.name}
                        </Typography>
                    )}
                </Stack>
            )}
            {last && arrived && (turn.answer.followUps?.length ?? 0) > 0 && (
                <Box>
                    <Typography id={`${testId}-follow-label`} sx={{ fontSize: '0.8125rem', fontWeight: 600, color: 'text.secondary', mb: 0.75 }}>
                        {t('templates.aiChat.followUps')}
                    </Typography>
                    <Box component="ul" aria-labelledby={`${testId}-follow-label`} sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gap: 0.5 }}>
                        {turn.answer.followUps?.map((followUp, index) => (
                            <li key={index}>
                                <ButtonBase
                                    onClick={() => onFollowUp(format.text(followUp))}
                                    sx={{ width: '100%', justifyContent: 'flex-start', textAlign: 'start', gap: 1, py: 0.75, px: 1, borderRadius: 1, borderBlockEnd: '1px solid', borderColor: 'divider', fontSize: '0.875rem', '&:hover': { bgcolor: 'action.hover' } }}
                                >
                                    <Box component="span" aria-hidden sx={{ color: 'text.secondary' }}>
                                        ↳
                                    </Box>
                                    <span dir="auto">{format.text(followUp)}</span>
                                </ButtonBase>
                            </li>
                        ))}
                    </Box>
                </Box>
            )}
        </Box>
    );
    return (
        <Box
            component="section"
            aria-labelledby={`${testId}-heading`}
            aria-busy={!arrived && !stopped}
            data-testid={testId}
            data-phase={frame.phase}
            sx={{ display: 'flex', gap: 1.5, alignItems: 'flex-start' }}
        >
            <Typography id={`${testId}-heading`} component="h2" sx={visuallyHidden}>
                {t(look.turns === 'question' ? 'templates.aiChat.answer' : 'templates.aiChat.saidBy', { name: app.assistant })}
            </Typography>
            {(look.avatar || look.turns === 'rows' || look.turns === 'bubbles') && <ChatMark app={app} size={28} />}
            {body}
        </Box>
    );
};
