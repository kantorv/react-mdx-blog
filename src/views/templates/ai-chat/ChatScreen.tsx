import { useEffect, useRef, useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import ButtonBase from '@mui/material/ButtonBase';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import type { Theme } from '@mui/material/styles';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import ContentCopyRoundedIcon from '@mui/icons-material/ContentCopyRounded';
import DownloadRoundedIcon from '@mui/icons-material/DownloadRounded';
import IosShareRoundedIcon from '@mui/icons-material/IosShareRounded';
import { Link as RouterLink, useHref, useNavigate, useSearchParams } from 'react-router';
import { useTranslation } from 'react-i18next';
import { visuallyHidden } from '../../../design-system/components/a11y';
import { CodeBlock } from '../../../design-system/components/content';
import { BaseDialog } from '../../../design-system/components/dialogs';
import { useSnackbar } from '../../../design-system/components/feedback';
import { CopyField } from '../../../design-system/components/forms';
import { MissState } from '../../../design-system/components/states';
import { IconAction } from '../../../design-system/components/toolbars';
import { MarkdownText } from '../../../design-system/patterns/content';
import { downloadTextFile } from '../../../lib/download';
import { useShellCompact } from '../../main/shellCompact';
import { ChatComposer, ModelPicker } from './ChatComposer';
import { ChatIcon } from './ChatIcon';
import { AppHeading } from './ChatParts';
import { answerFor, chatActions, isArriving, useChatState, type LiveConversation } from './chatStore';
import { accentOf, backdropOf, CHAT_HEADING_ID, chatPathOf, chatScreenPath, conversationPath, radiusOf, useChatApp, useChatFormat } from './chatSite';
import { AssistantTurn, UserTurn } from './ChatTurns';
import type { Agent, Artifact, Attachment, Suggestion } from './chatTypes';

/** Every custom assistant the app lists, wherever it lists them. */
const agentsOf = (screens: ReturnType<typeof useChatApp>['screens']): readonly Agent[] => screens.flatMap((screen) => (screen.kind === 'explore' ? screen.agents : []));

/**
 * **A new chat** — the greeting (its `h1`), the composer and the starting
 * points, set as the look's `empty` says. Opened from an assistant's card
 * (`?with=<id>`), it greets as that assistant and offers its starters.
 * Sending starts the chat and moves to it, the focus staying in the
 * composer.
 */
const NewChat = () => {
    const { t } = useTranslation();
    const app = useChatApp();
    const format = useChatFormat();
    const actions = chatActions(app);
    const navigate = useNavigate();
    const [search] = useSearchParams();
    const { look } = app;
    const agent = agentsOf(app.screens).find((entry) => entry.id === search.get('with'));
    const starters: readonly Suggestion[] =
        agent === undefined
            ? app.suggestions
            : (agent.starters ?? []).map((starter, index) => ({ id: `${agent.id}-${index}`, label: starter, prompt: starter, answer: answerFor(app, format.text(starter)) }));
    const ask = (text: string, files: readonly Attachment[] = []) => {
        const id = actions.start(text, answerFor(app, text, starters), files);
        void navigate(conversationPath(app.id, id), { state: { focus: 'composer' } });
    };
    const greeting = agent === undefined ? format.text(app.greeting) : format.text(agent.name);
    const subline = agent === undefined ? (app.subline === undefined ? undefined : format.text(app.subline)) : format.text(agent.greeting);
    const heading = (
        <Box sx={{ textAlign: look.empty === 'hello' ? 'start' : 'center', width: '100%' }}>
            {agent !== undefined && (
                <Box sx={{ display: 'flex', justifyContent: 'center', mb: 1.5, color: 'text.secondary' }}>
                    <ChatIcon name={agent.icon} sx={{ fontSize: 40 }} />
                </Box>
            )}
            <AppHeading
                app={app}
                component="h1"
                id={CHAT_HEADING_ID}
                tabIndex={-1}
                sx={[
                    { outline: 'none', fontSize: look.empty === 'hello' ? { xs: '2rem', md: '3rem' } : { xs: '1.625rem', md: '2.125rem' }, lineHeight: 1.15, m: 0 },
                    look.empty === 'hello' ? (theme: Theme) => ({ color: accentOf(look)(theme) }) : {},
                ]}
            >
                {greeting}
            </AppHeading>
            {subline !== undefined && (
                <Typography sx={{ mt: 1, color: 'text.secondary', fontSize: look.empty === 'hello' ? { xs: '1.5rem', md: '2.25rem' } : '1rem', fontWeight: look.empty === 'hello' ? 500 : 400, lineHeight: 1.2 }}>
                    {subline}
                </Typography>
            )}
        </Box>
    );
    const suggestions = starters.length > 0 && (
        <Box
            component="ul"
            aria-label={t('templates.aiChat.suggestions')}
            data-testid="suggestions"
            sx={{
                listStyle: 'none',
                m: 0,
                p: 0,
                width: '100%',
                display: 'grid',
                gap: 1,
                gridTemplateColumns: look.empty === 'center' ? { xs: 'minmax(0, 1fr)', sm: 'repeat(2, minmax(0, 1fr))' } : { xs: 'minmax(0, 1fr)', sm: 'repeat(2, minmax(0, 1fr))', lg: 'repeat(4, minmax(0, 1fr))' },
            }}
        >
            {starters.map((suggestion) => {
                                return (
                    <li key={suggestion.id}>
                        <ButtonBase
                            onClick={() => ask(format.text(suggestion.prompt))}
                            data-testid={`suggestion-${suggestion.id}`}
                            sx={{
                                width: '100%',
                                height: '100%',
                                justifyContent: 'flex-start',
                                alignItems: look.empty === 'center' ? 'center' : 'flex-start',
                                flexDirection: look.empty === 'center' ? 'row' : 'column',
                                gap: 1,
                                p: look.empty === 'center' ? 1.25 : 1.75,
                                textAlign: 'start',
                                borderRadius: radiusOf(look),
                                border: '1px solid',
                                borderColor: 'divider',
                                bgcolor: 'background.paper',
                                fontSize: '0.875rem',
                                color: 'text.secondary',
                                '&:hover': { color: 'text.primary', borderColor: 'text.secondary' },
                            }}
                        >
                            <ChatIcon name={suggestion.icon ?? 'sparkle'} fontSize="small" />
                            <span dir="auto">{format.text(suggestion.label)}</span>
                        </ButtonBase>
                    </li>
                );
            })}
        </Box>
    );
    const composer = <ChatComposer onSend={ask} onStop={() => undefined} arriving={false} showModel testId="composer" />;
    return (
        <Box sx={{ flexGrow: 1, minHeight: 0, overflowY: 'auto', position: 'relative', isolation: 'isolate' }}>
            <Box aria-hidden sx={[{ position: 'absolute', inset: 0, zIndex: -1, pointerEvents: 'none' }, backdropOf(look)]} />
            {look.composer !== 'box' && (
                <Box sx={{ position: 'absolute', insetBlockStart: 8, insetInlineStart: 12 }}>
                    <ModelPicker testId="model" />
                </Box>
            )}
            {look.empty === 'center' ? (
                <Stack sx={{ minHeight: '100%', maxWidth: 760, mx: 'auto', px: 2, py: 6, justifyContent: 'center', alignItems: 'center', gap: 3 }}>
                    {heading}
                    {composer}
                    {suggestions}
                </Stack>
            ) : (
                <Stack sx={{ minHeight: '100%', maxWidth: 880, mx: 'auto', px: 2, pt: { xs: 6, md: 10 }, pb: 2, gap: 3 }}>
                    {heading}
                    <Box sx={{ flexGrow: 1 }} />
                    {suggestions}
                    {composer}
                </Stack>
            )}
        </Box>
    );
};

/** **A piece of work beside the chat** — its name, its file, Copy, Download and Close; code as code, a document as text. */
const ArtifactPanel = ({ artifact, onClose }: { artifact: Artifact; onClose: () => void }) => {
    const { t } = useTranslation();
    const format = useChatFormat();
    const app = useChatApp();
    const { show } = useSnackbar();
    const body = artifact.kind === 'code' ? artifact.body : format.text(artifact.body);
    return (
        <Box component="section" aria-labelledby="artifact-heading" data-testid="artifact-panel" sx={{ display: 'flex', flexDirection: 'column', minHeight: 0, minWidth: 0, height: '100%', bgcolor: 'background.paper' }}>
            <Stack direction="row" sx={{ alignItems: 'center', gap: 1, px: 2, py: 1, borderBlockEnd: '1px solid', borderColor: 'divider' }}>
                <Box sx={{ minWidth: 0, flexGrow: 1 }}>
                    <AppHeading app={app} component="h2" id="artifact-heading" dir="auto" sx={{ fontSize: '1rem', m: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {format.text(artifact.title)}
                    </AppHeading>
                    <Box dir="ltr" sx={{ fontSize: '0.75rem', color: 'text.secondary', textAlign: 'start' }}>
                        {artifact.file}
                    </Box>
                </Box>
                <IconAction
                    label={t('templates.aiChat.copyArtifact')}
                    onClick={async () => {
                        try {
                            await navigator.clipboard.writeText(body);
                            show({ message: t('templates.aiChat.copied') });
                        } catch {
                            show({ message: t('templates.aiChat.copyFailed') });
                        }
                    }}
                    testId="artifact-copy"
                >
                    <ContentCopyRoundedIcon fontSize="small" />
                </IconAction>
                <IconAction label={t('templates.aiChat.download')} onClick={() => downloadTextFile(artifact.file, body)} testId="artifact-download">
                    <DownloadRoundedIcon fontSize="small" />
                </IconAction>
                <IconAction label={t('templates.aiChat.closeArtifact')} onClick={onClose} testId="artifact-close">
                    <CloseRoundedIcon fontSize="small" />
                </IconAction>
            </Stack>
            <Box sx={{ flexGrow: 1, minHeight: 0, overflowY: 'auto', p: 2 }}>
                {artifact.kind === 'code' ? (
                    <CodeBlock language={artifact.language} label={t('templates.aiChat.code')} testId="artifact-code">
                        {artifact.body}
                    </CodeBlock>
                ) : (
                    <Box sx={{ maxWidth: 720, mx: 'auto', fontFamily: app.look.type === 'serif' ? 'Georgia, serif' : undefined }}>
                        <MarkdownText markdown={body} headingOffset={2} tableLabel={t('templates.aiChat.table')} codeLabel={t('templates.aiChat.code')} testId="artifact-document" />
                    </Box>
                )}
            </Box>
        </Box>
    );
};

/** **Sharing a chat**: its public page's address to copy, and a way to open it. */
const ShareDialog = ({ open, onClose, conversation }: { open: boolean; onClose: () => void; conversation: LiveConversation }) => {
    const { t } = useTranslation();
    const app = useChatApp();
    const format = useChatFormat();
    const shared = app.screens.find((screen) => screen.kind === 'shared');
    const href = useHref(shared === undefined ? chatScreenPath(app.id) : chatScreenPath(app.id, shared.id));
    const address = `${window.location.origin}${href}`;
    return (
        <BaseDialog
            open={open}
            onClose={onClose}
            title={t('templates.aiChat.shareTitle', { name: format.text(conversation.title) })}
            width="sm"
            testId="share-dialog"
            actions={
                <>
                    <Button onClick={onClose}>{t('templates.aiChat.close')}</Button>
                    {shared !== undefined && (
                        <Button variant="contained" component={RouterLink} to={chatScreenPath(app.id, shared.id)} data-testid="share-open">
                            {t('templates.aiChat.openShared')}
                        </Button>
                    )}
                </>
            }
        >
            <Typography sx={{ mb: 2 }}>{t('templates.aiChat.shareText')}</Typography>
            <CopyField label={t('templates.aiChat.shareLink')} value={address} copyLabel={t('templates.aiChat.copyLink')} copiedLabel={t('templates.aiChat.copied')} failedLabel={t('templates.aiChat.copyFailed')} testId="share-link" />
        </BaseDialog>
    );
};

/**
 * **A conversation** — its name (the `h1`), the model and Share in a bar;
 * the turns, which scroll and follow an answer as it arrives (unless the
 * reader scrolled up); the composer at the foot, its send button Stop
 * while an answer arrives; a piece of work open beside it (over it under
 * the breakpoint). A polite status says when an answer starts and ends,
 * not each word.
 */
const Conversation = ({ conversation }: { conversation: LiveConversation }) => {
    const { t } = useTranslation();
    const app = useChatApp();
    const format = useChatFormat();
    const actions = chatActions(app);
    const { show } = useSnackbar();
    const compact = useShellCompact();
    const { look } = app;
    const [artifact, setArtifact] = useState<Artifact | null>(null);
    const [sharing, setSharing] = useState(false);
    const scroller = useRef<HTMLDivElement>(null);
    const content = useRef<HTMLDivElement>(null);
    const following = useRef(true);
    const last = conversation.turns.at(-1);
    const arriving = last !== undefined && isArriving(last) ? last : undefined;
    const [status, setStatus] = useState('');

    // Says when an answer starts and when it has come — once each, politely.
    const arrivingId = arriving?.id;
    const [announced, setAnnounced] = useState<string | undefined>(undefined);
    if (arrivingId !== announced) {
        setAnnounced(arrivingId);
        setStatus(arrivingId !== undefined ? t('templates.aiChat.answering', { name: app.assistant }) : announced !== undefined ? t('templates.aiChat.answered', { name: app.assistant }) : '');
    }

    // At the foot when it opens; then following the words as they come, unless the reader scrolled up.
    useEffect(() => {
        const box = scroller.current;
        const inner = content.current;
        if (box === null || inner === null) return;
        box.scrollTop = box.scrollHeight;
        const observer = new ResizeObserver(() => {
            if (following.current) box.scrollTop = box.scrollHeight;
        });
        observer.observe(inner);
        return () => observer.disconnect();
    }, [conversation.id]);

    const send = (text: string, files: readonly Attachment[] = []) => {
        following.current = true;
        actions.send(conversation.id, text, answerFor(app, text), files);
    };
    const stop = () => {
        if (arriving === undefined) return;
        actions.stop(conversation.id, arriving.id);
        setStatus(t('templates.aiChat.stoppedStatus'));
    };
    const transcript = (
        <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: 0, minWidth: 0, flexGrow: 1, flexBasis: 0 }}>
            <Box
                ref={scroller}
                onScroll={(event) => {
                    const box = event.currentTarget;
                    following.current = box.scrollHeight - box.scrollTop - box.clientHeight < 80;
                }}
                sx={{ flexGrow: 1, minHeight: 0, overflowY: 'auto' }}
            >
                <Box ref={content} sx={{ maxWidth: look.turns === 'question' ? 720 : 780, mx: 'auto', px: { xs: 2, md: 3 }, py: 3, display: 'grid', gap: look.density === 'compact' ? 2.5 : 3.5 }}>
                    {conversation.turns.map((turn, index) =>
                        turn.role === 'user' ? (
                            <UserTurn key={turn.id} turn={turn} editable={arriving === undefined} onEdit={(text) => actions.edit(conversation.id, turn.id, text, answerFor(app, text))} />
                        ) : (
                            <AssistantTurn
                                key={`${turn.id}-${turn.draft}-${turn.startedAt ?? 0}`}
                                turn={turn}
                                last={index === conversation.turns.length - 1}
                                onArrived={() => actions.finish(conversation.id, turn.id)}
                                onRegenerate={() => {
                                    following.current = true;
                                    actions.regenerate(conversation.id, turn.id);
                                }}
                                onDraft={(draft) => actions.showDraft(conversation.id, turn.id, draft)}
                                onVote={(vote) => {
                                    actions.vote(conversation.id, turn.id, vote);
                                    if (turn.vote !== vote) show({ message: t('templates.aiChat.feedbackSnack', { name: app.name }) });
                                }}
                                onFollowUp={send}
                                onOpenArtifact={(piece) => setArtifact((current) => (current?.id === piece.id ? null : piece))}
                                artifactOpen={artifact?.id ?? null}
                            />
                        ),
                    )}
                </Box>
            </Box>
            <Box sx={{ maxWidth: look.turns === 'question' ? 720 : 780, width: '100%', mx: 'auto', px: { xs: 1.5, md: 3 }, pb: 1.5 }}>
                <ChatComposer onSend={send} onStop={stop} arriving={arriving !== undefined} showModel testId="composer" />
            </Box>
        </Box>
    );

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', flexGrow: 1, minHeight: 0 }}>
            <Stack direction="row" sx={{ alignItems: 'center', gap: 1, px: 2, py: 1, borderBlockEnd: '1px solid', borderColor: 'divider', minHeight: 52 }}>
                <AppHeading
                    app={app}
                    component="h1"
                    id={CHAT_HEADING_ID}
                    tabIndex={-1}
                    dir="auto"
                    sx={{ outline: 'none', m: 0, fontSize: '1rem', flexGrow: 1, minWidth: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', textAlign: 'start' }}
                >
                    {format.text(conversation.title)}
                </AppHeading>
                {look.composer !== 'box' && <ModelPicker testId="model" />}
                <IconAction label={t('templates.aiChat.share')} onClick={() => setSharing(true)} popupOpen={sharing} popupKind="dialog" testId="share">
                    <IosShareRoundedIcon fontSize="small" />
                </IconAction>
            </Stack>
            <Box sx={{ display: 'flex', flexGrow: 1, minHeight: 0 }}>
                {(artifact === null || !compact) && transcript}
                {artifact !== null && (
                    <Box sx={{ flexGrow: 1, flexBasis: 0, minWidth: 0, minHeight: 0, borderInlineStart: compact ? 'none' : '1px solid', borderColor: 'divider' }}>
                        <ArtifactPanel artifact={artifact} onClose={() => setArtifact(null)} />
                    </Box>
                )}
            </Box>
            <Box role="status" sx={visuallyHidden} data-testid="chat-status">
                {status}
            </Box>
            <ShareDialog open={sharing} onClose={() => setSharing(false)} conversation={conversation} />
        </Box>
    );
};

/** **A chat that isn't there**: deleted, archived or never made. */
const ChatMiss = () => {
    const { t } = useTranslation();
    const app = useChatApp();
    return (
        <Box sx={{ p: { xs: 2, md: 4 }, overflowY: 'auto' }}>
            <Typography component="h1" id={CHAT_HEADING_ID} tabIndex={-1} variant="h5" sx={{ fontWeight: 700, mb: 2, outline: 'none' }}>
                {t('templates.aiChat.missingChatTitle')}
            </Typography>
            <MissState backLabel={t('templates.aiChat.newChat')} backLink={{ component: RouterLink, to: chatPathOf(app) }} testId="chat-missing">
                {t('templates.aiChat.missingChat')}
            </MissState>
        </Box>
    );
};

/** **The chat screen**: a new chat, or the conversation the address names. */
export const ChatScreen = ({ conversationId }: { conversationId?: string }) => {
    const app = useChatApp();
    const state = useChatState(app);
    if (conversationId === undefined) return <NewChat />;
    const conversation = state.conversations.find((entry) => entry.id === conversationId && !entry.archived);
    return conversation === undefined ? <ChatMiss /> : <Conversation key={conversation.id} conversation={conversation} />;
};
