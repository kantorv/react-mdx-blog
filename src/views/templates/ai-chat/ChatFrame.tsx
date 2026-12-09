import { useState, type ReactNode } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import ButtonBase from '@mui/material/ButtonBase';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded';
import DriveFileRenameOutlineRoundedIcon from '@mui/icons-material/DriveFileRenameOutlineRounded';
import EditSquareIcon from '@mui/icons-material/EditSquare';
import HistoryRoundedIcon from '@mui/icons-material/HistoryRounded';
import Inventory2RoundedIcon from '@mui/icons-material/Inventory2Rounded';
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import MoreHorizRoundedIcon from '@mui/icons-material/MoreHorizRounded';
import PushPinRoundedIcon from '@mui/icons-material/PushPinRounded';
import { Link as RouterLink, useNavigate } from 'react-router';
import { useTranslation } from 'react-i18next';
import { ConfirmDialog, FormDialog } from '../../../design-system/components/dialogs';
import { useSnackbar } from '../../../design-system/components/feedback';
import { SearchField, TextInputField } from '../../../design-system/components/forms';
import { AnchoredMenu } from '../../../design-system/components/menus';
import { NavDrawer, NavRail } from '../../../design-system/components/navigation';
import { IconAction } from '../../../design-system/components/toolbars';
import { useShellCompact } from '../../main/shellCompact';
import { ChatIcon } from './ChatIcon';
import { AppHeading, ChatMark, ReaderAvatar } from './ChatParts';
import { chatActions, useChatState, type LiveConversation } from './chatStore';
import { chatPathOf, chatScreenPath, conversationPath, darkScheme, radiusOf, useChatApp, useChatFormat } from './chatSite';
import type { When } from './chatTypes';

const WHEN_ORDER: readonly When[] = ['today', 'yesterday', 'week', 'month'];

/** Where the reader is in the app: the screen's id, and the chat open, if any. */
export type ChatPlace = { screenId: string; conversationId?: string };

/** The app's own screens other than the chat, as links. */
const ScreenLinks = ({ place, rail = false, inline = false }: { place: ChatPlace; rail?: boolean; inline?: boolean }) => {
    const { t } = useTranslation();
    const app = useChatApp();
    const format = useChatFormat();
    // The chat is the New chat button; a page of its own (shared, widget, landing) is outside the window.
    const screens = app.screens.filter((screen) => !['chat', 'shared', 'widget', 'landing'].includes(screen.kind));
    if (screens.length === 0) return null;
    if (rail) {
        return (
            <Box component="nav" aria-label={t('templates.aiChat.screensNav', { name: app.name })}>
                <NavRail
                    items={screens.map((screen) => ({
                        id: screen.id,
                        label: format.text(screen.nav),
                        icon: <ChatIcon name={screen.icon} fontSize="small" />,
                        current: place.screenId === screen.id,
                        link: { component: RouterLink, to: chatScreenPath(app.id, screen.id) },
                    }))}
                    testId="app-screens"
                />
            </Box>
        );
    }
    return (
        <Box component="nav" aria-label={t('templates.aiChat.screensNav', { name: app.name })}>
            <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, display: 'flex', flexDirection: inline ? 'row' : 'column', gap: inline ? 0.5 : 0.25 }}>
                {screens.map((screen) => {
                    const current = place.screenId === screen.id;
                    const label = format.text(screen.nav);
                    return (
                        <li key={screen.id}>
                            <Link
                                component={RouterLink}
                                to={chatScreenPath(app.id, screen.id)}
                                aria-current={current ? 'page' : undefined}
                                underline="none"
                                color="inherit"
                                data-testid={`app-screen-${screen.id}`}
                                sx={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 1.25,
                                    px: 1.25,
                                    py: 0.75,
                                    borderRadius: radiusOf(app.look),
                                    fontSize: '0.875rem',
                                    fontWeight: current ? 600 : 500,
                                    bgcolor: current ? 'action.selected' : 'transparent',
                                    '&:hover': { bgcolor: 'action.hover' },
                                    whiteSpace: 'nowrap',
                                }}
                            >
                                <ChatIcon name={screen.icon} fontSize="small" sx={{ color: 'text.secondary' }} />
                                {label}
                            </Link>
                        </li>
                    );
                })}
            </Box>
        </Box>
    );
};

