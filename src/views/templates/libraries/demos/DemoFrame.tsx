import type { ReactNode } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

/** A live demo's frame: a card with its title (an `h3`) over the demo. */
export const DemoFrame = ({ title, children, testId }: { title: string; children: ReactNode; testId: string }) => (
    <Box data-testid={testId} sx={{ p: { xs: 2, md: 3 }, borderRadius: 3, border: '1px solid', borderColor: 'divider', bgcolor: 'background.paper', boxShadow: 6 }}>
        <Typography component="h3" variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>
            {title}
        </Typography>
        {children}
    </Box>
);
