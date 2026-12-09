import { useState } from 'react';
import { Link as RouterLink } from 'react-router';
import { useTranslation } from 'react-i18next';
import { ResetPasswordDialog, SignInForm } from '../../blocks/auth';
import { AuthCard } from './AuthCard';
import { TEMPLATE_PROVIDERS, useTemplateRequest } from './templateShared';

/**
 * **The sign-in card** — the page's `h1`, `SignInForm` and the reset dialog,
 * for both sign-in templates (`SignInMain`, `SignInSideMain`). Nothing is
 * sent: each action says, in a snackbar, what a real app would do there. To
 * make it real, call the app's auth client instead of `run`, pass its refusal
 * to the form's `error`, and navigate on success; wire `onProvider` to the
 * provider's flow.
 */
export const SignInCard = () => {
    const { t } = useTranslation();
    const { busy, run, provider, show } = useTemplateRequest();
    const [resetFor, setResetFor] = useState<string | null>(null);

    return (
        <AuthCard title={t('pages.signIn')} testId="sign-in-card">
            <SignInForm
                onSubmit={({ email }) => run(() => show({ message: t('templates.signIn.signedIn', { email }), severity: 'success' }))}
                busy={busy}
                onForgotPassword={setResetFor}
                providers={TEMPLATE_PROVIDERS}
                onProvider={provider}
                signUpLink={{ component: RouterLink, to: '/templates/sign-up' }}
                testId="sign-in-form"
            />
            <ResetPasswordDialog
                open={resetFor !== null}
                initialEmail={resetFor ?? ''}
                onClose={() => setResetFor(null)}
                onSubmit={(email) => {
                    setResetFor(null);
                    show({ message: t('templates.signIn.resetSent', { email }), severity: 'success' });
                }}
                testId="sign-in-reset"
            />
        </AuthCard>
    );
};
