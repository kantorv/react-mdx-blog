import { useState, type ReactNode } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import ButtonBase from '@mui/material/ButtonBase';
import Fab from '@mui/material/Fab';
import InputBase from '@mui/material/InputBase';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import ArrowUpwardRoundedIcon from '@mui/icons-material/ArrowUpwardRounded';
import ChatRoundedIcon from '@mui/icons-material/ChatRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import SupportAgentRoundedIcon from '@mui/icons-material/SupportAgentRounded';
import ThumbDownOffAltRoundedIcon from '@mui/icons-material/ThumbDownOffAltRounded';
import ThumbUpOffAltRoundedIcon from '@mui/icons-material/ThumbUpOffAltRounded';
import { Link as RouterLink, useNavigate } from 'react-router';
import { useTranslation } from 'react-i18next';
import { visuallyHidden } from '../../../design-system/components/a11y';
import { useSnackbar } from '../../../design-system/components/feedback';
import { SearchField } from '../../../design-system/components/forms';
import { ExpandableRow } from '../../../design-system/components/lists';
import { EmptyState } from '../../../design-system/components/states';
import { IconAction } from '../../../design-system/components/toolbars';
import { MarkdownText } from '../../../design-system/patterns/content';
import { seriesColor } from '../../../design-system/theme';
import { ChatComposer } from './ChatComposer';
import { ChatIcon } from './ChatIcon';
import { AppHeading, ChatMark } from './ChatParts';
import { answerFor, chatActions, isArriving, useChatState } from './chatStore';
import { accentOf, backdropOf, bubbleRadiusOf, headingFont, chatPathOf, chatScreenPath, conversationPath, radiusOf, sendSx, tint, useChatApp, useChatFormat, CHAT_HEADING_ID } from './chatSite';
import { AssistantTurn, UserTurn } from './ChatTurns';
import type { Attachment, LandingSection, Screen } from './chatTypes';

type ScreenOf<K extends Screen['kind']> = Extract<Screen, { kind: K }>;

/** A page of its own's width. */
const Wrap = ({ children, narrow = false }: { children: ReactNode; narrow?: boolean }) => <Box sx={{ width: '100%', maxWidth: narrow ? 760 : 1160, mx: 'auto', px: { xs: 2, md: 3 } }}>{children}</Box>;

/** The bar over a page of its own: the app's name, its screens, and the way into the app. */
const PageBar = ({ action }: { action?: ReactNode }) => {
    const { t } = useTranslation();
    const app = useChatApp();
    const format = useChatFormat();
    const links = app.screens.filter((screen) => ['pricing', 'explore', 'library', 'arena'].includes(screen.kind));
    return (
        <Box component="header" sx={{ borderBlockEnd: '1px solid', borderColor: 'divider' }}>
            <Wrap>
                <Stack direction="row" sx={{ alignItems: 'center', gap: 2, py: 1.5 }}>
                    <Link component={RouterLink} to={chatScreenPath(app.id)} underline="none" color="inherit" data-testid="app-brand" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <ChatMark app={app} size={28} />
                        <AppHeading app={app} component="span" sx={{ fontSize: '1.125rem' }}>
                            {app.name}
                        </AppHeading>
                    </Link>
                    {links.length > 0 && (
                        <Box component="nav" aria-label={t('templates.aiChat.screensNav', { name: app.name })} sx={{ display: { xs: 'none', sm: 'block' } }}>
                            <Stack component="ul" direction="row" sx={{ listStyle: 'none', m: 0, p: 0, gap: 2 }}>
                                {links.map((screen) => (
                                    <li key={screen.id}>
                                        <Link component={RouterLink} to={chatScreenPath(app.id, screen.id)} underline="hover" color="text.secondary" sx={{ fontSize: '0.875rem', fontWeight: 500 }}>
                                            {format.text(screen.nav)}
                                        </Link>
                                    </li>
                                ))}
                            </Stack>
                        </Box>
                    )}
                    <Box sx={{ flexGrow: 1 }} />
                    {action ?? (
                        <Button component={RouterLink} to={chatPathOf(app)} variant="contained" disableElevation sx={{ borderRadius: radiusOf(app.look), flexShrink: 0 }} data-testid="open-app">
                            {t('templates.aiChat.openApp', { name: app.name })}
                        </Button>
                    )}
                </Stack>
            </Wrap>
        </Box>
    );
};

