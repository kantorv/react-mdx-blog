import Box from '@mui/material/Box';
import { useTranslation } from 'react-i18next';
import { TemplateLobby } from './TemplateLobby';
import { TemplateThumb } from './TemplateThumb';
import { TEMPLATE_CATALOG, TEMPLATES_BASE } from './templateCatalog';

/**
 * **The Templates index** (`/templates`, the sidebar's Templates folder
 * itself): a card per section of the library (`TEMPLATE_CATALOG`) — its page
 * as a wireframe, its name (to its lobby, or its one page), what it shows,
 * how many examples a lobby holds, and its pages. Every template page has a
 * trail back here (`TemplateFrame`); coming back puts the index where it was.
 */
const TemplatesMain = () => {
    const { t } = useTranslation();
    return (
        <TemplateLobby
            lobby={TEMPLATES_BASE}
            title={t('templates.catalog.title')}
            intro={t('templates.catalog.intro')}
            testId="templates-index"
            cards={TEMPLATE_CATALOG.map((entry) => {
                const Icon = entry.icon;
                const name = t(entry.titleKey);
                return {
                    id: entry.id,
                    name,
                    to: entry.to,
                    picture: <TemplateThumb kind={entry.thumb} slot={entry.slot} />,
                    mark: (
                        <Box sx={{ display: 'flex', color: 'primary.main' }}>
                            <Icon aria-hidden fontSize="small" />
                        </Box>
                    ),
                    description: t(entry.descriptionKey),
                    meta: entry.lobby !== undefined ? t('templates.catalog.examples', { count: entry.lobby.count }) : entry.pages !== undefined ? t('templates.catalog.pages', { count: entry.pages.length }) : undefined,
                    tag: entry.inShell ? t('templates.catalog.inShell') : undefined,
                    links: entry.pages?.map((page) => ({ to: page.to, label: t(page.labelKey) })),
                    linksLabel: t('templates.catalog.pagesOf', { name }),
                };
            })}
        />
    );
};

export default TemplatesMain;
