import type { ChatApp } from '../chatTypes';
import { duel } from './duel';
import { fieldnote } from './fieldnote';
import { forge } from './forge';
import { halden } from './halden';
import { hearth } from './hearth';
import { helpdesk } from './helpdesk';
import { kindred } from './kindred';
import { margin } from './margin';
import { paneboard } from './paneboard';
import { quarry } from './quarry';

/** Every app's data at once, in the sidebar's order (`CHAT_INDEX`) — for the tests; a screen loads one app (`load.ts`). */
export const CHAT_APPS: readonly ChatApp[] = [halden, quarry, forge, margin, kindred, duel, fieldnote, helpdesk, hearth, paneboard];