/** **A shared conversation** — a public, read-only page: its name, when it was shared, its turns, and a way to carry it on in the app. */
export const SharedPage = ({ screen }: { screen: ScreenOf<'shared'> }) => {
    const { t } = useTranslation();
    const app = useChatApp();
    const format = useChatFormat();
    const conversation = app.conversations.find((entry) => entry.id === screen.conversation);
    if (conversation === undefined) return null;
    const question = app.look.turns === 'question';
    return (
        <Box data-testid="shared-page">
            <PageBar />
            <Wrap narrow>
                <Box sx={{ py: { xs: 3, md: 5 } }}>
                    <AppHeading app={app} component="h1" id={CHAT_HEADING_ID} tabIndex={-1} dir="auto" sx={{ outline: 'none', m: 0, fontSize: { xs: '1.75rem', md: '2.5rem' }, lineHeight: 1.15 }}>
                        {format.text(conversation.title)}
                    </AppHeading>
                    <Typography sx={{ mt: 1, color: 'text.secondary', fontSize: '0.875rem' }}>
                        {t('templates.aiChat.sharedMeta', { name: app.name, date: format.day(screen.date), views: screen.views })}
                    </Typography>
                    <Box sx={{ mt: 4, display: 'grid', gap: 3 }}>
                        {conversation.turns.map((turn) =>
                            turn.role === 'user' ? (
                                <Box component="section" key={turn.id} aria-labelledby={`shared-${turn.id}`} sx={{ display: 'flex', flexDirection: 'column', alignItems: question ? 'flex-start' : 'flex-end' }}>
                                    <Typography component="h2" id={`shared-${turn.id}`} sx={question ? { fontWeight: 600, fontSize: '1.375rem' } : visuallyHidden} dir="auto">
                                        {question ? format.text(turn.text) : t('templates.aiChat.youSaid')}
                                    </Typography>
                                    {!question && (
                                        <Box dir="auto" sx={{ px: 2, py: 1.25, maxWidth: '85%', borderRadius: bubbleRadiusOf(app.look), bgcolor: 'action.hover', whiteSpace: 'pre-wrap' }}>
                                            {format.text(turn.text)}
                                        </Box>
                                    )}
                                </Box>
                            ) : (
                                <Box component="section" key={turn.id} aria-labelledby={`shared-${turn.id}`}>
                                    <Typography component="h2" id={`shared-${turn.id}`} sx={visuallyHidden}>
                                        {t(question ? 'templates.aiChat.answer' : 'templates.aiChat.saidBy', { name: app.assistant })}
                                    </Typography>
                                    <Box sx={app.look.type === 'serif' ? { '& p, & li': { fontFamily: headingFont(app.look), fontSize: '1.0625rem' } } : undefined}>
                                        <MarkdownText markdown={format.text(turn.answer.text)} headingOffset={2} codeLabel={t('templates.aiChat.code')} tableLabel={t('templates.aiChat.table')} testId={`shared-${turn.id}-words`} />
                                    </Box>
                                    {(turn.answer.sources?.length ?? 0) > 0 && (
                                        <Typography sx={{ fontSize: '0.8125rem', color: 'text.secondary' }}>
                                            {t('templates.aiChat.sources')}:{' '}
                                            {turn.answer.sources?.map((source, index) => (
                                                <Box component="span" key={source.id} dir="ltr" sx={{ marginInlineEnd: 1 }}>
                                                    [{index + 1}] {source.site}
                                                </Box>
                                            ))}
                                        </Typography>
                                    )}
                                </Box>
                            ),
                        )}
                    </Box>
                    <Box sx={(theme) => ({ mt: 5, p: 3, borderRadius: radiusOf(app.look), textAlign: 'center', bgcolor: tint(seriesColor(theme, app.look.slot), 0.12), border: '1px solid', borderColor: 'divider' })}>
                        <Typography sx={{ fontWeight: 600, mb: 1.5 }}>{t('templates.aiChat.sharedNote', { name: app.name })}</Typography>
                        <Button component={RouterLink} to={conversationPath(app.id, conversation.id)} variant="contained" disableElevation sx={{ borderRadius: radiusOf(app.look) }} data-testid="shared-continue">
                            {t('templates.aiChat.continueChat')}
                        </Button>
                    </Box>
                </Box>
            </Wrap>
        </Box>
    );
};

