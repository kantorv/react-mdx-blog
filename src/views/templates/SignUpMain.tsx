import { Link as RouterLink } from 'react-router';
import { useTranslation } from 'react-i18next';
import { SignUpForm } from '../../blocks/auth';
import { AuthCard } from './AuthCard';
import { TEMPLATE_PROVIDERS, useTemplateRequest } from './templateShared';

/**
 * **Sign up** — a template, the sign-in page's twin: the card on a page with
 * no sidebar, `SignUpForm` in it, and a link back to signing in. Nothing is
 * sent; a snackbar says what a real app would do. To make it real, call the
 * app's auth client instead of `run`, pass its refusal (an address already
 * taken) to the form's `error`, and navigate on success.
 */
const SignUpMain = () => {
    const { t } = useTranslation();
    const { busy, run, provider, show } = useTemplateRequest();

    return (
        <AuthCard title={t('pages.signUp')} testId="sign-up-card">
            <SignUpForm
                onSubmit={({ email }) => run(() => show({ message: t('templates.signUp.created', { email }), severity: 'success' }))}
                busy={busy}
                providers={TEMPLATE_PROVIDERS}
                onProvider={provider}
                signInLink={{ component: RouterLink, to: '/templates/sign-in' }}
                testId="sign-up-form"
            />
        </AuthCard>
    );
};

export default SignUpMain;
