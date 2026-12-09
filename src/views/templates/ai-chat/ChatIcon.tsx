import { createElement } from 'react';
import type { SvgIconProps } from '@mui/material/SvgIcon';
import { chatIcon } from './chatIcons';

/** **An icon by its name** (`chatIcons.ts`): what an app's data names a step, a mode, a screen or a card by. */
export const ChatIcon = ({ name, ...props }: { name: string } & SvgIconProps) => createElement(chatIcon(name), props);