/**
 * **A support bubble on a company's help page** (`widget`): the page —
 * its headline, a search over its topics, the topics — and at its foot
 * the launcher. Open, the assistant's panel: its welcome, quick replies,
 * the conversation (kept in the app's store), the composer, a way to a
 * person and, after an answer, whether it helped.
 */
export const WidgetPage = ({ screen }: { screen: ScreenOf<'widget'> }) => {
    const { t } = useTranslation();
    const app = useChatApp();
    const format = useChatFormat();
    const state = useChatState(app);
    const actions = chatActions(app);
    const { show } = useSnackbar();
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState('');
    const [chatId, setChatId] = useState<string | null>(null);
    const [rated, setRated] = useState<'up' | 'down' | null>(null);
    const conversation = state.conversations.find((entry) => entry.id === chatId);
    const last = conversation?.turns.at(-1);
    const arriving = last !== undefined && isArriving(last) ? last : undefined;
    const topics = screen.host.topics.filter((topic) => `${format.text(topic.title)} ${format.text(topic.text)}`.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()));
    const send = (text: string, files: readonly Attachment[] = []) => {
        setRated(null);
        const answer = answerFor(app, text, screen.quickReplies);
        if (conversation === undefined) setChatId(actions.start(text, answer, files));
        else actions.send(conversation.id, text, answer, files);
    };
    return (
        <Box data-testid="widget-page" sx={{ position: 'relative', minHeight: 640 }}>
            <Box component="header" sx={{ borderBlockEnd: '1px solid', borderColor: 'divider' }}>
                <Wrap>
                    <Stack direction="row" sx={{ alignItems: 'center', gap: 1, py: 1.5 }}>
                        <Box sx={(theme) => ({ width: 26, height: 26, borderRadius: 1, bgcolor: seriesColor(theme, app.look.slot + 3) })} aria-hidden />
                        <Typography sx={{ fontWeight: 800, letterSpacing: '-0.01em' }}>{screen.host.name}</Typography>
                        <Typography sx={{ color: 'text.secondary', fontSize: '0.875rem' }}>· {t('templates.aiChat.helpCentre')}</Typography>
                    </Stack>
                </Wrap>
            </Box>
            <Box sx={[{ py: { xs: 5, md: 8 }, position: 'relative', isolation: 'isolate' }]}>
                <Box aria-hidden sx={[{ position: 'absolute', inset: 0, zIndex: -1 }, backdropOf({ ...app.look, backdrop: 'wash' })]} />
                <Wrap narrow>
                    <Typography component="h1" id={CHAT_HEADING_ID} tabIndex={-1} sx={{ outline: 'none', fontWeight: 800, fontSize: { xs: '2rem', md: '2.75rem' }, letterSpacing: '-0.02em', lineHeight: 1.1, textAlign: 'center' }}>
                        {format.text(screen.host.title)}
                    </Typography>
                    <Typography sx={{ mt: 1.5, mb: 3, color: 'text.secondary', textAlign: 'center' }}>{format.text(screen.host.text)}</Typography>
                    <SearchField value={query} onChange={setQuery} placeholder={t('templates.aiChat.searchHelp')} clearLabel={t('templates.aiChat.clearSearch')} testId="help-search" />
                </Wrap>
            </Box>
            <Wrap>
                <Box component="section" aria-labelledby="help-topics" sx={{ pb: 12 }}>
                    <Typography component="h2" id="help-topics" sx={{ fontWeight: 700, fontSize: '1.375rem', mb: 2 }}>
                        {t('templates.aiChat.popularTopics')}
                    </Typography>
                    {topics.length === 0 ? (
                        <EmptyState testId="help-empty">{t('templates.aiChat.nothingFound')}</EmptyState>
                    ) : (
                        <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gap: 2, gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'repeat(2, minmax(0, 1fr))', md: 'repeat(3, minmax(0, 1fr))' } }}>
                            {topics.map((topic) => {
                                                                return (
                                    <Box component="li" key={topic.id} sx={{ p: 2.5, borderRadius: 2, border: '1px solid', borderColor: 'divider', bgcolor: 'background.paper' }}>
                                        <ChatIcon name={topic.icon} sx={{ color: 'text.secondary', mb: 1 }} />
                                        <Typography component="h3" sx={{ fontWeight: 700, mb: 0.5 }}>
                                            {format.text(topic.title)}
                                        </Typography>
                                        <Typography sx={{ fontSize: '0.875rem', color: 'text.secondary' }}>{format.text(topic.text)}</Typography>
                                    </Box>
                                );
                            })}
                        </Box>
                    )}
                </Box>
            </Wrap>
            {!open && (
                <Fab
                    variant="extended"
                    onClick={() => setOpen(true)}
                    data-testid="widget-launcher"
                    sx={(theme) => ({ position: 'fixed', insetBlockEnd: 24, insetInlineEnd: 24, gap: 1, textTransform: 'none', fontWeight: 700, ...sendSx(app.look)(theme) })}
                >
                    <ChatRoundedIcon />
                    {t('templates.aiChat.askAssistant', { name: app.assistant })}
                </Fab>
            )}
            {open && (
                <Box
                    component="section"
                    aria-labelledby="widget-title"
                    data-testid="widget-panel"
                    sx={{
                        position: 'fixed',
                        insetBlockEnd: { xs: 0, sm: 24 },
                        insetInlineEnd: { xs: 0, sm: 24 },
                        width: { xs: '100%', sm: 400 },
                        height: { xs: '85dvh', sm: 'min(640px, calc(100dvh - 48px))' },
                        display: 'flex',
                        flexDirection: 'column',
                        borderRadius: { xs: '16px 16px 0 0', sm: bubbleRadiusOf(app.look) },
                        bgcolor: 'background.default',
                        border: '1px solid',
                        borderColor: 'divider',
                        boxShadow: 16,
                        overflow: 'hidden',
                        zIndex: 'modal',
                    }}
                >
                    <Stack direction="row" sx={(theme) => ({ alignItems: 'center', gap: 1.25, px: 2, py: 1.5, bgcolor: tint(accentOf(app.look)(theme), 0.18), borderBlockEnd: '1px solid', borderColor: 'divider' })}>
                        <ChatMark app={app} size={34} />
                        <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                            <Typography component="h2" id="widget-title" sx={{ fontWeight: 700 }}>
                                {app.assistant}
                            </Typography>
                            <Typography sx={{ fontSize: '0.75rem', color: 'text.secondary' }}>{t('templates.aiChat.widgetSub', { name: screen.host.name })}</Typography>
                        </Box>
                        <IconAction label={t('templates.aiChat.closeChat')} onClick={() => setOpen(false)} testId="widget-close">
                            <CloseRoundedIcon fontSize="small" />
                        </IconAction>
                    </Stack>
                    <Box sx={{ flexGrow: 1, minHeight: 0, overflowY: 'auto', p: 2, display: 'grid', gap: 2, alignContent: 'start' }}>
                        <Box dir="auto" sx={{ px: 2, py: 1.25, borderRadius: bubbleRadiusOf(app.look), bgcolor: 'background.sunken', fontSize: '0.9375rem', justifySelf: 'start', maxWidth: '90%' }}>
                            {format.text(screen.welcome)}
                        </Box>
                        {conversation === undefined && (
                            <Stack component="ul" aria-label={t('templates.aiChat.suggestions')} sx={{ listStyle: 'none', m: 0, p: 0, gap: 0.75, alignItems: 'flex-end' }}>
                                {screen.quickReplies.map((reply) => (
                                    <li key={reply.id}>
                                        <ButtonBase
                                            onClick={() => send(format.text(reply.prompt))}
                                            data-testid={`quick-${reply.id}`}
                                            sx={(theme) => ({ px: 1.5, py: 0.75, borderRadius: 99, border: '1px solid', borderColor: seriesColor(theme, app.look.slot), fontSize: '0.875rem', fontWeight: 500 })}
                                        >
                                            {format.text(reply.label)}
                                        </ButtonBase>
                                    </li>
                                ))}
                            </Stack>
                        )}
                        {conversation?.turns.map((turn, index) =>
                            turn.role === 'user' ? (
                                <UserTurn key={turn.id} turn={turn} editable={false} onEdit={() => undefined} />
                            ) : (
                                <AssistantTurn
                                    key={`${turn.id}-${turn.draft}-${turn.startedAt ?? 0}`}
                                    turn={turn}
                                    last={index === conversation.turns.length - 1}
                                    onArrived={() => actions.finish(conversation.id, turn.id)}
                                    onRegenerate={() => actions.regenerate(conversation.id, turn.id)}
                                    onDraft={(draft) => actions.showDraft(conversation.id, turn.id, draft)}
                                    onVote={(vote) => actions.vote(conversation.id, turn.id, vote)}
                                    onFollowUp={send}
                                    onOpenArtifact={() => undefined}
                                    artifactOpen={null}
                                />
                            ),
                        )}
                        {conversation !== undefined && arriving === undefined && (
                            <Box sx={{ display: 'grid', gap: 1, justifyItems: 'start' }} data-testid="widget-after">
                                <Stack direction="row" sx={{ alignItems: 'center', gap: 0.5 }} role="group" aria-label={t('templates.aiChat.helpful')}>
                                    <Typography sx={{ fontSize: '0.8125rem', color: 'text.secondary', marginInlineEnd: 0.5 }}>{t('templates.aiChat.helpful')}</Typography>
                                    <IconAction label={t('templates.aiChat.yes')} pressed={rated === 'up'} onClick={() => setRated('up')} testId="widget-helpful-yes">
                                        <ThumbUpOffAltRoundedIcon fontSize="small" />
                                    </IconAction>
                                    <IconAction label={t('templates.aiChat.no')} pressed={rated === 'down'} onClick={() => setRated('down')} testId="widget-helpful-no">
                                        <ThumbDownOffAltRoundedIcon fontSize="small" />
                                    </IconAction>
                                </Stack>
                                {rated !== null && (
                                    <Typography role="status" sx={{ fontSize: '0.8125rem' }}>
                                        {t(rated === 'up' ? 'templates.aiChat.gladSnack' : 'templates.aiChat.sorrySnack')}
                                    </Typography>
                                )}
                                <Button size="small" variant="outlined" startIcon={<SupportAgentRoundedIcon />} onClick={() => show({ message: t('templates.aiChat.handoffSnack', { name: screen.host.name }) })} data-testid="widget-person">
                                    {t('templates.aiChat.talkToPerson')}
                                </Button>
                            </Box>
                        )}
                    </Box>
                    <Box sx={{ p: 1.5, borderBlockStart: '1px solid', borderColor: 'divider' }}>
                        <ChatComposer
                            onSend={send}
                            onStop={() => {
                                if (conversation !== undefined && arriving !== undefined) actions.stop(conversation.id, arriving.id);
                            }}
                            arriving={arriving !== undefined}
                            testId="widget-composer"
                        />
                    </Box>
                </Box>
            )}
        </Box>
    );
};

