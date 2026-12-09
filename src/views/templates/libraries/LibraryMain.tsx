import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { Link as RouterLink, useParams } from 'react-router';
import { useTranslation } from 'react-i18next';
import { MissState } from '../../../design-system/components/states';
import { useOwnPageHeading, usePageTitle } from '../../main/pageTitle';
import { libraryById } from './data';
import { LIBRARY_INDEX, libraryPath } from './libraryIndex';
import { useLibraryFormat } from './libraryFormat';
import { LibraryBar, LibraryFooter } from './LibraryParts';
import { LibraryHero, LibrarySection } from './LibrarySections';
import type { Library } from './libraryTypes';

/**
 * **A JavaScript library's landing page** — a template, on the layout with no
 * sidebar, one route for all of them (`/templates/libraries/:libraryId`). Ten
 * made-up libraries (`data/`), each after a real library's site: its bar
 * (mark, version, the sections it names, GitHub, "Get started"), a hero in
 * the layout its data asks for (centred, split with a picture, or a
 * documentation home with badges) with the install command, then its
 * sections in order (`LibrarySection`: features, code beside words, logos,
 * figures, benchmarks, before and after, a comparison table, steps, quotes,
 * sponsors, questions, releases, sizes, requirements, ecosystem, a prompt
 * for agents, tools, a roadmap, a live demo) and a closing call to install.
 * Its name joins the page title. An unknown id is a miss with a way to the
 * first library. The sources it follows are in `README.md`.
 */
const LibraryMain = () => {
    const { libraryId = '' } = useParams();
    const library = libraryById(libraryId);
    usePageTitle(library?.name);
    // The keyed page starts each library afresh: its tabs, its open question, its demo.
    return library === undefined ? <LibraryMiss /> : <LibraryPage key={library.id} library={library} />;
};

const LibraryMiss = () => {
    const { t } = useTranslation();
    useOwnPageHeading();
    return (
        <Box sx={{ width: '100%', maxWidth: 1160, alignSelf: 'center', py: 4 }}>
            <Typography component="h1" variant="h4" sx={{ fontWeight: 700, mb: 2 }}>
                {t('templates.libraries.missingTitle')}
            </Typography>
            <MissState backLabel={t('templates.libraries.backToFirst', { name: LIBRARY_INDEX[0].name })} backLink={{ component: RouterLink, to: libraryPath(LIBRARY_INDEX[0].id) }} testId="library-missing">
                {t('templates.libraries.missing')}
            </MissState>
        </Box>
    );
};

const LibraryPage = ({ library }: { library: Library }) => {
    const format = useLibraryFormat();
    const links = library.sections.flatMap((section) => (section.nav === undefined ? [] : [{ href: `#${section.id}`, label: format.text(section.nav) }]));
    // Code-beside-words sections alternate sides across the whole page, not each from the start.
    const flipStarts = library.sections.reduce<{ rows: number; flips: boolean[] }>(
        (acc, section) => ({
            rows: acc.rows + (section.kind === 'featureCode' ? section.items.length : 0),
            flips: [...acc.flips, acc.rows % 2 === 1],
        }),
        { rows: 0, flips: [] },
    ).flips;
    return (
        <Box data-testid={`library-${library.id}`} sx={{ width: '100%', maxWidth: 1160, alignSelf: 'center', pb: 4 }}>
            <LibraryBar library={library} links={links} />
            <LibraryHero library={library} />
            {library.sections.map((section, index) => (
                <LibrarySection key={section.id} section={section} library={library} flipStart={flipStarts[index]} />
            ))}
            <LibraryFooter library={library} />
        </Box>
    );
};

export default LibraryMain;
