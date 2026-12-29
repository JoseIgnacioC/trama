/**
 * The iconography of the apps: the only place an icon comes from.
 *
 * - One name per drawing, and one drawing per meaning: what an app calls
 *   «settings» looks the same in every app.
 * - An action or a state is named by what it means (EditIcon); a thing, by what
 *   it is (SoupIcon).
 * - They are Lucide's. Only what Lucide has nothing close to is drawn in own.ts.
 * - The size and the stroke come from the component that holds it, or from
 *   icons.css.
 */
export type { LucideIcon as Icon } from "lucide-react";

/* Actions */
export {
  Plus as AddIcon,
  Archive as ArchiveIcon,
  ListChecks as ChecklistIcon,
  Eraser as ClearIcon,
  X as CloseIcon,
  Copy as CopyIcon,
  Trash2 as DeleteIcon,
  GripVertical as DragIcon,
  Pencil as EditIcon,
  ExternalLink as ExternalLinkIcon,
  EyeOff as HideIcon,
  Link2 as LinkIcon,
  Ellipsis as MoreIcon,
  Play as PlayIcon,
  Dices as RandomIcon,
  RefreshCw as RefreshIcon,
  UserMinus as RemovePersonIcon,
  RotateCcw as ResetIcon,
  ScanBarcode as ScanBarcodeIcon,
  ScanText as ScanTextIcon,
  Search as SearchIcon,
  ListFilter as FilterIcon,
  SlidersHorizontal as SettingsIcon,
  Share2 as ShareIcon,
  Eye as ShowIcon,
  LogOut as SignOutIcon,
  Minus as SubtractIcon,
  ArchiveRestore as UnarchiveIcon,
  Undo2 as UndoIcon,
  Upload as UploadIcon,
} from "lucide-react";

/* Direction and order */
export {
  ArrowDown as ArrowDownIcon,
  ArrowUp as ArrowUpIcon,
  ChevronDown as ChevronDownIcon,
  ChevronLeft as ChevronLeftIcon,
  ChevronRight as ChevronRightIcon,
  ChevronUp as ChevronUpIcon,
  ChevronsUpDown as ExpandIcon,
  ArrowUpDown as SortIcon,
} from "lucide-react";

/* States */
export {
  CheckCheck as CheckAllIcon,
  Check as CheckIcon,
  CircleDashed as CircleDashedIcon,
  Circle as CircleIcon,
  OctagonX as ErrorIcon,
  Fingerprint as FingerprintIcon,
  Info as InfoIcon,
  LoaderCircle as LoadingIcon,
  Lock as LockIcon,
  WifiOff as OfflineIcon,
  ShieldCheck as ProtectedIcon,
  Star as StarIcon,
  CircleCheck as SuccessIcon,
  LockOpen as UnlockIcon,
  TriangleAlert as WarningIcon,
} from "lucide-react";

/* Time */
export {
  Calendar as CalendarIcon,
  CalendarArrowUp as CalendarMoveIcon,
  History as HistoryIcon,
  CalendarClock as ScheduledIcon,
  Timer as TimerIcon,
} from "lucide-react";

/* Money */
export {
  Calculator as CalculatorIcon,
  CreditCard as CardIcon,
  Scale as CompareIcon,
  ArrowDownLeft as IncomeIcon,
  HandCoins as LoanIcon,
  ArrowUpRight as SpendingIcon,
  PiggyBank as SavingsIcon,
  ArrowLeftRight as TransferIcon,
} from "lucide-react";

/* Sections and things */
export {
  ChartColumn as BarChartIcon,
  ShoppingBasket as BasketIcon,
  Camera as CameraIcon,
  ShoppingCart as CartIcon,
  FileText as DocumentIcon,
  Puzzle as ExtensionIcon,
  Globe as GlobeIcon,
  House as HomeIcon,
  Lightbulb as IdeaIcon,
  Image as ImageIcon,
  LayoutList as ListIcon,
  Moon as MoonIcon,
  Package as PackageIcon,
  Users as PeopleIcon,
  User as PersonIcon,
  BookOpenText as RecipeIcon,
  Store as StoreIcon,
  Sun as SunIcon,
  Target as TargetIcon,
  ListTree as TreeIcon,
  TrendingUp as TrendIcon,
  Trophy as TrophyIcon,
  Watch as WatchIcon,
  Weight as WeightIcon,
} from "lucide-react";

/* Food */
export {
  Apple as AppleIcon,
  CakeSlice as CakeIcon,
  Coffee as CoffeeIcon,
  Cookie as CookieIcon,
  CookingPot as CookingPotIcon,
  Croissant as CroissantIcon,
  UtensilsCrossed as CutleryIcon,
  Droplet as DropletIcon,
  Drumstick as DrumstickIcon,
  Fish as FishIcon,
  Flame as FlameIcon,
  Leaf as LeafIcon,
  Pizza as PizzaIcon,
  Salad as SaladIcon,
  Sandwich as SandwichIcon,
  Soup as SoupIcon,
  Utensils as UtensilsIcon,
  GlassWater as WaterIcon,
  Wheat as WheatIcon,
} from "lucide-react";

/* Sport */
export {
  Volleyball as BallIcon,
  Bike as BikeIcon,
  Dumbbell as DumbbellIcon,
  Footprints as FootprintsIcon,
  HeartPulse as HeartRateIcon,
  Mountain as MountainIcon,
  Waves as WavesIcon,
} from "lucide-react";

export { BalanceIcon, ProteinDensityIcon } from "./own";
