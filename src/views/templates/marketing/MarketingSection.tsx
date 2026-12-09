import type { ReactNode } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

/**
 * **One section of the marketing page** — an `id` the page's own nav links
 * to (`#features`), named by its `h2`, with a line of intro under it.
 * `band`: set on the sunken background, a stripe across the page.
 */
export const MarketingSection = ({
    id,
    heading,
    intro,
    band = false,
    children,
}: {
    id: string;
    heading: string;
    intro: string;
    band?: boolean;
    children: ReactNode;
}) => (
    <Box
        component="section"
        id={id}
        aria-labelledby={`${id}-heading`}
        data-testid={`marketing-${id}`}
        sx={{
            // The anchor's target clears the page's top edge.
            scrollMarginTop: 16,
            py: { xs: 6, md: 9 },
            ...(band ? { bgcolor: 'background.sunken', borderRadius: 3, px: { xs: 2, sm: 4, md: 6 } } : {}),
        }}
    >
        <Box sx={{ maxWidth: 720, mx: 'auto', textAlign: 'center', mb: { xs: 4, md: 6 } }}>
            <Typography id={`${id}-heading`} component="h2" variant="h4" sx={{ fontWeight: 700, mb: 1.5 }}>
                {heading}
            </Typography>
            <Typography color="text.secondary">{intro}</Typography>
        </Box>
        {children}
    </Box>
);