/** **The chats**: a search over their names, the pinned ones, then the rest by when; each a link with a menu (pin, rename, archive, delete). */
const ChatList = ({ place }: { place: ChatPlace }) => {
    const { t } = useTranslation();
    const app = useChatApp();
    const format = useChatFormat();
    const state = useChatState(app);
    const actions = chatActions(app);
    const navigate = useNavigate();
    const { show } = useSnackbar();
    const [query, setQuery] = useState('');
    const [menu, setMenu] = useState<{ anchor: HTMLElement; conversation: LiveConversation } | null>(null);
    const [renaming, setRenaming] = useState<{ conversation: LiveConversation; title: string } | null>(null);
    const [deleting, setDeleting] = useState<LiveConversation | null>(null);
    const visible = state.conversations.filter((conversation) => !conversation.archived && format.text(conversation.title).toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()));
    const groups = [
        { id: 'pinned', label: t('templates.aiChat.when.pinned'), chats: visible.filter((conversation) => conversation.pinned) },
        ...WHEN_ORDER.map((when) => ({ id: when, label: t(`templates.aiChat.when.${when}`), chats: visible.filter((conversation) => !conversation.pinned && conversation.when === when) })),
    ].filter((group) => group.chats.length > 0);
    const leaveIfOpen = (conversation: LiveConversation) => {
        if (place.conversationId === conversation.id) void navigate(chatPathOf(app));
    };
    return (
        <Box sx={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 1.5 }}>
            <SearchField value={query} onChange={setQuery} placeholder={t('templates.aiChat.searchChats')} clearLabel={t('templates.aiChat.clearSearch')} testId="chat-search" />
            <Box component="nav" aria-label={t('templates.aiChat.chats')} data-testid="chat-list">
                {groups.length === 0 && (
                    <Typography sx={{ fontSize: '0.8125rem', color: 'text.secondary', px: 1.25 }} data-testid="chat-list-empty">
                        {query.trim() === '' ? t('templates.aiChat.noChats') : t('templates.aiChat.noMatches')}
                    </Typography>
                )}
                {groups.map((group) => (
                    <Box key={group.id} sx={{ mb: 1.5 }}>
                        <Typography id={`chat-group-${group.id}`} sx={{ px: 1.25, mb: 0.5, fontSize: '0.75rem', fontWeight: 600, color: 'text.secondary', display: 'flex', alignItems: 'center', gap: 0.5 }}>
                            {group.id === 'pinned' && <PushPinRoundedIcon sx={{ fontSize: 14 }} />}
                            {group.label}
                        </Typography>
                        <Box component="ul" aria-labelledby={`chat-group-${group.id}`} sx={{ listStyle: 'none', m: 0, p: 0 }}>
                            {group.chats.map((conversation) => {
                                const current = place.conversationId === conversation.id;
                                return (
                                    <Box
                                        component="li"
                                        key={conversation.id}
                                        sx={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            borderRadius: radiusOf(app.look),
                                            bgcolor: current ? 'action.selected' : 'transparent',
                                            '&:hover': { bgcolor: current ? 'action.selected' : 'action.hover' },
                                        }}
                                    >
                                        <Link
                                            component={RouterLink}
                                            to={conversationPath(app.id, conversation.id)}
                                            aria-current={current ? 'page' : undefined}
                                            underline="none"
                                            color="inherit"
                                            dir="auto"
                                            data-testid={`chat-link-${conversation.id}`}
                                            sx={{ flexGrow: 1, minWidth: 0, px: 1.25, py: 0.75, fontSize: '0.875rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', textAlign: 'start' }}
                                        >
                                            {format.text(conversation.title)}
                                        </Link>
                                        <IconAction
                                            label={t('templates.aiChat.chatMenu', { name: format.text(conversation.title) })}
                                            popupOpen={menu?.conversation.id === conversation.id}
                                            onClick={(event) => setMenu({ anchor: event.currentTarget, conversation })}
                                            testId={`chat-menu-${conversation.id}`}
                                        >
                                            <MoreHorizRoundedIcon fontSize="small" />
                                        </IconAction>
                                    </Box>
                                );
                            })}
                        </Box>
                    </Box>
                ))}
            </Box>
            <AnchoredMenu
                anchorEl={menu?.anchor ?? null}
                onClose={() => setMenu(null)}
                testId="chat-actions"
                entries={
                    menu === null
                        ? []
                        : [
                              {
                                  id: 'pin',
                                  label: menu.conversation.pinned ? t('templates.aiChat.unpin') : t('templates.aiChat.pin'),
                                  icon: <PushPinRoundedIcon fontSize="small" />,
                                  onClick: () => actions.pin(menu.conversation.id),
                              },
                              {
                                  id: 'rename',
                                  label: t('templates.aiChat.rename'),
                                  icon: <DriveFileRenameOutlineRoundedIcon fontSize="small" />,
                                  onClick: () => setRenaming({ conversation: menu.conversation, title: format.text(menu.conversation.title) }),
                              },
                              {
                                  id: 'archive',
                                  label: t('templates.aiChat.archive'),
                                  icon: <Inventory2RoundedIcon fontSize="small" />,
                                  onClick: () => {
                                      actions.archive(menu.conversation.id);
                                      show({ message: t('templates.aiChat.archived', { name: format.text(menu.conversation.title) }) });
                                      leaveIfOpen(menu.conversation);
                                  },
                              },
                              {
                                  id: 'delete',
                                  label: t('templates.aiChat.delete'),
                                  icon: <DeleteOutlineRoundedIcon fontSize="small" />,
                                  onClick: () => setDeleting(menu.conversation),
                              },
                          ]
                }
            />
            <FormDialog
                open={renaming !== null}
                onClose={() => setRenaming(null)}
                onSubmit={() => {
                    if (renaming === null || renaming.title.trim() === '') return;
                    actions.rename(renaming.conversation.id, renaming.title.trim());
                    setRenaming(null);
                }}
                title={t('templates.aiChat.renameTitle')}
                submitLabel={t('templates.aiChat.save')}
                cancelLabel={t('templates.aiChat.cancel')}
                submitDisabled={renaming === null || renaming.title.trim() === ''}
                testId="rename-dialog"
            >
                <TextInputField label={t('templates.aiChat.chatName')} value={renaming?.title ?? ''} onChange={(title) => setRenaming((current) => (current === null ? null : { ...current, title }))} dir="auto" testId="rename-field" />
            </FormDialog>
            <ConfirmDialog
                open={deleting !== null}
                onClose={() => setDeleting(null)}
                onConfirm={() => {
                    if (deleting === null) return;
                    actions.remove(deleting.id);
                    show({ message: t('templates.aiChat.deleted', { name: format.text(deleting.title) }) });
                    leaveIfOpen(deleting);
                    setDeleting(null);
                }}
                title={t('templates.aiChat.deleteTitle')}
                message={deleting === null ? '' : t('templates.aiChat.deleteMessage', { name: format.text(deleting.title) })}
                confirmLabel={t('templates.aiChat.delete')}
                cancelLabel={t('templates.aiChat.cancel')}
                tone="destructive"
                testId="delete-dialog"
            />
        </Box>
    );
};

