import { useTranslation } from 'react-i18next';
import { AgentTerminal } from './AgentTerminal';
import { SAMPLE_SESSION } from './agentSession';
import { ServicePage } from './ServicePage';

/**
 * **The microservice's page with an agent at work** — the same page as
 * `ServiceMain` (`ServicePage`), its picture a **Claude Code session
 * replayed as text** (`AgentTerminal` over `agentSession.ts`): the user's
 * request typed, the spinner and its verb, the agent's words streamed, each
 * tool call blinking until done, then "Churned for 54s" — after
 * agent-log-gif's GIFs (this folder's `README.md`).
 */
const ServiceAgentMain = () => {
    const { t } = useTranslation();
    return (
        <ServicePage
            testId="product-service-agent"
            picture={
                <AgentTerminal
                    script={SAMPLE_SESSION}
                    title="~/stepline — claude"
                    label={t('templates.productPage.service.agent.label')}
                    pauseLabel={t('templates.productPage.service.agent.pause')}
                    playLabel={t('templates.productPage.service.agent.play')}
                    testId="agent-terminal"
                />
            }
        />
    );
};

export default ServiceAgentMain;
