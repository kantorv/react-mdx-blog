import type { SvgIconComponent } from '@mui/icons-material';
import BadgeRoundedIcon from '@mui/icons-material/BadgeRounded';
import CampaignRoundedIcon from '@mui/icons-material/CampaignRounded';
import ForumRoundedIcon from '@mui/icons-material/ForumRounded';
import LibraryBooksRoundedIcon from '@mui/icons-material/LibraryBooksRounded';
import LoginRoundedIcon from '@mui/icons-material/LoginRounded';
import RocketLaunchRoundedIcon from '@mui/icons-material/RocketLaunchRounded';
import ShoppingCartCheckoutRoundedIcon from '@mui/icons-material/ShoppingCartCheckoutRounded';
import SpaceDashboardRoundedIcon from '@mui/icons-material/SpaceDashboardRounded';
import StorefrontRoundedIcon from '@mui/icons-material/StorefrontRounded';
import WebRoundedIcon from '@mui/icons-material/WebRounded';
import { CHAT_INDEX } from '../ai-chat/chatIndex';
import { LIBRARY_INDEX } from '../libraries/libraryIndex';
import { STARTUP_INDEX } from '../startups/startupIndex';

/*
  **The templates' catalog** — every section of the Templates library, in the
  index's order (`/templates`, `TemplatesMain`): what it is called, what it
  shows, where its name goes (its own lobby, or its one page), its pages, and
  the drawing its card shows. The trail above every template page
  (`TemplateFrame`) reads it too, so a page knows its section. A new section
  is an entry here, its route and its sidebar folder; with a lobby, `lobby`
  is its address and `count` how many examples it holds.
*/

/** The drawings a catalog card can show (`TemplateThumb`): a page's layout in wireframe. */
export type ThumbKind =
    | 'signin'
    | 'checkout'
    | 'marketing'
    | 'dashboard'
    | 'crud'
    | 'marketplace'
    | 'scanner'
    | 'service'
    | 'serviceAgent'
    | 'guide'
    | 'library'
    | 'startup'
    | 'chat';

export type CatalogPage = { to: string; labelKey: string };

export type CatalogEntry = {
    id: string;
    /** Its name, a catalog key (the sidebar's where it has one). */
    titleKey: string;
    /** What it shows, a catalog key. */
    descriptionKey: string;
    icon: SvgIconComponent;
    thumb: ThumbKind;
    /** The drawing's accent, a series slot. */
    slot: number;
    /** Where its name goes: its lobby, or its first page. */
    to: string;
    /** It has a lobby of its own at `to`, of `count` examples. */
    lobby?: { count: number };
    /** Its pages, each a link on its card (absent: a single page). */
    pages?: readonly CatalogPage[];
    /** It opens inside the app's shell, with the sidebar, rather than on a page of its own. */
    inShell?: boolean;
};

export const TEMPLATES_BASE = '/templates';

export const TEMPLATE_CATALOG: readonly CatalogEntry[] = [
    {
        id: 'auth',
        titleKey: 'templates.catalog.auth.title',
        descriptionKey: 'templates.catalog.auth.description',
        icon: LoginRoundedIcon,
        thumb: 'signin',
        slot: 0,
        to: '/templates/sign-in',
        pages: [
            { to: '/templates/sign-in', labelKey: 'nav.signIn' },
            { to: '/templates/sign-up', labelKey: 'nav.signUp' },
            { to: '/templates/sign-in-side', labelKey: 'nav.signInSide' },
        ],
    },
    { id: 'checkout', titleKey: 'nav.checkout', descriptionKey: 'templates.catalog.checkout', icon: ShoppingCartCheckoutRoundedIcon, thumb: 'checkout', slot: 2, to: '/templates/checkout' },
    { id: 'marketing', titleKey: 'nav.marketing', descriptionKey: 'templates.catalog.marketing', icon: CampaignRoundedIcon, thumb: 'marketing', slot: 4, to: '/templates/marketing' },
    { id: 'dashboard', titleKey: 'nav.dashboard', descriptionKey: 'templates.catalog.dashboard', icon: SpaceDashboardRoundedIcon, thumb: 'dashboard', slot: 0, to: '/templates/dashboard', inShell: true },
    { id: 'employees', titleKey: 'nav.employees', descriptionKey: 'templates.catalog.employees', icon: BadgeRoundedIcon, thumb: 'crud', slot: 6, to: '/templates/employees', inShell: true },
    {
        id: 'skills-marketplace',
        titleKey: 'nav.folders.skillsMarketplace',
        descriptionKey: 'templates.catalog.skillsMarketplace',
        icon: StorefrontRoundedIcon,
        thumb: 'marketplace',
        slot: 3,
        to: '/templates/skills-marketplace',
        pages: [
            { to: '/templates/skills-marketplace', labelKey: 'nav.skillsHome' },
            { to: '/templates/skills-marketplace/browse', labelKey: 'nav.skillsBrowse' },
            { to: '/templates/skills-marketplace/plugins/review-crew', labelKey: 'nav.skillsListing' },
            { to: '/templates/skills-marketplace/product', labelKey: 'nav.skillsProduct' },
            { to: '/templates/skills-marketplace/skill', labelKey: 'nav.skillsSkill' },
        ],
    },
    {
        id: 'product-page',
        titleKey: 'nav.folders.productPage',
        descriptionKey: 'templates.catalog.productPage',
        icon: WebRoundedIcon,
        thumb: 'service',
        slot: 1,
        to: '/templates/product-page',
        lobby: { count: 4 },
    },
    {
        id: 'libraries',
        titleKey: 'nav.folders.libraries',
        descriptionKey: 'templates.catalog.libraries',
        icon: LibraryBooksRoundedIcon,
        thumb: 'library',
        slot: 5,
        to: '/templates/libraries',
        lobby: { count: LIBRARY_INDEX.length },
    },
    {
        id: 'startups',
        titleKey: 'nav.folders.startups',
        descriptionKey: 'templates.catalog.startups',
        icon: RocketLaunchRoundedIcon,
        thumb: 'startup',
        slot: 6,
        to: '/templates/startups',
        lobby: { count: STARTUP_INDEX.length },
    },
    {
        id: 'ai-chat',
        titleKey: 'nav.folders.aiChat',
        descriptionKey: 'templates.catalog.aiChat',
        icon: ForumRoundedIcon,
        thumb: 'chat',
        slot: 2,
        to: '/templates/ai-chat',
        lobby: { count: CHAT_INDEX.length },
    },
];

/**
 * **The trail above a template page**: the Templates index, then — on a page
 * inside a section with a lobby — that lobby. Empty on the index itself.
 */
export const templateTrail = (pathname: string): readonly { to: string; labelKey: string }[] => {
    if (pathname === TEMPLATES_BASE || !pathname.startsWith(`${TEMPLATES_BASE}/`)) return [];
    const home = { to: TEMPLATES_BASE, labelKey: 'nav.folders.templates' };
    const section = TEMPLATE_CATALOG.find((entry) => entry.lobby !== undefined && pathname.startsWith(`${entry.to}/`));
    return section === undefined ? [home] : [home, { to: section.to, labelKey: section.titleKey }];
};