/** The account at the sidebar's foot: the reader, their plan, and the way to Settings and the plans. */
const AccountRow = ({ compact = false }: { compact?: boolean }) => {
    const { t } = useTranslation();
    const app = useChatApp();
    const format = useChatFormat();
    const settings = app.screens.find((screen) => screen.kind === 'settings');
    const pricing = app.screens.find((screen) => screen.kind === 'pricing');
    const person = (
        <>
            <ReaderAvatar name={app.user.name} size={30} />
            {!compact && (
                <Box sx={{ minWidth: 0, textAlign: 'start' }}>
                    <Box sx={{ fontSize: '0.875rem', fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{app.user.name}</Box>
                    <Box sx={{ fontSize: '0.75rem', color: 'text.secondary' }}>{format.text(app.user.plan)}</Box>
                </Box>
            )}
        </>
    );
    return (
        <Stack direction={compact ? 'column' : 'row'} sx={{ alignItems: 'center', gap: 1 }}>
            {settings !== undefined ? (
                <ButtonBase
                    component={RouterLink}
                    to={chatScreenPath(app.id, settings.id)}
                    aria-label={compact ? t('templates.aiChat.account', { name: app.user.name }) : undefined}
                    data-testid="account-link"
                    sx={{ flexGrow: 1, minWidth: 0, justifyContent: 'flex-start', gap: 1, p: 0.75, borderRadius: radiusOf(app.look), '&:hover': { bgcolor: 'action.hover' } }}
                >
                    {person}
                </ButtonBase>
            ) : (
                <Stack direction="row" sx={{ flexGrow: 1, minWidth: 0, gap: 1, p: 0.75, alignItems: 'center' }}>
                    {person}
                </Stack>
            )}
            {pricing !== undefined && !compact && (
                <Button component={RouterLink} to={chatScreenPath(app.id, pricing.id)} size="small" variant="outlined" sx={{ flexShrink: 0, borderRadius: 99 }}>
                    {t('templates.aiChat.upgrade')}
                </Button>
            )}
        </Stack>
    );
};

const NewChatButton = ({ full = true }: { full?: boolean }) => {
    const { t } = useTranslation();
    const app = useChatApp();
    return full ? (
        <Button
            component={RouterLink}
            to={chatPathOf(app)}
            startIcon={<EditSquareIcon fontSize="small" />}
            variant="outlined"
            color="inherit"
            data-testid="new-chat"
            sx={{ justifyContent: 'flex-start', borderColor: 'divider', borderRadius: radiusOf(app.look), textTransform: 'none', fontWeight: 600 }}
        >
            {t('templates.aiChat.newChat')}
        </Button>
    ) : (
        <IconAction label={t('templates.aiChat.newChat')} link={{ component: RouterLink, to: chatPathOf(app) }} tooltipPlacement="end" testId="new-chat">
            <EditSquareIcon fontSize="small" />
        </IconAction>
    );
};

/** The app's name and mark, a link to its new chat. */
const Brand = () => {
    const app = useChatApp();
    return (
        <Link component={RouterLink} to={chatScreenPath(app.id)} underline="none" color="inherit" data-testid="app-brand" sx={{ display: 'flex', alignItems: 'center', gap: 1, minWidth: 0 }}>
            <ChatMark app={app} size={26} />
            <AppHeading app={app} component="span" sx={{ fontSize: '1.0625rem', whiteSpace: 'nowrap' }}>
                {app.name}
            </AppHeading>
        </Link>
    );
};

/** **The whole sidebar**: the brand, a new chat, the app's screens, the chats, the account. */
const Sidebar = ({ place }: { place: ChatPlace }) => (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%', minHeight: 0 }}>
        <Box sx={{ p: 1.5, display: 'grid', gap: 1.25 }}>
            <Brand />
            <NewChatButton />
            <ScreenLinks place={place} />
        </Box>
        <Box sx={{ flexGrow: 1, minHeight: 0, overflowY: 'auto', px: 1.5, pb: 1 }}>
            <ChatList place={place} />
        </Box>
        <Box sx={{ p: 1, borderBlockStart: '1px solid', borderColor: 'divider' }}>
            <AccountRow />
        </Box>
    </Box>
);

const toneSx = (tone: 'plain' | 'sunken') => ({ bgcolor: tone === 'sunken' ? 'background.sunken' : 'background.default' });

/**
 * **An app's frame** — the window every screen of an app sits in, its
 * navigation as the look says: a sidebar of chats (`list`), a rail of icons
 * with the chats in a drawer (`rail`), or a bar across the top with the
 * chats in a drawer (`top`). Under the shell's breakpoint every look has a
 * bar with a menu button, the whole sidebar in a drawer. The frame keeps a
 * height of its own so a conversation scrolls inside it and the composer
 * stays at its foot.
 */
export const ChatFrame = ({ place, children, bare = false }: { place: ChatPlace; children: ReactNode; bare?: boolean }) => {
    const { t } = useTranslation();
    const app = useChatApp();
    const compact = useShellCompact();
    const { look } = app;
    const [drawer, setDrawer] = useState(false);
    // The drawer closes when the reader goes somewhere: kept against the place it opened on, during render.
    const placeKey = `${place.screenId}/${place.conversationId ?? ''}`;
    const [openedOn, setOpenedOn] = useState(placeKey);
    if (openedOn !== placeKey) {
        setOpenedOn(placeKey);
        if (drawer) setDrawer(false);
    }
    const drawerSheet = (
        <NavDrawer open={drawer} onClose={() => setDrawer(false)} label={t('templates.aiChat.navigation', { name: app.name })} testId="chat-drawer">
            {/* The sheet keeps the app's look: a dark app stays dark inside it. */}
            <Box {...(look.scheme === 'dark' ? darkScheme : {})} sx={{ height: '100%', bgcolor: 'background.default', color: 'text.primary' }}>
                <Sidebar place={place} />
            </Box>
        </NavDrawer>
    );
    const bar = (start: ReactNode) => (
        <Stack direction="row" sx={{ alignItems: 'center', gap: 1, px: 1.5, py: 1, borderBlockEnd: '1px solid', borderColor: 'divider', minHeight: 52 }}>
            {start}
        </Stack>
    );
    const menuButton = (
        <IconAction label={t('templates.aiChat.openNavigation')} onClick={() => setDrawer(true)} popupOpen={drawer} popupKind="dialog" testId="chat-menu-button">
            {compact ? <MenuRoundedIcon fontSize="small" /> : <HistoryRoundedIcon fontSize="small" />}
        </IconAction>
    );
    let nav: ReactNode = null;
    let topBar: ReactNode = null;
    if (bare) {
        topBar = null;
    } else if (compact) {
        topBar = bar(
            <>
                {menuButton}
                <Brand />
                <Box sx={{ flexGrow: 1 }} />
                <NewChatButton full={false} />
            </>,
        );
    } else if (look.nav === 'list') {
        nav = (
            <Box data-testid="chat-sidebar" sx={{ width: 272, flexShrink: 0, borderInlineEnd: '1px solid', borderColor: 'divider', ...toneSx(look.navTone) }}>
                <Sidebar place={place} />
            </Box>
        );
    } else if (look.nav === 'rail') {
        nav = (
            <Box data-testid="chat-rail" sx={{ width: 60, flexShrink: 0, borderInlineEnd: '1px solid', borderColor: 'divider', display: 'flex', flexDirection: 'column', alignItems: 'center', py: 1.5, gap: 1, ...toneSx(look.navTone) }}>
                <Link component={RouterLink} to={chatScreenPath(app.id)} aria-label={app.name} data-testid="app-brand" sx={{ display: 'flex', mb: 1 }}>
                    <ChatMark app={app} size={30} />
                </Link>
                <NewChatButton full={false} />
                {menuButton}
                <ScreenLinks place={place} rail />
                <Box sx={{ flexGrow: 1 }} />
                <AccountRow compact />
            </Box>
        );
    } else {
        topBar = (
            <Box sx={toneSx(look.navTone)}>
                {bar(
                    <>
                        {menuButton}
                        <Brand />
                        <Box sx={{ flexGrow: 1, display: 'flex', justifyContent: 'center', minWidth: 0, overflowX: 'auto' }}>
                            <ScreenLinks place={place} inline />
                        </Box>
                        <NewChatButton full={false} />
                    </>,
                )}
            </Box>
        );
    }
    return (
        <Box
            {...(look.scheme === 'dark' ? darkScheme : {})}
            data-testid={`ai-chat-${app.id}`}
            data-screen={place.screenId === '' ? 'chat' : place.screenId}
            sx={{
                width: '100%',
                maxWidth: 1440,
                alignSelf: 'center',
                height: { xs: 'calc(100dvh - 128px)', md: 'calc(100dvh - 140px)' },
                minHeight: 540,
                display: 'flex',
                borderRadius: radiusOf(look),
                border: '1px solid',
                borderColor: 'divider',
                overflow: 'hidden',
                bgcolor: 'background.default',
                color: 'text.primary',
                boxShadow: 4,
                ...(look.scheme === 'dark' ? { colorScheme: 'dark' } : {}),
            }}
        >
            {nav}
            <Box sx={{ flexGrow: 1, minWidth: 0, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
                {topBar}
                <Box sx={{ flexGrow: 1, minHeight: 0, display: 'flex', flexDirection: 'column', position: 'relative' }}>{children}</Box>
            </Box>
            {!bare && drawerSheet}
        </Box>
    );
};
