import { useTranslation } from 'react-i18next';
import { asAppLanguage } from '../../../i18n';
import { localizedText } from '../../../lib/localizedText';
import type { Text } from './startupTypes';

/** A startup site's words, prices, numbers and dates in the reader's language. */
export const useStartupFormat = () => {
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
    };
};

export type StartupFormat = ReturnType<typeof useStartupFormat>;
