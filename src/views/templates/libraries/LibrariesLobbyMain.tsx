import { useLoaderData } from 'react-router';
import { useTranslation } from 'react-i18next';
import { TemplateLobby } from '../catalog/TemplateLobby';
import { useLibraryFormat } from './libraryFormat';
import { LIBRARIES_BASE, libraryPath } from './libraryIndex';
import { LibraryMark } from './LibraryParts';
import { LibraryPreview } from './LibraryPreview';
import type { Library } from './libraryTypes';

/**
 * **The libraries' lobby** (`/templates/libraries`): a card per library —
 * its page in miniature (`LibraryPreview`), its name (the link to it), what
 * it is, the real site it follows, and its version, licence and stars. The
 * route's loader brings the libraries' data.
 */
const LibrariesLobbyMain = () => {
    const { t } = useTranslation();
    const format = useLibraryFormat();
    const libraries = useLoaderData<readonly Library[]>();
    const list = new Intl.ListFormat(format.language, { type: 'conjunction' });
    return (
        <TemplateLobby
            lobby={LIBRARIES_BASE}
            title={t('templates.libraries.lobby.title')}
            intro={t('templates.libraries.lobby.intro', { count: libraries.length })}
            testId="libraries-lobby"
            footer={t('templates.libraries.invented')}
            cards={libraries.map((library) => ({
                id: library.id,
                name: library.name,
                to: libraryPath(library.id),
                picture: <LibraryPreview library={library} />,
                mark: <LibraryMark library={library} size={24} />,
                description: format.text(library.kind),
                meta: (
                    <>
                        {/* Each site's name isolated, so Latin names keep their order among Hebrew words. */}
                        {t('templates.libraries.lobby.follows')}{' '}
                        {list.formatToParts(library.follows).map((part, index) => (part.type === 'element' ? <bdi key={index}>{part.value}</bdi> : part.value))}
                        {' · '}
                        <bdi dir="ltr">v{library.version}</bdi> · <bdi dir="ltr">{library.license}</bdi> · {t('templates.libraries.lobby.stars', { stars: format.compact(library.stars) })}
                    </>
                ),
            }))}
        />
    );
};

export default LibrariesLobbyMain;
