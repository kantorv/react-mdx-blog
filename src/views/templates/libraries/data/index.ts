import type { Library } from '../libraryTypes';
import { cachet } from './cachet';
import { crumb } from './crumb';
import { facet } from './facet';
import { ferrule } from './ferrule';
import { kiln } from './kiln';
import { mend } from './mend';
import { shipwright } from './shipwright';
import { strata } from './strata';
import { tachyon } from './tachyon';
import { tiller } from './tiller';

/** Every library page's data, in the sidebar's order (`LIBRARY_INDEX`). Loaded with the page, not the app. */
export const LIBRARIES: readonly Library[] = [kiln, tachyon, strata, crumb, facet, cachet, mend, ferrule, shipwright, tiller];

export const libraryById = (id: string): Library | undefined => LIBRARIES.find((library) => library.id === id);
