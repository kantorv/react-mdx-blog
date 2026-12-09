import type { SvgIconComponent } from '@mui/icons-material';
import AutoStoriesRoundedIcon from '@mui/icons-material/AutoStoriesRounded';
import CloudQueueRoundedIcon from '@mui/icons-material/CloudQueueRounded';
import EmailRoundedIcon from '@mui/icons-material/EmailRounded';
import FingerprintRoundedIcon from '@mui/icons-material/FingerprintRounded';
import GridViewRoundedIcon from '@mui/icons-material/GridViewRounded';
import LocalFireDepartmentRoundedIcon from '@mui/icons-material/LocalFireDepartmentRounded';
import PetsRoundedIcon from '@mui/icons-material/PetsRounded';
import SchemaRoundedIcon from '@mui/icons-material/SchemaRounded';
import SyncAltRoundedIcon from '@mui/icons-material/SyncAltRounded';
import TimelineRoundedIcon from '@mui/icons-material/TimelineRounded';

/**
 * **The startup sites' index**: each made-up startup's id (its address), its
 * name and its mark. Small on purpose: the sidebar reads it (`navItems`), so
 * it is in the entry chunk; each site's words, look and pages load with the
 * route (`data/`, the route's `lazy`). The order is the sidebar's.
 */
export const STARTUP_INDEX = [
    { id: 'tracewell', name: 'Tracewell', icon: TimelineRoundedIcon },
    { id: 'lumen', name: 'Lumen', icon: EmailRoundedIcon },
    { id: 'keystone', name: 'Keystone', icon: FingerprintRoundedIcon },
    { id: 'driftwood', name: 'Driftwood', icon: CloudQueueRoundedIcon },
    { id: 'relay', name: 'Relay', icon: SyncAltRoundedIcon },
    { id: 'gridlock', name: 'Gridlock', icon: GridViewRoundedIcon },
    { id: 'plate', name: 'Plate', icon: SchemaRoundedIcon },
    { id: 'northlight', name: 'Northlight Lab', icon: AutoStoriesRoundedIcon },
    { id: 'burrow', name: 'Burrow', icon: PetsRoundedIcon },
    { id: 'kindling', name: 'Kindling', icon: LocalFireDepartmentRoundedIcon },
] as const satisfies readonly { id: string; name: string; icon: SvgIconComponent }[];

export type StartupId = (typeof STARTUP_INDEX)[number]['id'];

export const STARTUPS_BASE = '/templates/startups';
/** A site's page: its home at `/templates/startups/<id>`, the rest under it. */
export const startupPagePath = (id: string, pageId: string): string => (pageId === '' ? `${STARTUPS_BASE}/${id}` : `${STARTUPS_BASE}/${id}/${pageId}`);
export const startupEntry = (id: string) => STARTUP_INDEX.find((entry) => entry.id === id);
