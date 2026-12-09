import { useTranslation } from 'react-i18next';
import { StepCode } from './Illustrations';
import { STEP_CODE } from './productPageData';
import { ServicePage } from './ServicePage';
import { useStepStateLabel } from './serviceStates';

/**
 * **A microservice's product page** — a template, on the layout with no
 * sidebar (`ServicePage`), its picture **the code with each step's state**
 * (`StepCode`), after inngest.com.
 */
const ServiceMain = () => {
    const { t } = useTranslation();
    const stateLabel = useStepStateLabel();
    return (
        <ServicePage
            testId="product-service"
            picture={<StepCode lines={STEP_CODE} label={t('templates.productPage.service.codeLabel')} stateLabel={stateLabel} />}
        />
    );
};

export default ServiceMain;
