import type { ReactNode } from 'react';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useOwnPageHeading } from '../main/pageTitle';

/**
 * **The card the sign-in and sign-up templates sit in** — the page's own
 * `h1` and the form under it, centred by the templates' frame.
 */
export const AuthCard = ({ title, children, testId }: { title: string; children: ReactNode; testId: string }) => {
    useOwnPageHeading();
    return (
        <Paper variant="outlined" data-testid={testId} sx={{ width: '100%', maxWidth: 440, p: { xs: 3, sm: 4 }, borderRadius: 2 }}>
            <Stack spacing={3}>
                <Typography component="h1" variant="h4" sx={{ fontWeight: 700 }}>
                    {title}
                </Typography>
                {children}
            </Stack>
        </Paper>
    );
};
