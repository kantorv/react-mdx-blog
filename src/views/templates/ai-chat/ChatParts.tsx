import { useId, useState, type ReactNode } from 'react';
import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import type { SxProps, Theme } from '@mui/material/styles';
import ExpandMoreRoundedIcon from '@mui/icons-material/ExpandMoreRounded';
import { seriesColor } from '../../../design-system/theme';
import { chatEntry } from './chatIndex';
import { headingFont, tint } from './chatSite';
import type { ChatApp } from './chatTypes';

/*
  Small pieces every screen of an app shares: its mark, the reader's
  avatar, and a fold (a button that opens what is under it).
*/

/** The app's mark: its icon on a tile of its accent. Decoration; its name is always beside it. */
export const ChatMark = ({ app, size = 28 }: { app: ChatApp; size?: number }) => {
    const Icon = chatEntry(app.id)?.icon;
    return (
        <Box
            aria-hidden
            sx={(theme) => ({
                width: size,
                height: size,
                flexShrink: 0,
                display: 'grid',
                placeItems: 'center',
                borderRadius: app.look.corners === 'sharp' ? 0.75 : app.look.corners === 'round' ? '50%' : 1.5,
                bgcolor: tint(seriesColor(theme, app.look.slot), 0.2),
                color: seriesColor(theme, app.look.slot),
                border: '1px solid',
                borderColor: tint(seriesColor(theme, app.look.slot), 0.45),
            })}
        >
            {Icon !== undefined && <Icon sx={{ fontSize: size * 0.62 }} />}
        </Box>
    );
};

/** The reader's initials on a round tile. Decoration. */
export const ReaderAvatar = ({ name, size = 28 }: { name: string; size?: number }) => (
    <Box
        aria-hidden
        sx={{
            width: size,
            height: size,
            flexShrink: 0,
            display: 'grid',
            placeItems: 'center',
            borderRadius: '50%',
            bgcolor: 'primary.main',
            color: 'primary.contrastText',
            fontSize: size * 0.4,
            fontWeight: 700,
        }}
    >
        {name
            .split(/\s+/)
            .map((part) => part[0])
            .slice(0, 2)
            .join('')}
    </Box>
);

/**
 * **A fold** — a quiet button (`aria-expanded`, `aria-controls`) over what
 * it opens: an answer's reasoning, its steps. The chevron turns when open.
 */
export const Fold = ({ label, icon, children, testId, defaultOpen = false }: { label: ReactNode; icon?: ReactNode; children: ReactNode; testId: string; defaultOpen?: boolean }) => {
    const [open, setOpen] = useState(defaultOpen);
    const id = useId();
    return (
        <Box data-testid={testId}>
            <ButtonBase
                aria-expanded={open}
                aria-controls={id}
                onClick={() => setOpen(!open)}
                data-testid={`${testId}-toggle`}
                sx={{
                    gap: 0.75,
                    px: 1,
                    py: 0.5,
                    mx: -1,
                    borderRadius: 1,
                    color: 'text.secondary',
                    fontSize: '0.875rem',
                    fontWeight: 500,
                    '&:hover': { color: 'text.primary', bgcolor: 'action.hover' },
                }}
            >
                {icon}
                {label}
                <ExpandMoreRoundedIcon
                    fontSize="small"
                    sx={(theme) => ({ transform: open ? 'rotate(180deg)' : 'none', transition: theme.transitions.create('transform', { duration: theme.transitions.duration.shortest }) })}
                />
            </ButtonBase>
            <Box id={id} hidden={!open} sx={{ mt: 1 }}>
                {open && children}
            </Box>
        </Box>
    );
};

/** A title in the app's face. */
export const AppHeading = ({ app, children, sx, ...rest }: { app: ChatApp; children: ReactNode; sx?: SxProps<Theme> } & Record<string, unknown>) => (
    <Box {...rest} sx={[{ fontFamily: headingFont(app.look), fontWeight: app.look.type === 'serif' ? 500 : 700, letterSpacing: app.look.type === 'sans' ? '-0.02em' : 0 }, ...(Array.isArray(sx) ? sx : [sx])]}>
        {children}
    </Box>
);
