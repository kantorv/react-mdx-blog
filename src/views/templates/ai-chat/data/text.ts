import type { Text } from '../chatTypes';

/** Words in both languages: English first, then Hebrew. */
export const tx = (en: string, he: string): Text => ({ en, he });
