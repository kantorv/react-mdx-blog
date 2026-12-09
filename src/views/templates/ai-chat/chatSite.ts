import { createContext, useContext } from 'react';
import type { Theme } from '@mui/material/styles';
import { useTranslation } from 'react-i18next';
import { asAppLanguage } from '../../../i18n';
import { localizedText } from '../../../lib/localizedText';
import { seriesColor } from '../../../design-system/theme';
import type { ChatApp, Look, Text } from './chatTypes';

/*
  What an app's pieces share besides components: the app being drawn, its
  words in the reader's language, and its look turned into styles (corners,
  the headings' face, the dark scheme on a subtree, the backdrop).
*/

/** The app being drawn: the pieces under it read its look, its name and its data from here. */
export const ChatAppContext = createContext<ChatApp | null>(null);

export const useChatApp = (): ChatApp => {
    const app = useContext(ChatAppContext);
    if (app === null) throw new Error('useChatApp outside a chat app');
    return app;
};

/** An app's words, numbers, prices and dates in the reader's language. */
export const useChatFormat = () => {
    const { i18n } = useTranslation();
    const language = asAppLanguage(i18n.language);
    const whole = new Intl.NumberFormat(language);
    const money = new Intl.NumberFormat(language, { style: 'currency', currency: 'USD', maximumFractionDigits: 2, minimumFractionDigits: 0 });
    const day = new Intl.DateTimeFormat(language, { dateStyle: 'medium', timeZone: 'UTC' });
    return {
        language,
        whole: (value: number) => whole.format(value),
        money: (value: number) => money.format(value),
        day: (iso: string) => day.format(new Date(`${iso}T00:00:00Z`)),
        text: (value: Text) => localizedText(value, language),
        list: (values: readonly string[]) => new Intl.ListFormat(language, { type: 'conjunction' }).formatToParts(values),
    };
};

export type ChatFormat = ReturnType<typeof useChatFormat>;

/**
 * **A colour faded to `opacity`**, by `color-mix`: it takes a CSS variable as
 * it is. (`theme.alpha` wants the colour's channel variable, which the
 * series colours don't have — the whole background would compute to none.)
 */
export const tint = (colour: string, opacity: number): string => `color-mix(in srgb, ${colour} ${Math.round(opacity * 100)}%, transparent)`;

/** The dark scheme on one subtree: the theme's own dark colours, whatever the reader picked. */
export const darkScheme = { 'data-mui-color-scheme': 'dark' } as const;

/** Corners by the look, in the theme's shape units: cards and panels. */
export const radiusOf = (look: Look): number => ({ sharp: 0.5, soft: 2, round: 3 })[look.corners];

/** Corners of a bubble or the composer: a pill under `round`. */
export const bubbleRadiusOf = (look: Look): number => ({ sharp: 0.75, soft: 2.5, round: 4 })[look.corners];

/** The headings' face by the look's `type`. */
export const headingFont = (look: Look) => (theme: Theme) =>
    look.type === 'serif'
        ? '"Iowan Old Style", "Palatino Linotype", Palatino, Georgia, "Times New Roman", serif'
        : look.type === 'mono'
          ? theme.typography.fontFamilyMonospace
          : theme.typography.fontFamily;

/** The accent: the look's series colour. */
export const accentOf = (look: Look) => (theme: Theme) => seriesColor(theme, look.slot);

const dividerOf = (theme: Theme): string => theme.vars?.palette.divider ?? theme.palette.divider;

/** What sits behind a new chat, by the look's `backdrop`: all the theme's, so it follows the scheme. */
export const backdropOf = (look: Look) => (theme: Theme) => {
    const accent = seriesColor(theme, look.slot);
    const fade = { maskImage: 'radial-gradient(ellipse 80% 70% at 50% 40%, black 30%, transparent 75%)' };
    switch (look.backdrop) {
        case 'glow':
            return { backgroundImage: `radial-gradient(ellipse 60% 45% at 50% 35%, ${tint(accent, 0.22)}, transparent 70%)` };
        case 'grid':
            return { backgroundImage: `linear-gradient(${dividerOf(theme)} 1px, transparent 1px), linear-gradient(90deg, ${dividerOf(theme)} 1px, transparent 1px)`, backgroundSize: '32px 32px', ...fade };
        case 'dots':
            return { backgroundImage: `radial-gradient(${dividerOf(theme)} 1.2px, transparent 1.6px)`, backgroundSize: '18px 18px', ...fade };
        case 'wash':
            return { backgroundImage: `linear-gradient(160deg, ${tint(accent, 0.2)}, transparent 45%), radial-gradient(ellipse 50% 50% at 100% 100%, ${tint(seriesColor(theme, look.slot + 2), 0.16)}, transparent 70%)` };
        case 'plain':
            return {};
    }
};

/** The send button's colours by the look's `send`. */
export const sendSx = (look: Look) => (theme: Theme) => {
    switch (look.send) {
        case 'primary':
            return { bgcolor: 'primary.main', color: 'primary.contrastText', '&:hover': { bgcolor: 'primary.dark' } };
        case 'ink':
            return { bgcolor: 'text.primary', color: 'background.paper', '&:hover': { bgcolor: 'text.secondary' } };
        case 'accent':
            // The accent as a fill under a dark glyph: the series colours are 3:1 on the page, an icon's need.
            return { bgcolor: seriesColor(theme, look.slot), color: 'background.paper', '&:hover': { bgcolor: tint(seriesColor(theme, look.slot), 0.8) } };
    }
};

/** The base path of every app, and an app's screen's address. */
export const AI_CHAT_BASE = '/templates/ai-chat';
export const chatScreenPath = (appId: string, screenId = ''): string => (screenId === '' ? `${AI_CHAT_BASE}/${appId}` : `${AI_CHAT_BASE}/${appId}/${screenId}`);
/** A conversation's address: under `c/`, whichever screen the chat is. */
export const CONVERSATION_SEGMENT = 'c';
export const conversationPath = (appId: string, conversationId: string): string => `${AI_CHAT_BASE}/${appId}/${CONVERSATION_SEGMENT}/${conversationId}`;

/** The address of an app's chat screen: its new chat. */
export const chatPathOf = (app: ChatApp): string => chatScreenPath(app.id, app.screens.find((screen) => screen.kind === 'chat')?.id ?? '');

/** The id of a screen's `h1`, which a move inside an app focuses. */
export const CHAT_HEADING_ID = 'chat-heading';
/** Where a message is typed, which a move from a new chat to its conversation focuses instead. */
export const COMPOSER_INPUT_ID = 'chat-composer-input';
