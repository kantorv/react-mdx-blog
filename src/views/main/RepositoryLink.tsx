import GitHubIcon from '@mui/icons-material/GitHub';
import { useTranslation } from 'react-i18next';
import { IconAction } from '../../design-system/components/toolbars';
import { SHELL_OPTIONS } from './shellOptions';

/**
 * **The site's source** — a GitHub icon at the end of both layouts' headers
 * (`Layout.tsx`, `FullPageLayout.tsx`), linking to `SHELL_OPTIONS.repositoryUrl`
 * in a new tab (another site; its name says so). Nothing when the option is
 * `undefined`.
 */
export const RepositoryLink = () => {
    const { t } = useTranslation();
    if (SHELL_OPTIONS.repositoryUrl === undefined) return null;
    return (
        <IconAction
            label={t('shell.sourceCode')}
            link={{ href: SHELL_OPTIONS.repositoryUrl, target: '_blank', rel: 'noopener noreferrer' }}
            testId="layout-repository-link"
        >
            <GitHubIcon fontSize="small" />
        </IconAction>
    );
};
