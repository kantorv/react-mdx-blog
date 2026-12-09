import { useEffect, useRef, useState } from 'react';
import GitHubIcon from '@mui/icons-material/GitHub';
import GoogleIcon from '@mui/icons-material/Google';
import { useTranslation } from 'react-i18next';
import type { AuthProvider } from '../../blocks/auth';
import { useSnackbar } from '../../design-system/components/feedback';

/*
  What the templates share: the providers the sign-in and sign-up pages
  offer, and the pretend server every template "sends" to. A real screen replaces both with the
  app's auth client.
*/

/** The providers' names are brands, shown as written in every language. */
export const TEMPLATE_PROVIDERS: readonly AuthProvider[] = [
    { id: 'google', name: 'Google', icon: <GoogleIcon fontSize="small" /> },
    { id: 'github', name: 'GitHub', icon: <GitHubIcon fontSize="small" /> },
];

/** How long the templates pretend to wait for the server, so the busy state shows. A real screen awaits its client. */
export const TEMPLATE_DELAY_MS = 600;

/**
 * **A pretend request**: `run(done)` is busy for `TEMPLATE_DELAY_MS`, then
 * calls `done` — and `provider(id)` says, in a snackbar, that the provider's
 * flow would start. Cleared on unmount.
 */
export const useTemplateRequest = () => {
    const { t } = useTranslation();
    const { show } = useSnackbar();
    const [busy, setBusy] = useState(false);
    const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
    useEffect(() => () => clearTimeout(timer.current), []);

    const run = (done: () => void) => {
        setBusy(true);
        timer.current = setTimeout(() => {
            setBusy(false);
            done();
        }, TEMPLATE_DELAY_MS);
    };
    const provider = (id: string) =>
        show({
            message: t('templates.provider', { name: TEMPLATE_PROVIDERS.find((p) => p.id === id)?.name ?? id }),
            severity: 'info',
        });
    return { busy, run, provider, show };
};
