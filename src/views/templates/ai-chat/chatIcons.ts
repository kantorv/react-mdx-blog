import type { SvgIconComponent } from '@mui/icons-material';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';
import AutoStoriesRoundedIcon from '@mui/icons-material/AutoStoriesRounded';
import BoltRoundedIcon from '@mui/icons-material/BoltRounded';
import BrushRoundedIcon from '@mui/icons-material/BrushRounded';
import BugReportRoundedIcon from '@mui/icons-material/BugReportRounded';
import CalculateRoundedIcon from '@mui/icons-material/CalculateRounded';
import ChatBubbleOutlineRoundedIcon from '@mui/icons-material/ChatBubbleOutlineRounded';
import CodeRoundedIcon from '@mui/icons-material/CodeRounded';
import CompareArrowsRoundedIcon from '@mui/icons-material/CompareArrowsRounded';
import DescriptionRoundedIcon from '@mui/icons-material/DescriptionRounded';
import EditNoteRoundedIcon from '@mui/icons-material/EditNoteRounded';
import EmojiEventsRoundedIcon from '@mui/icons-material/EmojiEventsRounded';
import ExploreRoundedIcon from '@mui/icons-material/ExploreRounded';
import FavoriteRoundedIcon from '@mui/icons-material/FavoriteRounded';
import FolderRoundedIcon from '@mui/icons-material/FolderRounded';
import GavelRoundedIcon from '@mui/icons-material/GavelRounded';
import HeadsetMicRoundedIcon from '@mui/icons-material/HeadsetMicRounded';
import HomeRoundedIcon from '@mui/icons-material/HomeRounded';
import ImageRoundedIcon from '@mui/icons-material/ImageRounded';
import InsightsRoundedIcon from '@mui/icons-material/InsightsRounded';
import LanguageRoundedIcon from '@mui/icons-material/LanguageRounded';
import LightbulbRoundedIcon from '@mui/icons-material/LightbulbRounded';
import LocalShippingRoundedIcon from '@mui/icons-material/LocalShippingRounded';
import LockRoundedIcon from '@mui/icons-material/LockRounded';
import MemoryRoundedIcon from '@mui/icons-material/MemoryRounded';
import MenuBookRoundedIcon from '@mui/icons-material/MenuBookRounded';
import PaymentsRoundedIcon from '@mui/icons-material/PaymentsRounded';
import PersonRoundedIcon from '@mui/icons-material/PersonRounded';
import PsychologyRoundedIcon from '@mui/icons-material/PsychologyRounded';
import PublicRoundedIcon from '@mui/icons-material/PublicRounded';
import ReceiptLongRoundedIcon from '@mui/icons-material/ReceiptLongRounded';
import RestaurantRoundedIcon from '@mui/icons-material/RestaurantRounded';
import SchoolRoundedIcon from '@mui/icons-material/SchoolRounded';
import ScienceRoundedIcon from '@mui/icons-material/ScienceRounded';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import SettingsRoundedIcon from '@mui/icons-material/SettingsRounded';
import ShareRoundedIcon from '@mui/icons-material/ShareRounded';
import SpaRoundedIcon from '@mui/icons-material/SpaRounded';
import StorageRoundedIcon from '@mui/icons-material/StorageRounded';
import TableChartRoundedIcon from '@mui/icons-material/TableChartRounded';
import TerminalRoundedIcon from '@mui/icons-material/TerminalRounded';
import TranslateRoundedIcon from '@mui/icons-material/TranslateRounded';
import TravelExploreRoundedIcon from '@mui/icons-material/TravelExploreRounded';
import TuneRoundedIcon from '@mui/icons-material/TuneRounded';
import VerifiedUserRoundedIcon from '@mui/icons-material/VerifiedUserRounded';
import WorkRoundedIcon from '@mui/icons-material/WorkRounded';

/**
 * **The icons an app's data can name** — a step, a mode, a screen, a card.
 * Data names them by word so it stays plain; an unknown name draws the
 * sparkle.
 */
const ICONS: Record<string, SvgIconComponent> = {
    add: AddRoundedIcon,
    sparkle: AutoAwesomeRoundedIcon,
    story: AutoStoriesRoundedIcon,
    bolt: BoltRoundedIcon,
    brush: BrushRoundedIcon,
    bug: BugReportRoundedIcon,
    calculate: CalculateRoundedIcon,
    chat: ChatBubbleOutlineRoundedIcon,
    code: CodeRoundedIcon,
    compare: CompareArrowsRoundedIcon,
    doc: DescriptionRoundedIcon,
    write: EditNoteRoundedIcon,
    trophy: EmojiEventsRoundedIcon,
    explore: ExploreRoundedIcon,
    heart: FavoriteRoundedIcon,
    folder: FolderRoundedIcon,
    law: GavelRoundedIcon,
    support: HeadsetMicRoundedIcon,
    home: HomeRoundedIcon,
    image: ImageRoundedIcon,
    insights: InsightsRoundedIcon,
    web: LanguageRoundedIcon,
    idea: LightbulbRoundedIcon,
    shipping: LocalShippingRoundedIcon,
    lock: LockRoundedIcon,
    memory: MemoryRoundedIcon,
    book: MenuBookRoundedIcon,
    payments: PaymentsRoundedIcon,
    person: PersonRoundedIcon,
    think: PsychologyRoundedIcon,
    globe: PublicRoundedIcon,
    receipt: ReceiptLongRoundedIcon,
    food: RestaurantRoundedIcon,
    school: SchoolRoundedIcon,
    science: ScienceRoundedIcon,
    search: SearchRoundedIcon,
    settings: SettingsRoundedIcon,
    share: ShareRoundedIcon,
    calm: SpaRoundedIcon,
    database: StorageRoundedIcon,
    sheet: TableChartRoundedIcon,
    terminal: TerminalRoundedIcon,
    translate: TranslateRoundedIcon,
    research: TravelExploreRoundedIcon,
    tune: TuneRoundedIcon,
    shield: VerifiedUserRoundedIcon,
    work: WorkRoundedIcon,
};

/** The icon a name stands for. */
export const chatIcon = (name: string): SvgIconComponent => ICONS[name] ?? AutoAwesomeRoundedIcon;

/** The names data may use — the data test checks each one against them. */
export const CHAT_ICON_NAMES: readonly string[] = Object.keys(ICONS);
