import { useEffect, useRef, useState, type ReactNode } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { Link as RouterLink, useLoaderData, useLocation, useNavigationType, useParams } from 'react-router';
import { useTranslation } from 'react-i18next';
import { MissState } from '../../../design-system/components/states';
import { useOwnPageHeading, usePageTitle } from '../../main/pageTitle';
import { ChatFrame } from './ChatFrame';
import { LandingPage, SharedPage, WidgetPage } from './ChatPages';
import { ChatScreen } from './ChatScreen';
import { ExploreScreen, LibraryScreen, PricingScreen, SettingsScreen } from './ChatScreens';
import { useChatState } from './chatStore';
import { AI_CHAT_BASE, CHAT_HEADING_ID, ChatAppContext, COMPOSER_INPUT_ID, chatScreenPath, CONVERSATION_SEGMENT, darkScheme, useChatFormat } from './chatSite';
import { ArenaScreen, DeskScreen } from './ChatWorkspaces';
import type { ChatApp, Screen } from './chatTypes';

/** The kinds that are pages of their own, outside the app's window. */
const PAGE_KINDS: readonly Screen['kind'][] = ['shared', 'widget', 'landing'];

/**
 * **A made-up AI chat app** — a template, on the layout with no sidebar, one
 * route for all of them (`/templates/ai-chat/:appId/:screenId?/:itemId?`).
 * Ten apps (`data/`), each after one to three real ones, each with its own
 * look (`Look`: scheme, face, navigation, turns, composer, empty state,
 * accent — all the theme's) and its own screens: a chat (a new chat, and
 * each conversation at `c/<id>`), and some of a library, Explore, settings,
 * pricing, a shared conversation, an arena, a support widget, a front page,
 * a desk of agents. Moving inside an app moves the focus to the new
 * screen's `h1` — or, from a new chat into the conversation it started, to
 * the composer. An unknown app, screen or chat is a miss with a way back.
 * The research behind it is in `README.md`.
 */
const ChatAppMain = () => {
    // The route's loader brings the one app the address names (`data/load.ts`); `undefined` for an unknown id.
    const app = useLoaderData<ChatApp | undefined>();
    if (app === undefined) return <ChatAppMiss />;
    // Keyed by the app, so what one app's screens hold starts afresh in another.
    return <ChatAppView key={app.id} app={app} />;
};

const ChatAppMiss = ({ app }: { app?: ChatApp }) => {
    const { t } = useTranslation();
    useOwnPageHeading();
    return (
        <Box sx={{ width: '100%', maxWidth: 1160, alignSelf: 'center', py: 4 }}>
            <Typography component="h1" variant="h4" sx={{ fontWeight: 700, mb: 2 }}>
                {t(app === undefined ? 'templates.aiChat.missingTitle' : 'templates.aiChat.missingScreenTitle')}
            </Typography>
            <MissState
                backLabel={t('templates.aiChat.backTo', { name: app === undefined ? t('nav.folders.aiChat') : app.name })}
                backLink={{ component: RouterLink, to: app === undefined ? AI_CHAT_BASE : chatScreenPath(app.id) }}
                testId="ai-chat-missing"
            >
                {app === undefined ? t('templates.aiChat.missing') : t('templates.aiChat.missingScreen', { name: app.name })}
            </MissState>
        </Box>
    );
};

/** Where the address points inside an app: a screen, and the chat it opens. */
const placeOf = (app: ChatApp, screenId: string, itemId: string | undefined): { screen: Screen; conversationId?: string } | undefined => {
    if (screenId === CONVERSATION_SEGMENT) {
        const chat = app.screens.find((screen) => screen.kind === 'chat');
        return chat === undefined || itemId === undefined ? undefined : { screen: chat, conversationId: itemId };
    }
    if (itemId !== undefined) return undefined;
    const screen = app.screens.find((entry) => entry.id === screenId);
    return screen === undefined ? undefined : { screen };
};

