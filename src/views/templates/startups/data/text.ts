import type { Text } from '../startupTypes';

/** Words in both languages: English first, then Hebrew. */
export const tx = (en: string, he: string): Text => ({ en, he });
