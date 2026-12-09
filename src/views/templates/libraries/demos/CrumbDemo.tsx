import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useTranslation } from 'react-i18next';
import { useSnackbar, type SnackbarMessage } from '../../../../design-system/components/feedback';
import { DemoFrame } from './DemoFrame';

const KINDS = ['default', 'success', 'info', 'warning', 'error', 'action', 'promise'] as const;

/**
 * **Crumb's live demo**: a button per kind of toast, each showing a real one
 * through the app's own snackbar queue (`useSnackbar`) — what the made-up
 * library would draw. "Promise" shows a waiting toast, then its outcome.
 */
const CrumbDemo = () => {
    const { t } = useTranslation();
    const { show } = useSnackbar();
    const say = (key: string) => t(`templates.libraries.demos.crumb.toasts.${key}`);
    const toast = (kind: (typeof KINDS)[number]) => {
        const messages: Record<(typeof KINDS)[number], SnackbarMessage> = {
            default: { message: say('default') },
            success: { message: say('success'), severity: 'success' },
            info: { message: say('info'), severity: 'info' },
            warning: { message: say('warning'), severity: 'warning' },
            error: { message: say('error'), severity: 'error' },
            action: { message: say('action'), action: { label: say('undo'), onClick: () => show({ message: say('undone'), severity: 'info' }) } },
            promise: { message: say('saving'), duration: 1500 },
        };
        show(messages[kind]);
        if (kind === 'promise') show({ message: say('saved'), severity: 'success' });
    };
    return (
        <DemoFrame title={t('templates.libraries.demos.crumb.title')} testId="crumb-demo">
            <Stack direction="row" useFlexGap role="group" aria-label={t('templates.libraries.demos.crumb.kinds')} sx={{ flexWrap: 'wrap', gap: 1 }}>
                {KINDS.map((kind) => (
                    <Button key={kind} variant={kind === 'default' ? 'contained' : 'outlined'} onClick={() => toast(kind)} data-testid={`crumb-${kind}`}>
                        {t(`templates.libraries.demos.crumb.kind.${kind}`)}
                    </Button>
                ))}
            </Stack>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
                {t('templates.libraries.demos.crumb.hint')}
            </Typography>
        </DemoFrame>
    );
};

export default CrumbDemo;
