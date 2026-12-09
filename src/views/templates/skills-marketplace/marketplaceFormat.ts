import { useTranslation } from 'react-i18next';
import { asAppLanguage } from '../../../i18n';
import { localizedText, type LocalizedText } from '../../../lib/localizedText';

/** Where the marketplace's pages live. */
export const MARKETPLACE_BASE = '/templates/skills-marketplace';
export const BROWSE_PATH = `${MARKETPLACE_BASE}/browse`;
export const PRODUCT_PATH = `${MARKETPLACE_BASE}/product`;
export const listingPath = (id: string): string => `${MARKETPLACE_BASE}/plugins/${id}`;

/** The publisher's name, isolated: a Latin name ending in a full stop keeps it in place inside Hebrew words. */
export const isolate = (text: string): string => `\u2068${text}\u2069`;

/**
 * **The figures and data text in the reader's language**: counts in short
 * form ("438K"), ratings with one decimal, release dates, and a listing's
 * own words (its summary, its description) with English as the fallback.
 * Next to Hebrew words, show a figure in a `<bdi>`: `Intl` puts direction
 * marks inside it.
 */
export const useMarketplaceFormat = () => {
    const { i18n } = useTranslation();
    const language = asAppLanguage(i18n.language);
    const compact = new Intl.NumberFormat(language, { notation: 'compact', maximumFractionDigits: 1 });
    const whole = new Intl.NumberFormat(language);
    const rating = new Intl.NumberFormat(language, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    const day = new Intl.DateTimeFormat(language, { dateStyle: 'medium', timeZone: 'UTC' });
    return {
        language,
        compact: (value: number) => compact.format(value),
        whole: (value: number) => whole.format(value),
        rating: (value: number) => rating.format(value),
        day: (iso: string) => day.format(new Date(`${iso}T00:00:00Z`)),
        text: (value: LocalizedText) => localizedText(value, language),
    };
};