/** A front page's section, under its `h2`. */
const LandingBlock = ({ section }: { section: LandingSection }) => {
    const app = useChatApp();
    const format = useChatFormat();
    const [open, setOpen] = useState<string | null>(null);
    const { look } = app;
    const card = { p: 2.5, borderRadius: radiusOf(look), border: '1px solid', borderColor: 'divider', bgcolor: 'background.paper' } as const;
    const grid = (columns: number) => ({ listStyle: 'none', m: 0, p: 0, display: 'grid', gap: 2, gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'repeat(2, minmax(0, 1fr))', md: `repeat(${columns}, minmax(0, 1fr))` } }) as const;
    const body = (() => {
        switch (section.kind) {
            case 'features':
                return (
                    <Box component="ul" sx={grid(3)}>
                        {section.items.map((item) => {
                                                        return (
                                <Box component="li" key={item.id} sx={card}>
                                    <Box sx={(theme) => ({ width: 36, height: 36, display: 'grid', placeItems: 'center', borderRadius: radiusOf(look), bgcolor: tint(seriesColor(theme, look.slot), 0.18), mb: 1.5 })}>
                                        <ChatIcon name={item.icon} fontSize="small" />
                                    </Box>
                                    <Typography component="h3" sx={{ fontWeight: 700, mb: 0.5 }}>
                                        {format.text(item.title)}
                                    </Typography>
                                    <Typography sx={{ fontSize: '0.875rem', color: 'text.secondary' }}>{format.text(item.text)}</Typography>
                                </Box>
                            );
                        })}
                    </Box>
                );
            case 'steps':
                return (
                    <Box component="ol" sx={grid(3)}>
                        {section.items.map((item, index) => (
                            <Box component="li" key={item.id} sx={card}>
                                <Box sx={(theme) => ({ width: 32, height: 32, display: 'grid', placeItems: 'center', borderRadius: radiusOf(look), border: '1px solid', borderColor: seriesColor(theme, look.slot), fontWeight: 700, mb: 1.5 })} aria-hidden>
                                    {format.whole(index + 1)}
                                </Box>
                                <Typography component="h3" sx={{ fontWeight: 700, mb: 0.5 }}>
                                    {format.text(item.title)}
                                </Typography>
                                <Typography sx={{ fontSize: '0.875rem', color: 'text.secondary' }}>{format.text(item.text)}</Typography>
                            </Box>
                        ))}
                    </Box>
                );
            case 'stats':
                return (
                    <Box component="dl" sx={{ ...grid(4), m: 0 }}>
                        {section.items.map((item) => (
                            // The term first, as a list of terms wants it; the figure drawn above it.
                            <Box key={item.id} sx={{ ...card, display: 'flex', flexDirection: 'column-reverse', justifyContent: 'flex-end' }}>
                                <Box component="dt" sx={{ color: 'text.secondary', fontSize: '0.875rem' }}>
                                    {format.text(item.label)}
                                </Box>
                                <Box component="dd" dir="ltr" sx={(theme) => ({ m: 0, fontWeight: 800, fontSize: '2.25rem', color: seriesColor(theme, look.slot), textAlign: 'start' })}>
                                    {item.value}
                                </Box>
                            </Box>
                        ))}
                    </Box>
                );
            case 'beforeAfter':
                return (
                    <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gap: 2 }}>
                        {section.items.map((item) => (
                            <Box component="li" key={item.id} sx={{ display: 'grid', gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: '1fr 1fr' }, borderRadius: radiusOf(look), border: '1px solid', borderColor: 'divider', overflow: 'hidden' }}>
                                <Box sx={{ p: 2.5 }}>
                                    <Typography sx={{ fontSize: '0.75rem', fontWeight: 700, color: 'text.secondary', textTransform: 'uppercase', mb: 0.5 }}>{format.text(section.beforeLabel)}</Typography>
                                    <Typography>{format.text(item.before)}</Typography>
                                </Box>
                                <Box sx={(theme) => ({ p: 2.5, bgcolor: tint(seriesColor(theme, look.slot), 0.12) })}>
                                    <Typography sx={(theme) => ({ fontSize: '0.75rem', fontWeight: 700, color: seriesColor(theme, look.slot), textTransform: 'uppercase', mb: 0.5 })}>{format.text(section.afterLabel)}</Typography>
                                    <Typography>{format.text(item.after)}</Typography>
                                </Box>
                            </Box>
                        ))}
                    </Box>
                );
            case 'quotes':
                return (
                    <Box component="ul" sx={grid(3)}>
                        {section.items.map((item) => (
                            <Box component="li" key={item.id} sx={card}>
                                <Box component="figure" sx={{ m: 0 }}>
                                    <Box component="blockquote" sx={{ m: 0, mb: 1.5, fontSize: '0.9375rem', lineHeight: 1.6 }}>
                                        {format.text(item.quote)}
                                    </Box>
                                    <Box component="figcaption" sx={{ fontSize: '0.8125rem', color: 'text.secondary' }}>
                                        <Box component="span" sx={{ fontWeight: 700, color: 'text.primary' }}>
                                            {item.name}
                                        </Box>{' '}
                                        · {format.text(item.role)}
                                    </Box>
                                </Box>
                            </Box>
                        ))}
                    </Box>
                );
            case 'faq':
                return (
                    <Box sx={{ display: 'grid', gap: 1, maxWidth: 760 }}>
                        {section.items.map((entry) => (
                            <ExpandableRow key={entry.id} title={format.text(entry.q)} expanded={open === entry.id} onChange={(expanded) => setOpen(expanded ? entry.id : null)} headingLevel={3} testId={`faq-${entry.id}`}>
                                <Typography sx={{ color: 'text.secondary' }}>{format.text(entry.a)}</Typography>
                            </ExpandableRow>
                        ))}
                    </Box>
                );
            case 'cta':
                return (
                    <Box>
                        <Typography sx={{ color: 'text.secondary', mb: 2.5, maxWidth: 560, mx: 'auto' }}>{format.text(section.text)}</Typography>
                        <Button component={RouterLink} to={chatPathOf(app)} variant="contained" size="large" disableElevation sx={{ borderRadius: radiusOf(look) }}>
                            {format.text(app.screens.find((screen) => screen.kind === 'chat')?.nav ?? { en: app.name })}
                        </Button>
                    </Box>
                );
        }
    })();
    const centred = section.kind === 'cta';
    return (
        <Box component="section" aria-labelledby={`landing-${section.id}`} data-testid={`landing-${section.id}`} sx={(theme) => ({ py: { xs: 5, md: 8 }, ...(centred ? { textAlign: 'center', bgcolor: tint(seriesColor(theme, look.slot), 0.1) } : {}) })}>
            <Wrap>
                <AppHeading app={app} component="h2" id={`landing-${section.id}`} sx={{ fontSize: { xs: '1.75rem', md: '2.5rem' }, lineHeight: 1.1, mb: centred ? 1.5 : 3, maxWidth: centred ? 'none' : 720 }}>
                    {format.text(section.heading)}
                </AppHeading>
                {body}
            </Wrap>
        </Box>
    );
};

