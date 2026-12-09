import type { SvgIconComponent } from '@mui/icons-material';
import AllInclusiveRoundedIcon from '@mui/icons-material/AllInclusiveRounded';
import AutoAwesomeMosaicRoundedIcon from '@mui/icons-material/AutoAwesomeMosaicRounded';
import BoltRoundedIcon from '@mui/icons-material/BoltRounded';
import CachedRoundedIcon from '@mui/icons-material/CachedRounded';
import HealingRoundedIcon from '@mui/icons-material/HealingRounded';
import LayersRoundedIcon from '@mui/icons-material/LayersRounded';
import NotificationsRoundedIcon from '@mui/icons-material/NotificationsRounded';
import SailingRoundedIcon from '@mui/icons-material/SailingRounded';
import StorageRoundedIcon from '@mui/icons-material/StorageRounded';
import WhatshotRoundedIcon from '@mui/icons-material/WhatshotRounded';

/**
 * **The library pages' index**: each made-up library's id (its address), its
 * name, its mark and its colour (a series slot, `seriesColor`). Small on
 * purpose: the sidebar reads it (`navItems`), so it is in the entry chunk;
 * each page's words and data load with the page (`data/`, the route's `lazy`).
 * The order is the sidebar's.
 */
export const LIBRARY_INDEX = [
    { id: 'kiln', name: 'Kiln', icon: WhatshotRoundedIcon, slot: 1 },
    { id: 'tachyon', name: 'Tachyon', icon: BoltRoundedIcon, slot: 4 },
    { id: 'strata', name: 'Strata', icon: LayersRoundedIcon, slot: 0 },
    { id: 'crumb', name: 'Crumb', icon: NotificationsRoundedIcon, slot: 3 },
    { id: 'facet', name: 'Facet', icon: AutoAwesomeMosaicRoundedIcon, slot: 6 },
    { id: 'cachet', name: 'Cachet', icon: CachedRoundedIcon, slot: 7 },
    { id: 'mend', name: 'Mend', icon: HealingRoundedIcon, slot: 5 },
    { id: 'ferrule', name: 'Ferrule', icon: AllInclusiveRoundedIcon, slot: 2 },
    { id: 'shipwright', name: 'Shipwright', icon: SailingRoundedIcon, slot: 0 },
    { id: 'tiller', name: 'Tiller', icon: StorageRoundedIcon, slot: 5 },
] as const satisfies readonly { id: string; name: string; icon: SvgIconComponent; slot: number }[];

export type LibraryId = (typeof LIBRARY_INDEX)[number]['id'];

export const LIBRARIES_BASE = '/templates/libraries';
export const libraryPath = (id: string): string => `${LIBRARIES_BASE}/${id}`;
export const libraryEntry = (id: string) => LIBRARY_INDEX.find((entry) => entry.id === id);
