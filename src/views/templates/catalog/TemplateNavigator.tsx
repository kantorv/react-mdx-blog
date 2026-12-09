import { useEffect } from 'react';
import Divider from '@mui/material/Divider';
import Paper from '@mui/material/Paper';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import { useTheme } from '@mui/material/styles';
import { Link as RouterLink, useLocation, useNavigate } from 'react-router';
import { useTranslation } from 'react-i18next';
import { IconAction } from '../../../design-system/components/toolbars';
import { templateStepOf } from './templateNavigator';

/** Typing or editing owns the arrow keys; a modifier with them is the browser's or the system's. */
const isEditingTarget = (event: KeyboardEvent): boolean =>
    event.target instanceof HTMLElement &&
    (event.target.closest('input, textarea, select, [contenteditable="true"]') !== null || event.metaKey || event.ctrlKey || event.altKey);

/**
 * **The templates' navigator** — a floating pill at the page's bottom
 * corner (the bottom right in LTR): the previous and next template in
 * this page's folder, in the sidebar's order. The arrows are links, so a
 * click goes there; the arrow keys go too, while the reader is not typing.
 * At a folder's ends the arrow that has nowhere to go is disabled. It
 * renders nothing off the templates' pages.
 */
export const TemplateNavigator = () => {
    const { t } = useTranslation();
    const theme = useTheme();
    const { pathname } = useLocation();
    const navigate = useNavigate();
    const step = templateStepOf(pathname);
    const rtl = theme.direction === 'rtl';

    const previous = step?.previous;
    const next = step?.next;
    useEffect(() => {
        if (previous === undefined && next === undefined) return;
        const onKey = (event: KeyboardEvent) => {
            if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
            if (isEditingTarget(event)) return;
            // Under RTL the arrows point the other way: the left key is Next there.
            const forward = rtl === (event.key === 'ArrowLeft');
            const to = forward ? next : previous;
            if (to === undefined) return;
            event.preventDefault();
            void navigate(to);
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [navigate, next, previous, rtl]);

    if (step === null) return null;
    // Direction-bearing arrows flip by hand, so Previous always points at the line's start.
    const flip = { transform: rtl ? 'scaleX(-1)' : 'none' };
    return (
        <Paper
            component="nav"
            aria-label={t('templates.navigator.label')}
            data-testid="template-navigator"
            elevation={6}
            sx={{
                position: 'fixed',
                insetBlockEnd: 16,
                insetInlineEnd: 16,
                zIndex: 'speedDial',
                display: 'flex',
                alignItems: 'center',
                gap: 0.5,
                p: 0.5,
                borderRadius: 999,
                bgcolor: 'primary.main',
                color: 'primary.contrastText',
                '& .MuiIconButton-root': { color: 'inherit' },
                '& .MuiIconButton-root.Mui-disabled': { color: 'inherit', opacity: 0.45 },
            }}
        >
            <IconAction
                label={t('templates.navigator.previous')}
                {...(previous === undefined ? { disabled: true } : { link: { component: RouterLink, to: previous } })}
                testId="template-navigator-previous"
            >
                <ArrowBackRoundedIcon fontSize="small" sx={flip} />
            </IconAction>
            <Divider orientation="vertical" flexItem sx={{ borderColor: 'primary.contrastText', opacity: 0.35, my: 0.5 }} />
            <IconAction
                label={t('templates.navigator.next')}
                {...(next === undefined ? { disabled: true } : { link: { component: RouterLink, to: next } })}
                testId="template-navigator-next"
            >
                <ArrowForwardRoundedIcon fontSize="small" sx={flip} />
            </IconAction>
        </Paper>
    );
};
