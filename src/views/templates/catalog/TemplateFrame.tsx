import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded';
import { Fragment } from 'react';
import { Link as RouterLink, Outlet, useLocation } from 'react-router';
import { useTranslation } from 'react-i18next';
import { templateTrail } from './templateCatalog';

/**
 * **The frame of every template detail page** — a layout route inside the
 * shell (`routes.tsx`), beside the Templates sidebar: a trail back to the
 * Templates index and, inside a section with a lobby, to that lobby; then
 * the template, centred in what the sidebar leaves. The trail is the
 * templates' own chrome, not the template's: a real app built from one
 * drops it (and the sidebar, and the shell with it).
 */
export const TemplateFrame = () => {
    const { t } = useTranslation();
    const { pathname } = useLocation();
    const trail = templateTrail(pathname);
    return (
        <Box sx={{ flexGrow: 1, alignSelf: 'stretch', display: 'flex', flexDirection: 'column', minHeight: '100%' }}>
            {trail.length > 0 && (
                <Box component="nav" aria-label={t('templates.catalog.trail')} data-testid="template-trail" sx={{ width: '100%', maxWidth: 1200, alignSelf: 'center', pb: 1 }}>
                    <Box component="ol" sx={{ listStyle: 'none', m: 0, p: 0, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 0.5, fontSize: '0.875rem' }}>
                        {trail.map((crumb, index) => (
                            <Fragment key={crumb.to}>
                                {index > 0 && (
                                    <Box component="li" aria-hidden sx={{ display: 'flex', color: 'text.disabled' }}>
                                        <ChevronRightRoundedIcon fontSize="small" sx={{ '[dir=rtl] &': { transform: 'scaleX(-1)' } }} />
                                    </Box>
                                )}
                                <li>
                                    <Link component={RouterLink} to={crumb.to} underline="hover" color="text.secondary" sx={{ fontWeight: 600 }}>
                                        {t(crumb.labelKey)}
                                    </Link>
                                </li>
                            </Fragment>
                        ))}
                    </Box>
                </Box>
            )}
            <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <Outlet />
            </Box>
        </Box>
    );
};
