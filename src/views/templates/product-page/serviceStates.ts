import { useTranslation } from 'react-i18next';
import type { StepState } from './productPageData';

/** A step's state in words: "Completed", "Retrying 2/4" — what the service pages' badges say. */
export const useStepStateLabel = () => {
    const { t } = useTranslation();
    return (state: StepState, attempt?: string): string =>
        attempt !== undefined && state === 'running'
            ? t('templates.productPage.service.states.retrying', { attempt })
            : t(`templates.productPage.service.states.${state}`);
};