/**
 * **The product's front page** (`landing`): its bar, a hero whose prompt
 * box starts a chat in the app (the words carried in), the starting points
 * as chips, then its sections.
 */
export const LandingPage = ({ screen }: { screen: ScreenOf<'landing'> }) => {
    const { t } = useTranslation();
    const app = useChatApp();
    const format = useChatFormat();
    const actions = chatActions(app);
    const navigate = useNavigate();
    const [text, setText] = useState('');
    const { look } = app;
    const ask = (prompt: string) => {
        if (prompt.trim() === '') return;
        const id = actions.start(prompt.trim(), answerFor(app, prompt.trim()));
        void navigate(conversationPath(app.id, id), { state: { focus: 'composer' } });
    };
    return (
        <Box data-testid="landing-page">
            <PageBar />
            <Box sx={{ position: 'relative', isolation: 'isolate', py: { xs: 6, md: 11 } }}>
                <Box aria-hidden sx={[{ position: 'absolute', inset: 0, zIndex: -1 }, backdropOf(look)]} />
                <Wrap narrow>
                    <Box sx={{ textAlign: 'center' }}>
                        {screen.eyebrow !== undefined && (
                            <Typography sx={(theme) => ({ display: 'inline-block', mb: 2, px: 1.5, py: 0.5, borderRadius: 99, border: '1px solid', borderColor: seriesColor(theme, look.slot), fontSize: '0.8125rem', fontWeight: 600 })}>
                                {format.text(screen.eyebrow)}
                            </Typography>
                        )}
                        <AppHeading app={app} component="h1" id={CHAT_HEADING_ID} tabIndex={-1} sx={{ outline: 'none', m: 0, fontSize: { xs: '2.375rem', md: '4rem' }, lineHeight: 1.04, letterSpacing: look.type === 'sans' ? '-0.035em' : 0 }}>
                            {format.text(screen.title)}
                            {screen.accent !== undefined && (
                                <>
                                    {' '}
                                    <Box component="span" sx={(theme) => ({ color: seriesColor(theme, look.slot), fontStyle: look.type === 'serif' ? 'italic' : 'normal' })}>
                                        {format.text(screen.accent)}
                                    </Box>
                                </>
                            )}
                        </AppHeading>
                        <Typography sx={{ mt: 2.5, mb: 4, color: 'text.secondary', fontSize: { md: '1.1875rem' } }}>{format.text(screen.text)}</Typography>
                    </Box>
                    <Box
                        component="form"
                        onSubmit={(event) => {
                            event.preventDefault();
                            ask(text);
                        }}
                        data-testid="landing-prompt"
                        sx={{ display: 'flex', alignItems: 'flex-end', gap: 1, p: 1.25, borderRadius: bubbleRadiusOf(look) + 0.5, border: '1px solid', borderColor: 'divider', bgcolor: 'background.paper', boxShadow: 6 }}
                    >
                        <InputBase
                            value={text}
                            onChange={(event) => setText(event.target.value)}
                            placeholder={format.text(app.placeholder)}
                            multiline
                            maxRows={6}
                            onKeyDown={(event) => {
                                if (event.key === 'Enter' && !event.shiftKey) {
                                    event.preventDefault();
                                    ask(text);
                                }
                            }}
                            inputProps={{ 'aria-label': t('templates.aiChat.message', { name: app.assistant }), dir: 'auto' }}
                            sx={{ flexGrow: 1, px: 1, py: 0.75, fontSize: '1.0625rem' }}
                        />
                        <ButtonBase type="submit" aria-label={t('templates.aiChat.send')} disabled={text.trim() === ''} sx={[{ width: 40, height: 40, borderRadius: look.corners === 'sharp' ? 1 : '50%' }, sendSx(look), { '&.Mui-disabled': { bgcolor: 'action.disabledBackground', color: 'action.disabled' } }]}>
                            <ArrowUpwardRoundedIcon fontSize="small" />
                        </ButtonBase>
                    </Box>
                    <Stack component="ul" aria-label={t('templates.aiChat.suggestions')} direction="row" sx={{ listStyle: 'none', m: 0, mt: 2, p: 0, gap: 1, flexWrap: 'wrap', justifyContent: 'center' }}>
                        {app.suggestions.map((suggestion) => (
                            <li key={suggestion.id}>
                                <ButtonBase
                                    onClick={() => ask(format.text(suggestion.prompt))}
                                    data-testid={`landing-suggestion-${suggestion.id}`}
                                    sx={{ px: 1.5, py: 0.75, borderRadius: 99, border: '1px solid', borderColor: 'divider', bgcolor: 'background.paper', fontSize: '0.8125rem', color: 'text.secondary', '&:hover': { color: 'text.primary' } }}
                                >
                                    {format.text(suggestion.label)}
                                </ButtonBase>
                            </li>
                        ))}
                    </Stack>
                </Wrap>
            </Box>
            {screen.sections.map((section) => (
                <LandingBlock key={section.id} section={section} />
            ))}
            <Box component="footer" sx={{ borderBlockStart: '1px solid', borderColor: 'divider', py: 3 }}>
                <Wrap>
                    <Typography sx={{ fontSize: '0.8125rem', color: 'text.secondary' }}>{t('templates.aiChat.invented')}</Typography>
                </Wrap>
            </Box>
        </Box>
    );
};
