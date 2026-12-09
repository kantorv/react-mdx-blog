import { useTranslation } from 'react-i18next';
import { asAppLanguage } from '../../../i18n';
import { localizedText } from '../../../lib/localizedText';
import type { Figure, Text } from './libraryTypes';

/** A library page's numbers, dates and words in the reader's language. */
export const useLibraryFormat = () => {
    const { t, i18n } = useTranslation();
    const language = asAppLanguage(i18n.language);
    const compact = new Intl.NumberFormat(language, { notation: 'compact', maximumFractionDigits: 1 });
    const whole = new Intl.NumberFormat(language);
    const decimal = new Intl.NumberFormat(language, { maximumFractionDigits: 2 });
    const percent = new Intl.NumberFormat(language, { style: 'percent', maximumFractionDigits: 1 });
    const month = new Intl.DateTimeFormat(language, { dateStyle: 'medium', timeZone: 'UTC' });
    const figure = (value: number, unit: Figure['unit']): string => {
        switch (unit) {
            case 'compact':
                return compact.format(value);
            case 'whole':
                return whole.format(value);
            case 'kb':
                return t('templates.libraries.kb', { size: decimal.format(value) });
            case 'times':
                return t('templates.libraries.times', { count: decimal.format(value) });
            case 'percent':
                return percent.format(value / 100);
        }
    };
    return {
        language,
        figure,
        decimal: (value: number) => decimal.format(value),
        compact: (value: number) => compact.format(value),
        day: (iso: string) => month.format(new Date(`${iso}T00:00:00Z`)),
        text: (value: Text) => localizedText(value, language),
    };
};
