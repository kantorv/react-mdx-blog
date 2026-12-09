import { useLoaderData } from 'react-router';
import { useTranslation } from 'react-i18next';
import { TemplateLobby } from '../catalog/TemplateLobby';
import { ChatMark } from './ChatParts';
import { ChatPreview } from './ChatPreview';
import { AI_CHAT_BASE, chatScreenPath, conversationPath, useChatFormat } from './chatSite';
import type { ChatApp } from './chatTypes';

/**
 * **The AI chat apps' lobby** (`/templates/ai-chat`): every app as a card in
 * the shared lobby (`TemplateLobby`) — its first screen in miniature, in its
 * own look (`ChatPreview`), its name (the link to it), what it is, the real
 * products it follows and a link to each of its screens (and to a sample
 * conversation). The trail above every app leads back here, and coming back
 * puts the lobby where it was. The route's loader brings all ten apps
 * (`loadAllChatApps`).
 */
const AiChatLobbyMain = () => {
    const { t } = useTranslation();
    const format = useChatFormat();
    const apps = useLoaderData<readonly ChatApp[]>();
    return (
        <TemplateLobby
            lobby={AI_CHAT_BASE}
            title={t('templates.aiChat.lobby.title')}
            intro={t('templates.aiChat.lobby.intro', { count: apps.length })}
            testId="ai-chat-lobby"
            footer={t('templates.aiChat.invented')}
            cards={apps.map((app) => {
                const sample = app.conversations.find((conversation) => conversation.turns.length > 0);
                return {
                    id: app.id,
                    name: app.name,
                    to: chatScreenPath(app.id),
                    picture: <ChatPreview app={app} />,
                    mark: <ChatMark app={app} size={24} />,
                    description: format.text(app.kind),
                    meta: (
                        <>
                            {/* Each product's name isolated, so Latin names keep their order among Hebrew words. */}
                            {t('templates.aiChat.lobby.follows')}{' '}
                            {format.list(app.follows).map((part, index) => (part.type === 'element' ? <bdi key={index}>{part.value}</bdi> : part.value))}
                        </>
                    ),
                    links: [
                        ...app.screens.map((screen) => ({ to: chatScreenPath(app.id, screen.id), label: format.text(screen.nav) })),
                        ...(sample === undefined ? [] : [{ to: conversationPath(app.id, sample.id), label: t('templates.aiChat.lobby.aChat') }]),
                    ],
                    linksLabel: t('templates.aiChat.lobby.screens', { name: app.name }),
                };
            })}
        />
    );
};

export default AiChatLobbyMain;
