import { useLoaderData } from 'react-router';
import { useTranslation } from 'react-i18next';
import { TemplateLobby } from '../catalog/TemplateLobby';
import { useStartupFormat } from './startupFormat';
import { STARTUPS_BASE, startupPagePath } from './startupIndex';
import { StartupMark } from './StartupParts';
import { StartupPreview } from './StartupPreview';
import type { Startup } from './startupTypes';

/**
 * **The startups' gallery** (`/templates/startups`): every site as a card in
 * the shared lobby (`TemplateLobby`) — its home page in miniature, in its own
 * look (`StartupPreview`), its name (the link to it), what it is, the real
 * sites it follows and a link to each of its pages. The trail above every
 * site leads back here, and coming back puts the gallery where it was. The
 * route's loader brings all ten sites (`loadAllStartups`).
 */
const StartupsGalleryMain = () => {
    const { t } = useTranslation();
    const format = useStartupFormat();
    const startups = useLoaderData<readonly Startup[]>();
    const list = new Intl.ListFormat(format.language, { type: 'conjunction' });
    return (
        <TemplateLobby
            lobby={STARTUPS_BASE}
            title={t('templates.startups.gallery.title')}
            intro={t('templates.startups.gallery.intro', { count: startups.length })}
            testId="startups-gallery"
            footer={t('templates.startups.invented')}
            cards={startups.map((startup) => ({
                id: startup.id,
                name: startup.name,
                to: startupPagePath(startup.id, ''),
                picture: <StartupPreview startup={startup} />,
                mark: <StartupMark startup={startup} size={24} />,
                description: format.text(startup.kind),
                meta: (
                    <>
                        {/* Each site's name isolated, so Latin names keep their order among Hebrew words. */}
                        {t('templates.startups.gallery.follows')}{' '}
                        {list.formatToParts(startup.follows).map((part, index) => (part.type === 'element' ? <bdi key={index}>{part.value}</bdi> : part.value))}
                    </>
                ),
                links: startup.pages.map((page) => ({ to: startupPagePath(startup.id, page.id), label: format.text(page.nav) })),
                linksLabel: t('templates.startups.siteNav', { name: startup.name }),
            }))}
        />
    );
};

export default StartupsGalleryMain;
