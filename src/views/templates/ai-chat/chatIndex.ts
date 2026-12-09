import type { SvgIconComponent } from '@mui/icons-material';
import CompareArrowsRoundedIcon from '@mui/icons-material/CompareArrowsRounded';
import DashboardRoundedIcon from '@mui/icons-material/DashboardRounded';
import FavoriteBorderRoundedIcon from '@mui/icons-material/FavoriteBorderRounded';
import FireplaceRoundedIcon from '@mui/icons-material/FireplaceRounded';
import HandymanRoundedIcon from '@mui/icons-material/HandymanRounded';
import HistoryEduRoundedIcon from '@mui/icons-material/HistoryEduRounded';
import ScienceRoundedIcon from '@mui/icons-material/ScienceRounded';
import SupportAgentRoundedIcon from '@mui/icons-material/SupportAgentRounded';
import TravelExploreRoundedIcon from '@mui/icons-material/TravelExploreRounded';
import WbTwilightRoundedIcon from '@mui/icons-material/WbTwilightRounded';
export { AI_CHAT_BASE, chatScreenPath } from './chatSite';

/**
 * **The AI chat apps' index**: each made-up app's id (its address), its name
 * and its mark. Small on purpose: the sidebar reads it (`navItems`), so it is
 * in the entry chunk; each app's words, look and screens load with the route
 * (`data/load.ts`). The order is the sidebar's and the lobby's.
 */
export const CHAT_INDEX = [
    { id: 'halden', name: 'Halden', icon: WbTwilightRoundedIcon },
    { id: 'quarry', name: 'Quarry', icon: TravelExploreRoundedIcon },
    { id: 'forge', name: 'Forge', icon: HandymanRoundedIcon },
    { id: 'margin', name: 'Quill & Margin', icon: HistoryEduRoundedIcon },
    { id: 'kindred', name: 'Kindred', icon: FavoriteBorderRoundedIcon },
    { id: 'duel', name: 'Duel', icon: CompareArrowsRoundedIcon },
    { id: 'fieldnote', name: 'Fieldnote', icon: ScienceRoundedIcon },
    { id: 'helpdesk', name: 'Helpdesk Pal', icon: SupportAgentRoundedIcon },
    { id: 'hearth', name: 'Hearth', icon: FireplaceRoundedIcon },
    { id: 'paneboard', name: 'Paneboard', icon: DashboardRoundedIcon },
] as const satisfies readonly { id: string; name: string; icon: SvgIconComponent }[];

export type ChatAppId = (typeof CHAT_INDEX)[number]['id'];

export const chatEntry = (id: string) => CHAT_INDEX.find((entry) => entry.id === id);