const ChatAppView = ({ app }: { app: ChatApp }) => {
    const { screenId = '', itemId } = useParams();
    const format = useChatFormat();
    const state = useChatState(app);
    const place = placeOf(app, screenId, itemId);
    const conversation = place?.conversationId === undefined ? undefined : state.conversations.find((entry) => entry.id === place.conversationId);
    const detail =
        place === undefined
            ? undefined
            : conversation !== undefined
              ? `${format.text(conversation.title)} · ${app.name}`
              : place.screen.id === '' && place.conversationId === undefined
                ? app.name
                : `${format.text(place.screen.nav)} · ${app.name}`;
    usePageTitle(detail);
    useOwnPageHeading();
    useMoveFocus();
    if (place === undefined) {
        return (
            <ChatAppContext.Provider value={app}>
                <ChatAppMiss app={app} />
            </ChatAppContext.Provider>
        );
    }
    const { screen } = place;
    const body = screenBody(screen, place.conversationId);
    return (
        <ChatAppContext.Provider value={app}>
            {PAGE_KINDS.includes(screen.kind) ? <OwnPage app={app}>{body}</OwnPage> : <ChatFrame place={{ screenId: place.conversationId === undefined ? screen.id : CONVERSATION_SEGMENT, conversationId: place.conversationId }}>{body}</ChatFrame>}
        </ChatAppContext.Provider>
    );
};

const screenBody = (screen: Screen, conversationId: string | undefined): ReactNode => {
    switch (screen.kind) {
        case 'chat':
            return <ChatScreen conversationId={conversationId} />;
        case 'library':
            return <LibraryScreen screen={screen} />;
        case 'explore':
            return <ExploreScreen screen={screen} />;
        case 'settings':
            return <SettingsScreen screen={screen} />;
        case 'pricing':
            return <PricingScreen screen={screen} />;
        case 'arena':
            return <ArenaScreen screen={screen} />;
        case 'desk':
            return <DeskScreen screen={screen} />;
        case 'shared':
            return <SharedPage screen={screen} />;
        case 'widget':
            return <WidgetPage screen={screen} />;
        case 'landing':
            return <LandingPage screen={screen} />;
    }
};

/** A page of its own: edge to edge under the app's strip, in the app's scheme. */
const OwnPage = ({ app, children }: { app: ChatApp; children: ReactNode }) => (
    <Box
        {...(app.look.scheme === 'dark' ? darkScheme : {})}
        data-testid={`ai-chat-${app.id}`}
        sx={{
            alignSelf: 'stretch',
            mx: { xs: -2, md: -3 },
            mb: { xs: -4, md: -6 },
            bgcolor: 'background.default',
            color: 'text.primary',
            ...(app.look.scheme === 'dark' ? { colorScheme: 'dark' } : {}),
        }}
    >
        {children}
    </Box>
);

/**
 * **Moving inside an app**: the route's title key stays the same, so the
 * shell leaves the focus alone; the app moves it to the new screen's `h1`
 * and the window to its top — or, when a new chat moved into the
 * conversation it started, to the composer. Opened by a link from the
 * lobby, the window starts at the top; the history's Back leaves both.
 */
const useMoveFocus = () => {
    const location = useLocation();
    const navigationType = useNavigationType();
    const [openedByLink] = useState(() => navigationType !== 'POP');
    const first = useRef(true);
    const target = (location.state as { focus?: string } | null)?.focus;
    useEffect(() => {
        if (first.current) {
            first.current = false;
            if (openedByLink) window.scrollTo({ top: 0 });
            return;
        }
        if (navigationType === 'POP') return;
        window.scrollTo({ top: 0 });
        const element = target === 'composer' ? document.getElementById(COMPOSER_INPUT_ID) : document.getElementById(CHAT_HEADING_ID);
        element?.focus({ preventScroll: true });
    }, [location.pathname, location.search, target, openedByLink, navigationType]);
};

export default ChatAppMain;
