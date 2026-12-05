import type { ReactNode } from 'react';
import { SvgIcon } from './SvgIcon';
import type { IconComponentProps, IconName } from './types';

// Icon geometry from Lucide 1.87.0 (ISC), including portions derived from
// Feather (MIT). See THIRD_PARTY_NOTICES.md for the full license texts.
//
// `pocket` and `rail-symbol` were removed upstream; geometry is frozen at
// 0.545.0 to keep the public IconName stable.

const CheckPaths = <path d="M20 6 9 17l-5-5" />;

export function CheckIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CheckPaths}</SvgIcon>;
}

const XPaths = (
  <>
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </>
);

export function XIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{XPaths}</SvgIcon>;
}

const ChevronDownPaths = <path d="m6 9 6 6 6-6" />;

export function ChevronDownIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ChevronDownPaths}</SvgIcon>;
}

const ChevronUpPaths = <path d="m18 15-6-6-6 6" />;

export function ChevronUpIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ChevronUpPaths}</SvgIcon>;
}

const ChevronLeftPaths = <path d="m15 18-6-6 6-6" />;

export function ChevronLeftIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ChevronLeftPaths}</SvgIcon>;
}

const ChevronRightPaths = <path d="m9 18 6-6-6-6" />;

export function ChevronRightIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ChevronRightPaths}</SvgIcon>;
}

const ArrowLeftPaths = (
  <>
    <path d="m12 19-7-7 7-7" />
    <path d="M19 12H5" />
  </>
);

export function ArrowLeftIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ArrowLeftPaths}</SvgIcon>;
}

const ArrowRightPaths = (
  <>
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </>
);

export function ArrowRightIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ArrowRightPaths}</SvgIcon>;
}

const PlusPaths = (
  <>
    <path d="M5 12h14" />
    <path d="M12 5v14" />
  </>
);

export function PlusIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PlusPaths}</SvgIcon>;
}

const MinusPaths = <path d="M5 12h14" />;

export function MinusIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MinusPaths}</SvgIcon>;
}

const SearchPaths = (
  <>
    <path d="m21 21-4.34-4.34" />
    <circle cx="11" cy="11" r="8" />
  </>
);

export function SearchIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SearchPaths}</SvgIcon>;
}

const FilterPaths = (
  <path d="M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z" />
);

export function FilterIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FilterPaths}</SvgIcon>;
}

const SettingsPaths = (
  <>
    <path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" />
    <circle cx="12" cy="12" r="3" />
  </>
);

export function SettingsIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SettingsPaths}</SvgIcon>;
}

const UserPaths = (
  <>
    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </>
);

export function UserIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{UserPaths}</SvgIcon>;
}

const BellPaths = (
  <>
    <path d="M10.268 21a2 2 0 0 0 3.464 0" />
    <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" />
  </>
);

export function BellIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BellPaths}</SvgIcon>;
}

const MailPaths = (
  <>
    <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
    <rect x="2" y="4" width="20" height="16" rx="2" />
  </>
);

export function MailIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MailPaths}</SvgIcon>;
}

const HomePaths = (
  <>
    <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
    <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
  </>
);

export function HomeIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{HomePaths}</SvgIcon>;
}

const EditPaths = (
  <>
    <path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
    <path d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z" />
  </>
);

export function EditIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{EditPaths}</SvgIcon>;
}

const TrashPaths = (
  <>
    <path d="M10 11v6" />
    <path d="M14 11v6" />
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
    <path d="M3 6h18" />
    <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
  </>
);

export function TrashIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{TrashPaths}</SvgIcon>;
}

const DownloadPaths = (
  <>
    <path d="M12 15V3" />
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <path d="m7 10 5 5 5-5" />
  </>
);

export function DownloadIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{DownloadPaths}</SvgIcon>;
}

const UploadPaths = (
  <>
    <path d="M12 3v12" />
    <path d="m17 8-5-5-5 5" />
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
  </>
);

export function UploadIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{UploadPaths}</SvgIcon>;
}

const CopyPaths = (
  <>
    <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
    <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
  </>
);

export function CopyIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CopyPaths}</SvgIcon>;
}

const CheckCirclePaths = (
  <>
    <path d="M21.801 10A10 10 0 1 1 17 3.335" />
    <path d="m9 11 3 3L22 4" />
  </>
);

export function CheckCircleIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CheckCirclePaths}</SvgIcon>;
}

const RefreshPaths = (
  <>
    <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
    <path d="M21 3v5h-5" />
    <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
    <path d="M8 16H3v5" />
  </>
);

export function RefreshIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{RefreshPaths}</SvgIcon>;
}

const InfoPaths = (
  <>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 16v-4" />
    <path d="M12 8h.01" />
  </>
);

export function InfoIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{InfoPaths}</SvgIcon>;
}

const AlertCirclePaths = (
  <>
    <circle cx="12" cy="12" r="10" />
    <line x1="12" x2="12" y1="8" y2="12" />
    <line x1="12" x2="12.01" y1="16" y2="16" />
  </>
);

export function AlertCircleIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{AlertCirclePaths}</SvgIcon>;
}

const CircleAlertPaths = (
  <>
    <circle cx="12" cy="12" r="10" />
    <line x1="12" x2="12" y1="8" y2="12" />
    <line x1="12" x2="12.01" y1="16" y2="16" />
  </>
);

export function CircleAlertIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CircleAlertPaths}</SvgIcon>;
}

const AlertTrianglePaths = (
  <>
    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
    <path d="M12 9v4" />
    <path d="M12 17h.01" />
  </>
);

export function AlertTriangleIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{AlertTrianglePaths}</SvgIcon>;
}

const HelpCirclePaths = (
  <>
    <circle cx="12" cy="12" r="10" />
    <path d="M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5" />
    <path d="M12 17h.01" />
  </>
);

export function HelpCircleIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{HelpCirclePaths}</SvgIcon>;
}

const CircleHelpPaths = (
  <>
    <circle cx="12" cy="12" r="10" />
    <path d="M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5" />
    <path d="M12 17h.01" />
  </>
);

export function CircleHelpIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CircleHelpPaths}</SvgIcon>;
}

const CalendarPaths = (
  <>
    <path d="M8 2v3" />
    <path d="M16 2v3" />
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <path d="M3 9h18" />
  </>
);

export function CalendarIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CalendarPaths}</SvgIcon>;
}

const ClockPaths = (
  <>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 6v6l4 2" />
  </>
);

export function ClockIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ClockPaths}</SvgIcon>;
}

const EyePaths = (
  <>
    <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
    <circle cx="12" cy="12" r="3" />
  </>
);

export function EyeIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{EyePaths}</SvgIcon>;
}

const EyeOffPaths = (
  <>
    <path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49" />
    <path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" />
    <path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" />
    <path d="m2 2 20 20" />
  </>
);

export function EyeOffIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{EyeOffPaths}</SvgIcon>;
}

const ExternalLinkPaths = (
  <>
    <path d="M15 3h6v6" />
    <path d="M10 14 21 3" />
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
  </>
);

export function ExternalLinkIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ExternalLinkPaths}</SvgIcon>;
}

const InboxPaths = (
  <>
    <polyline points="22 12 16 12 14 15 10 15 8 12 2 12" />
    <path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11" />
  </>
);

export function InboxIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{InboxPaths}</SvgIcon>;
}

const LockPaths = (
  <>
    <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </>
);

export function LockIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{LockPaths}</SvgIcon>;
}

const MenuPaths = (
  <>
    <path d="M4 5h16" />
    <path d="M4 12h16" />
    <path d="M4 19h16" />
  </>
);

export function MenuIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MenuPaths}</SvgIcon>;
}

const MoreHorizontalPaths = (
  <>
    <circle cx="12" cy="12" r="1" />
    <circle cx="19" cy="12" r="1" />
    <circle cx="5" cy="12" r="1" />
  </>
);

export function MoreHorizontalIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MoreHorizontalPaths}</SvgIcon>;
}

const EllipsisPaths = (
  <>
    <circle cx="12" cy="12" r="1" />
    <circle cx="19" cy="12" r="1" />
    <circle cx="5" cy="12" r="1" />
  </>
);

export function EllipsisIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{EllipsisPaths}</SvgIcon>;
}

const ArrowUpPaths = (
  <>
    <path d="m5 12 7-7 7 7" />
    <path d="M12 19V5" />
  </>
);

export function ArrowUpIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ArrowUpPaths}</SvgIcon>;
}

const ArrowDownPaths = (
  <>
    <path d="M12 5v14" />
    <path d="m19 12-7 7-7-7" />
  </>
);

export function ArrowDownIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ArrowDownPaths}</SvgIcon>;
}

const ArrowUpRightPaths = (
  <>
    <path d="M7 7h10v10" />
    <path d="M7 17 17 7" />
  </>
);

export function ArrowUpRightIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ArrowUpRightPaths}</SvgIcon>;
}

const ChevronsLeftPaths = (
  <>
    <path d="m11 17-5-5 5-5" />
    <path d="m18 17-5-5 5-5" />
  </>
);

export function ChevronsLeftIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ChevronsLeftPaths}</SvgIcon>;
}

const ChevronsRightPaths = (
  <>
    <path d="m6 17 5-5-5-5" />
    <path d="m13 17 5-5-5-5" />
  </>
);

export function ChevronsRightIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ChevronsRightPaths}</SvgIcon>;
}

const ChevronsUpPaths = (
  <>
    <path d="m17 11-5-5-5 5" />
    <path d="m17 18-5-5-5 5" />
  </>
);

export function ChevronsUpIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ChevronsUpPaths}</SvgIcon>;
}

const ChevronsDownPaths = (
  <>
    <path d="m7 6 5 5 5-5" />
    <path d="m7 13 5 5 5-5" />
  </>
);

export function ChevronsDownIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ChevronsDownPaths}</SvgIcon>;
}

const MovePaths = (
  <>
    <path d="M12 2v20" />
    <path d="m15 19-3 3-3-3" />
    <path d="m19 9 3 3-3 3" />
    <path d="M2 12h20" />
    <path d="m5 9-3 3 3 3" />
    <path d="m9 5 3-3 3 3" />
  </>
);

export function MoveIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MovePaths}</SvgIcon>;
}

const MaximizePaths = (
  <>
    <path d="M8 3H5a2 2 0 0 0-2 2v3" />
    <path d="M21 8V5a2 2 0 0 0-2-2h-3" />
    <path d="M3 16v3a2 2 0 0 0 2 2h3" />
    <path d="M16 21h3a2 2 0 0 0 2-2v-3" />
  </>
);

export function MaximizeIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MaximizePaths}</SvgIcon>;
}

const MinimizePaths = (
  <>
    <path d="M8 3v3a2 2 0 0 1-2 2H3" />
    <path d="M21 8h-3a2 2 0 0 1-2-2V3" />
    <path d="M3 16h3a2 2 0 0 1 2 2v3" />
    <path d="M16 21v-3a2 2 0 0 1 2-2h3" />
  </>
);

export function MinimizeIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MinimizePaths}</SvgIcon>;
}

const LayoutGridPaths = (
  <>
    <rect width="7" height="7" x="3" y="3" rx="1" />
    <rect width="7" height="7" x="14" y="3" rx="1" />
    <rect width="7" height="7" x="14" y="14" rx="1" />
    <rect width="7" height="7" x="3" y="14" rx="1" />
  </>
);

export function LayoutGridIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{LayoutGridPaths}</SvgIcon>;
}

const LayoutListPaths = (
  <>
    <rect width="7" height="7" x="3" y="3" rx="1" />
    <rect width="7" height="7" x="3" y="14" rx="1" />
    <path d="M14 4h7" />
    <path d="M14 9h7" />
    <path d="M14 15h7" />
    <path d="M14 20h7" />
  </>
);

export function LayoutListIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{LayoutListPaths}</SvgIcon>;
}

const TablePaths = (
  <>
    <path d="M12 3v18" />
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <path d="M3 9h18" />
    <path d="M3 15h18" />
  </>
);

export function TableIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{TablePaths}</SvgIcon>;
}

const ColumnsPaths = (
  <>
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <path d="M12 3v18" />
  </>
);

export function ColumnsIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ColumnsPaths}</SvgIcon>;
}

const RowsPaths = (
  <>
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <path d="M3 12h18" />
  </>
);

export function RowsIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{RowsPaths}</SvgIcon>;
}

const PanelLeftPaths = (
  <>
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <path d="M9 3v18" />
  </>
);

export function PanelLeftIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PanelLeftPaths}</SvgIcon>;
}

const PanelRightPaths = (
  <>
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <path d="M15 3v18" />
  </>
);

export function PanelRightIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PanelRightPaths}</SvgIcon>;
}

const AppWindowPaths = (
  <>
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="M14 4v4" />
    <path d="M18 4v4" />
    <path d="M2 8h20" />
  </>
);

export function AppWindowIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{AppWindowPaths}</SvgIcon>;
}

const ExpandPaths = (
  <>
    <path d="m15 15 6 6" />
    <path d="m15 9 6-6" />
    <path d="M21 16v5h-5" />
    <path d="M21 8V3h-5" />
    <path d="M3 16v5h5" />
    <path d="m3 21 6-6" />
    <path d="M3 8V3h5" />
    <path d="M9 9 3 3" />
  </>
);

export function ExpandIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ExpandPaths}</SvgIcon>;
}

const ShrinkPaths = (
  <>
    <path d="m15 15 6 6m-6-6v4.8m0-4.8h4.8" />
    <path d="M9 19.8V15m0 0H4.2M9 15l-6 6" />
    <path d="M15 4.2V9m0 0h4.8M15 9l6-6" />
    <path d="M9 4.2V9m0 0H4.2M9 9 3 3" />
  </>
);

export function ShrinkIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ShrinkPaths}</SvgIcon>;
}

const FilePaths = (
  <>
    <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
    <path d="M14 2v5a1 1 0 0 0 1 1h5" />
  </>
);

export function FileIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FilePaths}</SvgIcon>;
}

const FileTextPaths = (
  <>
    <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
    <path d="M14 2v5a1 1 0 0 0 1 1h5" />
    <path d="M10 9H8" />
    <path d="M16 13H8" />
    <path d="M16 17H8" />
  </>
);

export function FileTextIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FileTextPaths}</SvgIcon>;
}

const FilePlusPaths = (
  <>
    <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
    <path d="M14 2v5a1 1 0 0 0 1 1h5" />
    <path d="M9 15h6" />
    <path d="M12 18v-6" />
  </>
);

export function FilePlusIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FilePlusPaths}</SvgIcon>;
}

const FileCheckPaths = (
  <>
    <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
    <path d="M14 2v5a1 1 0 0 0 1 1h5" />
    <path d="m9 15 2 2 4-4" />
  </>
);

export function FileCheckIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FileCheckPaths}</SvgIcon>;
}

const FolderPaths = (
  <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
);

export function FolderIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FolderPaths}</SvgIcon>;
}

const FolderOpenPaths = (
  <path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2" />
);

export function FolderOpenIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FolderOpenPaths}</SvgIcon>;
}

const FolderPlusPaths = (
  <>
    <path d="M12 10v6" />
    <path d="M9 13h6" />
    <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
  </>
);

export function FolderPlusIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FolderPlusPaths}</SvgIcon>;
}

const SavePaths = (
  <>
    <path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />
    <path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7" />
    <path d="M7 3v4a1 1 0 0 0 1 1h7" />
  </>
);

export function SaveIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SavePaths}</SvgIcon>;
}

const ArchivePaths = (
  <>
    <rect width="20" height="5" x="2" y="3" rx="1" />
    <path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8" />
    <path d="M10 12h4" />
  </>
);

export function ArchiveIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ArchivePaths}</SvgIcon>;
}

const PaperclipPaths = (
  <path d="m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551" />
);

export function PaperclipIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PaperclipPaths}</SvgIcon>;
}

const LinkPaths = (
  <>
    <path d="m11 6 1.5-1.5a5 5 0 0 1 8.415 3.51A5 5 0 0 1 19.5 11.5L18 13" />
    <path d="m13 18-1.5 1.5a5 5 0 0 1-8.415-3.51A5 5 0 0 1 4.5 12.5L6 11" />
    <path d="m9 15 6-6" />
  </>
);

export function LinkIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{LinkPaths}</SvgIcon>;
}

const UnlinkPaths = (
  <>
    <path d="m11 6 1.5-1.5a5 5 0 0 1 8.415 3.51A5 5 0 0 1 19.5 11.5L18 13" />
    <path d="m13 18-1.5 1.5a5 5 0 0 1-8.415-3.51A5 5 0 0 1 4.5 12.5L6 11" />
    <path d="M17 20v2" />
    <path d="M2 7h2" />
    <path d="M20 17h2" />
    <path d="M7 2v2" />
  </>
);

export function UnlinkIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{UnlinkPaths}</SvgIcon>;
}

const DatabasePaths = (
  <>
    <ellipse cx="12" cy="5" rx="9" ry="3" />
    <path d="M3 5v14a9 3 0 0 0 18 0V5" />
    <path d="M3 12a9 3 0 0 0 18 0" />
  </>
);

export function DatabaseIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{DatabasePaths}</SvgIcon>;
}

const ServerPaths = (
  <>
    <rect width="20" height="8" x="2" y="2" rx="2" ry="2" />
    <rect width="20" height="8" x="2" y="14" rx="2" ry="2" />
    <line x1="6" x2="6.01" y1="6" y2="6" />
    <line x1="6" x2="6.01" y1="18" y2="18" />
  </>
);

export function ServerIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ServerPaths}</SvgIcon>;
}

const HardDrivePaths = (
  <>
    <path d="M10 16h.01" />
    <path d="M2.212 11.577a2 2 0 0 0-.212.896V18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5.527a2 2 0 0 0-.212-.896L18.55 5.11A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />
    <path d="M21.946 12.013H2.054" />
    <path d="M6 16h.01" />
  </>
);

export function HardDriveIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{HardDrivePaths}</SvgIcon>;
}

const CloudPaths = <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9" />;

export function CloudIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CloudPaths}</SvgIcon>;
}

const ImagePaths = (
  <>
    <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
    <circle cx="9" cy="9" r="2" />
    <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
  </>
);

export function ImageIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ImagePaths}</SvgIcon>;
}

const PackagePaths = (
  <>
    <path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z" />
    <path d="M12 22V12" />
    <polyline points="3.29 7 12 12 20.71 7" />
    <path d="m7.5 4.27 9 5.15" />
  </>
);

export function PackageIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PackagePaths}</SvgIcon>;
}

const BarChartPaths = (
  <>
    <path d="M5 21v-6" />
    <path d="M12 21V9" />
    <path d="M19 21V3" />
  </>
);

export function BarChartIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BarChartPaths}</SvgIcon>;
}

const ChartColumnPaths = (
  <>
    <path d="M3 3v16a2 2 0 0 0 2 2h16" />
    <path d="M18 17V9" />
    <path d="M13 17V5" />
    <path d="M8 17v-3" />
  </>
);

export function ChartColumnIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ChartColumnPaths}</SvgIcon>;
}

const ChartNoAxesColumnIncreasingPaths = (
  <>
    <path d="M5 21v-6" />
    <path d="M12 21V9" />
    <path d="M19 21V3" />
  </>
);

export function ChartNoAxesColumnIncreasingIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ChartNoAxesColumnIncreasingPaths}</SvgIcon>;
}

const LineChartPaths = (
  <>
    <path d="M3 3v16a2 2 0 0 0 2 2h16" />
    <path d="m19 9-5 5-4-4-3 3" />
  </>
);

export function LineChartIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{LineChartPaths}</SvgIcon>;
}

const ChartLinePaths = (
  <>
    <path d="M3 3v16a2 2 0 0 0 2 2h16" />
    <path d="m19 9-5 5-4-4-3 3" />
  </>
);

export function ChartLineIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ChartLinePaths}</SvgIcon>;
}

const PieChartPaths = (
  <>
    <path d="M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z" />
    <path d="M21.21 15.89A10 10 0 1 1 8 2.83" />
  </>
);

export function PieChartIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PieChartPaths}</SvgIcon>;
}

const ChartPiePaths = (
  <>
    <path d="M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z" />
    <path d="M21.21 15.89A10 10 0 1 1 8 2.83" />
  </>
);

export function ChartPieIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ChartPiePaths}</SvgIcon>;
}

const TrendingUpPaths = (
  <>
    <path d="M16 7h6v6" />
    <path d="m22 7-8.5 8.5-5-5L2 17" />
  </>
);

export function TrendingUpIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{TrendingUpPaths}</SvgIcon>;
}

const TrendingDownPaths = (
  <>
    <path d="M16 17h6v-6" />
    <path d="m22 17-8.5-8.5-5 5L2 7" />
  </>
);

export function TrendingDownIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{TrendingDownPaths}</SvgIcon>;
}

const ActivityPaths = (
  <path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" />
);

export function ActivityIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ActivityPaths}</SvgIcon>;
}

const GaugePaths = (
  <>
    <path d="m12 14 4-4" />
    <path d="M3.34 19a10 10 0 1 1 17.32 0" />
  </>
);

export function GaugeIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{GaugePaths}</SvgIcon>;
}

const UsersPaths = (
  <>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <path d="M16 3.128a4 4 0 0 1 0 7.744" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    <circle cx="9" cy="7" r="4" />
  </>
);

export function UsersIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{UsersPaths}</SvgIcon>;
}

const UserPlusPaths = (
  <>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <line x1="19" x2="19" y1="8" y2="14" />
    <line x1="22" x2="16" y1="11" y2="11" />
  </>
);

export function UserPlusIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{UserPlusPaths}</SvgIcon>;
}

const UserCheckPaths = (
  <>
    <path d="m16 11 2 2 4-4" />
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
  </>
);

export function UserCheckIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{UserCheckPaths}</SvgIcon>;
}

const UserCirclePaths = (
  <>
    <circle cx="12" cy="12" r="10" />
    <circle cx="12" cy="10" r="3" />
    <path d="M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662" />
  </>
);

export function UserCircleIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{UserCirclePaths}</SvgIcon>;
}

const CircleUserPaths = (
  <>
    <circle cx="12" cy="12" r="10" />
    <circle cx="12" cy="10" r="3" />
    <path d="M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662" />
  </>
);

export function CircleUserIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CircleUserPaths}</SvgIcon>;
}

const BuildingPaths = (
  <>
    <path d="M12 10h.01" />
    <path d="M12 14h.01" />
    <path d="M12 6h.01" />
    <path d="M16 10h.01" />
    <path d="M16 14h.01" />
    <path d="M16 6h.01" />
    <path d="M8 10h.01" />
    <path d="M8 14h.01" />
    <path d="M8 6h.01" />
    <path d="M9 22v-3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3" />
    <rect x="4" y="2" width="16" height="20" rx="2" />
  </>
);

export function BuildingIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BuildingPaths}</SvgIcon>;
}

const BriefcasePaths = (
  <>
    <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    <rect width="20" height="14" x="2" y="6" rx="2" />
  </>
);

export function BriefcaseIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BriefcasePaths}</SvgIcon>;
}

const IdCardPaths = (
  <>
    <path d="M13 19a4 4 0 0 0-8 0" />
    <path d="M16 10h2" />
    <path d="M16 14h2" />
    <circle cx="9" cy="12" r="3" />
    <rect x="2" y="5" width="20" height="14" rx="2" />
  </>
);

export function IdCardIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{IdCardPaths}</SvgIcon>;
}

const ShieldPaths = (
  <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
);

export function ShieldIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ShieldPaths}</SvgIcon>;
}

const ShieldCheckPaths = (
  <>
    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
    <path d="m9 12 2 2 4-4" />
  </>
);

export function ShieldCheckIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ShieldCheckPaths}</SvgIcon>;
}

const ShieldAlertPaths = (
  <>
    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
    <path d="M12 8v4" />
    <path d="M12 16h.01" />
  </>
);

export function ShieldAlertIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ShieldAlertPaths}</SvgIcon>;
}

const KeyPaths = (
  <>
    <path d="m2 21 9.6-9.6" />
    <path d="m7.5 15.5 2.3 2.3a1 1 0 0 1 0 1.4l-2.1 2.1a1 1 0 0 1-1.4 0L4 19" />
    <circle cx="15.5" cy="7.5" r="5.5" />
  </>
);

export function KeyIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{KeyPaths}</SvgIcon>;
}

const LogInPaths = (
  <>
    <path d="m10 17 5-5-5-5" />
    <path d="M15 12H3" />
    <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
  </>
);

export function LogInIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{LogInPaths}</SvgIcon>;
}

const LogOutPaths = (
  <>
    <path d="m16 17 5-5-5-5" />
    <path d="M21 12H9" />
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
  </>
);

export function LogOutIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{LogOutPaths}</SvgIcon>;
}

const LockOpenPaths = (
  <>
    <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
    <path d="M7 11V7a5 5 0 0 1 9.9-1" />
  </>
);

export function LockOpenIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{LockOpenPaths}</SvgIcon>;
}

const MessageCirclePaths = (
  <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />
);

export function MessageCircleIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MessageCirclePaths}</SvgIcon>;
}

const MessageSquarePaths = (
  <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
);

export function MessageSquareIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MessageSquarePaths}</SvgIcon>;
}

const SendPaths = (
  <>
    <path d="M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z" />
    <path d="M20.7 3.3 9.34 14.66" />
  </>
);

export function SendIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SendPaths}</SvgIcon>;
}

const PhonePaths = (
  <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
);

export function PhoneIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PhonePaths}</SvgIcon>;
}

const VideoPaths = (
  <>
    <path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5" />
    <rect x="2" y="6" width="14" height="12" rx="2" />
  </>
);

export function VideoIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{VideoPaths}</SvgIcon>;
}

const AtSignPaths = (
  <>
    <circle cx="12" cy="12" r="4" />
    <path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8" />
  </>
);

export function AtSignIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{AtSignPaths}</SvgIcon>;
}

const SharePaths = (
  <>
    <path d="M12 2v13" />
    <path d="m16 6-4-4-4 4" />
    <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
  </>
);

export function ShareIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SharePaths}</SvgIcon>;
}

const MegaphonePaths = (
  <>
    <path d="M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" />
    <path d="M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14" />
    <path d="M8 6v8" />
  </>
);

export function MegaphoneIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MegaphonePaths}</SvgIcon>;
}

const ShoppingCartPaths = (
  <>
    <path d="m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18" />
    <path d="M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25" />
    <circle cx="18" cy="20" r="2" />
    <circle cx="8" cy="20" r="2" />
  </>
);

export function ShoppingCartIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ShoppingCartPaths}</SvgIcon>;
}

const ShoppingBagPaths = (
  <>
    <path d="M16 10a4 4 0 0 1-8 0" />
    <path d="M3.103 6.034h17.794" />
    <path d="M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z" />
  </>
);

export function ShoppingBagIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ShoppingBagPaths}</SvgIcon>;
}

const CreditCardPaths = (
  <>
    <rect width="20" height="14" x="2" y="5" rx="2" />
    <line x1="2" x2="22" y1="10" y2="10" />
    <path d="M6 14h2" />
  </>
);

export function CreditCardIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CreditCardPaths}</SvgIcon>;
}

const DollarSignPaths = (
  <>
    <path d="M12 3v18" />
    <path d="M17 5H9.5a1 1 0 0 0 0 7h5a1 1 0 0 1 0 7H6" />
  </>
);

export function DollarSignIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{DollarSignPaths}</SvgIcon>;
}

const ReceiptPaths = (
  <>
    <path d="M12 17V7" />
    <path d="M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8" />
    <path d="M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z" />
  </>
);

export function ReceiptIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ReceiptPaths}</SvgIcon>;
}

const TruckPaths = (
  <>
    <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
    <path d="M15 18H9" />
    <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
    <circle cx="17" cy="18" r="2" />
    <circle cx="7" cy="18" r="2" />
  </>
);

export function TruckIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{TruckPaths}</SvgIcon>;
}

const PercentPaths = (
  <>
    <line x1="19" x2="5" y1="5" y2="19" />
    <circle cx="6.5" cy="6.5" r="2.5" />
    <circle cx="17.5" cy="17.5" r="2.5" />
  </>
);

export function PercentIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PercentPaths}</SvgIcon>;
}

const GiftPaths = (
  <>
    <path d="M12 7v14" />
    <path d="M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8" />
    <path d="M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5" />
    <rect x="3" y="7" width="18" height="4" rx="1" />
  </>
);

export function GiftIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{GiftPaths}</SvgIcon>;
}

const WalletPaths = (
  <>
    <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" />
    <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />
  </>
);

export function WalletIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{WalletPaths}</SvgIcon>;
}

const TagPaths = (
  <>
    <path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z" />
    <circle cx="7.5" cy="7.5" r=".5" fill="currentColor" />
  </>
);

export function TagIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{TagPaths}</SvgIcon>;
}

const BookmarkPaths = (
  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
);

export function BookmarkIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BookmarkPaths}</SvgIcon>;
}

const StarPaths = (
  <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z" />
);

export function StarIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{StarPaths}</SvgIcon>;
}

const HeartPaths = (
  <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
);

export function HeartIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{HeartPaths}</SvgIcon>;
}

const FlagPaths = (
  <path d="M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528" />
);

export function FlagIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FlagPaths}</SvgIcon>;
}

const ThumbsUpPaths = (
  <>
    <path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88" />
    <path d="M7 10v12" />
  </>
);

export function ThumbsUpIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ThumbsUpPaths}</SvgIcon>;
}

const ThumbsDownPaths = (
  <>
    <path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88" />
    <path d="M17 14V2" />
  </>
);

export function ThumbsDownIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ThumbsDownPaths}</SvgIcon>;
}

const TimerPaths = (
  <>
    <line x1="10" x2="14" y1="2" y2="2" />
    <line x1="12" x2="15" y1="14" y2="11" />
    <circle cx="12" cy="14" r="8" />
  </>
);

export function TimerIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{TimerPaths}</SvgIcon>;
}

const AlarmClockPaths = (
  <>
    <circle cx="12" cy="13" r="8" />
    <path d="M12 9v4l2 2" />
    <path d="M5 3 2 6" />
    <path d="m22 6-3-3" />
    <path d="M6.38 18.7 4 21" />
    <path d="M17.64 18.67 20 21" />
  </>
);

export function AlarmClockIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{AlarmClockPaths}</SvgIcon>;
}

const HistoryPaths = (
  <>
    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
    <path d="M3 3v5h5" />
    <path d="M12 7v5l4 2" />
  </>
);

export function HistoryIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{HistoryPaths}</SvgIcon>;
}

const HourglassPaths = (
  <>
    <path d="M5 22h14" />
    <path d="M5 2h14" />
    <path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22" />
    <path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2" />
  </>
);

export function HourglassIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{HourglassPaths}</SvgIcon>;
}

const PlayPaths = (
  <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
);

export function PlayIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PlayPaths}</SvgIcon>;
}

const PausePaths = (
  <>
    <rect x="14" y="3" width="5" height="18" rx="1" />
    <rect x="5" y="3" width="5" height="18" rx="1" />
  </>
);

export function PauseIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PausePaths}</SvgIcon>;
}

const VolumePaths = (
  <path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" />
);

export function VolumeIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{VolumePaths}</SvgIcon>;
}

const VolumeXPaths = (
  <>
    <path d="M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z" />
    <path d="m16.5 14.5 5-5" />
    <path d="m16.5 9.5 5 5" />
  </>
);

export function VolumeXIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{VolumeXPaths}</SvgIcon>;
}

const MicPaths = (
  <>
    <path d="M12 19v3" />
    <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
    <rect x="9" y="2" width="6" height="13" rx="3" />
  </>
);

export function MicIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MicPaths}</SvgIcon>;
}

const MicOffPaths = (
  <>
    <path d="M12 19v3" />
    <path d="M15 9.34V5a3 3 0 0 0-5.68-1.33" />
    <path d="M16.95 16.95A7 7 0 0 1 5 12v-2" />
    <path d="M18.89 13.23A7 7 0 0 0 19 12v-2" />
    <path d="m2 2 20 20" />
    <path d="M9 9v3a3 3 0 0 0 5.12 2.12" />
  </>
);

export function MicOffIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MicOffPaths}</SvgIcon>;
}

const CameraPaths = (
  <>
    <path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z" />
    <circle cx="12" cy="13" r="3" />
  </>
);

export function CameraIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CameraPaths}</SvgIcon>;
}

const SunPaths = (
  <>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2" />
    <path d="M12 20v2" />
    <path d="m4.93 4.93 1.41 1.41" />
    <path d="m17.66 17.66 1.41 1.41" />
    <path d="M2 12h2" />
    <path d="M20 12h2" />
    <path d="m6.34 17.66-1.41 1.41" />
    <path d="m19.07 4.93-1.41 1.41" />
  </>
);

export function SunIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SunPaths}</SvgIcon>;
}

const MoonPaths = (
  <path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" />
);

export function MoonIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MoonPaths}</SvgIcon>;
}

const MonitorPaths = (
  <>
    <rect width="20" height="14" x="2" y="3" rx="2" />
    <line x1="8" x2="16" y1="21" y2="21" />
    <line x1="12" x2="12" y1="17" y2="21" />
  </>
);

export function MonitorIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MonitorPaths}</SvgIcon>;
}

const SmartphonePaths = (
  <>
    <rect x="6" y="2" width="12" height="20" rx="2" ry="2" />
    <path d="M12 18h.01" />
  </>
);

export function SmartphoneIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SmartphonePaths}</SvgIcon>;
}

const LaptopPaths = (
  <>
    <path d="M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z" />
    <path d="M20.054 15.987H3.946" />
  </>
);

export function LaptopIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{LaptopPaths}</SvgIcon>;
}

const WifiPaths = (
  <>
    <path d="M12 20h.01" />
    <path d="M2 8.82a15 15 0 0 1 20 0" />
    <path d="M5 12.859a10 10 0 0 1 14 0" />
    <path d="M8.5 16.429a5 5 0 0 1 7 0" />
  </>
);

export function WifiIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{WifiPaths}</SvgIcon>;
}

const BluetoothPaths = <path d="m7 7 10 10-5 5V2l5 5L7 17" />;

export function BluetoothIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BluetoothPaths}</SvgIcon>;
}

const BatteryFullPaths = (
  <>
    <path d="M10 10v4" />
    <path d="M14 10v4" />
    <path d="M22 14v-4" />
    <path d="M6 10v4" />
    <rect x="2" y="6" width="16" height="12" rx="2" />
  </>
);

export function BatteryFullIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BatteryFullPaths}</SvgIcon>;
}

const GlobePaths = (
  <>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
    <path d="M2 12h20" />
  </>
);

export function GlobeIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{GlobePaths}</SvgIcon>;
}

const MapPinPaths = (
  <>
    <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
    <circle cx="12" cy="10" r="3" />
  </>
);

export function MapPinIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MapPinPaths}</SvgIcon>;
}

const MapPaths = (
  <>
    <path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z" />
    <path d="M15 5.764v15" />
    <path d="M9 3.236v15" />
  </>
);

export function MapIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MapPaths}</SvgIcon>;
}

const ZapPaths = (
  <path d="M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z" />
);

export function ZapIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ZapPaths}</SvgIcon>;
}

const TargetPaths = (
  <>
    <circle cx="12" cy="12" r="10" />
    <circle cx="12" cy="12" r="6" />
    <circle cx="12" cy="12" r="2" />
  </>
);

export function TargetIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{TargetPaths}</SvgIcon>;
}

const AwardPaths = (
  <>
    <path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526" />
    <circle cx="12" cy="8" r="6" />
  </>
);

export function AwardIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{AwardPaths}</SvgIcon>;
}

const SparklesPaths = (
  <>
    <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" />
    <path d="M20 2v4" />
    <path d="M22 4h-4" />
    <circle cx="4" cy="20" r="2" />
  </>
);

export function SparklesIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SparklesPaths}</SvgIcon>;
}

const TerminalPaths = (
  <>
    <path d="M12 19h8" />
    <path d="m4 17 6-6-6-6" />
  </>
);

export function TerminalIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{TerminalPaths}</SvgIcon>;
}

const CodePaths = (
  <>
    <path d="m16 18 6-6-6-6" />
    <path d="m8 6-6 6 6 6" />
  </>
);

export function CodeIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CodePaths}</SvgIcon>;
}

const GitBranchPaths = (
  <>
    <path d="M15 6a9 9 0 0 0-9 9V3" />
    <circle cx="18" cy="6" r="3" />
    <circle cx="6" cy="18" r="3" />
  </>
);

export function GitBranchIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{GitBranchPaths}</SvgIcon>;
}

const CpuPaths = (
  <>
    <path d="M12 20v2" />
    <path d="M12 2v2" />
    <path d="M17 20v2" />
    <path d="M17 2v2" />
    <path d="M2 12h2" />
    <path d="M2 17h2" />
    <path d="M2 7h2" />
    <path d="M20 12h2" />
    <path d="M20 17h2" />
    <path d="M20 7h2" />
    <path d="M7 20v2" />
    <path d="M7 2v2" />
    <rect x="4" y="4" width="16" height="16" rx="2" />
    <rect x="8" y="8" width="8" height="8" rx="1" />
  </>
);

export function CpuIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CpuPaths}</SvgIcon>;
}

const LayersPaths = (
  <>
    <path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" />
    <path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" />
    <path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" />
  </>
);

export function LayersIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{LayersPaths}</SvgIcon>;
}

const ScissorsPaths = (
  <>
    <circle cx="6" cy="6" r="3" />
    <path d="M8.12 8.12 12 12" />
    <path d="M20 4 8.12 15.88" />
    <circle cx="6" cy="18" r="3" />
    <path d="M14.8 14.8 20 20" />
  </>
);

export function ScissorsIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ScissorsPaths}</SvgIcon>;
}

const UndoPaths = (
  <>
    <path d="M3 7v6h6" />
    <path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13" />
  </>
);

export function UndoIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{UndoPaths}</SvgIcon>;
}

const RedoPaths = (
  <>
    <path d="M21 7v6h-6" />
    <path d="M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3l3 2.7" />
  </>
);

export function RedoIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{RedoPaths}</SvgIcon>;
}

const SlidersHorizontalPaths = (
  <>
    <path d="M10 5H3" />
    <path d="M12 19H3" />
    <path d="M14 3v4" />
    <path d="M16 17v4" />
    <path d="M21 12h-9" />
    <path d="M21 19h-5" />
    <path d="M21 5h-7" />
    <path d="M8 10v4" />
    <path d="M8 12H3" />
  </>
);

export function SlidersHorizontalIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SlidersHorizontalPaths}</SvgIcon>;
}

const TypePaths = (
  <>
    <path d="M12 4v16" />
    <path d="M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2" />
    <path d="M9 20h6" />
  </>
);

export function TypeIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{TypePaths}</SvgIcon>;
}

const BoldPaths = (
  <path d="M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8" />
);

export function BoldIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BoldPaths}</SvgIcon>;
}

const ItalicPaths = (
  <>
    <line x1="19" x2="10" y1="4" y2="4" />
    <line x1="14" x2="5" y1="20" y2="20" />
    <line x1="15" x2="9" y1="4" y2="20" />
  </>
);

export function ItalicIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ItalicPaths}</SvgIcon>;
}

const UnderlinePaths = (
  <>
    <path d="M6 4v6a6 6 0 0 0 12 0V4" />
    <line x1="4" x2="20" y1="20" y2="20" />
  </>
);

export function UnderlineIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{UnderlinePaths}</SvgIcon>;
}

const AlignLeftPaths = (
  <>
    <path d="M21 5H3" />
    <path d="M15 12H3" />
    <path d="M17 19H3" />
  </>
);

export function AlignLeftIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{AlignLeftPaths}</SvgIcon>;
}

const TextAlignStartPaths = (
  <>
    <path d="M21 5H3" />
    <path d="M15 12H3" />
    <path d="M17 19H3" />
  </>
);

export function TextAlignStartIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{TextAlignStartPaths}</SvgIcon>;
}

const AlignCenterPaths = (
  <>
    <path d="M21 5H3" />
    <path d="M17 12H7" />
    <path d="M19 19H5" />
  </>
);

export function AlignCenterIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{AlignCenterPaths}</SvgIcon>;
}

const TextAlignCenterPaths = (
  <>
    <path d="M21 5H3" />
    <path d="M17 12H7" />
    <path d="M19 19H5" />
  </>
);

export function TextAlignCenterIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{TextAlignCenterPaths}</SvgIcon>;
}

const AlignRightPaths = (
  <>
    <path d="M21 5H3" />
    <path d="M21 12H9" />
    <path d="M21 19H7" />
  </>
);

export function AlignRightIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{AlignRightPaths}</SvgIcon>;
}

const TextAlignEndPaths = (
  <>
    <path d="M21 5H3" />
    <path d="M21 12H9" />
    <path d="M21 19H7" />
  </>
);

export function TextAlignEndIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{TextAlignEndPaths}</SvgIcon>;
}

const PalettePaths = (
  <>
    <path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z" />
    <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
    <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
    <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
    <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
  </>
);

export function PaletteIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PalettePaths}</SvgIcon>;
}

const AArrowDownPaths = (
  <>
    <path d="m14 12 4 4 4-4" />
    <path d="M18 16V7" />
    <path d="m2 16 4.039-9.69a.5.5 0 0 1 .923 0L11 16" />
    <path d="M3.304 13h6.392" />
  </>
);

export function AArrowDownIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{AArrowDownPaths}</SvgIcon>;
}

const AArrowUpPaths = (
  <>
    <path d="m14 11 4-4 4 4" />
    <path d="M18 16V7" />
    <path d="m2 16 4.039-9.69a.5.5 0 0 1 .923 0L11 16" />
    <path d="M3.304 13h6.392" />
  </>
);

export function AArrowUpIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{AArrowUpPaths}</SvgIcon>;
}

const ALargeSmallPaths = (
  <>
    <path d="m15 16 2.536-7.328a1.02 1.02 1 0 1 1.928 0L22 16" />
    <path d="M15.697 14h5.606" />
    <path d="m2 16 4.039-9.69a.5.5 0 0 1 .923 0L11 16" />
    <path d="M3.304 13h6.392" />
  </>
);

export function ALargeSmallIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ALargeSmallPaths}</SvgIcon>;
}

const AccessibilityPaths = (
  <>
    <path d="M13.76 17.5a5 5 0 0 0-6.88-6" />
    <path d="M18 19v-5.78a1 1 0 0 0-1.196-.98L13 13" />
    <path d="M4.24 14.5a5 5 0 0 0 6.88 6" />
    <path d="m5 8 2.527-2.527a1 1 0 0 1 1.091-.215l4.802 2a.5.5 0 0 1 .215.753L11.14 11.5" />
    <circle cx="16" cy="4" r="1" fill="currentColor" />
  </>
);

export function AccessibilityIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{AccessibilityPaths}</SvgIcon>;
}

const AirplayPaths = (
  <>
    <path d="M5 17H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-1" />
    <path d="m12 15 5 6H7Z" />
  </>
);

export function AirplayIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{AirplayPaths}</SvgIcon>;
}

const AlarmClockCheckPaths = (
  <>
    <circle cx="12" cy="13" r="8" />
    <path d="M5 3 2 6" />
    <path d="m22 6-3-3" />
    <path d="M6.38 18.7 4 21" />
    <path d="M17.64 18.67 20 21" />
    <path d="m9 13 2 2 4-4" />
  </>
);

export function AlarmClockCheckIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{AlarmClockCheckPaths}</SvgIcon>;
}

const AlarmClockMinusPaths = (
  <>
    <circle cx="12" cy="13" r="8" />
    <path d="M5 3 2 6" />
    <path d="m22 6-3-3" />
    <path d="M6.38 18.7 4 21" />
    <path d="M17.64 18.67 20 21" />
    <path d="M9 13h6" />
  </>
);

export function AlarmClockMinusIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{AlarmClockMinusPaths}</SvgIcon>;
}

const AlarmClockOffPaths = (
  <>
    <path d="M6.87 6.87a8 8 0 1 0 11.26 11.26" />
    <path d="M19.9 14.25a8 8 0 0 0-9.15-9.15" />
    <path d="m22 6-3-3" />
    <path d="M6.26 18.67 4 21" />
    <path d="m2 2 20 20" />
    <path d="M4 4 2 6" />
  </>
);

export function AlarmClockOffIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{AlarmClockOffPaths}</SvgIcon>;
}

const AlarmClockPlusPaths = (
  <>
    <circle cx="12" cy="13" r="8" />
    <path d="M5 3 2 6" />
    <path d="m22 6-3-3" />
    <path d="M6.38 18.7 4 21" />
    <path d="M17.64 18.67 20 21" />
    <path d="M12 10v6" />
    <path d="M9 13h6" />
  </>
);

export function AlarmClockPlusIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{AlarmClockPlusPaths}</SvgIcon>;
}

const AlarmSmokePaths = (
  <>
    <path d="M11 21c0-2.5 2-2.5 2-5" />
    <path d="M16 21c0-2.5 2-2.5 2-5" />
    <path d="m19 8-.8 3a1.25 1.25 0 0 1-1.2 1H7a1.25 1.25 0 0 1-1.2-1L5 8" />
    <path d="M21 3a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a1 1 0 0 1 1-1z" />
    <path d="M6 21c0-2.5 2-2.5 2-5" />
  </>
);

export function AlarmSmokeIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{AlarmSmokePaths}</SvgIcon>;
}

const AlignCenterHorizontalPaths = (
  <>
    <path d="M2 12h20" />
    <path d="M10 16v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-4" />
    <path d="M10 8V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v4" />
    <path d="M20 16v1a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2v-1" />
    <path d="M14 8V7c0-1.1.9-2 2-2h2a2 2 0 0 1 2 2v1" />
  </>
);

export function AlignCenterHorizontalIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{AlignCenterHorizontalPaths}</SvgIcon>;
}

const AlignCenterVerticalPaths = (
  <>
    <path d="M12 2v20" />
    <path d="M8 10H4a2 2 0 0 1-2-2V6c0-1.1.9-2 2-2h4" />
    <path d="M16 10h4a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-4" />
    <path d="M8 20H7a2 2 0 0 1-2-2v-2c0-1.1.9-2 2-2h1" />
    <path d="M16 14h1a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-1" />
  </>
);

export function AlignCenterVerticalIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{AlignCenterVerticalPaths}</SvgIcon>;
}

const AlignEndHorizontalPaths = (
  <>
    <rect width="6" height="16" x="4" y="2" rx="2" />
    <rect width="6" height="9" x="14" y="9" rx="2" />
    <path d="M22 22H2" />
  </>
);

export function AlignEndHorizontalIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{AlignEndHorizontalPaths}</SvgIcon>;
}

const AlignEndVerticalPaths = (
  <>
    <rect width="16" height="6" x="2" y="4" rx="2" />
    <rect width="9" height="6" x="9" y="14" rx="2" />
    <path d="M22 22V2" />
  </>
);

export function AlignEndVerticalIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{AlignEndVerticalPaths}</SvgIcon>;
}

const AlignHorizontalDistributeCenterPaths = (
  <>
    <rect width="6" height="14" x="4" y="5" rx="2" />
    <rect width="6" height="10" x="14" y="7" rx="2" />
    <path d="M17 22v-5" />
    <path d="M17 7V2" />
    <path d="M7 22v-3" />
    <path d="M7 5V2" />
  </>
);

export function AlignHorizontalDistributeCenterIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{AlignHorizontalDistributeCenterPaths}</SvgIcon>;
}

const AlignHorizontalDistributeEndPaths = (
  <>
    <rect width="6" height="14" x="4" y="5" rx="2" />
    <rect width="6" height="10" x="14" y="7" rx="2" />
    <path d="M10 2v20" />
    <path d="M20 2v20" />
  </>
);

export function AlignHorizontalDistributeEndIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{AlignHorizontalDistributeEndPaths}</SvgIcon>;
}

const AlignHorizontalDistributeStartPaths = (
  <>
    <rect width="6" height="14" x="4" y="5" rx="2" />
    <rect width="6" height="10" x="14" y="7" rx="2" />
    <path d="M4 2v20" />
    <path d="M14 2v20" />
  </>
);

export function AlignHorizontalDistributeStartIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{AlignHorizontalDistributeStartPaths}</SvgIcon>;
}

const AlignHorizontalJustifyCenterPaths = (
  <>
    <rect width="6" height="14" x="2" y="5" rx="2" />
    <rect width="6" height="10" x="16" y="7" rx="2" />
    <path d="M12 2v20" />
  </>
);

export function AlignHorizontalJustifyCenterIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{AlignHorizontalJustifyCenterPaths}</SvgIcon>;
}

const AlignHorizontalJustifyEndPaths = (
  <>
    <rect width="6" height="14" x="2" y="5" rx="2" />
    <rect width="6" height="10" x="12" y="7" rx="2" />
    <path d="M22 2v20" />
  </>
);

export function AlignHorizontalJustifyEndIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{AlignHorizontalJustifyEndPaths}</SvgIcon>;
}

const AlignHorizontalJustifyStartPaths = (
  <>
    <rect width="6" height="14" x="6" y="5" rx="2" />
    <rect width="6" height="10" x="16" y="7" rx="2" />
    <path d="M2 2v20" />
  </>
);

export function AlignHorizontalJustifyStartIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{AlignHorizontalJustifyStartPaths}</SvgIcon>;
}

const AlignHorizontalSpaceAroundPaths = (
  <>
    <rect width="6" height="10" x="9" y="7" rx="2" />
    <path d="M4 22V2" />
    <path d="M20 22V2" />
  </>
);

export function AlignHorizontalSpaceAroundIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{AlignHorizontalSpaceAroundPaths}</SvgIcon>;
}

const AlignHorizontalSpaceBetweenPaths = (
  <>
    <rect width="6" height="14" x="3" y="5" rx="2" />
    <rect width="6" height="10" x="15" y="7" rx="2" />
    <path d="M3 2v20" />
    <path d="M21 2v20" />
  </>
);

export function AlignHorizontalSpaceBetweenIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{AlignHorizontalSpaceBetweenPaths}</SvgIcon>;
}

const AlignStartHorizontalPaths = (
  <>
    <rect width="6" height="16" x="4" y="6" rx="2" />
    <rect width="6" height="9" x="14" y="6" rx="2" />
    <path d="M22 2H2" />
  </>
);

export function AlignStartHorizontalIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{AlignStartHorizontalPaths}</SvgIcon>;
}

const AlignStartVerticalPaths = (
  <>
    <rect width="9" height="6" x="6" y="14" rx="2" />
    <rect width="16" height="6" x="6" y="4" rx="2" />
    <path d="M2 2v20" />
  </>
);

export function AlignStartVerticalIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{AlignStartVerticalPaths}</SvgIcon>;
}

const AlignVerticalDistributeCenterPaths = (
  <>
    <path d="M22 17h-3" />
    <path d="M22 7h-5" />
    <path d="M5 17H2" />
    <path d="M7 7H2" />
    <rect x="5" y="14" width="14" height="6" rx="2" />
    <rect x="7" y="4" width="10" height="6" rx="2" />
  </>
);

export function AlignVerticalDistributeCenterIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{AlignVerticalDistributeCenterPaths}</SvgIcon>;
}

const AlignVerticalDistributeEndPaths = (
  <>
    <rect width="14" height="6" x="5" y="14" rx="2" />
    <rect width="10" height="6" x="7" y="4" rx="2" />
    <path d="M2 20h20" />
    <path d="M2 10h20" />
  </>
);

export function AlignVerticalDistributeEndIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{AlignVerticalDistributeEndPaths}</SvgIcon>;
}

const AlignVerticalDistributeStartPaths = (
  <>
    <rect width="14" height="6" x="5" y="14" rx="2" />
    <rect width="10" height="6" x="7" y="4" rx="2" />
    <path d="M2 14h20" />
    <path d="M2 4h20" />
  </>
);

export function AlignVerticalDistributeStartIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{AlignVerticalDistributeStartPaths}</SvgIcon>;
}

const AlignVerticalJustifyCenterPaths = (
  <>
    <rect width="14" height="6" x="5" y="16" rx="2" />
    <rect width="10" height="6" x="7" y="2" rx="2" />
    <path d="M2 12h20" />
  </>
);

export function AlignVerticalJustifyCenterIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{AlignVerticalJustifyCenterPaths}</SvgIcon>;
}

const AlignVerticalJustifyEndPaths = (
  <>
    <rect width="14" height="6" x="5" y="12" rx="2" />
    <rect width="10" height="6" x="7" y="2" rx="2" />
    <path d="M2 22h20" />
  </>
);

export function AlignVerticalJustifyEndIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{AlignVerticalJustifyEndPaths}</SvgIcon>;
}

const AlignVerticalJustifyStartPaths = (
  <>
    <rect width="14" height="6" x="5" y="16" rx="2" />
    <rect width="10" height="6" x="7" y="6" rx="2" />
    <path d="M2 2h20" />
  </>
);

export function AlignVerticalJustifyStartIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{AlignVerticalJustifyStartPaths}</SvgIcon>;
}

const AlignVerticalSpaceAroundPaths = (
  <>
    <rect width="10" height="6" x="7" y="9" rx="2" />
    <path d="M22 20H2" />
    <path d="M22 4H2" />
  </>
);

export function AlignVerticalSpaceAroundIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{AlignVerticalSpaceAroundPaths}</SvgIcon>;
}

const AlignVerticalSpaceBetweenPaths = (
  <>
    <rect width="14" height="6" x="5" y="15" rx="2" />
    <rect width="10" height="6" x="7" y="3" rx="2" />
    <path d="M2 21h20" />
    <path d="M2 3h20" />
  </>
);

export function AlignVerticalSpaceBetweenIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{AlignVerticalSpaceBetweenPaths}</SvgIcon>;
}

const AmpersandPaths = (
  <>
    <path d="M16 12h3" />
    <path d="M17.5 12a8 8 0 0 1-8 8A4.5 4.5 0 0 1 5 15.5c0-6 8-4 8-8.5a3 3 0 1 0-6 0c0 3 2.5 8.5 12 13" />
  </>
);

export function AmpersandIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{AmpersandPaths}</SvgIcon>;
}

const AmpersandsPaths = (
  <>
    <path d="M10 17c-5-3-7-7-7-9a2 2 0 0 1 4 0c0 2.5-5 2.5-5 6 0 1.7 1.3 3 3 3 2.8 0 5-2.2 5-5" />
    <path d="M22 17c-5-3-7-7-7-9a2 2 0 0 1 4 0c0 2.5-5 2.5-5 6 0 1.7 1.3 3 3 3 2.8 0 5-2.2 5-5" />
  </>
);

export function AmpersandsIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{AmpersandsPaths}</SvgIcon>;
}

const AnchorPaths = (
  <>
    <path d="M12 6v16" />
    <path d="m19 13 2-1a9 9 0 0 1-18 0l2 1" />
    <path d="M9 11h6" />
    <circle cx="12" cy="4" r="2" />
  </>
);

export function AnchorIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{AnchorPaths}</SvgIcon>;
}

const AntennaPaths = (
  <>
    <path d="M2 12 7 2" />
    <path d="m7 12 5-10" />
    <path d="m12 12 5-10" />
    <path d="m17 12 5-10" />
    <path d="M4.5 7h15" />
    <path d="M12 16v6" />
  </>
);

export function AntennaIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{AntennaPaths}</SvgIcon>;
}

const AperturePaths = (
  <>
    <circle cx="12" cy="12" r="10" />
    <path d="m14.31 8 5.74 9.94" />
    <path d="M9.69 8h11.48" />
    <path d="m7.38 12 5.74-9.94" />
    <path d="M9.69 16 3.95 6.06" />
    <path d="M14.31 16H2.83" />
    <path d="m16.62 12-5.74 9.94" />
  </>
);

export function ApertureIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{AperturePaths}</SvgIcon>;
}

const AppWindowMacPaths = (
  <>
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="M6 8h.01" />
    <path d="M10 8h.01" />
    <path d="M14 8h.01" />
  </>
);

export function AppWindowMacIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{AppWindowMacPaths}</SvgIcon>;
}

const ArchiveRestorePaths = (
  <>
    <path d="M12 13v8" />
    <path d="M20 8v11a2 2 0 0 1-2 2h-2" />
    <path d="M4 8v11a2 2 0 0 0 2 2h2" />
    <path d="m9 16 3-3 3 3" />
    <rect x="2" y="3" width="20" height="5" rx="1" />
  </>
);

export function ArchiveRestoreIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ArchiveRestorePaths}</SvgIcon>;
}

const ArchiveXPaths = (
  <>
    <rect width="20" height="5" x="2" y="3" rx="1" />
    <path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8" />
    <path d="m9.5 17 5-5" />
    <path d="m9.5 12 5 5" />
  </>
);

export function ArchiveXIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ArchiveXPaths}</SvgIcon>;
}

const ArrowBigDownPaths = (
  <path d="M9 5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v6a1 1 0 0 0 1 1h3.293a.707.707 0 0 1 .5 1.207l-7.086 7.086a1 1 0 0 1-1.414 0l-7.086-7.086a.707.707 0 0 1 .5-1.207H8a1 1 0 0 0 1-1z" />
);

export function ArrowBigDownIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ArrowBigDownPaths}</SvgIcon>;
}

const ArrowBigDownDashPaths = (
  <>
    <path d="M14 8a1 1 0 0 1 1 1v2a1 1 0 0 0 1 1h3.293a.707.707 0 0 1 .5 1.207l-6.939 6.939a1.207 1.207 0 0 1-1.708 0l-6.94-6.94a.707.707 0 0 1 .5-1.206H8a1 1 0 0 0 1-1V9a1 1 0 0 1 1-1z" />
    <path d="M9 4h6" />
  </>
);

export function ArrowBigDownDashIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ArrowBigDownDashPaths}</SvgIcon>;
}

const ArrowBigLeftPaths = (
  <path d="M10.793 19.793a.707.707 0 0 0 1.207-.5V16a1 1 0 0 1 1-1h6a1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1h-6a1 1 0 0 1-1-1V4.707a.707.707 0 0 0-1.207-.5l-6.94 6.94a1.207 1.207 0 0 0 0 1.707z" />
);

export function ArrowBigLeftIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ArrowBigLeftPaths}</SvgIcon>;
}

const ArrowBigLeftDashPaths = (
  <>
    <path d="M13 9a1 1 0 0 1-1-1V4.707a.707.707 0 0 0-1.207-.5l-6.94 6.94a1.207 1.207 0 0 0 0 1.707l6.94 6.94a.707.707 0 0 0 1.207-.5V16a1 1 0 0 1 1-1h2a1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1z" />
    <path d="M20 9v6" />
  </>
);

export function ArrowBigLeftDashIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ArrowBigLeftDashPaths}</SvgIcon>;
}

const ArrowBigRightPaths = (
  <path d="M13.207 19.793a.707.707 0 0 1-1.207-.5V16a1 1 0 0 0-1-1H5a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1h6a1 1 0 0 0 1-1V4.707a.707.707 0 0 1 1.207-.5l6.94 6.94a1.207 1.207 0 0 1 0 1.707z" />
);

export function ArrowBigRightIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ArrowBigRightPaths}</SvgIcon>;
}

const ArrowBigRightDashPaths = (
  <>
    <path d="M11 9a1 1 0 0 0 1-1V4.707a.707.707 0 0 1 1.207-.5l6.94 6.94a1.207 1.207 0 0 1 0 1.707l-6.94 6.94a.707.707 0 0 1-1.207-.5V16a1 1 0 0 0-1-1H9a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1z" />
    <path d="M4 9v6" />
  </>
);

export function ArrowBigRightDashIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ArrowBigRightDashPaths}</SvgIcon>;
}

const ArrowBigUpPaths = (
  <path d="M9 19a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1v-6a1 1 0 0 1 1-1h3.293a.707.707 0 0 0 .5-1.207l-7.086-7.086a1 1 0 0 0-1.414 0l-7.086 7.086a.707.707 0 0 0 .5 1.207H8a1 1 0 0 1 1 1z" />
);

export function ArrowBigUpIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ArrowBigUpPaths}</SvgIcon>;
}

const ArrowBigUpDashPaths = (
  <>
    <path d="M14 16a1 1 0 0 0 1-1v-2a1 1 0 0 1 1-1h3.293a.707.707 0 0 0 .5-1.207l-6.939-6.939a1.207 1.207 0 0 0-1.708 0l-6.94 6.94a.707.707 0 0 0 .5 1.206H8a1 1 0 0 1 1 1v2a1 1 0 0 0 1 1z" />
    <path d="M9 20h6" />
  </>
);

export function ArrowBigUpDashIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ArrowBigUpDashPaths}</SvgIcon>;
}

const ArrowDownAZPaths = (
  <>
    <path d="m3 16 4 4 4-4" />
    <path d="M7 20V4" />
    <path d="M20 8h-5" />
    <path d="M15 10V6.5a2.5 2.5 0 0 1 5 0V10" />
    <path d="M15 14h5l-5 6h5" />
  </>
);

export function ArrowDownAZIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ArrowDownAZPaths}</SvgIcon>;
}

const ArrowDownFromLinePaths = (
  <>
    <path d="M19 3H5" />
    <path d="M12 21V7" />
    <path d="m6 15 6 6 6-6" />
  </>
);

export function ArrowDownFromLineIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ArrowDownFromLinePaths}</SvgIcon>;
}

const ArrowDownLeftPaths = (
  <>
    <path d="M17 7 7 17" />
    <path d="M17 17H7V7" />
  </>
);

export function ArrowDownLeftIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ArrowDownLeftPaths}</SvgIcon>;
}

const ArrowDownLeftSquarePaths = (
  <>
    <path d="M15 15H9l6-6" />
    <path d="M9 15V9" />
    <rect x="3" y="3" width="18" height="18" rx="2" />
  </>
);

export function ArrowDownLeftSquareIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ArrowDownLeftSquarePaths}</SvgIcon>;
}

const SquareArrowDownLeftPaths = (
  <>
    <path d="M15 15H9l6-6" />
    <path d="M9 15V9" />
    <rect x="3" y="3" width="18" height="18" rx="2" />
  </>
);

export function SquareArrowDownLeftIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquareArrowDownLeftPaths}</SvgIcon>;
}

const ArrowDownNarrowWidePaths = (
  <>
    <path d="m3 16 4 4 4-4" />
    <path d="M7 20V4" />
    <path d="M11 4h4" />
    <path d="M11 8h7" />
    <path d="M11 12h10" />
  </>
);

export function ArrowDownNarrowWideIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ArrowDownNarrowWidePaths}</SvgIcon>;
}

const ArrowDownRightPaths = (
  <>
    <path d="m7 7 10 10" />
    <path d="M17 7v10H7" />
  </>
);

export function ArrowDownRightIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ArrowDownRightPaths}</SvgIcon>;
}

const ArrowDownRightSquarePaths = (
  <>
    <path d="M15 15 9 9" />
    <path d="M9 15h6V9" />
    <rect x="3" y="3" width="18" height="18" rx="2" />
  </>
);

export function ArrowDownRightSquareIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ArrowDownRightSquarePaths}</SvgIcon>;
}

const SquareArrowDownRightPaths = (
  <>
    <path d="M15 15 9 9" />
    <path d="M9 15h6V9" />
    <rect x="3" y="3" width="18" height="18" rx="2" />
  </>
);

export function SquareArrowDownRightIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquareArrowDownRightPaths}</SvgIcon>;
}

const ArrowDownSquarePaths = (
  <>
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <path d="M12 8v8" />
    <path d="m8 12 4 4 4-4" />
  </>
);

export function ArrowDownSquareIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ArrowDownSquarePaths}</SvgIcon>;
}

const SquareArrowDownPaths = (
  <>
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <path d="M12 8v8" />
    <path d="m8 12 4 4 4-4" />
  </>
);

export function SquareArrowDownIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquareArrowDownPaths}</SvgIcon>;
}

const ArrowDownToDotPaths = (
  <>
    <path d="M12 2v14" />
    <path d="m19 9-7 7-7-7" />
    <circle cx="12" cy="21" r="1" />
  </>
);

export function ArrowDownToDotIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ArrowDownToDotPaths}</SvgIcon>;
}

const ArrowDownToLinePaths = (
  <>
    <path d="M12 17V3" />
    <path d="m6 11 6 6 6-6" />
    <path d="M19 21H5" />
  </>
);

export function ArrowDownToLineIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ArrowDownToLinePaths}</SvgIcon>;
}

const ArrowDownUpPaths = (
  <>
    <path d="m3 16 4 4 4-4" />
    <path d="M7 20V4" />
    <path d="m21 8-4-4-4 4" />
    <path d="M17 4v16" />
  </>
);

export function ArrowDownUpIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ArrowDownUpPaths}</SvgIcon>;
}

const ArrowDownWideNarrowPaths = (
  <>
    <path d="m3 16 4 4 4-4" />
    <path d="M7 20V4" />
    <path d="M11 4h10" />
    <path d="M11 8h7" />
    <path d="M11 12h4" />
  </>
);

export function ArrowDownWideNarrowIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ArrowDownWideNarrowPaths}</SvgIcon>;
}

const ArrowDownZAPaths = (
  <>
    <path d="m3 16 4 4 4-4" />
    <path d="M7 4v16" />
    <path d="M15 4h5l-5 6h5" />
    <path d="M15 20v-3.5a2.5 2.5 0 0 1 5 0V20" />
    <path d="M20 18h-5" />
  </>
);

export function ArrowDownZAIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ArrowDownZAPaths}</SvgIcon>;
}

const ArrowLeftFromLinePaths = (
  <>
    <path d="m9 6-6 6 6 6" />
    <path d="M3 12h14" />
    <path d="M21 19V5" />
  </>
);

export function ArrowLeftFromLineIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ArrowLeftFromLinePaths}</SvgIcon>;
}

const ArrowLeftRightPaths = (
  <>
    <path d="M8 3 4 7l4 4" />
    <path d="M4 7h16" />
    <path d="m16 21 4-4-4-4" />
    <path d="M20 17H4" />
  </>
);

export function ArrowLeftRightIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ArrowLeftRightPaths}</SvgIcon>;
}

const ArrowLeftToLinePaths = (
  <>
    <path d="M3 19V5" />
    <path d="m13 6-6 6 6 6" />
    <path d="M7 12h14" />
  </>
);

export function ArrowLeftToLineIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ArrowLeftToLinePaths}</SvgIcon>;
}

const ArrowRightFromLinePaths = (
  <>
    <path d="M3 5v14" />
    <path d="M21 12H7" />
    <path d="m15 18 6-6-6-6" />
  </>
);

export function ArrowRightFromLineIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ArrowRightFromLinePaths}</SvgIcon>;
}

const ArrowRightLeftPaths = (
  <>
    <path d="m16 3 4 4-4 4" />
    <path d="M20 7H4" />
    <path d="m8 21-4-4 4-4" />
    <path d="M4 17h16" />
  </>
);

export function ArrowRightLeftIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ArrowRightLeftPaths}</SvgIcon>;
}

const ArrowRightToLinePaths = (
  <>
    <path d="M17 12H3" />
    <path d="m11 18 6-6-6-6" />
    <path d="M21 5v14" />
  </>
);

export function ArrowRightToLineIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ArrowRightToLinePaths}</SvgIcon>;
}

const ArrowUpAZPaths = (
  <>
    <path d="m3 8 4-4 4 4" />
    <path d="M7 4v16" />
    <path d="M20 8h-5" />
    <path d="M15 10V6.5a2.5 2.5 0 0 1 5 0V10" />
    <path d="M15 14h5l-5 6h5" />
  </>
);

export function ArrowUpAZIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ArrowUpAZPaths}</SvgIcon>;
}

const ArrowUpDownPaths = (
  <>
    <path d="m21 16-4 4-4-4" />
    <path d="M17 20V4" />
    <path d="m3 8 4-4 4 4" />
    <path d="M7 4v16" />
  </>
);

export function ArrowUpDownIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ArrowUpDownPaths}</SvgIcon>;
}

const ArrowUpFromDotPaths = (
  <>
    <path d="m5 9 7-7 7 7" />
    <path d="M12 16V2" />
    <circle cx="12" cy="21" r="1" />
  </>
);

export function ArrowUpFromDotIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ArrowUpFromDotPaths}</SvgIcon>;
}

const ArrowUpFromLinePaths = (
  <>
    <path d="m18 9-6-6-6 6" />
    <path d="M12 3v14" />
    <path d="M5 21h14" />
  </>
);

export function ArrowUpFromLineIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ArrowUpFromLinePaths}</SvgIcon>;
}

const ArrowUpLeftPaths = (
  <>
    <path d="M7 17V7h10" />
    <path d="M17 17 7 7" />
  </>
);

export function ArrowUpLeftIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ArrowUpLeftPaths}</SvgIcon>;
}

const ArrowUpNarrowWidePaths = (
  <>
    <path d="m3 8 4-4 4 4" />
    <path d="M7 4v16" />
    <path d="M11 12h4" />
    <path d="M11 16h7" />
    <path d="M11 20h10" />
  </>
);

export function ArrowUpNarrowWideIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ArrowUpNarrowWidePaths}</SvgIcon>;
}

const ArrowUpToLinePaths = (
  <>
    <path d="M5 3h14" />
    <path d="m18 13-6-6-6 6" />
    <path d="M12 7v14" />
  </>
);

export function ArrowUpToLineIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ArrowUpToLinePaths}</SvgIcon>;
}

const ArrowUpWideNarrowPaths = (
  <>
    <path d="m3 8 4-4 4 4" />
    <path d="M7 4v16" />
    <path d="M11 12h10" />
    <path d="M11 16h7" />
    <path d="M11 20h4" />
  </>
);

export function ArrowUpWideNarrowIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ArrowUpWideNarrowPaths}</SvgIcon>;
}

const ArrowUpZAPaths = (
  <>
    <path d="m3 8 4-4 4 4" />
    <path d="M7 4v16" />
    <path d="M15 4h5l-5 6h5" />
    <path d="M15 20v-3.5a2.5 2.5 0 0 1 5 0V20" />
    <path d="M20 18h-5" />
  </>
);

export function ArrowUpZAIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ArrowUpZAPaths}</SvgIcon>;
}

const ArrowsUpFromLinePaths = (
  <>
    <path d="m4 6 3-3 3 3" />
    <path d="M7 17V3" />
    <path d="m14 6 3-3 3 3" />
    <path d="M17 17V3" />
    <path d="M4 21h16" />
  </>
);

export function ArrowsUpFromLineIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ArrowsUpFromLinePaths}</SvgIcon>;
}

const AsteriskPaths = (
  <>
    <path d="M12 5v14" />
    <path d="m18.065 8.496-12.125 7" />
    <path d="m5.94 8.504 12.125 7" />
  </>
);

export function AsteriskIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{AsteriskPaths}</SvgIcon>;
}

const Axis3dPaths = (
  <>
    <path d="M13.5 10.5 15 9" />
    <path d="M4 4v15a1 1 0 0 0 1 1h15" />
    <path d="M4.293 19.707 6 18" />
    <path d="m9 15 1.5-1.5" />
  </>
);

export function Axis3dIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{Axis3dPaths}</SvgIcon>;
}

const BadgePaths = (
  <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
);

export function BadgeIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BadgePaths}</SvgIcon>;
}

const BadgeAlertPaths = (
  <>
    <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
    <line x1="12" x2="12" y1="8" y2="12" />
    <line x1="12" x2="12.01" y1="16" y2="16" />
  </>
);

export function BadgeAlertIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BadgeAlertPaths}</SvgIcon>;
}

const BadgeCentPaths = (
  <>
    <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
    <path d="M12 7v10" />
    <path d="M15.4 10a4 4 0 1 0 0 4" />
  </>
);

export function BadgeCentIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BadgeCentPaths}</SvgIcon>;
}

const BadgeCheckPaths = (
  <>
    <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
    <path d="m16 9-5.5 5.5L8 12" />
  </>
);

export function BadgeCheckIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BadgeCheckPaths}</SvgIcon>;
}

const BadgeDollarSignPaths = (
  <>
    <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
    <path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8" />
    <path d="M12 18V6" />
  </>
);

export function BadgeDollarSignIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BadgeDollarSignPaths}</SvgIcon>;
}

const BadgeEuroPaths = (
  <>
    <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
    <path d="M7 12h5" />
    <path d="M15 9.4a4 4 0 1 0 0 5.2" />
  </>
);

export function BadgeEuroIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BadgeEuroPaths}</SvgIcon>;
}

const BadgeIndianRupeePaths = (
  <>
    <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
    <path d="M8 8h8" />
    <path d="M8 12h8" />
    <path d="m13 17-5-1h1a4 4 0 0 0 0-8" />
  </>
);

export function BadgeIndianRupeeIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BadgeIndianRupeePaths}</SvgIcon>;
}

const BadgeInfoPaths = (
  <>
    <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
    <line x1="12" x2="12" y1="16" y2="12" />
    <line x1="12" x2="12.01" y1="8" y2="8" />
  </>
);

export function BadgeInfoIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BadgeInfoPaths}</SvgIcon>;
}

const BadgeJapaneseYenPaths = (
  <>
    <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
    <path d="m9 8 3 3v7" />
    <path d="m12 11 3-3" />
    <path d="M9 12h6" />
    <path d="M9 16h6" />
  </>
);

export function BadgeJapaneseYenIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BadgeJapaneseYenPaths}</SvgIcon>;
}

const BadgeMinusPaths = (
  <>
    <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
    <line x1="8" x2="16" y1="12" y2="12" />
  </>
);

export function BadgeMinusIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BadgeMinusPaths}</SvgIcon>;
}

const BadgePercentPaths = (
  <>
    <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
    <path d="m15 9-6 6" />
    <path d="M9 9h.01" />
    <path d="M15 15h.01" />
  </>
);

export function BadgePercentIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BadgePercentPaths}</SvgIcon>;
}

const BadgePlusPaths = (
  <>
    <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
    <line x1="12" x2="12" y1="8" y2="16" />
    <line x1="8" x2="16" y1="12" y2="12" />
  </>
);

export function BadgePlusIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BadgePlusPaths}</SvgIcon>;
}

const BadgePoundSterlingPaths = (
  <>
    <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
    <path d="M8 12h4" />
    <path d="M10 16V9.5a2.5 2.5 0 0 1 5 0" />
    <path d="M8 16h7" />
  </>
);

export function BadgePoundSterlingIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BadgePoundSterlingPaths}</SvgIcon>;
}

const BadgeQuestionMarkPaths = (
  <>
    <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
    <path d="M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5" />
    <path d="M12 17h.01" />
  </>
);

export function BadgeQuestionMarkIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BadgeQuestionMarkPaths}</SvgIcon>;
}

const BadgeRussianRublePaths = (
  <>
    <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
    <path d="M9 16h5" />
    <path d="M9 12h5a2 2 0 1 0 0-4h-3v9" />
  </>
);

export function BadgeRussianRubleIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BadgeRussianRublePaths}</SvgIcon>;
}

const BadgeSwissFrancPaths = (
  <>
    <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
    <path d="M11 17V8h4" />
    <path d="M11 12h3" />
    <path d="M9 16h4" />
  </>
);

export function BadgeSwissFrancIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BadgeSwissFrancPaths}</SvgIcon>;
}

const BadgeTurkishLiraPaths = (
  <>
    <path d="M11 7v10a5 5 0 0 0 5-5" />
    <path d="m15 8-6 3" />
    <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
  </>
);

export function BadgeTurkishLiraIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BadgeTurkishLiraPaths}</SvgIcon>;
}

const BadgeXPaths = (
  <>
    <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
    <line x1="15" x2="9" y1="9" y2="15" />
    <line x1="9" x2="15" y1="9" y2="15" />
  </>
);

export function BadgeXIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BadgeXPaths}</SvgIcon>;
}

const BanPaths = (
  <>
    <circle cx="12" cy="12" r="10" />
    <path d="M4.929 4.929 19.07 19.071" />
  </>
);

export function BanIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BanPaths}</SvgIcon>;
}

const BanknotePaths = (
  <>
    <rect width="20" height="12" x="2" y="6" rx="2" />
    <circle cx="12" cy="12" r="2" />
    <path d="M6 12h.01M18 12h.01" />
  </>
);

export function BanknoteIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BanknotePaths}</SvgIcon>;
}

const BanknoteArrowDownPaths = (
  <>
    <path d="M12 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5" />
    <path d="m16 19 3 3 3-3" />
    <path d="M18 12h.01" />
    <path d="M19 16v6" />
    <path d="M6 12h.01" />
    <circle cx="12" cy="12" r="2" />
  </>
);

export function BanknoteArrowDownIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BanknoteArrowDownPaths}</SvgIcon>;
}

const BanknoteArrowUpPaths = (
  <>
    <path d="M12 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5" />
    <path d="M18 12h.01" />
    <path d="M19 22v-6" />
    <path d="m22 19-3-3-3 3" />
    <path d="M6 12h.01" />
    <circle cx="12" cy="12" r="2" />
  </>
);

export function BanknoteArrowUpIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BanknoteArrowUpPaths}</SvgIcon>;
}

const BanknoteXPaths = (
  <>
    <path d="M13 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5" />
    <path d="m17 17 5 5" />
    <path d="M18 12h.01" />
    <path d="m22 17-5 5" />
    <path d="M6 12h.01" />
    <circle cx="12" cy="12" r="2" />
  </>
);

export function BanknoteXIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BanknoteXPaths}</SvgIcon>;
}

const BarcodePaths = (
  <>
    <path d="M3 5v14" />
    <path d="M8 5v14" />
    <path d="M12 5v14" />
    <path d="M17 5v14" />
    <path d="M21 5v14" />
  </>
);

export function BarcodeIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BarcodePaths}</SvgIcon>;
}

const BaselinePaths = (
  <>
    <path d="M4 20h16" />
    <path d="m6 16 6-12 6 12" />
    <path d="M8 12h8" />
  </>
);

export function BaselineIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BaselinePaths}</SvgIcon>;
}

const BatteryPaths = (
  <>
    <path d="M22 14v-4" />
    <rect x="2" y="6" width="16" height="12" rx="2" />
  </>
);

export function BatteryIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BatteryPaths}</SvgIcon>;
}

const BatteryChargingPaths = (
  <>
    <path d="m11 7-3 5h4l-3 5" />
    <path d="M14.856 6H16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.935" />
    <path d="M22 14v-4" />
    <path d="M5.14 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2.936" />
  </>
);

export function BatteryChargingIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BatteryChargingPaths}</SvgIcon>;
}

const BatteryLowPaths = (
  <>
    <path d="M22 14v-4" />
    <path d="M6 14v-4" />
    <rect x="2" y="6" width="16" height="12" rx="2" />
  </>
);

export function BatteryLowIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BatteryLowPaths}</SvgIcon>;
}

const BatteryMediumPaths = (
  <>
    <path d="M10 14v-4" />
    <path d="M22 14v-4" />
    <path d="M6 14v-4" />
    <rect x="2" y="6" width="16" height="12" rx="2" />
  </>
);

export function BatteryMediumIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BatteryMediumPaths}</SvgIcon>;
}

const BatteryPlusPaths = (
  <>
    <path d="M10 9v6" />
    <path d="M12.543 6H16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-3.605" />
    <path d="M22 14v-4" />
    <path d="M7 12h6" />
    <path d="M7.606 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h3.606" />
  </>
);

export function BatteryPlusIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BatteryPlusPaths}</SvgIcon>;
}

const BatteryWarningPaths = (
  <>
    <path d="M10 16h.01" />
    <path d="M10 8v4" />
    <path d="M14 6h2a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2" />
    <path d="M22 14v-4" />
    <path d="M6 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2" />
  </>
);

export function BatteryWarningIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BatteryWarningPaths}</SvgIcon>;
}

const BellDotPaths = (
  <>
    <path d="M10.268 21a2 2 0 0 0 3.464 0" />
    <path d="M11.68 2.009A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673c-.824-.85-1.678-1.731-2.21-3.348" />
    <circle cx="18" cy="5" r="3" />
  </>
);

export function BellDotIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BellDotPaths}</SvgIcon>;
}

const BellElectricPaths = (
  <>
    <path d="M18.518 17.347A7 7 0 0 1 14 19" />
    <path d="M18.8 4A11 11 0 0 1 20 9" />
    <path d="M9 9h.01" />
    <circle cx="20" cy="16" r="2" />
    <circle cx="9" cy="9" r="7" />
    <rect x="4" y="16" width="10" height="6" rx="2" />
  </>
);

export function BellElectricIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BellElectricPaths}</SvgIcon>;
}

const BellMinusPaths = (
  <>
    <path d="M10.268 21a2 2 0 0 0 3.464 0" />
    <path d="M15 8h6" />
    <path d="M16.243 3.757A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673A9.4 9.4 0 0 1 18.667 12" />
  </>
);

export function BellMinusIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BellMinusPaths}</SvgIcon>;
}

const BellOffPaths = (
  <>
    <path d="M10.268 21a2 2 0 0 0 3.464 0" />
    <path d="M17 17H4a1 1 0 0 1-.74-1.673C4.59 13.956 6 12.499 6 8a6 6 0 0 1 .258-1.742" />
    <path d="m2 2 20 20" />
    <path d="M8.668 3.01A6 6 0 0 1 18 8c0 2.687.77 4.653 1.707 6.05" />
  </>
);

export function BellOffIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BellOffPaths}</SvgIcon>;
}

const BellPlusPaths = (
  <>
    <path d="M10.268 21a2 2 0 0 0 3.464 0" />
    <path d="M15 8h6" />
    <path d="M18 5v6" />
    <path d="M20.002 14.464a9 9 0 0 0 .738.863A1 1 0 0 1 20 17H4a1 1 0 0 1-.74-1.673C4.59 13.956 6 12.499 6 8a6 6 0 0 1 8.75-5.332" />
  </>
);

export function BellPlusIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BellPlusPaths}</SvgIcon>;
}

const BellRingPaths = (
  <>
    <path d="M10.268 21a2 2 0 0 0 3.464 0" />
    <path d="M22 8c0-2.3-.8-4.3-2-6" />
    <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" />
    <path d="M4 2C2.8 3.7 2 5.7 2 8" />
  </>
);

export function BellRingIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BellRingPaths}</SvgIcon>;
}

const BetweenHorizontalEndPaths = (
  <>
    <rect width="13" height="7" x="3" y="3" rx="1" />
    <path d="m22 15-3-3 3-3" />
    <rect width="13" height="7" x="3" y="14" rx="1" />
  </>
);

export function BetweenHorizontalEndIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BetweenHorizontalEndPaths}</SvgIcon>;
}

const BetweenHorizontalStartPaths = (
  <>
    <rect width="13" height="7" x="8" y="3" rx="1" />
    <path d="m2 9 3 3-3 3" />
    <rect width="13" height="7" x="8" y="14" rx="1" />
  </>
);

export function BetweenHorizontalStartIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BetweenHorizontalStartPaths}</SvgIcon>;
}

const BetweenVerticalEndPaths = (
  <>
    <rect width="7" height="13" x="3" y="3" rx="1" />
    <path d="m9 22 3-3 3 3" />
    <rect width="7" height="13" x="14" y="3" rx="1" />
  </>
);

export function BetweenVerticalEndIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BetweenVerticalEndPaths}</SvgIcon>;
}

const BetweenVerticalStartPaths = (
  <>
    <rect width="7" height="13" x="3" y="8" rx="1" />
    <path d="m15 2-3 3-3-3" />
    <rect width="7" height="13" x="14" y="8" rx="1" />
  </>
);

export function BetweenVerticalStartIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BetweenVerticalStartPaths}</SvgIcon>;
}

const BinaryPaths = (
  <>
    <rect x="14" y="14" width="4" height="6" rx="2" />
    <rect x="6" y="4" width="4" height="6" rx="2" />
    <path d="M6 20h4" />
    <path d="M14 10h4" />
    <path d="M6 14h2v6" />
    <path d="M14 4h2v6" />
  </>
);

export function BinaryIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BinaryPaths}</SvgIcon>;
}

const BitcoinPaths = (
  <path d="M11.767 19.089c4.924.868 6.14-6.025 1.216-6.894m-1.216 6.894L5.86 18.047m5.908 1.042-.347 1.97m1.563-8.864c4.924.869 6.14-6.025 1.215-6.893m-1.215 6.893-3.94-.694m5.155-6.2L8.29 4.26m5.908 1.042.348-1.97M7.48 20.364l3.126-17.727" />
);

export function BitcoinIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BitcoinPaths}</SvgIcon>;
}

const BlendPaths = (
  <>
    <circle cx="15" cy="9" r="7" />
    <circle cx="9" cy="15" r="7" />
  </>
);

export function BlendIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BlendPaths}</SvgIcon>;
}

const BlocksPaths = (
  <>
    <path d="M10 22V7a1 1 0 0 0-1-1H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5a1 1 0 0 0-1-1H2" />
    <rect x="14" y="2" width="8" height="8" rx="1" />
  </>
);

export function BlocksIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BlocksPaths}</SvgIcon>;
}

const BluetoothConnectedPaths = (
  <>
    <path d="m7 7 10 10-5 5V2l5 5L7 17" />
    <line x1="18" x2="21" y1="12" y2="12" />
    <line x1="3" x2="6" y1="12" y2="12" />
  </>
);

export function BluetoothConnectedIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BluetoothConnectedPaths}</SvgIcon>;
}

const BluetoothOffPaths = (
  <>
    <path d="m17 17-5 5V12l-5 5" />
    <path d="m2 2 20 20" />
    <path d="M14.5 9.5 17 7l-5-5v4.5" />
  </>
);

export function BluetoothOffIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BluetoothOffPaths}</SvgIcon>;
}

const BluetoothSearchingPaths = (
  <>
    <path d="m7 7 10 10-5 5V2l5 5L7 17" />
    <path d="M20.83 14.83a4 4 0 0 0 0-5.66" />
    <path d="M18 12h.01" />
  </>
);

export function BluetoothSearchingIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BluetoothSearchingPaths}</SvgIcon>;
}

const BoltPaths = (
  <>
    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16" />
    <circle cx="12" cy="12" r="4" />
  </>
);

export function BoltIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BoltPaths}</SvgIcon>;
}

const BombPaths = (
  <>
    <circle cx="11" cy="13" r="9" />
    <path d="M14.35 4.65 16.3 2.7a2.41 2.41 0 0 1 3.4 0l1.6 1.6a2.4 2.4 0 0 1 0 3.4l-1.95 1.95" />
    <path d="m22 2-1.5 1.5" />
  </>
);

export function BombIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BombPaths}</SvgIcon>;
}

const BookPaths = (
  <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
);

export function BookIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BookPaths}</SvgIcon>;
}

const BookAPaths = (
  <>
    <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
    <path d="m8 13 4-7 4 7" />
    <path d="M9.1 11h5.7" />
  </>
);

export function BookAIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BookAPaths}</SvgIcon>;
}

const BookAlertPaths = (
  <>
    <path d="M12 13h.01" />
    <path d="M12 6v3" />
    <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
  </>
);

export function BookAlertIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BookAlertPaths}</SvgIcon>;
}

const BookCheckPaths = (
  <>
    <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
    <path d="m9 9.5 2 2 4-4" />
  </>
);

export function BookCheckIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BookCheckPaths}</SvgIcon>;
}

const BookCopyPaths = (
  <>
    <path d="M5 7a2 2 0 0 0-2 2v11" />
    <path d="M5.803 18H5a2 2 0 0 0 0 4h9.5a.5.5 0 0 0 .5-.5V21" />
    <path d="M9 15V4a2 2 0 0 1 2-2h9.5a.5.5 0 0 1 .5.5v14a.5.5 0 0 1-.5.5H11a2 2 0 0 1 0-4h10" />
  </>
);

export function BookCopyIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BookCopyPaths}</SvgIcon>;
}

const BookDashedPaths = (
  <>
    <path d="M12 17h1.5" />
    <path d="M12 22h1.5" />
    <path d="M12 2h1.5" />
    <path d="M17.5 22H19a1 1 0 0 0 1-1" />
    <path d="M17.5 2H19a1 1 0 0 1 1 1v1.5" />
    <path d="M20 14v3h-2.5" />
    <path d="M20 8.5V10" />
    <path d="M4 10V8.5" />
    <path d="M4 19.5V14" />
    <path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H8" />
    <path d="M8 22H6.5a1 1 0 0 1 0-5H8" />
  </>
);

export function BookDashedIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BookDashedPaths}</SvgIcon>;
}

const BookDownPaths = (
  <>
    <path d="M12 13V7" />
    <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
    <path d="m9 10 3 3 3-3" />
  </>
);

export function BookDownIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BookDownPaths}</SvgIcon>;
}

const BookHeartPaths = (
  <>
    <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
    <path d="M8.62 9.8A2.25 2.25 0 1 1 12 6.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0z" />
  </>
);

export function BookHeartIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BookHeartPaths}</SvgIcon>;
}

const BookImagePaths = (
  <>
    <path d="m20 13.7-2.1-2.1a2 2 0 0 0-2.8 0L9.7 17" />
    <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
    <circle cx="10" cy="8" r="2" />
  </>
);

export function BookImageIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BookImagePaths}</SvgIcon>;
}

const BookKeyPaths = (
  <>
    <path d="M13 2H6.5A2.5 2.5 0 0 0 4 4.5v15" />
    <path d="M17 2v6" />
    <path d="M17 4h2" />
    <path d="M20 15.2V21a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
    <circle cx="17" cy="10" r="2" />
  </>
);

export function BookKeyIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BookKeyPaths}</SvgIcon>;
}

const BookLockPaths = (
  <>
    <path d="M18 6V4a2 2 0 1 0-4 0v2" />
    <path d="M20 15v6a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
    <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H10" />
    <rect x="12" y="6" width="8" height="5" rx="1" />
  </>
);

export function BookLockIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BookLockPaths}</SvgIcon>;
}

const BookMarkedPaths = (
  <>
    <path d="M10 2v7.751a.25.25 0 0 0 .407.195l2.28-1.834a.5.5 0 0 1 .627 0l2.28 1.834A.25.25 0 0 0 16 9.751V2" />
    <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
  </>
);

export function BookMarkedIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BookMarkedPaths}</SvgIcon>;
}

const BookMinusPaths = (
  <>
    <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
    <path d="M9 10h6" />
  </>
);

export function BookMinusIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BookMinusPaths}</SvgIcon>;
}

const BookOpenPaths = (
  <>
    <path d="M12 5v16" />
    <path d="M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z" />
  </>
);

export function BookOpenIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BookOpenPaths}</SvgIcon>;
}

const BookOpenCheckPaths = (
  <>
    <path d="M12 5v16" />
    <path d="m16 12 2 2 4-4" />
    <path d="M22 6V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2h4.001A2 2 0 0 0 22 17v-1.344" />
  </>
);

export function BookOpenCheckIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BookOpenCheckPaths}</SvgIcon>;
}

const BookOpenTextPaths = (
  <>
    <path d="M12 5v16" />
    <path d="M16 13h2" />
    <path d="M16 9h2" />
    <path d="M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z" />
    <path d="M6 13h2" />
    <path d="M6 9h2" />
  </>
);

export function BookOpenTextIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BookOpenTextPaths}</SvgIcon>;
}

const BookPlusPaths = (
  <>
    <path d="M12 7v6" />
    <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
    <path d="M9 10h6" />
  </>
);

export function BookPlusIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BookPlusPaths}</SvgIcon>;
}

const BookTextPaths = (
  <>
    <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
    <path d="M8 11h8" />
    <path d="M8 7h6" />
  </>
);

export function BookTextIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BookTextPaths}</SvgIcon>;
}

const BookTypePaths = (
  <>
    <path d="M10 13h4" />
    <path d="M12 6v7" />
    <path d="M16 8V6H8v2" />
    <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
  </>
);

export function BookTypeIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BookTypePaths}</SvgIcon>;
}

const BookUpPaths = (
  <>
    <path d="M12 13V7" />
    <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
    <path d="m9 10 3-3 3 3" />
  </>
);

export function BookUpIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BookUpPaths}</SvgIcon>;
}

const BookUserPaths = (
  <>
    <path d="M15 13a3 3 0 1 0-6 0" />
    <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
    <circle cx="12" cy="8" r="2" />
  </>
);

export function BookUserIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BookUserPaths}</SvgIcon>;
}

const BookXPaths = (
  <>
    <path d="m14.5 7.5-5 5" />
    <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
    <path d="m9.5 7.5 5 5" />
  </>
);

export function BookXIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BookXPaths}</SvgIcon>;
}

const BookmarkCheckPaths = (
  <>
    <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
    <path d="m9 10 2 2 4-4" />
  </>
);

export function BookmarkCheckIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BookmarkCheckPaths}</SvgIcon>;
}

const BookmarkMinusPaths = (
  <>
    <path d="M15 10H9" />
    <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
  </>
);

export function BookmarkMinusIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BookmarkMinusPaths}</SvgIcon>;
}

const BookmarkPlusPaths = (
  <>
    <path d="M12 7v6" />
    <path d="M15 10H9" />
    <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
  </>
);

export function BookmarkPlusIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BookmarkPlusPaths}</SvgIcon>;
}

const BookmarkXPaths = (
  <>
    <path d="m14.5 7.5-5 5" />
    <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
    <path d="m9.5 7.5 5 5" />
  </>
);

export function BookmarkXIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BookmarkXPaths}</SvgIcon>;
}

const BotPaths = (
  <>
    <path d="M12 8V4H8" />
    <rect width="16" height="12" x="4" y="8" rx="2" />
    <path d="M2 14h2" />
    <path d="M20 14h2" />
    <path d="M15 13v2" />
    <path d="M9 13v2" />
  </>
);

export function BotIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BotPaths}</SvgIcon>;
}

const BotMessageSquarePaths = (
  <>
    <path d="M12 6V2H8" />
    <path d="M15 11v2" />
    <path d="M2 12h2" />
    <path d="M20 12h2" />
    <path d="M20 16a2 2 0 0 1-2 2H8.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 4 20.286V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2z" />
    <path d="M9 11v2" />
  </>
);

export function BotMessageSquareIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BotMessageSquarePaths}</SvgIcon>;
}

const BotOffPaths = (
  <>
    <path d="M13.67 8H18a2 2 0 0 1 2 2v4.33" />
    <path d="M2 14h2" />
    <path d="M20 14h2" />
    <path d="M22 22 2 2" />
    <path d="M8 8H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 1.414-.586" />
    <path d="M9 13v2" />
    <path d="M9.67 4H12v2.33" />
  </>
);

export function BotOffIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BotOffPaths}</SvgIcon>;
}

const BoxPaths = (
  <>
    <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
    <path d="m3.3 7 8.7 5 8.7-5" />
    <path d="M12 22V12" />
  </>
);

export function BoxIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BoxPaths}</SvgIcon>;
}

const BoxesPaths = (
  <>
    <path d="M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3z" />
    <path d="m7 16.5-4.74-2.85" />
    <path d="m7 16.5 5-3" />
    <path d="M7 16.5v5.17" />
    <path d="M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5z" />
    <path d="m17 16.5-5-3" />
    <path d="m17 16.5 4.74-2.85" />
    <path d="M17 16.5v5.17" />
    <path d="M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0z" />
    <path d="M12 8 7.26 5.15" />
    <path d="m12 8 4.74-2.85" />
    <path d="M12 13.5V8" />
  </>
);

export function BoxesIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BoxesPaths}</SvgIcon>;
}

const BracesPaths = (
  <>
    <path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1" />
    <path d="M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1" />
  </>
);

export function BracesIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BracesPaths}</SvgIcon>;
}

const BracketsPaths = (
  <>
    <path d="M16 3h3a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1h-3" />
    <path d="M8 21H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h3" />
  </>
);

export function BracketsIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BracketsPaths}</SvgIcon>;
}

const BrainPaths = (
  <>
    <path d="M12 18V5" />
    <path d="M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4" />
    <path d="M17.707 6.294A3 3 0 1 0 12 5a3 3 0 1 0-5.707 1.294" />
    <path d="M17.996 5.125a4 4 0 0 1 2.526 5.77" />
    <path d="M18 18a4 4 0 0 0 2-7.465" />
    <path d="M19.967 17.482a4 4 0 1 1-7.967.517 4 4 0 1 1-7.967-.517" />
    <path d="M6 18a4 4 0 0 1-2-7.465" />
    <path d="M6.004 5.125a4 4 0 0 0-2.526 5.77" />
  </>
);

export function BrainIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BrainPaths}</SvgIcon>;
}

const BrainCircuitPaths = (
  <>
    <path d="M12 13h4" />
    <path d="M12 18h6a2 2 0 0 1 2 2v1" />
    <path d="M12 8h8" />
    <path d="M12 9a4.17 4.17 0 0 1-3 4" />
    <path d="M16 8V5a2 2 0 0 1 2-2" />
    <path d="M6 18a4 4 0 0 1-2-7.465" />
    <path d="M6.004 5.125a4 4 0 0 0-2.526 5.77" />
    <path d="M6.294 6.294A3 3 0 1 1 12 5v13a4 4 0 1 1-7.967-.518" />
    <circle cx="16" cy="13" r=".5" fill="currentColor" />
    <circle cx="18" cy="3" r=".5" fill="currentColor" />
    <circle cx="20" cy="21" r=".5" fill="currentColor" />
    <circle cx="20" cy="8" r=".5" fill="currentColor" />
  </>
);

export function BrainCircuitIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BrainCircuitPaths}</SvgIcon>;
}

const BrainCogPaths = (
  <>
    <path d="m10.852 14.772-.383.923" />
    <path d="m10.852 9.228-.383-.923" />
    <path d="m13.148 14.772.382.924" />
    <path d="m13.53 8.305-.382.923" />
    <path d="m14.772 10.852.923-.383" />
    <path d="m14.772 13.148.923.383" />
    <path d="M17.997 5.125a4 4 0 0 1 2.526 5.77" />
    <path d="M18 18a4 4 0 0 0 2-7.464" />
    <path d="M4.033 17.483A4 4 0 0 0 11.46 20c.184-.31.896-.31 1.076 0a4 4 0 0 0 7.43-2.517" />
    <path d="M6 18a4 4 0 0 1-2-7.464" />
    <path d="M6.002 5.125a4 4 0 0 0-2.525 5.77" />
    <path d="M6.293 6.294a3 3 0 0 1-.287-1.098l-.004-.07a3 3 0 0 1 5.968-.543c.05.02.057.01.059 0a3 3 0 0 1 5.968.542l-.004.071a3 3 0 0 1-.287 1.098" />
    <path d="m9.228 10.852-.923-.383" />
    <path d="m9.228 13.148-.923.383" />
    <circle cx="12" cy="12" r="3" />
  </>
);

export function BrainCogIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BrainCogPaths}</SvgIcon>;
}

const BrickWallPaths = (
  <>
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <path d="M12 9v6" />
    <path d="M16 15v6" />
    <path d="M16 3v6" />
    <path d="M3 15h18" />
    <path d="M3 9h18" />
    <path d="M8 15v6" />
    <path d="M8 3v6" />
  </>
);

export function BrickWallIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BrickWallPaths}</SvgIcon>;
}

const BrickWallFirePaths = (
  <>
    <path d="M16 3v2.107" />
    <path d="M17 9c1 3 2.5 3.5 3.5 4.5A5 5 0 0 1 22 17a5 5 0 0 1-10 0c0-.3 0-.6.1-.9a2 2 0 1 0 3.3-2C13 11.5 16 9 17 9" />
    <path d="M21 8.274V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.938" />
    <path d="M3 15h5.253" />
    <path d="M3 9h8.228" />
    <path d="M8 15v6" />
    <path d="M8 3v6" />
  </>
);

export function BrickWallFireIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BrickWallFirePaths}</SvgIcon>;
}

const BrickWallShieldPaths = (
  <>
    <path d="M12 9v1.258" />
    <path d="M16 3v5.46" />
    <path d="M21 9.118V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h5.75" />
    <path d="M22 17.5c0 2.499-1.75 3.749-3.83 4.474a.5.5 0 0 1-.335-.005c-2.085-.72-3.835-1.97-3.835-4.47V14a.5.5 0 0 1 .5-.499c1 0 2.25-.6 3.12-1.36a.6.6 0 0 1 .76-.001c.875.765 2.12 1.36 3.12 1.36a.5.5 0 0 1 .5.5z" />
    <path d="M3 15h7" />
    <path d="M3 9h12.142" />
    <path d="M8 15v6" />
    <path d="M8 3v6" />
  </>
);

export function BrickWallShieldIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BrickWallShieldPaths}</SvgIcon>;
}

const BriefcaseBusinessPaths = (
  <>
    <path d="M12 12h.01" />
    <path d="M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
    <path d="M22 13a18.15 18.15 0 0 1-20 0" />
    <rect width="20" height="14" x="2" y="6" rx="2" />
  </>
);

export function BriefcaseBusinessIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BriefcaseBusinessPaths}</SvgIcon>;
}

const BriefcaseConveyorBeltPaths = (
  <>
    <path d="M10 20v2" />
    <path d="M14 20v2" />
    <path d="M18 20v2" />
    <path d="M21 20H3" />
    <path d="M6 20v2" />
    <path d="M8 16V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v12" />
    <rect x="4" y="6" width="16" height="10" rx="2" />
  </>
);

export function BriefcaseConveyorBeltIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BriefcaseConveyorBeltPaths}</SvgIcon>;
}

const BringToFrontPaths = (
  <>
    <rect x="8" y="8" width="8" height="8" rx="2" />
    <path d="M4 10a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2" />
    <path d="M14 20a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2" />
  </>
);

export function BringToFrontIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BringToFrontPaths}</SvgIcon>;
}

const BrushPaths = (
  <>
    <path d="m11 10 3 3" />
    <path d="M6.5 21A3.5 3.5 0 1 0 3 17.5a2.62 2.62 0 0 1-.708 1.792A1 1 0 0 0 3 21z" />
    <path d="M9.969 17.031 21.378 5.624a1 1 0 0 0-3.002-3.002L6.967 14.031" />
  </>
);

export function BrushIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BrushPaths}</SvgIcon>;
}

const BrushCleaningPaths = (
  <>
    <path d="m16 22-1-4" />
    <path d="M19 14a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2h-3a1 1 0 0 1-1-1V4a2 2 0 0 0-4 0v5a1 1 0 0 1-1 1H6a2 2 0 0 0-2 2v1a1 1 0 0 0 1 1" />
    <path d="M19 14H5l-1.973 6.767A1 1 0 0 0 4 22h16a1 1 0 0 0 .973-1.233z" />
    <path d="m8 22 1-4" />
  </>
);

export function BrushCleaningIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BrushCleaningPaths}</SvgIcon>;
}

const BugPaths = (
  <>
    <path d="M12 20v-9" />
    <path d="M14 7a4 4 0 0 1 4 4v3a6 6 0 0 1-12 0v-3a4 4 0 0 1 4-4z" />
    <path d="M14.12 3.88 16 2" />
    <path d="M21 21a4 4 0 0 0-3.81-4" />
    <path d="M21 5a4 4 0 0 1-3.55 3.97" />
    <path d="M22 13h-4" />
    <path d="M3 21a4 4 0 0 1 3.81-4" />
    <path d="M3 5a4 4 0 0 0 3.55 3.97" />
    <path d="M6 13H2" />
    <path d="m8 2 1.88 1.88" />
    <path d="M9 7.13V6a3 3 0 1 1 6 0v1.13" />
  </>
);

export function BugIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{BugPaths}</SvgIcon>;
}

const CablePaths = (
  <>
    <path d="M17 19a1 1 0 0 1-1-1v-2a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a1 1 0 0 1-1 1z" />
    <path d="M17 21v-2" />
    <path d="M19 14V6.5a1 1 0 0 0-7 0v11a1 1 0 0 1-7 0V10" />
    <path d="M21 21v-2" />
    <path d="M3 5V3" />
    <path d="M4 10a2 2 0 0 1-2-2V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2z" />
    <path d="M7 5V3" />
  </>
);

export function CableIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CablePaths}</SvgIcon>;
}

const CalculatorPaths = (
  <>
    <rect width="16" height="20" x="4" y="2" rx="2" />
    <line x1="8" x2="16" y1="6" y2="6" />
    <line x1="16" x2="16" y1="14" y2="18" />
    <path d="M16 10h.01" />
    <path d="M12 10h.01" />
    <path d="M8 10h.01" />
    <path d="M12 14h.01" />
    <path d="M8 14h.01" />
    <path d="M12 18h.01" />
    <path d="M8 18h.01" />
  </>
);

export function CalculatorIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CalculatorPaths}</SvgIcon>;
}

const CalendarArrowDownPaths = (
  <>
    <path d="m15 18 3 3v-6" />
    <path d="M16 2v3" />
    <path d="m18 21 3-3" />
    <path d="M21 12.343V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7.37" />
    <path d="M3 9h18" />
    <path d="M8 2v3" />
  </>
);

export function CalendarArrowDownIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CalendarArrowDownPaths}</SvgIcon>;
}

const CalendarArrowUpPaths = (
  <>
    <path d="m15 18 3-3 3 3" />
    <path d="M16 2v3" />
    <path d="M18 21v-6" />
    <path d="M21 12.343V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7" />
    <path d="M3 9h18" />
    <path d="M8 2v3" />
  </>
);

export function CalendarArrowUpIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CalendarArrowUpPaths}</SvgIcon>;
}

const CalendarCheckPaths = (
  <>
    <path d="M8 2v3" />
    <path d="M16 2v3" />
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <path d="M3 9h18" />
    <path d="m9 15 2 2 4-4" />
  </>
);

export function CalendarCheckIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CalendarCheckPaths}</SvgIcon>;
}

const CalendarClockPaths = (
  <>
    <path d="M16 2v3" />
    <path d="M17 15.5v1.7l1 .625" />
    <path d="M21 8.936V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.935" />
    <path d="M3 9h9.873" />
    <path d="M8 2v3" />
    <circle cx="17" cy="17" r="5" />
  </>
);

export function CalendarClockIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CalendarClockPaths}</SvgIcon>;
}

const CalendarCogPaths = (
  <>
    <path d="m15.228 16.852-.923-.383" />
    <path d="m15.228 19.148-.923.383" />
    <path d="M16 2v3" />
    <path d="m16.47 14.305.382.923" />
    <path d="m16.852 20.772-.383.924" />
    <path d="m19.148 15.228.383-.923" />
    <path d="m19.53 21.696-.382-.924" />
    <path d="m20.773 16.852.924-.383" />
    <path d="m20.773 19.148.924.383" />
    <path d="M21 10.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h5.5" />
    <path d="M3 9h18" />
    <path d="M8 2v3" />
    <circle cx="18" cy="18" r="3" />
  </>
);

export function CalendarCogIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CalendarCogPaths}</SvgIcon>;
}

const CalendarDaysPaths = (
  <>
    <path d="M8 2v3" />
    <path d="M16 2v3" />
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <path d="M3 9h18" />
    <path d="M8 13h.01" />
    <path d="M12 13h.01" />
    <path d="M16 13h.01" />
    <path d="M8 17h.01" />
    <path d="M12 17h.01" />
    <path d="M16 17h.01" />
  </>
);

export function CalendarDaysIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CalendarDaysPaths}</SvgIcon>;
}

const CalendarFoldPaths = (
  <>
    <path d="M16 2v3" />
    <path d="M21 15V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10v-5a1 1 0 0 1 1-1za2.4 2.4 0 0 1-.706 1.706l-3.588 3.588A2.4 2.4 0 0 1 15 21" />
    <path d="M3 9h18" />
    <path d="M8 2v3" />
  </>
);

export function CalendarFoldIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CalendarFoldPaths}</SvgIcon>;
}

const CalendarHeartPaths = (
  <>
    <path d="M12.127 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5.125" />
    <path d="M14.62 17.8A2.25 2.25 0 1 1 18 14.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0z" />
    <path d="M16 2v3" />
    <path d="M3 9h18" />
    <path d="M8 2v3" />
  </>
);

export function CalendarHeartIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CalendarHeartPaths}</SvgIcon>;
}

const CalendarMinusPaths = (
  <>
    <path d="M16 18h6" />
    <path d="M16 2v3" />
    <path d="M21 14V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8.3" />
    <path d="M3 9h18" />
    <path d="M8 2v3" />
  </>
);

export function CalendarMinusIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CalendarMinusPaths}</SvgIcon>;
}

const CalendarOffPaths = (
  <>
    <path d="M16 2v3" />
    <path d="m2 2 20 20" />
    <path d="M21 9h-5.5" />
    <path d="M3 9h6" />
    <path d="M3.586 3.586A2 2 0 0 0 3 5v14a2 2 0 0 0 2 2h14a2 2 0 0 0 1.414-.586" />
    <path d="M8.656 3H19a2 2 0 0 1 2 2v10.344" />
  </>
);

export function CalendarOffIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CalendarOffPaths}</SvgIcon>;
}

const CalendarPlusPaths = (
  <>
    <path d="M16 18h6" />
    <path d="M16 2v3" />
    <path d="M19 15v6" />
    <path d="M21 11.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8.3" />
    <path d="M3 9h18" />
    <path d="M8 2v3" />
  </>
);

export function CalendarPlusIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CalendarPlusPaths}</SvgIcon>;
}

const CalendarRangePaths = (
  <>
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <path d="M16 2v3" />
    <path d="M3 9h18" />
    <path d="M8 2v3" />
    <path d="M17 13h-6" />
    <path d="M13 17H7" />
    <path d="M7 13h.01" />
    <path d="M17 17h.01" />
  </>
);

export function CalendarRangeIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CalendarRangePaths}</SvgIcon>;
}

const CalendarSearchPaths = (
  <>
    <path d="M16 2v3" />
    <path d="M21 10.69V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7.25" />
    <path d="m22 21-1.875-1.875" />
    <path d="M3 9h18" />
    <path d="M8 2v3" />
    <circle cx="18" cy="17" r="3" />
  </>
);

export function CalendarSearchIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CalendarSearchPaths}</SvgIcon>;
}

const CalendarSyncPaths = (
  <>
    <path d="M11 10v4h4" />
    <path d="m11 14 1.535-1.605a5 5 0 0 1 8 1.5" />
    <path d="M16 2v3" />
    <path d="m21 18-1.535 1.605a5 5 0 0 1-8-1.5" />
    <path d="M21 22v-4h-4" />
    <path d="M21 8.517V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.517" />
    <path d="M3 9h4" />
    <path d="M8 2v3" />
  </>
);

export function CalendarSyncIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CalendarSyncPaths}</SvgIcon>;
}

const CalendarXPaths = (
  <>
    <path d="M8 2v3" />
    <path d="M16 2v3" />
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <path d="M3 9h18" />
    <path d="m14 13-4 4" />
    <path d="m10 13 4 4" />
  </>
);

export function CalendarXIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CalendarXPaths}</SvgIcon>;
}

const CameraOffPaths = (
  <>
    <path d="M14.564 14.558a3 3 0 1 1-4.122-4.121" />
    <path d="m2 2 20 20" />
    <path d="M20 20H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 .819-.175" />
    <path d="M9.695 4.024A2 2 0 0 1 10.004 4h3.993a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v7.344" />
  </>
);

export function CameraOffIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CameraOffPaths}</SvgIcon>;
}

const CaptionsPaths = (
  <>
    <rect width="18" height="14" x="3" y="5" rx="2" ry="2" />
    <path d="M7 15h4m4 0h2M7 11h2m4 0h4" />
  </>
);

export function CaptionsIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CaptionsPaths}</SvgIcon>;
}

const CaptionsOffPaths = (
  <>
    <path d="M10.5 5H19a2 2 0 0 1 2 2v8.5" />
    <path d="M17 11h-.5" />
    <path d="M19 19H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2" />
    <path d="m2 2 20 20" />
    <path d="M7 11h4" />
    <path d="M7 15h2.5" />
  </>
);

export function CaptionsOffIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CaptionsOffPaths}</SvgIcon>;
}

const CardSimPaths = (
  <>
    <path d="M12 14v4" />
    <path d="M14.172 2a2 2 0 0 1 1.414.586l3.828 3.828A2 2 0 0 1 20 7.828V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" />
    <path d="M8 14h8" />
    <rect x="8" y="10" width="8" height="8" rx="2" />
  </>
);

export function CardSimIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CardSimPaths}</SvgIcon>;
}

const CaseLowerPaths = (
  <>
    <path d="M10 9v7" />
    <path d="M14 6v10" />
    <circle cx="17.5" cy="12.5" r="3.5" />
    <circle cx="6.5" cy="12.5" r="3.5" />
  </>
);

export function CaseLowerIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CaseLowerPaths}</SvgIcon>;
}

const CaseSensitivePaths = (
  <>
    <path d="m2 16 4.039-9.69a.5.5 0 0 1 .923 0L11 16" />
    <path d="M22 9v7" />
    <path d="M3.304 13h6.392" />
    <circle cx="18.5" cy="12.5" r="3.5" />
  </>
);

export function CaseSensitiveIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CaseSensitivePaths}</SvgIcon>;
}

const CaseUpperPaths = (
  <>
    <path d="M15 11h4.5a1 1 0 0 1 0 5h-4a.5.5 0 0 1-.5-.5v-9a.5.5 0 0 1 .5-.5h3a1 1 0 0 1 0 5" />
    <path d="m2 16 4.039-9.69a.5.5 0 0 1 .923 0L11 16" />
    <path d="M3.304 13h6.392" />
  </>
);

export function CaseUpperIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CaseUpperPaths}</SvgIcon>;
}

const CastPaths = (
  <>
    <path d="M2 8V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-6" />
    <path d="M2 12a9 9 0 0 1 8 8" />
    <path d="M2 16a5 5 0 0 1 4 4" />
    <line x1="2" x2="2.01" y1="20" y2="20" />
  </>
);

export function CastIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CastPaths}</SvgIcon>;
}

const CctvPaths = (
  <>
    <path d="M16.75 12h3.632a1 1 0 0 1 .894 1.447l-2.034 4.069a1 1 0 0 1-1.708.134l-2.124-2.97" />
    <path d="M17.106 9.053a1 1 0 0 1 .447 1.341l-3.106 6.211a1 1 0 0 1-1.342.447L3.61 12.3a2.92 2.92 0 0 1-1.3-3.91L3.69 5.6a2.92 2.92 0 0 1 3.92-1.3z" />
    <path d="M2 19h3.76a2 2 0 0 0 1.8-1.1L9 15" />
    <path d="M2 21v-4" />
    <path d="M7 9h.01" />
  </>
);

export function CctvIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CctvPaths}</SvgIcon>;
}

const ChartAreaPaths = (
  <>
    <path d="M3 3v16a2 2 0 0 0 2 2h16" />
    <path d="M7 11.207a.5.5 0 0 1 .146-.353l2-2a.5.5 0 0 1 .708 0l3.292 3.292a.5.5 0 0 0 .708 0l4.292-4.292a.5.5 0 0 1 .854.353V16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1z" />
  </>
);

export function ChartAreaIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ChartAreaPaths}</SvgIcon>;
}

const ChartBarPaths = (
  <>
    <path d="M3 3v16a2 2 0 0 0 2 2h16" />
    <path d="M7 16h8" />
    <path d="M7 11h12" />
    <path d="M7 6h3" />
  </>
);

export function ChartBarIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ChartBarPaths}</SvgIcon>;
}

const ChartBarBigPaths = (
  <>
    <path d="M3 3v16a2 2 0 0 0 2 2h16" />
    <rect x="7" y="13" width="9" height="4" rx="1" />
    <rect x="7" y="5" width="12" height="4" rx="1" />
  </>
);

export function ChartBarBigIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ChartBarBigPaths}</SvgIcon>;
}

const ChartBarDecreasingPaths = (
  <>
    <path d="M3 3v16a2 2 0 0 0 2 2h16" />
    <path d="M7 11h8" />
    <path d="M7 16h3" />
    <path d="M7 6h12" />
  </>
);

export function ChartBarDecreasingIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ChartBarDecreasingPaths}</SvgIcon>;
}

const ChartBarIncreasingPaths = (
  <>
    <path d="M3 3v16a2 2 0 0 0 2 2h16" />
    <path d="M7 11h8" />
    <path d="M7 16h12" />
    <path d="M7 6h3" />
  </>
);

export function ChartBarIncreasingIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ChartBarIncreasingPaths}</SvgIcon>;
}

const ChartBarStackedPaths = (
  <>
    <path d="M11 13v4" />
    <path d="M15 5v4" />
    <path d="M3 3v16a2 2 0 0 0 2 2h16" />
    <rect x="7" y="13" width="9" height="4" rx="1" />
    <rect x="7" y="5" width="12" height="4" rx="1" />
  </>
);

export function ChartBarStackedIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ChartBarStackedPaths}</SvgIcon>;
}

const ChartCandlestickPaths = (
  <>
    <path d="M9 5v4" />
    <rect width="4" height="6" x="7" y="9" rx="1" />
    <path d="M9 15v2" />
    <path d="M17 3v2" />
    <rect width="4" height="8" x="15" y="5" rx="1" />
    <path d="M17 13v3" />
    <path d="M3 3v16a2 2 0 0 0 2 2h16" />
  </>
);

export function ChartCandlestickIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ChartCandlestickPaths}</SvgIcon>;
}

const ChartColumnBigPaths = (
  <>
    <path d="M3 3v16a2 2 0 0 0 2 2h16" />
    <rect x="15" y="5" width="4" height="12" rx="1" />
    <rect x="7" y="8" width="4" height="9" rx="1" />
  </>
);

export function ChartColumnBigIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ChartColumnBigPaths}</SvgIcon>;
}

const ChartColumnDecreasingPaths = (
  <>
    <path d="M13 17V9" />
    <path d="M18 17v-3" />
    <path d="M3 3v16a2 2 0 0 0 2 2h16" />
    <path d="M8 17V5" />
  </>
);

export function ChartColumnDecreasingIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ChartColumnDecreasingPaths}</SvgIcon>;
}

const ChartColumnIncreasingPaths = (
  <>
    <path d="M13 17V9" />
    <path d="M18 17V5" />
    <path d="M3 3v16a2 2 0 0 0 2 2h16" />
    <path d="M8 17v-3" />
  </>
);

export function ChartColumnIncreasingIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ChartColumnIncreasingPaths}</SvgIcon>;
}

const ChartColumnStackedPaths = (
  <>
    <path d="M11 13H7" />
    <path d="M19 9h-4" />
    <path d="M3 3v16a2 2 0 0 0 2 2h16" />
    <rect x="15" y="5" width="4" height="12" rx="1" />
    <rect x="7" y="8" width="4" height="9" rx="1" />
  </>
);

export function ChartColumnStackedIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ChartColumnStackedPaths}</SvgIcon>;
}

const ChartGanttPaths = (
  <>
    <path d="M10 6h8" />
    <path d="M12 16h6" />
    <path d="M3 3v16a2 2 0 0 0 2 2h16" />
    <path d="M8 11h7" />
  </>
);

export function ChartGanttIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ChartGanttPaths}</SvgIcon>;
}

const ChartNetworkPaths = (
  <>
    <path d="m13.11 7.664 1.78 2.672" />
    <path d="m14.162 12.788-3.324 1.424" />
    <path d="m20 4-6.06 1.515" />
    <path d="M3 3v16a2 2 0 0 0 2 2h16" />
    <circle cx="12" cy="6" r="2" />
    <circle cx="16" cy="12" r="2" />
    <circle cx="9" cy="15" r="2" />
  </>
);

export function ChartNetworkIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ChartNetworkPaths}</SvgIcon>;
}

const ChartNoAxesColumnPaths = (
  <>
    <path d="M5 21v-6" />
    <path d="M12 21V3" />
    <path d="M19 21V9" />
  </>
);

export function ChartNoAxesColumnIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ChartNoAxesColumnPaths}</SvgIcon>;
}

const ChartNoAxesColumnDecreasingPaths = (
  <>
    <path d="M5 21V3" />
    <path d="M12 21V9" />
    <path d="M19 21v-6" />
  </>
);

export function ChartNoAxesColumnDecreasingIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ChartNoAxesColumnDecreasingPaths}</SvgIcon>;
}

const ChartNoAxesCombinedPaths = (
  <>
    <path d="M12 16v5" />
    <path d="M16 14.639V21" />
    <path d="M20 10.656V21" />
    <path d="m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15" />
    <path d="M4 18.463V21" />
    <path d="M8 14.656V21" />
  </>
);

export function ChartNoAxesCombinedIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ChartNoAxesCombinedPaths}</SvgIcon>;
}

const ChartNoAxesGanttPaths = (
  <>
    <path d="M6 5h12" />
    <path d="M4 12h10" />
    <path d="M12 19h8" />
  </>
);

export function ChartNoAxesGanttIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ChartNoAxesGanttPaths}</SvgIcon>;
}

const ChartScatterPaths = (
  <>
    <circle cx="7.5" cy="7.5" r=".5" fill="currentColor" />
    <circle cx="18.5" cy="5.5" r=".5" fill="currentColor" />
    <circle cx="11.5" cy="11.5" r=".5" fill="currentColor" />
    <circle cx="7.5" cy="16.5" r=".5" fill="currentColor" />
    <circle cx="17.5" cy="14.5" r=".5" fill="currentColor" />
    <path d="M3 3v16a2 2 0 0 0 2 2h16" />
  </>
);

export function ChartScatterIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ChartScatterPaths}</SvgIcon>;
}

const ChartSplinePaths = (
  <>
    <path d="M3 3v16a2 2 0 0 0 2 2h16" />
    <path d="M7 16c.5-2 1.5-7 4-7 2 0 2 3 4 3 2.5 0 4.5-5 5-7" />
  </>
);

export function ChartSplineIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ChartSplinePaths}</SvgIcon>;
}

const CheckCheckPaths = (
  <>
    <path d="M18 6 7 17l-5-5" />
    <path d="m22 10-7.5 7.5L13 16" />
  </>
);

export function CheckCheckIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CheckCheckPaths}</SvgIcon>;
}

const CheckLinePaths = (
  <>
    <path d="M20 4 9 15" />
    <path d="M21 19H3" />
    <path d="m9 15-5-5" />
  </>
);

export function CheckLineIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CheckLinePaths}</SvgIcon>;
}

const ChevronFirstPaths = (
  <>
    <path d="m17 18-6-6 6-6" />
    <path d="M7 6v12" />
  </>
);

export function ChevronFirstIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ChevronFirstPaths}</SvgIcon>;
}

const ChevronLastPaths = (
  <>
    <path d="m7 18 6-6-6-6" />
    <path d="M17 6v12" />
  </>
);

export function ChevronLastIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ChevronLastPaths}</SvgIcon>;
}

const ChevronsDownUpPaths = (
  <>
    <path d="m7 20 5-5 5 5" />
    <path d="m7 4 5 5 5-5" />
  </>
);

export function ChevronsDownUpIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ChevronsDownUpPaths}</SvgIcon>;
}

const ChevronsLeftRightPaths = (
  <>
    <path d="m9 7-5 5 5 5" />
    <path d="m15 7 5 5-5 5" />
  </>
);

export function ChevronsLeftRightIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ChevronsLeftRightPaths}</SvgIcon>;
}

const ChevronsLeftRightEllipsisPaths = (
  <>
    <path d="M12 12h.01" />
    <path d="M16 12h.01" />
    <path d="m17 7 5 5-5 5" />
    <path d="m7 7-5 5 5 5" />
    <path d="M8 12h.01" />
  </>
);

export function ChevronsLeftRightEllipsisIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ChevronsLeftRightEllipsisPaths}</SvgIcon>;
}

const ChevronsRightLeftPaths = (
  <>
    <path d="m20 17-5-5 5-5" />
    <path d="m4 17 5-5-5-5" />
  </>
);

export function ChevronsRightLeftIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ChevronsRightLeftPaths}</SvgIcon>;
}

const ChevronsUpDownPaths = (
  <>
    <path d="m7 15 5 5 5-5" />
    <path d="m7 9 5-5 5 5" />
  </>
);

export function ChevronsUpDownIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ChevronsUpDownPaths}</SvgIcon>;
}

const ChurchPaths = (
  <>
    <path d="M10 9h4" />
    <path d="M12 7v5" />
    <path d="M14 21v-3a2 2 0 0 0-4 0v3" />
    <path d="m18 9 3.52 2.147a1 1 0 0 1 .48.854V19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6.999a1 1 0 0 1 .48-.854L6 9" />
    <path d="M6 21V7a1 1 0 0 1 .376-.782l5-3.999a1 1 0 0 1 1.249.001l5 4A1 1 0 0 1 18 7v14" />
  </>
);

export function ChurchIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ChurchPaths}</SvgIcon>;
}

const CirclePaths = <circle cx="12" cy="12" r="10" />;

export function CircleIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CirclePaths}</SvgIcon>;
}

const CircleArrowDownPaths = (
  <>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 8v8" />
    <path d="m8 12 4 4 4-4" />
  </>
);

export function CircleArrowDownIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CircleArrowDownPaths}</SvgIcon>;
}

const CircleArrowLeftPaths = (
  <>
    <circle cx="12" cy="12" r="10" />
    <path d="m12 8-4 4 4 4" />
    <path d="M16 12H8" />
  </>
);

export function CircleArrowLeftIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CircleArrowLeftPaths}</SvgIcon>;
}

const CircleArrowOutDownLeftPaths = (
  <>
    <path d="M2 12a10 10 0 1 1 10 10" />
    <path d="m2 22 10-10" />
    <path d="M8 22H2v-6" />
  </>
);

export function CircleArrowOutDownLeftIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CircleArrowOutDownLeftPaths}</SvgIcon>;
}

const CircleArrowOutDownRightPaths = (
  <>
    <path d="M12 22a10 10 0 1 1 10-10" />
    <path d="M22 22 12 12" />
    <path d="M22 16v6h-6" />
  </>
);

export function CircleArrowOutDownRightIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CircleArrowOutDownRightPaths}</SvgIcon>;
}

const CircleArrowOutUpLeftPaths = (
  <>
    <path d="M2 8V2h6" />
    <path d="m2 2 10 10" />
    <path d="M12 2A10 10 0 1 1 2 12" />
  </>
);

export function CircleArrowOutUpLeftIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CircleArrowOutUpLeftPaths}</SvgIcon>;
}

const CircleArrowOutUpRightPaths = (
  <>
    <path d="M22 12A10 10 0 1 1 12 2" />
    <path d="M22 2 12 12" />
    <path d="M16 2h6v6" />
  </>
);

export function CircleArrowOutUpRightIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CircleArrowOutUpRightPaths}</SvgIcon>;
}

const CircleArrowRightPaths = (
  <>
    <circle cx="12" cy="12" r="10" />
    <path d="m12 16 4-4-4-4" />
    <path d="M8 12h8" />
  </>
);

export function CircleArrowRightIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CircleArrowRightPaths}</SvgIcon>;
}

const CircleArrowUpPaths = (
  <>
    <circle cx="12" cy="12" r="10" />
    <path d="m16 12-4-4-4 4" />
    <path d="M12 16V8" />
  </>
);

export function CircleArrowUpIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CircleArrowUpPaths}</SvgIcon>;
}

const CircleCheckPaths = (
  <>
    <circle cx="12" cy="12" r="10" />
    <path d="m16 9-5.5 5.5L8 12" />
  </>
);

export function CircleCheckIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CircleCheckPaths}</SvgIcon>;
}

const CircleCheckBigPaths = (
  <>
    <path d="M21.801 10A10 10 0 1 1 17 3.335" />
    <path d="m9 11 3 3L22 4" />
  </>
);

export function CircleCheckBigIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CircleCheckBigPaths}</SvgIcon>;
}

const CircleChevronDownPaths = (
  <>
    <circle cx="12" cy="12" r="10" />
    <path d="m16 10-4 4-4-4" />
  </>
);

export function CircleChevronDownIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CircleChevronDownPaths}</SvgIcon>;
}

const CircleChevronLeftPaths = (
  <>
    <circle cx="12" cy="12" r="10" />
    <path d="m14 16-4-4 4-4" />
  </>
);

export function CircleChevronLeftIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CircleChevronLeftPaths}</SvgIcon>;
}

const CircleChevronRightPaths = (
  <>
    <circle cx="12" cy="12" r="10" />
    <path d="m10 8 4 4-4 4" />
  </>
);

export function CircleChevronRightIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CircleChevronRightPaths}</SvgIcon>;
}

const CircleChevronUpPaths = (
  <>
    <circle cx="12" cy="12" r="10" />
    <path d="m8 14 4-4 4 4" />
  </>
);

export function CircleChevronUpIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CircleChevronUpPaths}</SvgIcon>;
}

const CircleDashedPaths = (
  <>
    <path d="M10.1 2.182a10 10 0 0 1 3.8 0" />
    <path d="M13.9 21.818a10 10 0 0 1-3.8 0" />
    <path d="M17.609 3.721a10 10 0 0 1 2.69 2.7" />
    <path d="M2.182 13.9a10 10 0 0 1 0-3.8" />
    <path d="M20.279 17.609a10 10 0 0 1-2.7 2.69" />
    <path d="M21.818 10.1a10 10 0 0 1 0 3.8" />
    <path d="M3.721 6.391a10 10 0 0 1 2.7-2.69" />
    <path d="M6.391 20.279a10 10 0 0 1-2.69-2.7" />
  </>
);

export function CircleDashedIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CircleDashedPaths}</SvgIcon>;
}

const CircleDividePaths = (
  <>
    <circle cx="12" cy="12" r="10" />
    <line x1="8" x2="16" y1="12" y2="12" />
    <line x1="12" x2="12" y1="16" y2="16" />
    <line x1="12" x2="12" y1="8" y2="8" />
  </>
);

export function CircleDivideIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CircleDividePaths}</SvgIcon>;
}

const CircleDollarSignPaths = (
  <>
    <circle cx="12" cy="12" r="10" />
    <path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8" />
    <path d="M12 18V6" />
  </>
);

export function CircleDollarSignIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CircleDollarSignPaths}</SvgIcon>;
}

const CircleDotPaths = (
  <>
    <circle cx="12" cy="12" r="1" />
    <circle cx="12" cy="12" r="10" />
  </>
);

export function CircleDotIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CircleDotPaths}</SvgIcon>;
}

const CircleDotDashedPaths = (
  <>
    <path d="M10.1 2.18a9.9 9.9 0 0 1 3.8 0" />
    <path d="M17.6 3.71a10 10 0 0 1 2.69 2.7" />
    <path d="M21.82 10.1a9.9 9.9 0 0 1 0 3.8" />
    <path d="M20.29 17.6a10 10 0 0 1-2.7 2.69" />
    <path d="M13.9 21.82a9.9 9.9 0 0 1-3.8 0" />
    <path d="M6.4 20.29a10 10 0 0 1-2.69-2.7" />
    <path d="M2.18 13.9a9.9 9.9 0 0 1 0-3.8" />
    <path d="M3.71 6.4a10 10 0 0 1 2.7-2.69" />
    <circle cx="12" cy="12" r="1" />
  </>
);

export function CircleDotDashedIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CircleDotDashedPaths}</SvgIcon>;
}

const CircleEllipsisPaths = (
  <>
    <circle cx="12" cy="12" r="10" />
    <path d="M17 12h.01" />
    <path d="M12 12h.01" />
    <path d="M7 12h.01" />
  </>
);

export function CircleEllipsisIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CircleEllipsisPaths}</SvgIcon>;
}

const CircleEqualPaths = (
  <>
    <circle cx="12" cy="12" r="10" />
    <path d="M7 10h10" />
    <path d="M7 14h10" />
  </>
);

export function CircleEqualIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CircleEqualPaths}</SvgIcon>;
}

const CircleFadingArrowUpPaths = (
  <>
    <path d="M12 2a10 10 0 0 1 7.38 16.75" />
    <path d="m16 12-4-4-4 4" />
    <path d="M12 16V8" />
    <path d="M2.5 8.875a10 10 0 0 0-.5 3" />
    <path d="M2.83 16a10 10 0 0 0 2.43 3.4" />
    <path d="M4.636 5.235a10 10 0 0 1 .891-.857" />
    <path d="M8.644 21.42a10 10 0 0 0 7.631-.38" />
  </>
);

export function CircleFadingArrowUpIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CircleFadingArrowUpPaths}</SvgIcon>;
}

const CircleFadingPlusPaths = (
  <>
    <path d="M12 2a10 10 0 0 1 7.38 16.75" />
    <path d="M12 8v8" />
    <path d="M16 12H8" />
    <path d="M2.5 8.875a10 10 0 0 0-.5 3" />
    <path d="M2.83 16a10 10 0 0 0 2.43 3.4" />
    <path d="M4.636 5.235a10 10 0 0 1 .891-.857" />
    <path d="M8.644 21.42a10 10 0 0 0 7.631-.38" />
  </>
);

export function CircleFadingPlusIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CircleFadingPlusPaths}</SvgIcon>;
}

const CircleMinusPaths = (
  <>
    <circle cx="12" cy="12" r="10" />
    <path d="M8 12h8" />
  </>
);

export function CircleMinusIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CircleMinusPaths}</SvgIcon>;
}

const CircleOffPaths = (
  <>
    <path d="m2 2 20 20" />
    <path d="M8.35 2.69A10 10 0 0 1 21.3 15.65" />
    <path d="M19.08 19.08A10 10 0 1 1 4.92 4.92" />
  </>
);

export function CircleOffIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CircleOffPaths}</SvgIcon>;
}

const CircleParkingPaths = (
  <>
    <path d="M9 12h4a2 2 0 0 0 0-4H9.5a.5.5 0 0 0-.5.5V16" />
    <circle cx="12" cy="12" r="10" />
  </>
);

export function CircleParkingIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CircleParkingPaths}</SvgIcon>;
}

const CircleParkingOffPaths = (
  <>
    <path d="M12 12h1a2 2 0 0 0 0-4H9.5a.5.5 0 0 0-.5.5V9" />
    <path d="M15.652 21.31A10 10 0 0 1 2.691 8.348" />
    <path d="M22 22 2 2" />
    <path d="M4.929 4.929a10 10 0 0 1 16.729 4.483 10 10 0 0 1-2.588 9.658" />
    <path d="M9 14.657V16" />
  </>
);

export function CircleParkingOffIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CircleParkingOffPaths}</SvgIcon>;
}

const CirclePausePaths = (
  <>
    <circle cx="12" cy="12" r="10" />
    <line x1="10" x2="10" y1="15" y2="9" />
    <line x1="14" x2="14" y1="15" y2="9" />
  </>
);

export function CirclePauseIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CirclePausePaths}</SvgIcon>;
}

const CirclePercentPaths = (
  <>
    <circle cx="12" cy="12" r="10" />
    <path d="m15 9-6 6" />
    <path d="M9 9h.01" />
    <path d="M15 15h.01" />
  </>
);

export function CirclePercentIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CirclePercentPaths}</SvgIcon>;
}

const CirclePlayPaths = (
  <>
    <path d="M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z" />
    <circle cx="12" cy="12" r="10" />
  </>
);

export function CirclePlayIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CirclePlayPaths}</SvgIcon>;
}

const CirclePlusPaths = (
  <>
    <circle cx="12" cy="12" r="10" />
    <path d="M8 12h8" />
    <path d="M12 8v8" />
  </>
);

export function CirclePlusIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CirclePlusPaths}</SvgIcon>;
}

const CirclePoundSterlingPaths = (
  <>
    <circle cx="12" cy="12" r="10" />
    <path d="M10 16V9.5a1 1 0 0 1 5 0" />
    <path d="M8 12h4" />
    <path d="M8 16h7" />
  </>
);

export function CirclePoundSterlingIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CirclePoundSterlingPaths}</SvgIcon>;
}

const CirclePowerPaths = (
  <>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 7v4" />
    <path d="M7.998 9.003a5 5 0 1 0 8-.005" />
  </>
);

export function CirclePowerIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CirclePowerPaths}</SvgIcon>;
}

const CircleQuestionMarkPaths = (
  <>
    <circle cx="12" cy="12" r="10" />
    <path d="M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5" />
    <path d="M12 17h.01" />
  </>
);

export function CircleQuestionMarkIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CircleQuestionMarkPaths}</SvgIcon>;
}

const CircleSlashPaths = (
  <>
    <circle cx="12" cy="12" r="10" />
    <line x1="9" x2="15" y1="15" y2="9" />
  </>
);

export function CircleSlashIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CircleSlashPaths}</SvgIcon>;
}

const CircleSlashedPaths = (
  <>
    <circle cx="12" cy="12" r="10" />
    <path d="M22 2 2 22" />
  </>
);

export function CircleSlashedIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CircleSlashedPaths}</SvgIcon>;
}

const CircleSmallPaths = <circle cx="12" cy="12" r="6" />;

export function CircleSmallIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CircleSmallPaths}</SvgIcon>;
}

const CircleStarPaths = (
  <>
    <circle cx="12" cy="12" r="10" />
    <path d="M11.051 7.616a1 1 0 0 1 1.909.024l.737 1.452a1 1 0 0 0 .737.535l1.634.256a1 1 0 0 1 .588 1.806l-1.172 1.168a1 1 0 0 0-.282.866l.259 1.613a1 1 0 0 1-1.541 1.134l-1.465-.75a1 1 0 0 0-.912 0l-1.465.75a1 1 0 0 1-1.539-1.133l.258-1.613a1 1 0 0 0-.282-.867l-1.156-1.152a1 1 0 0 1 .572-1.822l1.633-.256a1 1 0 0 0 .737-.535z" />
  </>
);

export function CircleStarIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CircleStarPaths}</SvgIcon>;
}

const CircleStopPaths = (
  <>
    <circle cx="12" cy="12" r="10" />
    <rect x="9" y="9" width="6" height="6" rx="1" />
  </>
);

export function CircleStopIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CircleStopPaths}</SvgIcon>;
}

const CircleUserRoundPaths = (
  <>
    <path d="M17.925 20.056a6 6 0 0 0-11.851.001" />
    <circle cx="12" cy="11" r="4" />
    <circle cx="12" cy="12" r="10" />
  </>
);

export function CircleUserRoundIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CircleUserRoundPaths}</SvgIcon>;
}

const CircleXPaths = (
  <>
    <circle cx="12" cy="12" r="10" />
    <path d="m15 9-6 6" />
    <path d="m9 9 6 6" />
  </>
);

export function CircleXIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CircleXPaths}</SvgIcon>;
}

const CircuitBoardPaths = (
  <>
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <path d="M11 9h4a2 2 0 0 0 2-2V3" />
    <circle cx="9" cy="9" r="2" />
    <path d="M7 21v-4a2 2 0 0 1 2-2h4" />
    <circle cx="15" cy="15" r="2" />
  </>
);

export function CircuitBoardIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CircuitBoardPaths}</SvgIcon>;
}

const ClipboardPaths = (
  <>
    <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
    <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
  </>
);

export function ClipboardIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ClipboardPaths}</SvgIcon>;
}

const ClipboardCheckPaths = (
  <>
    <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
    <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
    <path d="m9 14 2 2 4-4" />
  </>
);

export function ClipboardCheckIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ClipboardCheckPaths}</SvgIcon>;
}

const ClipboardClockPaths = (
  <>
    <path d="M16 4h2a2 2 0 0 1 2 2v2.512" />
    <path d="M17 15.5v1.7l1 .625" />
    <path d="M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.516" />
    <circle cx="17" cy="17" r="5" />
    <rect x="8" y="2" width="8" height="4" rx="1" />
  </>
);

export function ClipboardClockIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ClipboardClockPaths}</SvgIcon>;
}

const ClipboardCopyPaths = (
  <>
    <path d="m15 11-3 3 3 3" />
    <path d="M16 4h2a2 2 0 0 1 2 2v4" />
    <path d="M20 14h-8" />
    <path d="M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
    <rect x="8" y="2" width="8" height="4" rx="1" />
  </>
);

export function ClipboardCopyIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ClipboardCopyPaths}</SvgIcon>;
}

const ClipboardListPaths = (
  <>
    <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
    <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
    <path d="M12 11h4" />
    <path d="M12 16h4" />
    <path d="M8 11h.01" />
    <path d="M8 16h.01" />
  </>
);

export function ClipboardListIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ClipboardListPaths}</SvgIcon>;
}

const ClipboardMinusPaths = (
  <>
    <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
    <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
    <path d="M9 14h6" />
  </>
);

export function ClipboardMinusIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ClipboardMinusPaths}</SvgIcon>;
}

const ClipboardPastePaths = (
  <>
    <path d="M12 14h8" />
    <path d="M16 4h2a2 2 0 0 1 2 2v2.37" />
    <path d="m17 17 3-3-3-3" />
    <path d="M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-.37" />
    <rect x="8" y="2" width="8" height="4" rx="1" />
  </>
);

export function ClipboardPasteIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ClipboardPastePaths}</SvgIcon>;
}

const ClipboardPenPaths = (
  <>
    <path d="M16 4h2a2 2 0 0 1 2 2v2" />
    <path d="M21.34 15.664a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" />
    <path d="M8 22H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
    <rect x="8" y="2" width="8" height="4" rx="1" />
  </>
);

export function ClipboardPenIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ClipboardPenPaths}</SvgIcon>;
}

const ClipboardPenLinePaths = (
  <>
    <rect width="8" height="4" x="8" y="2" rx="1" />
    <path d="M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-.5" />
    <path d="M16 4h2a2 2 0 0 1 1.73 1" />
    <path d="M8 18h1" />
    <path d="M21.378 12.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" />
  </>
);

export function ClipboardPenLineIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ClipboardPenLinePaths}</SvgIcon>;
}

const ClipboardPlusPaths = (
  <>
    <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
    <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
    <path d="M9 14h6" />
    <path d="M12 17v-6" />
  </>
);

export function ClipboardPlusIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ClipboardPlusPaths}</SvgIcon>;
}

const ClipboardTypePaths = (
  <>
    <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
    <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
    <path d="M9 12v-1h6v1" />
    <path d="M11 17h2" />
    <path d="M12 11v6" />
  </>
);

export function ClipboardTypeIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ClipboardTypePaths}</SvgIcon>;
}

const ClipboardXPaths = (
  <>
    <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
    <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
    <path d="m14.5 11.5-5 5" />
    <path d="m9.5 11.5 5 5" />
  </>
);

export function ClipboardXIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ClipboardXPaths}</SvgIcon>;
}

const ClockAlertPaths = (
  <>
    <path d="M12 6v6l4 2" />
    <path d="M20 12v5" />
    <path d="M20 21h.01" />
    <path d="M21.25 8.2A10 10 0 1 0 16 21.16" />
  </>
);

export function ClockAlertIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ClockAlertPaths}</SvgIcon>;
}

const ClockArrowDownPaths = (
  <>
    <path d="M12 6v6l2.422 1.211" />
    <path d="m18 21-3-3" />
    <path d="m21 18-3 3v-6" />
    <path d="M21.83 13.849a10 10 0 1 0-8.565 8.073" />
  </>
);

export function ClockArrowDownIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ClockArrowDownPaths}</SvgIcon>;
}

const ClockArrowUpPaths = (
  <>
    <path d="M12 6v6l2.229 1.114" />
    <path d="M18 15v6" />
    <path d="m21 18-3-3-3 3" />
    <path d="M21.92 13.265a10 10 0 1 0-8.073 8.565" />
  </>
);

export function ClockArrowUpIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ClockArrowUpPaths}</SvgIcon>;
}

const ClockFadingPaths = (
  <>
    <path d="M12 2a10 10 0 0 1 7.38 16.75" />
    <path d="M12 6v6l4 2" />
    <path d="M2.5 8.875a10 10 0 0 0-.5 3" />
    <path d="M2.83 16a10 10 0 0 0 2.43 3.4" />
    <path d="M4.636 5.235a10 10 0 0 1 .891-.857" />
    <path d="M8.644 21.42a10 10 0 0 0 7.631-.38" />
  </>
);

export function ClockFadingIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ClockFadingPaths}</SvgIcon>;
}

const ClockPlusPaths = (
  <>
    <path d="M12 6v6l3.644 1.822" />
    <path d="M16 19h6" />
    <path d="M19 16v6" />
    <path d="M21.92 13.267a10 10 0 1 0-8.653 8.653" />
  </>
);

export function ClockPlusIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ClockPlusPaths}</SvgIcon>;
}

const ClosedCaptionPaths = (
  <>
    <path d="M10 9.17a3 3 0 1 0 0 5.66" />
    <path d="M17 9.17a3 3 0 1 0 0 5.66" />
    <rect x="2" y="5" width="20" height="14" rx="2" />
  </>
);

export function ClosedCaptionIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ClosedCaptionPaths}</SvgIcon>;
}

const CloudAlertPaths = (
  <>
    <path d="M12 12v4" />
    <path d="M12 20h.01" />
    <path d="M8.128 16.949A7 7 0 1 1 15.71 8h1.79a1 1 0 0 1 0 9h-1.642" />
  </>
);

export function CloudAlertIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CloudAlertPaths}</SvgIcon>;
}

const CloudCheckPaths = (
  <>
    <path d="m17 15-5.5 5.5L9 18" />
    <path d="M5.516 16.07A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 3.501 7.327" />
  </>
);

export function CloudCheckIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CloudCheckPaths}</SvgIcon>;
}

const CloudCogPaths = (
  <>
    <path d="m10.852 19.772-.383.924" />
    <path d="m13.148 14.228.383-.923" />
    <path d="M13.148 19.772a3 3 0 1 0-2.296-5.544l-.383-.923" />
    <path d="m13.53 20.696-.382-.924a3 3 0 1 1-2.296-5.544" />
    <path d="m14.772 15.852.923-.383" />
    <path d="m14.772 18.148.923.383" />
    <path d="M4.2 15.1a7 7 0 1 1 9.93-9.858A7 7 0 0 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.2" />
    <path d="m9.228 15.852-.923-.383" />
    <path d="m9.228 18.148-.923.383" />
  </>
);

export function CloudCogIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CloudCogPaths}</SvgIcon>;
}

const CloudDownloadPaths = (
  <>
    <path d="M12 21v-8" />
    <path d="M5 16.748A7 7 0 1 1 15.71 9h1.79a4.5 4.5 0 0 1 1.5 8.742" />
    <path d="m9 18 3 3 3-3" />
  </>
);

export function CloudDownloadIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CloudDownloadPaths}</SvgIcon>;
}

const CloudUploadPaths = (
  <>
    <path d="M12 13v8" />
    <path d="M5 16.75A7 7 0 1 1 15.71 9h1.79a4.5 4.5 0 0 1 1.5 8.742" />
    <path d="m9 16 3-3 3 3" />
  </>
);

export function CloudUploadIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CloudUploadPaths}</SvgIcon>;
}

const CodeXmlPaths = (
  <>
    <path d="m18 16 4-4-4-4" />
    <path d="m6 8-4 4 4 4" />
    <path d="m14.5 4-5 16" />
  </>
);

export function CodeXmlIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CodeXmlPaths}</SvgIcon>;
}

const CogPaths = (
  <>
    <path d="M11 10.27 7 3.34" />
    <path d="m11 13.73-4 6.93" />
    <path d="M12 22v-2" />
    <path d="M12 2v2" />
    <path d="M14 12h8" />
    <path d="m17 20.66-1-1.73" />
    <path d="m17 3.34-1 1.73" />
    <path d="M2 12h2" />
    <path d="m20.66 17-1.73-1" />
    <path d="m20.66 7-1.73 1" />
    <path d="m3.34 17 1.73-1" />
    <path d="m3.34 7 1.73 1" />
    <circle cx="12" cy="12" r="2" />
    <circle cx="12" cy="12" r="8" />
  </>
);

export function CogIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CogPaths}</SvgIcon>;
}

const CoinsPaths = (
  <>
    <path d="M13.744 17.736a6 6 0 1 1-7.48-7.48" />
    <path d="M15 6h1v4" />
    <path d="m6.134 14.768.866-.5 2 3.464" />
    <circle cx="16" cy="8" r="6" />
  </>
);

export function CoinsIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CoinsPaths}</SvgIcon>;
}

const Columns3CogPaths = (
  <>
    <path d="M10.6 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5.6" />
    <path d="m14.305 19.53.923-.382" />
    <path d="M15 3v7.6" />
    <path d="m15.229 16.852-.924-.383" />
    <path d="m16.852 15.228-.383-.923" />
    <path d="m16.852 20.772-.383.924" />
    <path d="m19.148 15.228.383-.923" />
    <path d="m19.53 21.696-.382-.924" />
    <path d="m20.773 16.852.922-.383" />
    <path d="m20.773 19.148.922.383" />
    <path d="M9 3v18" />
    <circle cx="18" cy="18" r="3" />
  </>
);

export function Columns3CogIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{Columns3CogPaths}</SvgIcon>;
}

const CombinePaths = (
  <>
    <path d="M14 3a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1" />
    <path d="M19 3a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1" />
    <path d="m7 15 3 3" />
    <path d="m7 21 3-3H5a2 2 0 0 1-2-2v-2" />
    <rect x="14" y="14" width="7" height="7" rx="1" />
    <rect x="3" y="3" width="7" height="7" rx="1" />
  </>
);

export function CombineIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CombinePaths}</SvgIcon>;
}

const CommandPaths = (
  <path d="M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3" />
);

export function CommandIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CommandPaths}</SvgIcon>;
}

const CompassPaths = (
  <>
    <circle cx="12" cy="12" r="10" />
    <path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z" />
  </>
);

export function CompassIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CompassPaths}</SvgIcon>;
}

const ComponentPaths = (
  <>
    <path d="M15.536 11.293a1 1 0 0 0 0 1.414l2.376 2.377a1 1 0 0 0 1.414 0l2.377-2.377a1 1 0 0 0 0-1.414l-2.377-2.377a1 1 0 0 0-1.414 0z" />
    <path d="M2.297 11.293a1 1 0 0 0 0 1.414l2.377 2.377a1 1 0 0 0 1.414 0l2.377-2.377a1 1 0 0 0 0-1.414L6.088 8.916a1 1 0 0 0-1.414 0z" />
    <path d="M8.916 17.912a1 1 0 0 0 0 1.415l2.377 2.376a1 1 0 0 0 1.414 0l2.377-2.376a1 1 0 0 0 0-1.415l-2.377-2.376a1 1 0 0 0-1.414 0z" />
    <path d="M8.916 4.674a1 1 0 0 0 0 1.414l2.377 2.376a1 1 0 0 0 1.414 0l2.377-2.376a1 1 0 0 0 0-1.414l-2.377-2.377a1 1 0 0 0-1.414 0z" />
  </>
);

export function ComponentIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ComponentPaths}</SvgIcon>;
}

const ComputerPaths = (
  <>
    <path d="M12 18h6" />
    <path d="M6 18h.01" />
    <path d="M8 6h1" />
    <rect x="2" y="14" width="20" height="8" rx="2" />
    <rect x="4" y="2" width="16" height="12" rx="2" />
  </>
);

export function ComputerIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ComputerPaths}</SvgIcon>;
}

const ConciergeBellPaths = (
  <>
    <path d="M3 20a1 1 0 0 1-1-1v-1a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1Z" />
    <path d="M20 16a8 8 0 1 0-16 0" />
    <path d="M12 4v4" />
    <path d="M10 4h4" />
  </>
);

export function ConciergeBellIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ConciergeBellPaths}</SvgIcon>;
}

const ConePaths = (
  <>
    <path d="m20.9 18.55-8-15.98a1 1 0 0 0-1.8 0l-8 15.98" />
    <ellipse cx="12" cy="19" rx="9" ry="3" />
  </>
);

export function ConeIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ConePaths}</SvgIcon>;
}

const ConstructionPaths = (
  <>
    <rect x="2" y="6" width="20" height="8" rx="1" />
    <path d="M17 14v7" />
    <path d="M7 14v7" />
    <path d="M17 3v3" />
    <path d="M7 3v3" />
    <path d="M10 14 2.3 6.3" />
    <path d="m14 6 7.7 7.7" />
    <path d="m8 6 8 8" />
  </>
);

export function ConstructionIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ConstructionPaths}</SvgIcon>;
}

const ContactPaths = (
  <>
    <path d="M16 2v2" />
    <path d="M7 21v-2a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2" />
    <path d="M8 2v2" />
    <circle cx="12" cy="10" r="3" />
    <rect x="3" y="3" width="18" height="18" rx="2" />
  </>
);

export function ContactIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ContactPaths}</SvgIcon>;
}

const ContactRoundPaths = (
  <>
    <path d="M16 2v2" />
    <path d="M17.915 21a6 6 0 1 0-12 0" />
    <path d="M8 2v2" />
    <circle cx="12" cy="11" r="4" />
    <rect x="3" y="3" width="18" height="18" rx="2" />
  </>
);

export function ContactRoundIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ContactRoundPaths}</SvgIcon>;
}

const ContainerPaths = (
  <>
    <path d="M22 7.7c0-.6-.4-1.2-.8-1.5l-6.3-3.9a1.72 1.72 0 0 0-1.7 0l-10.3 6c-.5.2-.9.8-.9 1.4v6.6c0 .5.4 1.2.8 1.5l6.3 3.9a1.72 1.72 0 0 0 1.7 0l10.3-6c.5-.3.9-1 .9-1.5Z" />
    <path d="M10 21.9V14L2.1 9.1" />
    <path d="m10 14 11.9-6.9" />
    <path d="M14 19.8v-8.1" />
    <path d="M18 17.5V9.4" />
  </>
);

export function ContainerIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ContainerPaths}</SvgIcon>;
}

const ContrastPaths = (
  <>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 18a6 6 0 0 0 0-12z" />
  </>
);

export function ContrastIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ContrastPaths}</SvgIcon>;
}

const CopyCheckPaths = (
  <>
    <path d="m12 15 2 2 4-4" />
    <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
    <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
  </>
);

export function CopyCheckIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CopyCheckPaths}</SvgIcon>;
}

const CopyMinusPaths = (
  <>
    <line x1="12" x2="18" y1="15" y2="15" />
    <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
    <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
  </>
);

export function CopyMinusIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CopyMinusPaths}</SvgIcon>;
}

const CopyPlusPaths = (
  <>
    <line x1="15" x2="15" y1="12" y2="18" />
    <line x1="12" x2="18" y1="15" y2="15" />
    <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
    <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
  </>
);

export function CopyPlusIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CopyPlusPaths}</SvgIcon>;
}

const CopySlashPaths = (
  <>
    <line x1="12" x2="18" y1="18" y2="12" />
    <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
    <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
  </>
);

export function CopySlashIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CopySlashPaths}</SvgIcon>;
}

const CopyXPaths = (
  <>
    <path d="M4 16a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2" />
    <rect x="8" y="8" width="14" height="14" rx="2" />
    <path d="m12.5 12.5 5 5" />
    <path d="m12.5 17.5 5-5" />
  </>
);

export function CopyXIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CopyXPaths}</SvgIcon>;
}

const CopyleftPaths = (
  <>
    <circle cx="12" cy="12" r="10" />
    <path d="M9.17 14.83a4 4 0 1 0 0-5.66" />
  </>
);

export function CopyleftIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CopyleftPaths}</SvgIcon>;
}

const CopyrightPaths = (
  <>
    <path d="M15 9.354a4 4 0 1 0 0 5.292" />
    <circle cx="12" cy="12" r="10" />
  </>
);

export function CopyrightIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CopyrightPaths}</SvgIcon>;
}

const CornerDownLeftPaths = (
  <>
    <path d="M20 4v7a4 4 0 0 1-4 4H4" />
    <path d="m9 10-5 5 5 5" />
  </>
);

export function CornerDownLeftIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CornerDownLeftPaths}</SvgIcon>;
}

const CornerDownRightPaths = (
  <>
    <path d="m15 10 5 5-5 5" />
    <path d="M4 4v7a4 4 0 0 0 4 4h12" />
  </>
);

export function CornerDownRightIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CornerDownRightPaths}</SvgIcon>;
}

const CornerLeftDownPaths = (
  <>
    <path d="m14 15-5 5-5-5" />
    <path d="M20 4h-7a4 4 0 0 0-4 4v12" />
  </>
);

export function CornerLeftDownIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CornerLeftDownPaths}</SvgIcon>;
}

const CornerLeftUpPaths = (
  <>
    <path d="M14 9 9 4 4 9" />
    <path d="M20 20h-7a4 4 0 0 1-4-4V4" />
  </>
);

export function CornerLeftUpIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CornerLeftUpPaths}</SvgIcon>;
}

const CornerRightDownPaths = (
  <>
    <path d="m10 15 5 5 5-5" />
    <path d="M4 4h7a4 4 0 0 1 4 4v12" />
  </>
);

export function CornerRightDownIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CornerRightDownPaths}</SvgIcon>;
}

const CornerRightUpPaths = (
  <>
    <path d="m10 9 5-5 5 5" />
    <path d="M4 20h7a4 4 0 0 0 4-4V4" />
  </>
);

export function CornerRightUpIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CornerRightUpPaths}</SvgIcon>;
}

const CornerUpLeftPaths = (
  <>
    <path d="M20 20v-7a4 4 0 0 0-4-4H4" />
    <path d="M9 14 4 9l5-5" />
  </>
);

export function CornerUpLeftIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CornerUpLeftPaths}</SvgIcon>;
}

const CornerUpRightPaths = (
  <>
    <path d="m15 14 5-5-5-5" />
    <path d="M4 20v-7a4 4 0 0 1 4-4h12" />
  </>
);

export function CornerUpRightIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CornerUpRightPaths}</SvgIcon>;
}

const CreativeCommonsPaths = (
  <>
    <circle cx="12" cy="12" r="10" />
    <path d="M10 9.3a2.8 2.8 0 0 0-3.5 1 3.1 3.1 0 0 0 0 3.4 2.7 2.7 0 0 0 3.5 1" />
    <path d="M17 9.3a2.8 2.8 0 0 0-3.5 1 3.1 3.1 0 0 0 0 3.4 2.7 2.7 0 0 0 3.5 1" />
  </>
);

export function CreativeCommonsIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CreativeCommonsPaths}</SvgIcon>;
}

const CropPaths = (
  <>
    <path d="M6 2v14a2 2 0 0 0 2 2h14" />
    <path d="M18 22V8a2 2 0 0 0-2-2H2" />
  </>
);

export function CropIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CropPaths}</SvgIcon>;
}

const CrossPaths = (
  <path d="M4 9a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h4a1 1 0 0 1 1 1v4a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-4a1 1 0 0 1 1-1h4a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-4a1 1 0 0 1-1-1V4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4a1 1 0 0 1-1 1z" />
);

export function CrossIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CrossPaths}</SvgIcon>;
}

const CrosshairPaths = (
  <>
    <circle cx="12" cy="12" r="10" />
    <line x1="22" x2="18" y1="12" y2="12" />
    <line x1="6" x2="2" y1="12" y2="12" />
    <line x1="12" x2="12" y1="6" y2="2" />
    <line x1="12" x2="12" y1="22" y2="18" />
  </>
);

export function CrosshairIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CrosshairPaths}</SvgIcon>;
}

const CurrencyPaths = (
  <>
    <circle cx="12" cy="12" r="8" />
    <line x1="3" x2="6" y1="3" y2="6" />
    <line x1="21" x2="18" y1="3" y2="6" />
    <line x1="3" x2="6" y1="21" y2="18" />
    <line x1="21" x2="18" y1="21" y2="18" />
  </>
);

export function CurrencyIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CurrencyPaths}</SvgIcon>;
}

const CylinderPaths = (
  <>
    <ellipse cx="12" cy="5" rx="9" ry="3" />
    <path d="M3 5v14a9 3 0 0 0 18 0V5" />
  </>
);

export function CylinderIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CylinderPaths}</SvgIcon>;
}

const DamPaths = (
  <>
    <path d="M11 11.31c1.17.56 1.54 1.69 3.5 1.69 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
    <path d="M11.75 18c.35.5 1.45 1 2.75 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
    <path d="M2 10h4" />
    <path d="M2 14h4" />
    <path d="M2 18h4" />
    <path d="M2 6h4" />
    <path d="M7 3a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1L10 4a1 1 0 0 0-1-1z" />
  </>
);

export function DamIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{DamPaths}</SvgIcon>;
}

const DatabaseBackupPaths = (
  <>
    <ellipse cx="12" cy="5" rx="9" ry="3" />
    <path d="M3 12a9 3 0 0 0 5 2.69" />
    <path d="M21 9.3V5" />
    <path d="M3 5v14a9 3 0 0 0 6.47 2.88" />
    <path d="M12 12v4h4" />
    <path d="M13 20a5 5 0 0 0 9-3 4.5 4.5 0 0 0-4.5-4.5c-1.33 0-2.54.54-3.41 1.41L12 16" />
  </>
);

export function DatabaseBackupIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{DatabaseBackupPaths}</SvgIcon>;
}

const DatabaseZapPaths = (
  <>
    <ellipse cx="12" cy="5" rx="9" ry="3" />
    <path d="M3 5v14a9 3 0 0 0 12 2.84" />
    <path d="M21 5v3" />
    <path d="m21 12-3 5h4l-3 5" />
    <path d="M3 12a9 3 0 0 0 11.59 2.87" />
  </>
);

export function DatabaseZapIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{DatabaseZapPaths}</SvgIcon>;
}

const DecimalsArrowLeftPaths = (
  <>
    <path d="m13 21-3-3 3-3" />
    <path d="M20 18H10" />
    <path d="M3 11h.01" />
    <rect x="6" y="3" width="5" height="8" rx="2.5" />
  </>
);

export function DecimalsArrowLeftIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{DecimalsArrowLeftPaths}</SvgIcon>;
}

const DecimalsArrowRightPaths = (
  <>
    <path d="M10 18h10" />
    <path d="m17 21 3-3-3-3" />
    <path d="M3 11h.01" />
    <rect x="15" y="3" width="5" height="8" rx="2.5" />
    <rect x="6" y="3" width="5" height="8" rx="2.5" />
  </>
);

export function DecimalsArrowRightIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{DecimalsArrowRightPaths}</SvgIcon>;
}

const DeletePaths = (
  <>
    <path d="M10 5a2 2 0 0 0-1.344.519l-6.328 5.74a1 1 0 0 0 0 1.481l6.328 5.741A2 2 0 0 0 10 19h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z" />
    <path d="m12 9 6 6" />
    <path d="m18 9-6 6" />
  </>
);

export function DeleteIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{DeletePaths}</SvgIcon>;
}

const DiameterPaths = (
  <>
    <circle cx="19" cy="19" r="2" />
    <circle cx="5" cy="5" r="2" />
    <path d="M6.48 3.66a10 10 0 0 1 13.86 13.86" />
    <path d="m6.41 6.41 11.18 11.18" />
    <path d="M3.66 6.48a10 10 0 0 0 13.86 13.86" />
  </>
);

export function DiameterIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{DiameterPaths}</SvgIcon>;
}

const DiamondMinusPaths = (
  <>
    <path d="M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0z" />
    <path d="M8 12h8" />
  </>
);

export function DiamondMinusIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{DiamondMinusPaths}</SvgIcon>;
}

const DiamondPercentPaths = (
  <>
    <path d="M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0Z" />
    <path d="M9.2 9.2h.01" />
    <path d="m14.5 9.5-5 5" />
    <path d="M14.7 14.8h.01" />
  </>
);

export function DiamondPercentIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{DiamondPercentPaths}</SvgIcon>;
}

const DiamondPlusPaths = (
  <>
    <path d="M12 8v8" />
    <path d="M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0z" />
    <path d="M8 12h8" />
  </>
);

export function DiamondPlusIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{DiamondPlusPaths}</SvgIcon>;
}

const DiffPaths = (
  <>
    <path d="M12 3v14" />
    <path d="M5 10h14" />
    <path d="M5 21h14" />
  </>
);

export function DiffIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{DiffPaths}</SvgIcon>;
}

const DividePaths = (
  <>
    <circle cx="12" cy="6" r="1" />
    <line x1="5" x2="19" y1="12" y2="12" />
    <circle cx="12" cy="18" r="1" />
  </>
);

export function DivideIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{DividePaths}</SvgIcon>;
}

const DockPaths = (
  <>
    <path d="M2 8h20" />
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="M6 16h12" />
  </>
);

export function DockIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{DockPaths}</SvgIcon>;
}

const DoorClosedPaths = (
  <>
    <path d="M19 21V5a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v16" />
    <path d="M2 21h20" />
    <path d="M9 12h.01" />
  </>
);

export function DoorClosedIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{DoorClosedPaths}</SvgIcon>;
}

const DoorClosedLockedPaths = (
  <>
    <path d="M19 8V5a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v16" />
    <path d="M2 21h8" />
    <path d="M20 16v-2a2 2 0 0 0-4 0v2" />
    <path d="M9 12h.01" />
    <rect x="14" y="16" width="8" height="5" rx="1" />
  </>
);

export function DoorClosedLockedIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{DoorClosedLockedPaths}</SvgIcon>;
}

const DoorOpenPaths = (
  <>
    <path d="M10 21H2" />
    <path d="M10 3H7a2 2 0 0 0-2 2v16" />
    <path d="M14 12h.01" />
    <path d="M19 21V5a2 2 0 0 0-1.675-1.974l-6.163-1.013A1 1 0 0 0 10 3v18a1 1 0 0 0 1.124.992z" />
    <path d="M22 21h-3" />
  </>
);

export function DoorOpenIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{DoorOpenPaths}</SvgIcon>;
}

const DotPaths = <circle cx="12" cy="12" r="1" />;

export function DotIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{DotPaths}</SvgIcon>;
}

const DraftingCompassPaths = (
  <>
    <path d="m12.99 6.74 1.93 3.44" />
    <path d="M19.136 12a10 10 0 0 1-14.271 0" />
    <path d="m21 21-2.16-3.84" />
    <path d="m3 21 8.02-14.26" />
    <circle cx="12" cy="5" r="2" />
  </>
);

export function DraftingCompassIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{DraftingCompassPaths}</SvgIcon>;
}

const DrillPaths = (
  <>
    <path d="M10 18a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H5a3 3 0 0 1-3-3 1 1 0 0 1 1-1z" />
    <path d="M13 10H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1l-.81 3.242a1 1 0 0 1-.97.758H8" />
    <path d="M14 4h3a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-3" />
    <path d="M18 6h4" />
    <path d="m5 10-2 8" />
    <path d="m7 18 2-8" />
  </>
);

export function DrillIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{DrillPaths}</SvgIcon>;
}

const DronePaths = (
  <>
    <path d="M10 10 7 7" />
    <path d="m10 14-3 3" />
    <path d="m14 10 3-3" />
    <path d="m14 14 3 3" />
    <path d="M14.205 4.139a4 4 0 1 1 5.439 5.863" />
    <path d="M19.637 14a4 4 0 1 1-5.432 5.868" />
    <path d="M4.367 10a4 4 0 1 1 5.438-5.862" />
    <path d="M9.795 19.862a4 4 0 1 1-5.429-5.873" />
    <rect x="10" y="8" width="4" height="8" rx="1" />
  </>
);

export function DroneIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{DronePaths}</SvgIcon>;
}

const EarthPaths = (
  <>
    <path d="M21.54 15H17a2 2 0 0 0-2 2v4.54" />
    <path d="M7 3.34V5a3 3 0 0 0 3 3 2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17" />
    <path d="M11 21.95V18a2 2 0 0 0-2-2 2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05" />
    <circle cx="12" cy="12" r="10" />
  </>
);

export function EarthIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{EarthPaths}</SvgIcon>;
}

const EarthLockPaths = (
  <>
    <path d="M7 3.34V5a3 3 0 0 0 3 3" />
    <path d="M11 21.95V18a2 2 0 0 0-2-2 2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05" />
    <path d="M21.54 15H17a2 2 0 0 0-2 2v4.54" />
    <path d="M12 2a10 10 0 1 0 9.54 13" />
    <path d="M20 6V4a2 2 0 1 0-4 0v2" />
    <rect width="8" height="5" x="14" y="6" rx="1" />
  </>
);

export function EarthLockIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{EarthLockPaths}</SvgIcon>;
}

const EllipsisVerticalPaths = (
  <>
    <circle cx="12" cy="12" r="1" />
    <circle cx="12" cy="5" r="1" />
    <circle cx="12" cy="19" r="1" />
  </>
);

export function EllipsisVerticalIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{EllipsisVerticalPaths}</SvgIcon>;
}

const EqualPaths = (
  <>
    <line x1="5" x2="19" y1="9" y2="9" />
    <line x1="5" x2="19" y1="15" y2="15" />
  </>
);

export function EqualIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{EqualPaths}</SvgIcon>;
}

const EqualApproximatelyPaths = (
  <>
    <path d="M5 15a6.5 6.5 0 0 1 7 0 6.5 6.5 0 0 0 7 0" />
    <path d="M5 9a6.5 6.5 0 0 1 7 0 6.5 6.5 0 0 0 7 0" />
  </>
);

export function EqualApproximatelyIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{EqualApproximatelyPaths}</SvgIcon>;
}

const EqualNotPaths = (
  <>
    <line x1="5" x2="19" y1="9" y2="9" />
    <line x1="5" x2="19" y1="15" y2="15" />
    <line x1="19" x2="5" y1="5" y2="19" />
  </>
);

export function EqualNotIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{EqualNotPaths}</SvgIcon>;
}

const EraserPaths = (
  <>
    <path d="M21 21H8a2 2 0 0 1-1.42-.587l-3.994-3.999a2 2 0 0 1 0-2.828l10-10a2 2 0 0 1 2.829 0l5.999 6a2 2 0 0 1 0 2.828L12.834 21" />
    <path d="m5.082 11.09 8.828 8.828" />
  </>
);

export function EraserIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{EraserPaths}</SvgIcon>;
}

const EthernetPortPaths = (
  <>
    <path d="M10 8v1" />
    <path d="M14 8v1" />
    <path d="M18 8v1" />
    <path d="M19 17a2 2 0 0 0-1.765 1.059l-.47.882A2 2 0 0 1 15 20H9a2 2 0 0 1-1.765-1.059l-.47-.882A2 2 0 0 0 5 17H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2z" />
    <path d="M6 8v1" />
  </>
);

export function EthernetPortIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{EthernetPortPaths}</SvgIcon>;
}

const EuroPaths = (
  <>
    <path d="M4 10h12" />
    <path d="M4 14h9" />
    <path d="M19 6a7.7 7.7 0 0 0-5.2-2A7.9 7.9 0 0 0 6 12c0 4.4 3.5 8 7.8 8 2 0 3.8-.8 5.2-2" />
  </>
);

export function EuroIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{EuroPaths}</SvgIcon>;
}

const EvChargerPaths = (
  <>
    <path d="M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0v-6.998a2 2 0 0 0-.59-1.42L18 5" />
    <path d="M14 21V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v16" />
    <path d="M2 21h13" />
    <path d="M3 7h11" />
    <path d="m9 11-2 3h3l-2 3" />
  </>
);

export function EvChargerIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{EvChargerPaths}</SvgIcon>;
}

const EyeClosedPaths = (
  <>
    <path d="m15 18-.722-3.25" />
    <path d="M2 8a10.645 10.645 0 0 0 20 0" />
    <path d="m20 15-1.726-2.05" />
    <path d="m4 15 1.726-2.05" />
    <path d="m9 18 .722-3.25" />
  </>
);

export function EyeClosedIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{EyeClosedPaths}</SvgIcon>;
}

const FactoryPaths = (
  <>
    <path d="M12 16h.01" />
    <path d="M16 16h.01" />
    <path d="M3 19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5a.5.5 0 0 0-.769-.422l-4.462 2.844A.5.5 0 0 1 15 10.5v-2a.5.5 0 0 0-.769-.422L9.77 10.922A.5.5 0 0 1 9 10.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2z" />
    <path d="M8 16h.01" />
  </>
);

export function FactoryIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FactoryPaths}</SvgIcon>;
}

const FastForwardPaths = (
  <>
    <path d="M12 6a2 2 0 0 1 3.414-1.414l6 6a2 2 0 0 1 0 2.828l-6 6A2 2 0 0 1 12 18z" />
    <path d="M2 6a2 2 0 0 1 3.414-1.414l6 6a2 2 0 0 1 0 2.828l-6 6A2 2 0 0 1 2 18z" />
  </>
);

export function FastForwardIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FastForwardPaths}</SvgIcon>;
}

const FencePaths = (
  <>
    <path d="M4 3 2 5v15c0 .6.4 1 1 1h2c.6 0 1-.4 1-1V5Z" />
    <path d="M6 8h4" />
    <path d="M6 18h4" />
    <path d="m12 3-2 2v15c0 .6.4 1 1 1h2c.6 0 1-.4 1-1V5Z" />
    <path d="M14 8h4" />
    <path d="M14 18h4" />
    <path d="m20 3-2 2v15c0 .6.4 1 1 1h2c.6 0 1-.4 1-1V5Z" />
  </>
);

export function FenceIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FencePaths}</SvgIcon>;
}

const FileArchivePaths = (
  <>
    <path d="M13.659 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v11.5" />
    <path d="M14 2v5a1 1 0 0 0 1 1h5" />
    <path d="M8 12v-1" />
    <path d="M8 18v-2" />
    <path d="M8 7V6" />
    <circle cx="8" cy="20" r="2" />
  </>
);

export function FileArchiveIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FileArchivePaths}</SvgIcon>;
}

const FileAudioPaths = (
  <>
    <path d="M4 6.835V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2h-.343" />
    <path d="M14 2v5a1 1 0 0 0 1 1h5" />
    <path d="M2 19a2 2 0 0 1 4 0v1a2 2 0 0 1-4 0v-4a6 6 0 0 1 12 0v4a2 2 0 0 1-4 0v-1a2 2 0 0 1 4 0" />
  </>
);

export function FileAudioIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FileAudioPaths}</SvgIcon>;
}

const FileAxis3dPaths = (
  <>
    <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
    <path d="M14 2v5a1 1 0 0 0 1 1h5" />
    <path d="m8 18 4-4" />
    <path d="M8 10v8h8" />
  </>
);

export function FileAxis3dIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FileAxis3dPaths}</SvgIcon>;
}

const FileBadgePaths = (
  <>
    <path d="M13 22h5a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v3.3" />
    <path d="M14 2v5a1 1 0 0 0 1 1h5" />
    <path d="m7.69 16.479 1.29 4.88a.5.5 0 0 1-.698.591l-1.843-.849a1 1 0 0 0-.879.001l-1.846.85a.5.5 0 0 1-.692-.593l1.29-4.88" />
    <circle cx="6" cy="14" r="3" />
  </>
);

export function FileBadgeIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FileBadgePaths}</SvgIcon>;
}

const FileBoxPaths = (
  <>
    <path d="M14 2v5a1 1 0 0 0 1 1h5" />
    <path d="M14.692 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v3.804" />
    <path d="M2.264 13.752 7 16.5l4.737-2.748" />
    <path d="M2.995 13.014A2 2 0 0 0 2 14.744v3.516a2 2 0 0 0 .996 1.73l3 1.74a2 2 0 0 0 2.008 0l3-1.74A2 2 0 0 0 12 18.26v-3.517a2 2 0 0 0-.995-1.73l-3-1.742a2 2 0 0 0-1.892-.064z" />
    <path d="M7 16.5V22" />
  </>
);

export function FileBoxIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FileBoxPaths}</SvgIcon>;
}

const FileChartColumnPaths = (
  <>
    <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
    <path d="M14 2v5a1 1 0 0 0 1 1h5" />
    <path d="M8 18v-1" />
    <path d="M12 18v-6" />
    <path d="M16 18v-3" />
  </>
);

export function FileChartColumnIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FileChartColumnPaths}</SvgIcon>;
}

const FileChartColumnIncreasingPaths = (
  <>
    <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
    <path d="M14 2v5a1 1 0 0 0 1 1h5" />
    <path d="M8 18v-2" />
    <path d="M12 18v-4" />
    <path d="M16 18v-6" />
  </>
);

export function FileChartColumnIncreasingIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FileChartColumnIncreasingPaths}</SvgIcon>;
}

const FileChartLinePaths = (
  <>
    <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
    <path d="M14 2v5a1 1 0 0 0 1 1h5" />
    <path d="m16 13-3.5 3.5-2-2L8 17" />
  </>
);

export function FileChartLineIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FileChartLinePaths}</SvgIcon>;
}

const FileChartPiePaths = (
  <>
    <path d="M15.941 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.704l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v3.512" />
    <path d="M14 2v5a1 1 0 0 0 1 1h5" />
    <path d="M4.017 11.512a6 6 0 1 0 8.466 8.475" />
    <path d="M9 16a1 1 0 0 1-1-1v-4c0-.552.45-1.008.995-.917a6 6 0 0 1 4.922 4.922c.091.544-.365.995-.917.995z" />
  </>
);

export function FileChartPieIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FileChartPiePaths}</SvgIcon>;
}

const FileClockPaths = (
  <>
    <path d="M14 2v5a1 1 0 0 0 1 1h5" />
    <path d="M14.5 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v4.512" />
    <path d="M7 15.5v1.7l1 .625" />
    <circle cx="7" cy="17" r="5" />
  </>
);

export function FileClockIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FileClockPaths}</SvgIcon>;
}

const FileCodePaths = (
  <>
    <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
    <path d="M14 2v5a1 1 0 0 0 1 1h5" />
    <path d="M10 12.5 8 15l2 2.5" />
    <path d="m14 12.5 2 2.5-2 2.5" />
  </>
);

export function FileCodeIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FileCodePaths}</SvgIcon>;
}

const FileCogPaths = (
  <>
    <path d="M15 8a1 1 0 0 1-1-1V2a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8z" />
    <path d="M20 8v12a2 2 0 0 1-2 2h-4.182" />
    <path d="m3.305 19.53.923-.382" />
    <path d="M4 10.592V4a2 2 0 0 1 2-2h8" />
    <path d="m4.228 16.852-.924-.383" />
    <path d="m5.852 15.228-.383-.923" />
    <path d="m5.852 20.772-.383.924" />
    <path d="m8.148 15.228.383-.923" />
    <path d="m8.53 21.696-.382-.924" />
    <path d="m9.773 16.852.922-.383" />
    <path d="m9.773 19.148.922.383" />
    <circle cx="7" cy="18" r="3" />
  </>
);

export function FileCogIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FileCogPaths}</SvgIcon>;
}

const FileDiffPaths = (
  <>
    <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
    <path d="M9 10h6" />
    <path d="M12 13V7" />
    <path d="M9 17h6" />
  </>
);

export function FileDiffIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FileDiffPaths}</SvgIcon>;
}

const FileDigitPaths = (
  <>
    <path d="M4 12V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2" />
    <path d="M14 2v5a1 1 0 0 0 1 1h5" />
    <path d="M10 16h2v6" />
    <path d="M10 22h4" />
    <rect x="2" y="16" width="4" height="6" rx="2" />
  </>
);

export function FileDigitIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FileDigitPaths}</SvgIcon>;
}

const FileDownPaths = (
  <>
    <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
    <path d="M14 2v5a1 1 0 0 0 1 1h5" />
    <path d="M12 18v-6" />
    <path d="m9 15 3 3 3-3" />
  </>
);

export function FileDownIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FileDownPaths}</SvgIcon>;
}

const FileHeartPaths = (
  <>
    <path d="M13 22h5a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v7" />
    <path d="M14 2v5a1 1 0 0 0 1 1h5" />
    <path d="M3.62 18.8A2.25 2.25 0 1 1 7 15.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a1 1 0 0 1-1.507 0z" />
  </>
);

export function FileHeartIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FileHeartPaths}</SvgIcon>;
}

const FileImagePaths = (
  <>
    <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
    <path d="M14 2v5a1 1 0 0 0 1 1h5" />
    <circle cx="10" cy="12" r="2" />
    <path d="m20 17-1.296-1.296a2.41 2.41 0 0 0-3.408 0L9 22" />
  </>
);

export function FileImageIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FileImagePaths}</SvgIcon>;
}

const FileInputPaths = (
  <>
    <path d="M14 2v5a1 1 0 0 0 1 1h5" />
    <path d="M4 11V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-1" />
    <path d="M4 15h8" />
    <path d="m9 18 3-3-3-3" />
  </>
);

export function FileInputIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FileInputPaths}</SvgIcon>;
}

const FileJsonPaths = (
  <>
    <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
    <path d="M14 2v5a1 1 0 0 0 1 1h5" />
    <path d="M10 12a1 1 0 0 0-1 1v1a1 1 0 0 1-1 1 1 1 0 0 1 1 1v1a1 1 0 0 0 1 1" />
    <path d="M14 18a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1 1 1 0 0 1-1-1v-1a1 1 0 0 0-1-1" />
  </>
);

export function FileJsonIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FileJsonPaths}</SvgIcon>;
}

const FileKeyPaths = (
  <>
    <path d="M14 2v5a1 1 0 0 0 1 1h5" />
    <path d="M4 12v6" />
    <path d="M4 14h2" />
    <path d="M9.65 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v4" />
    <circle cx="4" cy="20" r="2" />
  </>
);

export function FileKeyIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FileKeyPaths}</SvgIcon>;
}

const FileLockPaths = (
  <>
    <path d="M4 9.8V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2h-3" />
    <path d="M14 2v5a1 1 0 0 0 1 1h5" />
    <path d="M9 17v-2a2 2 0 0 0-4 0v2" />
    <rect width="8" height="5" x="3" y="17" rx="1" />
  </>
);

export function FileLockIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FileLockPaths}</SvgIcon>;
}

const FileMinusPaths = (
  <>
    <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
    <path d="M14 2v5a1 1 0 0 0 1 1h5" />
    <path d="M9 15h6" />
  </>
);

export function FileMinusIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FileMinusPaths}</SvgIcon>;
}

const FileOutputPaths = (
  <>
    <path d="M14 2v5a1 1 0 0 0 1 1h5" />
    <path d="M4 9.344V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2H6a2 2 0 0 1-1.821-1.172" />
    <path d="m7 12-3 3" />
    <path d="m7 18-3-3h8" />
  </>
);

export function FileOutputIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FileOutputPaths}</SvgIcon>;
}

const FilePenPaths = (
  <>
    <path d="M12.659 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v9.34" />
    <path d="M14 2v5a1 1 0 0 0 1 1h5" />
    <path d="M10.378 12.622a1 1 0 0 1 3 3.003L8.36 20.637a2 2 0 0 1-.854.506l-2.867.837a.5.5 0 0 1-.62-.62l.836-2.869a2 2 0 0 1 .506-.853z" />
  </>
);

export function FilePenIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FilePenPaths}</SvgIcon>;
}

const FilePenLinePaths = (
  <>
    <path d="M14.364 13.634a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506l4.013-4.009a1 1 0 0 0-3.004-3.004z" />
    <path d="M14.487 7.858A1 1 0 0 1 14 7V2" />
    <path d="M20 19.645V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l2.516 2.516" />
    <path d="M8 18h1" />
  </>
);

export function FilePenLineIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FilePenLinePaths}</SvgIcon>;
}

const FilePlayPaths = (
  <>
    <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
    <path d="M14 2v5a1 1 0 0 0 1 1h5" />
    <path d="M15.033 13.44a.647.647 0 0 1 0 1.12l-4.065 2.352a.645.645 0 0 1-.968-.56v-4.704a.645.645 0 0 1 .967-.56z" />
  </>
);

export function FilePlayIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FilePlayPaths}</SvgIcon>;
}

const FileQuestionMarkPaths = (
  <>
    <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
    <path d="M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5" />
    <path d="M12 17h.01" />
  </>
);

export function FileQuestionMarkIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FileQuestionMarkPaths}</SvgIcon>;
}

const FileScanPaths = (
  <>
    <path d="M20 10V8a2.4 2.4 0 0 0-.706-1.704l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h4.35" />
    <path d="M14 2v5a1 1 0 0 0 1 1h5" />
    <path d="M16 14a2 2 0 0 0-2 2" />
    <path d="M16 22a2 2 0 0 1-2-2" />
    <path d="M20 14a2 2 0 0 1 2 2" />
    <path d="M20 22a2 2 0 0 0 2-2" />
  </>
);

export function FileScanIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FileScanPaths}</SvgIcon>;
}

const FileSearchPaths = (
  <>
    <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
    <path d="M14 2v5a1 1 0 0 0 1 1h5" />
    <circle cx="11.5" cy="14.5" r="2.5" />
    <path d="M13.3 16.3 15 18" />
  </>
);

export function FileSearchIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FileSearchPaths}</SvgIcon>;
}

const FileSlidersPaths = (
  <>
    <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
    <path d="M14 2v5a1 1 0 0 0 1 1h5" />
    <path d="M8 12h8" />
    <path d="M10 11v2" />
    <path d="M8 17h8" />
    <path d="M14 16v2" />
  </>
);

export function FileSlidersIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FileSlidersPaths}</SvgIcon>;
}

const FileSpreadsheetPaths = (
  <>
    <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
    <path d="M14 2v5a1 1 0 0 0 1 1h5" />
    <path d="M8 13h2" />
    <path d="M14 13h2" />
    <path d="M8 17h2" />
    <path d="M14 17h2" />
  </>
);

export function FileSpreadsheetIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FileSpreadsheetPaths}</SvgIcon>;
}

const FileStackPaths = (
  <>
    <path d="M11 21a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1" />
    <path d="M16 16a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1" />
    <path d="M21 6a2 2 0 0 0-.586-1.414l-2-2A2 2 0 0 0 17 2h-3a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1z" />
  </>
);

export function FileStackIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FileStackPaths}</SvgIcon>;
}

const FileSymlinkPaths = (
  <>
    <path d="M4 11V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h7" />
    <path d="M14 2v5a1 1 0 0 0 1 1h5" />
    <path d="m10 18 3-3-3-3" />
  </>
);

export function FileSymlinkIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FileSymlinkPaths}</SvgIcon>;
}

const FileTerminalPaths = (
  <>
    <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
    <path d="M14 2v5a1 1 0 0 0 1 1h5" />
    <path d="m8 16 2-2-2-2" />
    <path d="M12 18h4" />
  </>
);

export function FileTerminalIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FileTerminalPaths}</SvgIcon>;
}

const FileTypePaths = (
  <>
    <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
    <path d="M14 2v5a1 1 0 0 0 1 1h5" />
    <path d="M11 18h2" />
    <path d="M12 12v6" />
    <path d="M9 13v-.5a.5.5 0 0 1 .5-.5h5a.5.5 0 0 1 .5.5v.5" />
  </>
);

export function FileTypeIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FileTypePaths}</SvgIcon>;
}

const FileUpPaths = (
  <>
    <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
    <path d="M14 2v5a1 1 0 0 0 1 1h5" />
    <path d="M12 12v6" />
    <path d="m15 15-3-3-3 3" />
  </>
);

export function FileUpIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FileUpPaths}</SvgIcon>;
}

const FileUserPaths = (
  <>
    <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
    <path d="M14 2v5a1 1 0 0 0 1 1h5" />
    <path d="M16 22a4 4 0 0 0-8 0" />
    <circle cx="12" cy="15" r="3" />
  </>
);

export function FileUserIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FileUserPaths}</SvgIcon>;
}

const FileVideoCameraPaths = (
  <>
    <path d="M4 12V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2" />
    <path d="M14 2v5a1 1 0 0 0 1 1h5" />
    <path d="m10 17.843 3.033-1.755a.64.64 0 0 1 .967.56v4.704a.65.65 0 0 1-.967.56L10 20.157" />
    <rect width="7" height="6" x="3" y="16" rx="1" />
  </>
);

export function FileVideoCameraIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FileVideoCameraPaths}</SvgIcon>;
}

const FileVolumePaths = (
  <>
    <path d="M4 11.55V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2h-1.95" />
    <path d="M14 2v5a1 1 0 0 0 1 1h5" />
    <path d="M12 15a5 5 0 0 1 0 6" />
    <path d="M8 14.502a.5.5 0 0 0-.826-.381l-1.893 1.631a1 1 0 0 1-.651.243H3.5a.5.5 0 0 0-.5.501v3.006a.5.5 0 0 0 .5.501h1.129a1 1 0 0 1 .652.243l1.893 1.633a.5.5 0 0 0 .826-.38z" />
  </>
);

export function FileVolumeIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FileVolumePaths}</SvgIcon>;
}

const FileWarningPaths = (
  <>
    <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
    <path d="M12 9v4" />
    <path d="M12 17h.01" />
  </>
);

export function FileWarningIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FileWarningPaths}</SvgIcon>;
}

const FileXPaths = (
  <>
    <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
    <path d="M14 2v5a1 1 0 0 0 1 1h5" />
    <path d="m14.5 12.5-5 5" />
    <path d="m9.5 12.5 5 5" />
  </>
);

export function FileXIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FileXPaths}</SvgIcon>;
}

const FilesPaths = (
  <>
    <path d="M15 2h-4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8" />
    <path d="M16.706 2.706A2.4 2.4 0 0 0 15 2v5a1 1 0 0 0 1 1h5a2.4 2.4 0 0 0-.706-1.706z" />
    <path d="M5 7a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 1.732-1" />
  </>
);

export function FilesIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FilesPaths}</SvgIcon>;
}

const FingerprintPaths = (
  <>
    <path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4" />
    <path d="M14 13.12c0 2.38 0 6.38-1 8.88" />
    <path d="M17.29 21.02c.12-.6.43-2.3.5-3.02" />
    <path d="M2 12a10 10 0 0 1 18-6" />
    <path d="M2 16h.01" />
    <path d="M21.8 16c.2-2 .131-5.354 0-6" />
    <path d="M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2" />
    <path d="M8.65 22c.21-.66.45-1.32.57-2" />
    <path d="M9 6.8a6 6 0 0 1 9 5.2v2" />
  </>
);

export function FingerprintIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FingerprintPaths}</SvgIcon>;
}

const FireExtinguisherPaths = (
  <>
    <path d="M15 6.5V3a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v3.5" />
    <path d="M9 18h8" />
    <path d="M18 3h-3" />
    <path d="M11 3a6 6 0 0 0-6 6v11" />
    <path d="M5 13h4" />
    <path d="M17 10a4 4 0 0 0-8 0v10a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2Z" />
  </>
);

export function FireExtinguisherIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FireExtinguisherPaths}</SvgIcon>;
}

const FlagOffPaths = (
  <>
    <path d="M16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528" />
    <path d="m2 2 20 20" />
    <path d="M4 22V4" />
    <path d="M7.656 2H8c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10.347" />
  </>
);

export function FlagOffIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FlagOffPaths}</SvgIcon>;
}

const FlagTriangleLeftPaths = (
  <path d="M18 22V2.8a.8.8 0 0 0-1.17-.71L5.45 7.78a.8.8 0 0 0 0 1.44L18 15.5" />
);

export function FlagTriangleLeftIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FlagTriangleLeftPaths}</SvgIcon>;
}

const FlagTriangleRightPaths = (
  <path d="M6 22V2.8a.8.8 0 0 1 1.17-.71l11.38 5.69a.8.8 0 0 1 0 1.44L6 15.5" />
);

export function FlagTriangleRightIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FlagTriangleRightPaths}</SvgIcon>;
}

const FlashlightPaths = (
  <>
    <path d="M12 13v1" />
    <path d="M17 2a1 1 0 0 1 1 1v4a3 3 0 0 1-.6 1.8l-.6.8A4 4 0 0 0 16 12v8a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-8a4 4 0 0 0-.8-2.4l-.6-.8A3 3 0 0 1 6 7V3a1 1 0 0 1 1-1z" />
    <path d="M6 6h12" />
  </>
);

export function FlashlightIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FlashlightPaths}</SvgIcon>;
}

const FlashlightOffPaths = (
  <>
    <path d="M11.652 6H18" />
    <path d="M12 13v1" />
    <path d="M16 16v4a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-8a4 4 0 0 0-.8-2.4l-.6-.8A3 3 0 0 1 6 7V6" />
    <path d="m2 2 20 20" />
    <path d="M7.649 2H17a1 1 0 0 1 1 1v4a3 3 0 0 1-.6 1.8l-.6.8a4 4 0 0 0-.55 1.007" />
  </>
);

export function FlashlightOffIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FlashlightOffPaths}</SvgIcon>;
}

const FlipHorizontalPaths = (
  <>
    <path d="M12 14v2" />
    <path d="M12 20v2" />
    <path d="M12 2v2" />
    <path d="M12 8v2" />
    <path d="M16 3h3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-3" />
    <path d="M8 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3" />
  </>
);

export function FlipHorizontalIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FlipHorizontalPaths}</SvgIcon>;
}

const FlipVerticalPaths = (
  <>
    <path d="M10 12H8" />
    <path d="M16 12h-2" />
    <path d="M21 16v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-3" />
    <path d="M21 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v3" />
    <path d="M22 12h-2" />
    <path d="M4 12H2" />
  </>
);

export function FlipVerticalIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FlipVerticalPaths}</SvgIcon>;
}

const FocusPaths = (
  <>
    <circle cx="12" cy="12" r="3" />
    <path d="M3 7V5a2 2 0 0 1 2-2h2" />
    <path d="M17 3h2a2 2 0 0 1 2 2v2" />
    <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
    <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
  </>
);

export function FocusIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FocusPaths}</SvgIcon>;
}

const FoldHorizontalPaths = (
  <>
    <path d="M12 10V8" />
    <path d="M12 16v-2" />
    <path d="M12 22v-2" />
    <path d="M12 4V2" />
    <path d="M16 12h6" />
    <path d="m19 15-3-3 3-3" />
    <path d="M2 12h6" />
    <path d="m5 15 3-3-3-3" />
  </>
);

export function FoldHorizontalIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FoldHorizontalPaths}</SvgIcon>;
}

const FoldVerticalPaths = (
  <>
    <path d="M10 12H8" />
    <path d="M12 22v-6" />
    <path d="M12 8V2" />
    <path d="m15 19-3-3-3 3" />
    <path d="m15 5-3 3-3-3" />
    <path d="M16 12h-2" />
    <path d="M22 12h-2" />
    <path d="M4 12H2" />
  </>
);

export function FoldVerticalIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FoldVerticalPaths}</SvgIcon>;
}

const FolderArchivePaths = (
  <>
    <circle cx="15" cy="19" r="2" />
    <path d="M20.9 19.8A2 2 0 0 0 22 18V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h5.1" />
    <path d="M15 11v-1" />
    <path d="M15 17v-2" />
  </>
);

export function FolderArchiveIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FolderArchivePaths}</SvgIcon>;
}

const FolderCheckPaths = (
  <>
    <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
    <path d="m9 13 2 2 4-4" />
  </>
);

export function FolderCheckIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FolderCheckPaths}</SvgIcon>;
}

const FolderClockPaths = (
  <>
    <path d="M17 15.5v1.7l1 .625" />
    <path d="M8.512 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v1.516" />
    <circle cx="17" cy="17" r="5" />
  </>
);

export function FolderClockIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FolderClockPaths}</SvgIcon>;
}

const FolderClosedPaths = (
  <>
    <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
    <path d="M2 10h20" />
  </>
);

export function FolderClosedIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FolderClosedPaths}</SvgIcon>;
}

const FolderCodePaths = (
  <>
    <path d="M10 10.5 8 13l2 2.5" />
    <path d="m14 10.5 2 2.5-2 2.5" />
    <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2z" />
  </>
);

export function FolderCodeIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FolderCodePaths}</SvgIcon>;
}

const FolderCogPaths = (
  <>
    <path d="M10.3 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.98a2 2 0 0 1 1.69.9l.66 1.2A2 2 0 0 0 12 6h8a2 2 0 0 1 2 2v3.3" />
    <path d="m14.305 19.53.923-.382" />
    <path d="m15.228 16.852-.923-.383" />
    <path d="m16.852 15.228-.383-.923" />
    <path d="m16.852 20.772-.383.924" />
    <path d="m19.148 15.228.383-.923" />
    <path d="m19.53 21.696-.382-.924" />
    <path d="m20.772 16.852.924-.383" />
    <path d="m20.772 19.148.924.383" />
    <circle cx="18" cy="18" r="3" />
  </>
);

export function FolderCogIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FolderCogPaths}</SvgIcon>;
}

const FolderDotPaths = (
  <>
    <path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2" />
    <circle cx="12" cy="13" r="1" />
  </>
);

export function FolderDotIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FolderDotPaths}</SvgIcon>;
}

const FolderDownPaths = (
  <>
    <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
    <path d="M12 10v6" />
    <path d="m15 13-3 3-3-3" />
  </>
);

export function FolderDownIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FolderDownPaths}</SvgIcon>;
}

const FolderGitPaths = (
  <>
    <circle cx="12" cy="13" r="2" />
    <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
    <path d="M14 13h3" />
    <path d="M7 13h3" />
  </>
);

export function FolderGitIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FolderGitPaths}</SvgIcon>;
}

const FolderHeartPaths = (
  <>
    <path d="M10.638 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v3.417" />
    <path d="M14.62 18.8A2.25 2.25 0 1 1 18 15.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0z" />
  </>
);

export function FolderHeartIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FolderHeartPaths}</SvgIcon>;
}

const FolderInputPaths = (
  <>
    <path d="M2 13h8" />
    <path d="M2 9V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-1" />
    <path d="m7 16 3-3-3-3" />
  </>
);

export function FolderInputIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FolderInputPaths}</SvgIcon>;
}

const FolderKanbanPaths = (
  <>
    <path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2" />
    <path d="M8 10v4" />
    <path d="M12 10v2" />
    <path d="M16 10v6" />
  </>
);

export function FolderKanbanIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FolderKanbanPaths}</SvgIcon>;
}

const FolderKeyPaths = (
  <>
    <path d="M13 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v1.36" />
    <path d="M19 12v6" />
    <path d="M19 14h2" />
    <circle cx="19" cy="20" r="2" />
  </>
);

export function FolderKeyIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FolderKeyPaths}</SvgIcon>;
}

const FolderLockPaths = (
  <>
    <rect width="8" height="5" x="14" y="17" rx="1" />
    <path d="M10 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v2.5" />
    <path d="M20 17v-2a2 2 0 1 0-4 0v2" />
  </>
);

export function FolderLockIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FolderLockPaths}</SvgIcon>;
}

const FolderMinusPaths = (
  <>
    <path d="M9 13h6" />
    <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
  </>
);

export function FolderMinusIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FolderMinusPaths}</SvgIcon>;
}

const FolderOpenDotPaths = (
  <>
    <path d="m6 14 1.45-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.55 6a2 2 0 0 1-1.94 1.5H4a2 2 0 0 1-2-2V5c0-1.1.9-2 2-2h3.93a2 2 0 0 1 1.66.9l.82 1.2a2 2 0 0 0 1.66.9H18a2 2 0 0 1 2 2v2" />
    <circle cx="14" cy="15" r="1" />
  </>
);

export function FolderOpenDotIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FolderOpenDotPaths}</SvgIcon>;
}

const FolderOutputPaths = (
  <>
    <path d="M2 13h8" />
    <path d="M2 7.37V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-1.796-1" />
    <path d="m5 10-3 3 3 3" />
  </>
);

export function FolderOutputIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FolderOutputPaths}</SvgIcon>;
}

const FolderPenPaths = (
  <>
    <path d="M2 11.5V5a2 2 0 0 1 2-2h3.9c.7 0 1.3.3 1.7.9l.8 1.2c.4.6 1 .9 1.7.9H20a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-9.5" />
    <path d="M11.378 13.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" />
  </>
);

export function FolderPenIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FolderPenPaths}</SvgIcon>;
}

const FolderRootPaths = (
  <>
    <path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2" />
    <circle cx="12" cy="13" r="2" />
    <path d="M12 15v5" />
  </>
);

export function FolderRootIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FolderRootPaths}</SvgIcon>;
}

const FolderSearchPaths = (
  <>
    <path d="M10.7 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v4.1" />
    <path d="m21 21-1.9-1.9" />
    <circle cx="17" cy="17" r="3" />
  </>
);

export function FolderSearchIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FolderSearchPaths}</SvgIcon>;
}

const FolderSymlinkPaths = (
  <>
    <path d="M2 9.35V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h7" />
    <path d="m8 16 3-3-3-3" />
  </>
);

export function FolderSymlinkIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FolderSymlinkPaths}</SvgIcon>;
}

const FolderSyncPaths = (
  <>
    <path d="M9 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v.5" />
    <path d="M12 10v4h4" />
    <path d="m12 14 1.535-1.605a5 5 0 0 1 8 1.5" />
    <path d="M22 22v-4h-4" />
    <path d="m22 18-1.535 1.605a5 5 0 0 1-8-1.5" />
  </>
);

export function FolderSyncIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FolderSyncPaths}</SvgIcon>;
}

const FolderTreePaths = (
  <>
    <path d="M20 10a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-2.5a1 1 0 0 1-.8-.4l-.9-1.2A1 1 0 0 0 15 3h-2a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1Z" />
    <path d="M20 21a1 1 0 0 0 1-1v-3a1 1 0 0 0-1-1h-2.9a1 1 0 0 1-.88-.55l-.42-.85a1 1 0 0 0-.92-.6H13a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1Z" />
    <path d="M3 5a2 2 0 0 0 2 2h3" />
    <path d="M3 3v13a2 2 0 0 0 2 2h3" />
  </>
);

export function FolderTreeIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FolderTreePaths}</SvgIcon>;
}

const FolderUpPaths = (
  <>
    <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
    <path d="M12 10v6" />
    <path d="m9 13 3-3 3 3" />
  </>
);

export function FolderUpIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FolderUpPaths}</SvgIcon>;
}

const FolderXPaths = (
  <>
    <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
    <path d="m9.5 10.5 5 5" />
    <path d="m14.5 10.5-5 5" />
  </>
);

export function FolderXIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FolderXPaths}</SvgIcon>;
}

const FoldersPaths = (
  <>
    <path d="M20 5a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h2.5a1.5 1.5 0 0 1 1.2.6l.6.8a1.5 1.5 0 0 0 1.2.6z" />
    <path d="M3 8.268a2 2 0 0 0-1 1.738V19a2 2 0 0 0 2 2h11a2 2 0 0 0 1.732-1" />
  </>
);

export function FoldersIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FoldersPaths}</SvgIcon>;
}

const FootprintsPaths = (
  <>
    <path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0" />
    <path d="M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0" />
    <path d="M16 17h4" />
    <path d="M4 13h4" />
  </>
);

export function FootprintsIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FootprintsPaths}</SvgIcon>;
}

const ForkliftPaths = (
  <>
    <path d="M12 12H5a2 2 0 0 0-2 2v5" />
    <path d="M15 19h7" />
    <path d="M16 19V2" />
    <path d="M6 12V7a2 2 0 0 1 2-2h2.172a2 2 0 0 1 1.414.586l3.828 3.828A2 2 0 0 1 16 10.828" />
    <path d="M7 19h4" />
    <circle cx="13" cy="19" r="2" />
    <circle cx="5" cy="19" r="2" />
  </>
);

export function ForkliftIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ForkliftPaths}</SvgIcon>;
}

const ForwardPaths = (
  <>
    <path d="m15 17 5-5-5-5" />
    <path d="M4 18v-2a4 4 0 0 1 4-4h12" />
  </>
);

export function ForwardIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ForwardPaths}</SvgIcon>;
}

const FramePaths = (
  <>
    <line x1="22" x2="2" y1="6" y2="6" />
    <line x1="22" x2="2" y1="18" y2="18" />
    <line x1="6" x2="6" y1="2" y2="22" />
    <line x1="18" x2="18" y1="2" y2="22" />
  </>
);

export function FrameIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FramePaths}</SvgIcon>;
}

const FuelPaths = (
  <>
    <path d="M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0v-6.998a2 2 0 0 0-.59-1.42L18 5" />
    <path d="M14 21V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v16" />
    <path d="M2 21h13" />
    <path d="M3 9h11" />
  </>
);

export function FuelIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FuelPaths}</SvgIcon>;
}

const FullscreenPaths = (
  <>
    <path d="M3 7V5a2 2 0 0 1 2-2h2" />
    <path d="M17 3h2a2 2 0 0 1 2 2v2" />
    <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
    <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
    <rect width="10" height="8" x="7" y="8" rx="1" />
  </>
);

export function FullscreenIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FullscreenPaths}</SvgIcon>;
}

const FunnelPaths = (
  <path d="M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z" />
);

export function FunnelIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FunnelPaths}</SvgIcon>;
}

const FunnelPlusPaths = (
  <>
    <path d="M13.354 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14v6a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341l1.218-1.348" />
    <path d="M16 6h6" />
    <path d="M19 3v6" />
  </>
);

export function FunnelPlusIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FunnelPlusPaths}</SvgIcon>;
}

const FunnelXPaths = (
  <>
    <path d="M12.531 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14v6a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341l.427-.473" />
    <path d="m16.5 3.5 5 5" />
    <path d="m21.5 3.5-5 5" />
  </>
);

export function FunnelXIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{FunnelXPaths}</SvgIcon>;
}

const GalleryHorizontalPaths = (
  <>
    <path d="M2 3v18" />
    <rect width="12" height="18" x="6" y="3" rx="2" />
    <path d="M22 3v18" />
  </>
);

export function GalleryHorizontalIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{GalleryHorizontalPaths}</SvgIcon>;
}

const GalleryHorizontalEndPaths = (
  <>
    <path d="M2 7v10" />
    <path d="M6 5v14" />
    <rect width="12" height="18" x="10" y="3" rx="2" />
  </>
);

export function GalleryHorizontalEndIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{GalleryHorizontalEndPaths}</SvgIcon>;
}

const GalleryThumbnailsPaths = (
  <>
    <rect width="18" height="14" x="3" y="3" rx="2" />
    <path d="M4 21h1" />
    <path d="M9 21h1" />
    <path d="M14 21h1" />
    <path d="M19 21h1" />
  </>
);

export function GalleryThumbnailsIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{GalleryThumbnailsPaths}</SvgIcon>;
}

const GalleryVerticalPaths = (
  <>
    <path d="M3 2h18" />
    <rect width="18" height="12" x="3" y="6" rx="2" />
    <path d="M3 22h18" />
  </>
);

export function GalleryVerticalIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{GalleryVerticalPaths}</SvgIcon>;
}

const GalleryVerticalEndPaths = (
  <>
    <path d="M7 2h10" />
    <path d="M5 6h14" />
    <rect width="18" height="12" x="3" y="10" rx="2" />
  </>
);

export function GalleryVerticalEndIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{GalleryVerticalEndPaths}</SvgIcon>;
}

const GaugeCirclePaths = (
  <>
    <path d="M15.6 2.7a10 10 0 1 0 5.7 5.7" />
    <circle cx="12" cy="12" r="2" />
    <path d="M13.4 10.6 19 5" />
  </>
);

export function GaugeCircleIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{GaugeCirclePaths}</SvgIcon>;
}

const CircleGaugePaths = (
  <>
    <path d="M15.6 2.7a10 10 0 1 0 5.7 5.7" />
    <circle cx="12" cy="12" r="2" />
    <path d="M13.4 10.6 19 5" />
  </>
);

export function CircleGaugeIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{CircleGaugePaths}</SvgIcon>;
}

const GavelPaths = (
  <>
    <path d="m14 13-8.381 8.38a1 1 0 0 1-3.001-3l8.384-8.381" />
    <path d="m16 16 6-6" />
    <path d="m21.5 10.5-8-8" />
    <path d="m8 8 6-6" />
    <path d="m8.5 7.5 8 8" />
  </>
);

export function GavelIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{GavelPaths}</SvgIcon>;
}

const GeorgianLariPaths = (
  <>
    <path d="M10 10V3" />
    <path d="M14 10V3" />
    <path d="M19 13a7 7 0 1 0-7 7" />
    <path d="M5 20h14" />
  </>
);

export function GeorgianLariIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{GeorgianLariPaths}</SvgIcon>;
}

const GitBranchPlusPaths = (
  <>
    <path d="M6 3v12" />
    <path d="M18 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6" />
    <path d="M6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6" />
    <path d="M15 6a9 9 0 0 0-9 9" />
    <path d="M18 15v6" />
    <path d="M21 18h-6" />
  </>
);

export function GitBranchPlusIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{GitBranchPlusPaths}</SvgIcon>;
}

const GitCommitHorizontalPaths = (
  <>
    <circle cx="12" cy="12" r="3" />
    <line x1="3" x2="9" y1="12" y2="12" />
    <line x1="15" x2="21" y1="12" y2="12" />
  </>
);

export function GitCommitHorizontalIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{GitCommitHorizontalPaths}</SvgIcon>;
}

const GitCommitVerticalPaths = (
  <>
    <path d="M12 3v6" />
    <circle cx="12" cy="12" r="3" />
    <path d="M12 15v6" />
  </>
);

export function GitCommitVerticalIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{GitCommitVerticalPaths}</SvgIcon>;
}

const GitComparePaths = (
  <>
    <circle cx="18" cy="18" r="3" />
    <circle cx="6" cy="6" r="3" />
    <path d="M13 6h3a2 2 0 0 1 2 2v7" />
    <path d="M11 18H8a2 2 0 0 1-2-2V9" />
  </>
);

export function GitCompareIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{GitComparePaths}</SvgIcon>;
}

const GitCompareArrowsPaths = (
  <>
    <circle cx="5" cy="6" r="3" />
    <path d="M12 6h5a2 2 0 0 1 2 2v7" />
    <path d="m15 9-3-3 3-3" />
    <circle cx="19" cy="18" r="3" />
    <path d="M12 18H7a2 2 0 0 1-2-2V9" />
    <path d="m9 15 3 3-3 3" />
  </>
);

export function GitCompareArrowsIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{GitCompareArrowsPaths}</SvgIcon>;
}

const GitForkPaths = (
  <>
    <circle cx="12" cy="18" r="3" />
    <circle cx="6" cy="6" r="3" />
    <circle cx="18" cy="6" r="3" />
    <path d="M18 9v2c0 .6-.4 1-1 1H7c-.6 0-1-.4-1-1V9" />
    <path d="M12 12v3" />
  </>
);

export function GitForkIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{GitForkPaths}</SvgIcon>;
}

const GitGraphPaths = (
  <>
    <circle cx="5" cy="6" r="3" />
    <path d="M5 9v6" />
    <circle cx="5" cy="18" r="3" />
    <path d="M12 3v18" />
    <circle cx="19" cy="6" r="3" />
    <path d="M16 15.7A9 9 0 0 0 19 9" />
  </>
);

export function GitGraphIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{GitGraphPaths}</SvgIcon>;
}

const GitMergePaths = (
  <>
    <circle cx="18" cy="18" r="3" />
    <circle cx="6" cy="6" r="3" />
    <path d="M6 21V9a9 9 0 0 0 9 9" />
  </>
);

export function GitMergeIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{GitMergePaths}</SvgIcon>;
}

const GitPullRequestPaths = (
  <>
    <circle cx="18" cy="18" r="3" />
    <circle cx="6" cy="6" r="3" />
    <path d="M13 6h3a2 2 0 0 1 2 2v7" />
    <line x1="6" x2="6" y1="9" y2="21" />
  </>
);

export function GitPullRequestIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{GitPullRequestPaths}</SvgIcon>;
}

const GitPullRequestArrowPaths = (
  <>
    <circle cx="5" cy="6" r="3" />
    <path d="M5 9v12" />
    <circle cx="19" cy="18" r="3" />
    <path d="m15 9-3-3 3-3" />
    <path d="M12 6h5a2 2 0 0 1 2 2v7" />
  </>
);

export function GitPullRequestArrowIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{GitPullRequestArrowPaths}</SvgIcon>;
}

const GitPullRequestClosedPaths = (
  <>
    <path d="m15.5 3.5 5 5" />
    <path d="m15.5 8.5 5-5" />
    <path d="M18 11.62V15" />
    <path d="M6 9v12" />
    <circle cx="18" cy="18" r="3" />
    <circle cx="6" cy="6" r="3" />
  </>
);

export function GitPullRequestClosedIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{GitPullRequestClosedPaths}</SvgIcon>;
}

const GitPullRequestCreatePaths = (
  <>
    <circle cx="6" cy="6" r="3" />
    <path d="M6 9v12" />
    <path d="M13 6h3a2 2 0 0 1 2 2v3" />
    <path d="M18 15v6" />
    <path d="M21 18h-6" />
  </>
);

export function GitPullRequestCreateIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{GitPullRequestCreatePaths}</SvgIcon>;
}

const GitPullRequestCreateArrowPaths = (
  <>
    <circle cx="5" cy="6" r="3" />
    <path d="M5 9v12" />
    <path d="m15 9-3-3 3-3" />
    <path d="M12 6h5a2 2 0 0 1 2 2v3" />
    <path d="M19 15v6" />
    <path d="M22 18h-6" />
  </>
);

export function GitPullRequestCreateArrowIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{GitPullRequestCreateArrowPaths}</SvgIcon>;
}

const GitPullRequestDraftPaths = (
  <>
    <circle cx="18" cy="18" r="3" />
    <circle cx="6" cy="6" r="3" />
    <path d="M18 6V5" />
    <path d="M18 11v-1" />
    <line x1="6" x2="6" y1="9" y2="21" />
  </>
);

export function GitPullRequestDraftIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{GitPullRequestDraftPaths}</SvgIcon>;
}

const GlassesPaths = (
  <>
    <circle cx="6" cy="15" r="4" />
    <circle cx="18" cy="15" r="4" />
    <path d="M14 15a2 2 0 0 0-2-2 2 2 0 0 0-2 2" />
    <path d="M2.5 13 5 7c.7-1.3 1.4-2 3-2" />
    <path d="M21.5 13 19 7c-.7-1.3-1.5-2-3-2" />
  </>
);

export function GlassesIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{GlassesPaths}</SvgIcon>;
}

const GlobeLockPaths = (
  <>
    <path d="M15.686 15A14.5 14.5 0 0 1 12 22a14.5 14.5 0 0 1 0-20 10 10 0 1 0 9.542 13" />
    <path d="M2 12h8.5" />
    <path d="M20 6V4a2 2 0 1 0-4 0v2" />
    <rect width="8" height="5" x="14" y="6" rx="1" />
  </>
);

export function GlobeLockIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{GlobeLockPaths}</SvgIcon>;
}

const GpuPaths = (
  <>
    <path d="M2 17h18a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H2" />
    <path d="M2 21V3" />
    <path d="M7 17v3a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1v-3" />
    <circle cx="16" cy="11" r="2" />
    <circle cx="8" cy="11" r="2" />
  </>
);

export function GpuIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{GpuPaths}</SvgIcon>;
}

const GraduationCapPaths = (
  <>
    <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
    <path d="M22 10v6" />
    <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
  </>
);

export function GraduationCapIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{GraduationCapPaths}</SvgIcon>;
}

const Grid2x2Paths = (
  <>
    <path d="M12 3v18" />
    <path d="M3 12h18" />
    <rect x="3" y="3" width="18" height="18" rx="2" />
  </>
);

export function Grid2x2Icon(props: IconComponentProps) {
  return <SvgIcon {...props}>{Grid2x2Paths}</SvgIcon>;
}

const Grid2x2CheckPaths = (
  <>
    <path d="M12 3v17a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6a1 1 0 0 1-1 1H3" />
    <path d="m16 19 2 2 4-4" />
  </>
);

export function Grid2x2CheckIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{Grid2x2CheckPaths}</SvgIcon>;
}

const Grid2x2PlusPaths = (
  <>
    <path d="M12 3v17a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6a1 1 0 0 1-1 1H3" />
    <path d="M16 19h6" />
    <path d="M19 22v-6" />
  </>
);

export function Grid2x2PlusIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{Grid2x2PlusPaths}</SvgIcon>;
}

const Grid2x2XPaths = (
  <>
    <path d="M12 3v17a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6a1 1 0 0 1-1 1H3" />
    <path d="m16.5 16.5 5 5" />
    <path d="m16.5 21.5 5-5" />
  </>
);

export function Grid2x2XIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{Grid2x2XPaths}</SvgIcon>;
}

const Grid3x2Paths = (
  <>
    <path d="M15 3v18" />
    <path d="M3 12h18" />
    <path d="M9 3v18" />
    <rect x="3" y="3" width="18" height="18" rx="2" />
  </>
);

export function Grid3x2Icon(props: IconComponentProps) {
  return <SvgIcon {...props}>{Grid3x2Paths}</SvgIcon>;
}

const Grid3x3Paths = (
  <>
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <path d="M3 9h18" />
    <path d="M3 15h18" />
    <path d="M9 3v18" />
    <path d="M15 3v18" />
  </>
);

export function Grid3x3Icon(props: IconComponentProps) {
  return <SvgIcon {...props}>{Grid3x3Paths}</SvgIcon>;
}

const GripPaths = (
  <>
    <circle cx="12" cy="5" r="1" />
    <circle cx="19" cy="5" r="1" />
    <circle cx="5" cy="5" r="1" />
    <circle cx="12" cy="12" r="1" />
    <circle cx="19" cy="12" r="1" />
    <circle cx="5" cy="12" r="1" />
    <circle cx="12" cy="19" r="1" />
    <circle cx="19" cy="19" r="1" />
    <circle cx="5" cy="19" r="1" />
  </>
);

export function GripIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{GripPaths}</SvgIcon>;
}

const GripHorizontalPaths = (
  <>
    <circle cx="12" cy="9" r="1" />
    <circle cx="19" cy="9" r="1" />
    <circle cx="5" cy="9" r="1" />
    <circle cx="12" cy="15" r="1" />
    <circle cx="19" cy="15" r="1" />
    <circle cx="5" cy="15" r="1" />
  </>
);

export function GripHorizontalIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{GripHorizontalPaths}</SvgIcon>;
}

const GripVerticalPaths = (
  <>
    <circle cx="9" cy="12" r="1" />
    <circle cx="9" cy="5" r="1" />
    <circle cx="9" cy="19" r="1" />
    <circle cx="15" cy="12" r="1" />
    <circle cx="15" cy="5" r="1" />
    <circle cx="15" cy="19" r="1" />
  </>
);

export function GripVerticalIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{GripVerticalPaths}</SvgIcon>;
}

const GroupPaths = (
  <>
    <path d="M3 7V5c0-1.1.9-2 2-2h2" />
    <path d="M17 3h2c1.1 0 2 .9 2 2v2" />
    <path d="M21 17v2c0 1.1-.9 2-2 2h-2" />
    <path d="M7 21H5c-1.1 0-2-.9-2-2v-2" />
    <rect width="7" height="5" x="7" y="7" rx="1" />
    <rect width="7" height="5" x="10" y="12" rx="1" />
  </>
);

export function GroupIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{GroupPaths}</SvgIcon>;
}

const HammerPaths = (
  <>
    <path d="m15 12-9.373 9.373a1 1 0 0 1-3.001-3L12 9" />
    <path d="m18 15 4-4" />
    <path d="m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172v-.344a2 2 0 0 0-.586-1.414l-1.657-1.657A6 6 0 0 0 12.516 3H9l1.243 1.243A6 6 0 0 1 12 8.485V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5" />
  </>
);

export function HammerIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{HammerPaths}</SvgIcon>;
}

const HandPaths = (
  <>
    <path d="M18 11V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2" />
    <path d="M14 10V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v2" />
    <path d="M10 10.5V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v8" />
    <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
  </>
);

export function HandIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{HandPaths}</SvgIcon>;
}

const HandCoinsPaths = (
  <>
    <path d="M11 15h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 17" />
    <path d="m7 21 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9" />
    <path d="m2 16 6 6" />
    <circle cx="16" cy="9" r="2.9" />
    <circle cx="6" cy="5" r="3" />
  </>
);

export function HandCoinsIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{HandCoinsPaths}</SvgIcon>;
}

const HandGrabPaths = (
  <>
    <path d="M18 11.5V9a2 2 0 0 0-2-2 2 2 0 0 0-2 2v1.4" />
    <path d="M14 10V8a2 2 0 0 0-2-2 2 2 0 0 0-2 2v2" />
    <path d="M10 9.9V9a2 2 0 0 0-2-2 2 2 0 0 0-2 2v5" />
    <path d="M6 14a2 2 0 0 0-2-2 2 2 0 0 0-2 2" />
    <path d="M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-4a8 8 0 0 1-8-8 2 2 0 1 1 4 0" />
  </>
);

export function HandGrabIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{HandGrabPaths}</SvgIcon>;
}

const HandHeartPaths = (
  <>
    <path d="M11 14h2a2 2 0 0 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16" />
    <path d="m14.45 13.39 5.05-4.694C20.196 8 21 6.85 21 5.75a2.75 2.75 0 0 0-4.797-1.837.276.276 0 0 1-.406 0A2.75 2.75 0 0 0 11 5.75c0 1.2.802 2.248 1.5 2.946L16 11.95" />
    <path d="m2 15 6 6" />
    <path d="m7 20 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a1 1 0 0 0-2.75-2.91" />
  </>
);

export function HandHeartIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{HandHeartPaths}</SvgIcon>;
}

const HandbagPaths = (
  <>
    <path d="M2.048 18.566A2 2 0 0 0 4 21h16a2 2 0 0 0 1.952-2.434l-2-9A2 2 0 0 0 18 8H6a2 2 0 0 0-1.952 1.566z" />
    <path d="M8 11V6a4 4 0 0 1 8 0v5" />
  </>
);

export function HandbagIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{HandbagPaths}</SvgIcon>;
}

const HandshakePaths = (
  <>
    <path d="m11 17 2 2a1 1 0 1 0 3-3" />
    <path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" />
    <path d="m21 3 1 11h-2" />
    <path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3" />
    <path d="M3 4h8" />
  </>
);

export function HandshakeIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{HandshakePaths}</SvgIcon>;
}

const HardDriveDownloadPaths = (
  <>
    <path d="M10 18h.01" />
    <path d="M12 2v8" />
    <path d="m15 7-3 3-3-3" />
    <path d="M6 18h.01" />
    <rect x="2" y="14" width="20" height="8" rx="2" />
  </>
);

export function HardDriveDownloadIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{HardDriveDownloadPaths}</SvgIcon>;
}

const HardDriveUploadPaths = (
  <>
    <path d="M10 18h.01" />
    <path d="M12 2v8" />
    <rect x="2" y="14" width="20" height="8" rx="2" />
    <path d="M6 18h.01" />
    <path d="m15 5-3-3-3 3" />
  </>
);

export function HardDriveUploadIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{HardDriveUploadPaths}</SvgIcon>;
}

const HardHatPaths = (
  <>
    <path d="M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5" />
    <path d="M14 6a6 6 0 0 1 6 6v3" />
    <path d="M4 15v-3a6 6 0 0 1 6-6" />
    <rect x="2" y="15" width="20" height="4" rx="1" />
  </>
);

export function HardHatIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{HardHatPaths}</SvgIcon>;
}

const HashPaths = (
  <>
    <line x1="4" x2="20" y1="9" y2="9" />
    <line x1="4" x2="20" y1="15" y2="15" />
    <line x1="10" x2="8" y1="3" y2="21" />
    <line x1="16" x2="14" y1="3" y2="21" />
  </>
);

export function HashIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{HashPaths}</SvgIcon>;
}

const HatGlassesPaths = (
  <>
    <path d="M14 18a2 2 0 0 0-4 0" />
    <path d="m19 11-2.11-6.657a2 2 0 0 0-2.752-1.148l-1.276.61A2 2 0 0 1 12 4H8.5a2 2 0 0 0-1.925 1.456L5 11" />
    <path d="M2 11h20" />
    <circle cx="17" cy="18" r="3" />
    <circle cx="7" cy="18" r="3" />
  </>
);

export function HatGlassesIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{HatGlassesPaths}</SvgIcon>;
}

const HdmiPortPaths = (
  <>
    <path d="M22 9a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h.5a2 2 0 0 1 1.6.8l.3.4A2 2 0 0 0 7 16h10a2 2 0 0 0 1.6-.8l.3-.4a2 2 0 0 1 1.6-.8h.5a1 1 0 0 0 1-1z" />
    <path d="M8 12h8" />
  </>
);

export function HdmiPortIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{HdmiPortPaths}</SvgIcon>;
}

const HeadingPaths = (
  <>
    <path d="M18 20V4" />
    <path d="M6 12h12" />
    <path d="M6 20V4" />
  </>
);

export function HeadingIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{HeadingPaths}</SvgIcon>;
}

const HeadphoneOffPaths = (
  <>
    <path d="M21 14h-1.343" />
    <path d="M9.128 3.47A9 9 0 0 1 21 12v3.343" />
    <path d="m2 2 20 20" />
    <path d="M20.414 20.414A2 2 0 0 1 19 21h-1a2 2 0 0 1-2-2v-3" />
    <path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 2.636-6.364" />
  </>
);

export function HeadphoneOffIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{HeadphoneOffPaths}</SvgIcon>;
}

const HeadphonesPaths = (
  <path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3" />
);

export function HeadphonesIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{HeadphonesPaths}</SvgIcon>;
}

const HeadsetPaths = (
  <>
    <path d="M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2z" />
    <path d="M21 16v2a4 4 0 0 1-4 4h-5" />
  </>
);

export function HeadsetIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{HeadsetPaths}</SvgIcon>;
}

const HeartHandshakePaths = (
  <path d="M19.414 14.414C21 12.828 22 11.5 22 9.5a5.5 5.5 0 0 0-9.591-3.676.6.6 0 0 1-.818.001A5.5 5.5 0 0 0 2 9.5c0 2.3 1.5 4 3 5.5l5.535 5.362a2 2 0 0 0 2.879.052 2.12 2.12 0 0 0-.004-3 2.124 2.124 0 1 0 3-3 2.124 2.124 0 0 0 3.004 0 2 2 0 0 0 0-2.828l-1.881-1.882a2.41 2.41 0 0 0-3.409 0l-1.71 1.71a2 2 0 0 1-2.828 0 2 2 0 0 1 0-2.828l2.823-2.762" />
);

export function HeartHandshakeIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{HeartHandshakePaths}</SvgIcon>;
}

const HeartMinusPaths = (
  <>
    <path d="m14.876 18.99-1.368 1.323a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5a5.2 5.2 0 0 1-.244 1.572" />
    <path d="M15 15h6" />
  </>
);

export function HeartMinusIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{HeartMinusPaths}</SvgIcon>;
}

const HeartOffPaths = (
  <>
    <path d="M10.5 4.893a5.5 5.5 0 0 1 1.091.931.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 1.872-1.002 3.356-2.187 4.655" />
    <path d="m16.967 16.967-3.459 3.346a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5a5.5 5.5 0 0 1 2.747-4.761" />
    <path d="m2 2 20 20" />
  </>
);

export function HeartOffIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{HeartOffPaths}</SvgIcon>;
}

const HeartPlusPaths = (
  <>
    <path d="m14.479 19.374-.971.939a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5a5.2 5.2 0 0 1-.219 1.49" />
    <path d="M15 15h6" />
    <path d="M18 12v6" />
  </>
);

export function HeartPlusIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{HeartPlusPaths}</SvgIcon>;
}

const HelpingHandPaths = (
  <>
    <path d="M11 12h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 14" />
    <path d="m7 18 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9" />
    <path d="m2 13 6 6" />
  </>
);

export function HelpingHandIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{HelpingHandPaths}</SvgIcon>;
}

const HandHelpingPaths = (
  <>
    <path d="M11 12h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 14" />
    <path d="m7 18 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9" />
    <path d="m2 13 6 6" />
  </>
);

export function HandHelpingIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{HandHelpingPaths}</SvgIcon>;
}

const HexagonPaths = (
  <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16" />
);

export function HexagonIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{HexagonPaths}</SvgIcon>;
}

const HighlighterPaths = (
  <>
    <path d="m9 11-6 6v3h9l3-3" />
    <path d="m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4" />
  </>
);

export function HighlighterIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{HighlighterPaths}</SvgIcon>;
}

const HousePaths = (
  <>
    <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
    <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
  </>
);

export function HouseIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{HousePaths}</SvgIcon>;
}

const HousePlugPaths = (
  <>
    <path d="M10 12V8.964" />
    <path d="M14 12V8.964" />
    <path d="M15 12a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-2a1 1 0 0 1 1-1z" />
    <path d="M8.5 21H5a2 2 0 0 1-2-2v-9a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2h-5a2 2 0 0 1-2-2v-2" />
  </>
);

export function HousePlugIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{HousePlugPaths}</SvgIcon>;
}

const HouseWifiPaths = (
  <>
    <path d="M9.5 13.866a4 4 0 0 1 5 .01" />
    <path d="M12 17h.01" />
    <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    <path d="M7 10.754a8 8 0 0 1 10 0" />
  </>
);

export function HouseWifiIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{HouseWifiPaths}</SvgIcon>;
}

const IdCardLanyardPaths = (
  <>
    <path d="M13.5 8h-3" />
    <path d="m15 2-1 2h3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h3" />
    <path d="M16 22a4 4 0 0 0-8 0" />
    <path d="m9 2 3 6" />
    <circle cx="12" cy="15" r="3" />
  </>
);

export function IdCardLanyardIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{IdCardLanyardPaths}</SvgIcon>;
}

const ImageDownPaths = (
  <>
    <path d="M10.3 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10l-3.1-3.1a2 2 0 0 0-2.814.014L6 21" />
    <path d="m14 19 3 3v-5.5" />
    <path d="m17 22 3-3" />
    <circle cx="9" cy="9" r="2" />
  </>
);

export function ImageDownIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ImageDownPaths}</SvgIcon>;
}

const ImageMinusPaths = (
  <>
    <path d="M21 9v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7" />
    <line x1="16" x2="22" y1="5" y2="5" />
    <circle cx="9" cy="9" r="2" />
    <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
  </>
);

export function ImageMinusIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ImageMinusPaths}</SvgIcon>;
}

const ImageOffPaths = (
  <>
    <line x1="2" x2="22" y1="2" y2="22" />
    <path d="M10.41 10.41a2 2 0 1 1-2.83-2.83" />
    <line x1="13.5" x2="6" y1="13.5" y2="21" />
    <line x1="18" x2="21" y1="12" y2="15" />
    <path d="M3.59 3.59A2 2 0 0 0 3 5v14a2 2 0 0 0 2 2h14c.55 0 1.052-.22 1.41-.59" />
    <path d="M21 15V5a2 2 0 0 0-2-2H9" />
  </>
);

export function ImageOffIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ImageOffPaths}</SvgIcon>;
}

const ImagePlayPaths = (
  <>
    <path d="M15 15.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997a1 1 0 0 1-1.517-.86z" />
    <path d="M21 12.17V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6" />
    <path d="m6 21 5-5" />
    <circle cx="9" cy="9" r="2" />
  </>
);

export function ImagePlayIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ImagePlayPaths}</SvgIcon>;
}

const ImagePlusPaths = (
  <>
    <path d="M16 5h6" />
    <path d="M19 2v6" />
    <path d="M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5" />
    <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
    <circle cx="9" cy="9" r="2" />
  </>
);

export function ImagePlusIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ImagePlusPaths}</SvgIcon>;
}

const ImageUpPaths = (
  <>
    <path d="M10.3 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10l-3.1-3.1a2 2 0 0 0-2.814.014L6 21" />
    <path d="m14 19.5 3-3 3 3" />
    <path d="M17 22v-5.5" />
    <circle cx="9" cy="9" r="2" />
  </>
);

export function ImageUpIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ImageUpPaths}</SvgIcon>;
}

const ImageUpscalePaths = (
  <>
    <path d="M16 3h5v5" />
    <path d="M17 21h2a2 2 0 0 0 2-2" />
    <path d="M21 12v3" />
    <path d="m21 3-5 5" />
    <path d="M3 7V5a2 2 0 0 1 2-2" />
    <path d="m5 21 4.144-4.144a1.21 1.21 0 0 1 1.712 0L13 19" />
    <path d="M9 3h3" />
    <rect x="3" y="11" width="10" height="10" rx="1" />
  </>
);

export function ImageUpscaleIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ImageUpscalePaths}</SvgIcon>;
}

const ImagesPaths = (
  <>
    <path d="m22 11-1.296-1.296a2.4 2.4 0 0 0-3.408 0L11 16" />
    <path d="M4 8a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2" />
    <circle cx="13" cy="7" r="1" fill="currentColor" />
    <rect x="8" y="2" width="14" height="14" rx="2" />
  </>
);

export function ImagesIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ImagesPaths}</SvgIcon>;
}

const ImportPaths = (
  <>
    <path d="M12 3v12" />
    <path d="m8 11 4 4 4-4" />
    <path d="M8 5H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-4" />
  </>
);

export function ImportIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ImportPaths}</SvgIcon>;
}

const IndianRupeePaths = (
  <>
    <path d="m14 20-8-8h4c5.333 0 5.333-8 0-8" />
    <path d="M6 4h12" />
    <path d="M6 8h12" />
  </>
);

export function IndianRupeeIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{IndianRupeePaths}</SvgIcon>;
}

const InfinityPaths = <path d="M6 16c5 0 7-8 12-8a4 4 0 0 1 0 8c-5 0-7-8-12-8a4 4 0 1 0 0 8" />;

export function InfinityIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{InfinityPaths}</SvgIcon>;
}

const InspectionPanelPaths = (
  <>
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <path d="M7 7h.01" />
    <path d="M17 7h.01" />
    <path d="M7 17h.01" />
    <path d="M17 17h.01" />
  </>
);

export function InspectionPanelIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{InspectionPanelPaths}</SvgIcon>;
}

const IterationCcwPaths = (
  <>
    <path d="m16 14 4 4-4 4" />
    <path d="M20 10a8 8 0 1 0-8 8h8" />
  </>
);

export function IterationCcwIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{IterationCcwPaths}</SvgIcon>;
}

const IterationCwPaths = (
  <>
    <path d="M4 10a8 8 0 1 1 8 8H4" />
    <path d="m8 22-4-4 4-4" />
  </>
);

export function IterationCwIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{IterationCwPaths}</SvgIcon>;
}

const JapaneseYenPaths = (
  <>
    <path d="M12 12v8" />
    <path d="m6 4 6 8 6-8" />
    <path d="M8 13h8" />
    <path d="M8 17h8" />
  </>
);

export function JapaneseYenIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{JapaneseYenPaths}</SvgIcon>;
}

const KanbanPaths = (
  <>
    <path d="M5 3v14" />
    <path d="M12 3v8" />
    <path d="M19 3v18" />
  </>
);

export function KanbanIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{KanbanPaths}</SvgIcon>;
}

const KeyRoundPaths = (
  <>
    <path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z" />
    <circle cx="16.5" cy="7.5" r=".5" fill="currentColor" />
  </>
);

export function KeyRoundIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{KeyRoundPaths}</SvgIcon>;
}

const KeySquarePaths = (
  <>
    <path d="M12.4 2.7a2.5 2.5 0 0 1 3.4 0l5.5 5.5a2.5 2.5 0 0 1 0 3.4l-3.7 3.7a2.5 2.5 0 0 1-3.4 0L8.7 9.8a2.5 2.5 0 0 1 0-3.4z" />
    <path d="m14 7 3 3" />
    <path d="m9.4 10.6-6.814 6.814A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814" />
  </>
);

export function KeySquareIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{KeySquarePaths}</SvgIcon>;
}

const KeyboardPaths = (
  <>
    <path d="M10 8h.01" />
    <path d="M12 12h.01" />
    <path d="M14 8h.01" />
    <path d="M16 12h.01" />
    <path d="M18 8h.01" />
    <path d="M6 8h.01" />
    <path d="M7 16h10" />
    <path d="M8 12h.01" />
    <rect width="20" height="16" x="2" y="4" rx="2" />
  </>
);

export function KeyboardIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{KeyboardPaths}</SvgIcon>;
}

const KeyboardOffPaths = (
  <>
    <path d="M20 4a2 2 0 0 1 2 2" />
    <path d="M22 6v10.41" />
    <path d="M7 16h9" />
    <path d="M9.69 4H20" />
    <path d="M14 8h.01" />
    <path d="M18 8h.01" />
    <path d="m2 2 20 20" />
    <path d="M20 20H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2" />
    <path d="M6 8h.01" />
    <path d="M8 12h.01" />
  </>
);

export function KeyboardOffIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{KeyboardOffPaths}</SvgIcon>;
}

const LandPlotPaths = (
  <>
    <path d="m12 8 6-3-6-3v10" />
    <path d="m8 11.99-5.5 3.14a1 1 0 0 0 0 1.74l8.5 4.86a2 2 0 0 0 2 0l8.5-4.86a1 1 0 0 0 0-1.74L16 12" />
    <path d="m6.49 12.85 11.02 6.3" />
    <path d="M17.51 12.85 6.5 19.15" />
  </>
);

export function LandPlotIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{LandPlotPaths}</SvgIcon>;
}

const LandmarkPaths = (
  <>
    <path d="M10 18v-7" />
    <path d="M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z" />
    <path d="M14 18v-7" />
    <path d="M18 18v-7" />
    <path d="M3 22h18" />
    <path d="M6 18v-7" />
  </>
);

export function LandmarkIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{LandmarkPaths}</SvgIcon>;
}

const LanguagesPaths = (
  <>
    <path d="m5 8 6 6" />
    <path d="m4 14 6-6 2-3" />
    <path d="M2 5h12" />
    <path d="M7 2h1" />
    <path d="m22 22-5-10-5 10" />
    <path d="M14 18h6" />
  </>
);

export function LanguagesIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{LanguagesPaths}</SvgIcon>;
}

const LaptopMinimalPaths = (
  <>
    <rect width="18" height="12" x="3" y="4" rx="2" ry="2" />
    <line x1="2" x2="22" y1="20" y2="20" />
  </>
);

export function LaptopMinimalIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{LaptopMinimalPaths}</SvgIcon>;
}

const LaptopMinimalCheckPaths = (
  <>
    <path d="M2 20h20" />
    <path d="m9 10 2 2 4-4" />
    <rect x="3" y="4" width="18" height="12" rx="2" />
  </>
);

export function LaptopMinimalCheckIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{LaptopMinimalCheckPaths}</SvgIcon>;
}

const LassoPaths = (
  <>
    <path d="M3.704 14.467a10 8 0 1 1 3.115 2.375" />
    <path d="M7 22a5 5 0 0 1-2-3.994" />
    <circle cx="5" cy="16" r="2" />
  </>
);

export function LassoIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{LassoPaths}</SvgIcon>;
}

const LassoSelectPaths = (
  <>
    <path d="M7 22a5 5 0 0 1-2-4" />
    <path d="M7 16.93c.96.43 1.96.74 2.99.91" />
    <path d="M3.34 14A6.8 6.8 0 0 1 2 10c0-4.42 4.48-8 10-8s10 3.58 10 8a7.2 7.2 0 0 1-.33 2" />
    <path d="M5 18a2 2 0 1 0 0-4 2 2 0 0 0 0 4" />
    <path d="M14.33 22h-.09a.35.35 0 0 1-.24-.32v-10a.34.34 0 0 1 .33-.34c.08 0 .15.03.21.08l7.34 6a.33.33 0 0 1-.21.59h-4.49l-2.57 3.85a.35.35 0 0 1-.28.14" />
  </>
);

export function LassoSelectIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{LassoSelectPaths}</SvgIcon>;
}

const LayoutDashboardPaths = (
  <>
    <rect width="7" height="9" x="3" y="3" rx="1" />
    <rect width="7" height="5" x="14" y="3" rx="1" />
    <rect width="7" height="9" x="14" y="12" rx="1" />
    <rect width="7" height="5" x="3" y="16" rx="1" />
  </>
);

export function LayoutDashboardIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{LayoutDashboardPaths}</SvgIcon>;
}

const LayoutPanelLeftPaths = (
  <>
    <rect width="7" height="18" x="3" y="3" rx="1" />
    <rect width="7" height="7" x="14" y="3" rx="1" />
    <rect width="7" height="7" x="14" y="14" rx="1" />
  </>
);

export function LayoutPanelLeftIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{LayoutPanelLeftPaths}</SvgIcon>;
}

const LayoutPanelTopPaths = (
  <>
    <rect width="18" height="7" x="3" y="3" rx="1" />
    <rect width="7" height="7" x="3" y="14" rx="1" />
    <rect width="7" height="7" x="14" y="14" rx="1" />
  </>
);

export function LayoutPanelTopIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{LayoutPanelTopPaths}</SvgIcon>;
}

const LayoutTemplatePaths = (
  <>
    <rect width="18" height="7" x="3" y="3" rx="1" />
    <rect width="9" height="7" x="3" y="14" rx="1" />
    <rect width="5" height="7" x="16" y="14" rx="1" />
  </>
);

export function LayoutTemplateIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{LayoutTemplatePaths}</SvgIcon>;
}

const LecternPaths = (
  <>
    <path d="M15 13h4a2 2 0 0 0 1.901-1.38l1.057-4.333A1 1 0 0 0 21 6H3a1 1 0 0 0-.958 1.287L3.1 11.621A2 2 0 0 0 5.001 13h4" />
    <path d="M15 22V11a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v11" />
    <path d="M18 22H6" />
    <path d="M18 6V3a1 1 0 0 0-1-1h-3" />
  </>
);

export function LecternIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{LecternPaths}</SvgIcon>;
}

const LibraryPaths = (
  <>
    <path d="m16 6 4 14" />
    <path d="M12 6v14" />
    <path d="M8 8v12" />
    <path d="M4 4v16" />
  </>
);

export function LibraryIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{LibraryPaths}</SvgIcon>;
}

const LibraryBigPaths = (
  <>
    <rect width="8" height="18" x="3" y="3" rx="1" />
    <path d="M7 3v18" />
    <path d="M20.4 18.9c.2.5-.1 1.1-.6 1.3l-1.9.7c-.5.2-1.1-.1-1.3-.6L11.1 5.1c-.2-.5.1-1.1.6-1.3l1.9-.7c.5-.2 1.1.1 1.3.6Z" />
  </>
);

export function LibraryBigIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{LibraryBigPaths}</SvgIcon>;
}

const LifeBuoyPaths = (
  <>
    <circle cx="12" cy="12" r="10" />
    <path d="m4.93 4.93 4.24 4.24" />
    <path d="m14.83 9.17 4.24-4.24" />
    <path d="m14.83 14.83 4.24 4.24" />
    <path d="m9.17 14.83-4.24 4.24" />
    <circle cx="12" cy="12" r="4" />
  </>
);

export function LifeBuoyIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{LifeBuoyPaths}</SvgIcon>;
}

const LigaturePaths = (
  <>
    <path d="M14 12h2v8" />
    <path d="M14 20h4" />
    <path d="M6 12h4" />
    <path d="M6 20h4" />
    <path d="M8 20V8a4 4 0 0 1 7.464-2" />
  </>
);

export function LigatureIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{LigaturePaths}</SvgIcon>;
}

const LightbulbPaths = (
  <>
    <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
    <path d="M9 18h6" />
    <path d="M10 22h4" />
  </>
);

export function LightbulbIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{LightbulbPaths}</SvgIcon>;
}

const LightbulbOffPaths = (
  <>
    <path d="M16.8 11.2c.8-.9 1.2-2 1.2-3.2a6 6 0 0 0-9.3-5" />
    <path d="m2 2 20 20" />
    <path d="M6.3 6.3a4.67 4.67 0 0 0 1.2 5.2c.7.7 1.3 1.5 1.5 2.5" />
    <path d="M9 18h6" />
    <path d="M10 22h4" />
  </>
);

export function LightbulbOffIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{LightbulbOffPaths}</SvgIcon>;
}

const LineSquigglePaths = (
  <path d="M7 3.5c5-2 7 2.5 3 4C1.5 10 2 15 5 16c5 2 9-10 14-7s.5 13.5-4 12c-5-2.5.5-11 6-2" />
);

export function LineSquiggleIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{LineSquigglePaths}</SvgIcon>;
}

const Link2OffPaths = (
  <>
    <path d="M9 17H7A5 5 0 0 1 7 7" />
    <path d="M15 7h2a5 5 0 0 1 4 8" />
    <line x1="8" x2="12" y1="12" y2="12" />
    <line x1="2" x2="22" y1="2" y2="22" />
  </>
);

export function Link2OffIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{Link2OffPaths}</SvgIcon>;
}

const ListPaths = (
  <>
    <path d="M3 5h.01" />
    <path d="M3 12h.01" />
    <path d="M3 19h.01" />
    <path d="M8 5h13" />
    <path d="M8 12h13" />
    <path d="M8 19h13" />
  </>
);

export function ListIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ListPaths}</SvgIcon>;
}

const ListCheckPaths = (
  <>
    <path d="M16 5H3" />
    <path d="M16 12H3" />
    <path d="M11 19H3" />
    <path d="m15 18 2 2 4-4" />
  </>
);

export function ListCheckIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ListCheckPaths}</SvgIcon>;
}

const ListChecksPaths = (
  <>
    <path d="M13 5h8" />
    <path d="M13 12h8" />
    <path d="M13 19h8" />
    <path d="m3 17 2 2 4-4" />
    <path d="m3 7 2 2 4-4" />
  </>
);

export function ListChecksIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ListChecksPaths}</SvgIcon>;
}

const ListChevronsDownUpPaths = (
  <>
    <path d="M3 5h8" />
    <path d="M3 12h8" />
    <path d="M3 19h8" />
    <path d="m15 5 3 3 3-3" />
    <path d="m15 19 3-3 3 3" />
  </>
);

export function ListChevronsDownUpIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ListChevronsDownUpPaths}</SvgIcon>;
}

const ListChevronsUpDownPaths = (
  <>
    <path d="M3 5h8" />
    <path d="M3 12h8" />
    <path d="M3 19h8" />
    <path d="m15 8 3-3 3 3" />
    <path d="m15 16 3 3 3-3" />
  </>
);

export function ListChevronsUpDownIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ListChevronsUpDownPaths}</SvgIcon>;
}

const ListCollapsePaths = (
  <>
    <path d="M10 5h11" />
    <path d="M10 12h11" />
    <path d="M10 19h11" />
    <path d="m3 10 3-3-3-3" />
    <path d="m3 20 3-3-3-3" />
  </>
);

export function ListCollapseIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ListCollapsePaths}</SvgIcon>;
}

const ListEndPaths = (
  <>
    <path d="M16 5H3" />
    <path d="M16 12H3" />
    <path d="M9 19H3" />
    <path d="m16 16-3 3 3 3" />
    <path d="M21 5v12a2 2 0 0 1-2 2h-6" />
  </>
);

export function ListEndIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ListEndPaths}</SvgIcon>;
}

const ListFilterPaths = (
  <>
    <path d="M2 5h20" />
    <path d="M6 12h12" />
    <path d="M9 19h6" />
  </>
);

export function ListFilterIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ListFilterPaths}</SvgIcon>;
}

const ListFilterPlusPaths = (
  <>
    <path d="M12 5H2" />
    <path d="M6 12h12" />
    <path d="M9 19h6" />
    <path d="M16 5h6" />
    <path d="M19 8V2" />
  </>
);

export function ListFilterPlusIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ListFilterPlusPaths}</SvgIcon>;
}

const ListIndentDecreasePaths = (
  <>
    <path d="M21 5H11" />
    <path d="M21 12H11" />
    <path d="M21 19H11" />
    <path d="m7 8-4 4 4 4" />
  </>
);

export function ListIndentDecreaseIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ListIndentDecreasePaths}</SvgIcon>;
}

const ListIndentIncreasePaths = (
  <>
    <path d="M21 5H11" />
    <path d="M21 12H11" />
    <path d="M21 19H11" />
    <path d="m3 8 4 4-4 4" />
  </>
);

export function ListIndentIncreaseIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ListIndentIncreasePaths}</SvgIcon>;
}

const ListMinusPaths = (
  <>
    <path d="M16 5H3" />
    <path d="M11 12H3" />
    <path d="M16 19H3" />
    <path d="M21 12h-6" />
  </>
);

export function ListMinusIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ListMinusPaths}</SvgIcon>;
}

const ListOrderedPaths = (
  <>
    <path d="M11 5h10" />
    <path d="M11 12h10" />
    <path d="M11 19h10" />
    <path d="M4 4h1v5" />
    <path d="M4 9h2" />
    <path d="M6.5 20H3.4c0-1 2.6-1.925 2.6-3.5a1.5 1.5 0 0 0-2.6-1.02" />
  </>
);

export function ListOrderedIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ListOrderedPaths}</SvgIcon>;
}

const ListPlusPaths = (
  <>
    <path d="M16 5H3" />
    <path d="M11 12H3" />
    <path d="M16 19H3" />
    <path d="M18 9v6" />
    <path d="M21 12h-6" />
  </>
);

export function ListPlusIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ListPlusPaths}</SvgIcon>;
}

const ListRestartPaths = (
  <>
    <path d="M21 5H3" />
    <path d="M7 12H3" />
    <path d="M7 19H3" />
    <path d="M12 18a5 5 0 0 0 9-3 4.5 4.5 0 0 0-4.5-4.5c-1.33 0-2.54.54-3.41 1.41L11 14" />
    <path d="M11 10v4h4" />
  </>
);

export function ListRestartIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ListRestartPaths}</SvgIcon>;
}

const ListStartPaths = (
  <>
    <path d="M3 5h6" />
    <path d="M3 12h13" />
    <path d="M3 19h13" />
    <path d="m16 8-3-3 3-3" />
    <path d="M21 19V7a2 2 0 0 0-2-2h-6" />
  </>
);

export function ListStartIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ListStartPaths}</SvgIcon>;
}

const ListTodoPaths = (
  <>
    <path d="M13 5h8" />
    <path d="M13 12h8" />
    <path d="M13 19h8" />
    <path d="m3 17 2 2 4-4" />
    <rect x="3" y="4" width="6" height="6" rx="1" />
  </>
);

export function ListTodoIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ListTodoPaths}</SvgIcon>;
}

const ListTreePaths = (
  <>
    <path d="M8 5h13" />
    <path d="M13 12h8" />
    <path d="M13 19h8" />
    <path d="M3 10a2 2 0 0 0 2 2h3" />
    <path d="M3 5v12a2 2 0 0 0 2 2h3" />
  </>
);

export function ListTreeIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ListTreePaths}</SvgIcon>;
}

const ListVideoPaths = (
  <>
    <path d="M21 5H3" />
    <path d="M10 12H3" />
    <path d="M10 19H3" />
    <path d="M15 12.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997a1 1 0 0 1-1.517-.86z" />
  </>
);

export function ListVideoIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ListVideoPaths}</SvgIcon>;
}

const ListXPaths = (
  <>
    <path d="M16 5H3" />
    <path d="M11 12H3" />
    <path d="M16 19H3" />
    <path d="m15.5 9.5 5 5" />
    <path d="m20.5 9.5-5 5" />
  </>
);

export function ListXIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ListXPaths}</SvgIcon>;
}

const LoaderPaths = (
  <>
    <path d="M12 2v4" />
    <path d="m16.2 7.8 2.9-2.9" />
    <path d="M18 12h4" />
    <path d="m16.2 16.2 2.9 2.9" />
    <path d="M12 18v4" />
    <path d="m4.9 19.1 2.9-2.9" />
    <path d="M2 12h4" />
    <path d="m4.9 4.9 2.9 2.9" />
  </>
);

export function LoaderIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{LoaderPaths}</SvgIcon>;
}

const LoaderCirclePaths = <path d="M21 12a9 9 0 1 1-6.219-8.56" />;

export function LoaderCircleIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{LoaderCirclePaths}</SvgIcon>;
}

const LoaderPinwheelPaths = (
  <>
    <path d="M17 3.34A5 5 0 1 1 12 12a5 5 0 1 0-5 8.66" />
    <path d="M22 12a5 5 0 0 1-10 0 5 5 0 0 0-10 0" />
    <path d="M7 3.34A5 5 0 1 1 12 12a5 5 0 1 0 5 8.66" />
    <circle cx="12" cy="12" r="10" />
  </>
);

export function LoaderPinwheelIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{LoaderPinwheelPaths}</SvgIcon>;
}

const LocatePaths = (
  <>
    <line x1="2" x2="5" y1="12" y2="12" />
    <line x1="19" x2="22" y1="12" y2="12" />
    <line x1="12" x2="12" y1="2" y2="5" />
    <line x1="12" x2="12" y1="19" y2="22" />
    <circle cx="12" cy="12" r="7" />
  </>
);

export function LocateIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{LocatePaths}</SvgIcon>;
}

const LocateFixedPaths = (
  <>
    <line x1="2" x2="5" y1="12" y2="12" />
    <line x1="19" x2="22" y1="12" y2="12" />
    <line x1="12" x2="12" y1="2" y2="5" />
    <line x1="12" x2="12" y1="19" y2="22" />
    <circle cx="12" cy="12" r="7" />
    <circle cx="12" cy="12" r="3" />
  </>
);

export function LocateFixedIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{LocateFixedPaths}</SvgIcon>;
}

const LocateOffPaths = (
  <>
    <path d="M12 19v3" />
    <path d="M12 2v3" />
    <path d="M18.89 13.24a7 7 0 0 0-8.13-8.13" />
    <path d="M19 12h3" />
    <path d="M2 12h3" />
    <path d="m2 2 20 20" />
    <path d="M7.05 7.05a7 7 0 0 0 9.9 9.9" />
  </>
);

export function LocateOffIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{LocateOffPaths}</SvgIcon>;
}

const LockKeyholePaths = (
  <>
    <circle cx="12" cy="16" r="1" />
    <rect x="3" y="10" width="18" height="12" rx="2" />
    <path d="M7 10V7a5 5 0 0 1 10 0v3" />
  </>
);

export function LockKeyholeIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{LockKeyholePaths}</SvgIcon>;
}

const LockKeyholeOpenPaths = (
  <>
    <circle cx="12" cy="16" r="1" />
    <rect width="18" height="12" x="3" y="10" rx="2" />
    <path d="M7 10V7a5 5 0 0 1 9.33-2.5" />
  </>
);

export function LockKeyholeOpenIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{LockKeyholeOpenPaths}</SvgIcon>;
}

const LogsPaths = (
  <>
    <path d="M3 5h1" />
    <path d="M3 12h1" />
    <path d="M3 19h1" />
    <path d="M8 5h1" />
    <path d="M8 12h1" />
    <path d="M8 19h1" />
    <path d="M13 5h8" />
    <path d="M13 12h8" />
    <path d="M13 19h8" />
  </>
);

export function LogsIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{LogsPaths}</SvgIcon>;
}

const MSquarePaths = (
  <>
    <path d="M8 16.001v-7.5a.5.5 0 0 1 .9-.3l2.7 3.599a.5.5 0 0 0 .8 0l2.7-3.6a.5.5 0 0 1 .9.3v7.501" />
    <rect width="18" height="18" x="3" y="3" rx="2" />
  </>
);

export function MSquareIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MSquarePaths}</SvgIcon>;
}

const SquareMPaths = (
  <>
    <path d="M8 16.001v-7.5a.5.5 0 0 1 .9-.3l2.7 3.599a.5.5 0 0 0 .8 0l2.7-3.6a.5.5 0 0 1 .9.3v7.501" />
    <rect width="18" height="18" x="3" y="3" rx="2" />
  </>
);

export function SquareMIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquareMPaths}</SvgIcon>;
}

const MagnetPaths = (
  <>
    <path d="m12 15 4 4" />
    <path d="M2.352 10.648a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l6.029-6.029a1 1 0 1 1 3 3l-6.029 6.029a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l6.365-6.367A1 1 0 0 0 8.716 4.282z" />
    <path d="m5 8 4 4" />
  </>
);

export function MagnetIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MagnetPaths}</SvgIcon>;
}

const MailCheckPaths = (
  <>
    <path d="M22 13V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h8" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    <path d="m16 19 2 2 4-4" />
  </>
);

export function MailCheckIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MailCheckPaths}</SvgIcon>;
}

const MailMinusPaths = (
  <>
    <path d="M22 15V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h8" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    <path d="M16 19h6" />
  </>
);

export function MailMinusIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MailMinusPaths}</SvgIcon>;
}

const MailOpenPaths = (
  <>
    <path d="M21.2 8.4c.5.38.8.97.8 1.6v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V10a2 2 0 0 1 .8-1.6l8-6a2 2 0 0 1 2.4 0z" />
    <path d="m22 10-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 10" />
  </>
);

export function MailOpenIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MailOpenPaths}</SvgIcon>;
}

const MailPlusPaths = (
  <>
    <path d="M22 13V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h8" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    <path d="M19 16v6" />
    <path d="M16 19h6" />
  </>
);

export function MailPlusIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MailPlusPaths}</SvgIcon>;
}

const MailQuestionMarkPaths = (
  <>
    <path d="M22 10.35V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12.3" />
    <path d="m22 7-8.97 5.7a2 2 0 0 1-2.06 0L2 7" />
    <path d="M20 18.5c.5-1 2-1 2-2.5a2 2 0 0 0-2-2 2.5 2.5 0 0 0-2 1" />
    <path d="M20 22h.01" />
  </>
);

export function MailQuestionMarkIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MailQuestionMarkPaths}</SvgIcon>;
}

const MailSearchPaths = (
  <>
    <path d="M22 12.5V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h7.5" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    <path d="M18 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6" />
    <circle cx="18" cy="18" r="3" />
    <path d="m22 22-1.5-1.5" />
  </>
);

export function MailSearchIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MailSearchPaths}</SvgIcon>;
}

const MailWarningPaths = (
  <>
    <path d="M22 10.5V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h12.5" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    <path d="M20 14v4" />
    <path d="M20 22v.01" />
  </>
);

export function MailWarningIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MailWarningPaths}</SvgIcon>;
}

const MailXPaths = (
  <>
    <path d="M22 12.532V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8.792" />
    <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
    <path d="m16.5 16.5 5 5" />
    <path d="m21.5 16.5-5 5" />
  </>
);

export function MailXIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MailXPaths}</SvgIcon>;
}

const MailboxPaths = (
  <>
    <path d="M22 17a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9.5C2 7 4 5 6.5 5H18c2.2 0 4 1.8 4 4z" />
    <polyline points="15,9 18,9 18,11" />
    <path d="M6.5 5C9 5 11 7 11 9.5V17a2 2 0 0 1-2 2" />
    <line x1="6" x2="7" y1="10" y2="10" />
  </>
);

export function MailboxIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MailboxPaths}</SvgIcon>;
}

const MailsPaths = (
  <>
    <path d="M17 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 1-1.732" />
    <path d="m22 5.5-6.419 4.179a2 2 0 0 1-2.162 0L7 5.5" />
    <rect x="7" y="3" width="15" height="12" rx="2" />
  </>
);

export function MailsIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MailsPaths}</SvgIcon>;
}

const MapMinusPaths = (
  <>
    <path d="m11 19-1.106-.552a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0l4.212 2.106a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619V14" />
    <path d="M15 5.764V14" />
    <path d="M21 18h-6" />
    <path d="M9 3.236v15" />
  </>
);

export function MapMinusIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MapMinusPaths}</SvgIcon>;
}

const MapPinCheckPaths = (
  <>
    <path d="M19.43 12.935c.357-.967.57-1.955.57-2.935a8 8 0 0 0-16 0c0 4.993 5.539 10.193 7.399 11.799a1 1 0 0 0 1.202 0 32 32 0 0 0 .813-.728" />
    <circle cx="12" cy="10" r="3" />
    <path d="m16 18 2 2 4-4" />
  </>
);

export function MapPinCheckIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MapPinCheckPaths}</SvgIcon>;
}

const MapPinCheckInsidePaths = (
  <>
    <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
    <path d="m9 10 2 2 4-4" />
  </>
);

export function MapPinCheckInsideIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MapPinCheckInsidePaths}</SvgIcon>;
}

const MapPinHousePaths = (
  <>
    <path d="M15 22a1 1 0 0 1-1-1v-4a1 1 0 0 1 .445-.832l3-2a1 1 0 0 1 1.11 0l3 2A1 1 0 0 1 22 17v4a1 1 0 0 1-1 1z" />
    <path d="M18 10a8 8 0 0 0-16 0c0 4.993 5.539 10.193 7.399 11.799a1 1 0 0 0 .601.2" />
    <path d="M18 22v-3" />
    <circle cx="10" cy="10" r="3" />
  </>
);

export function MapPinHouseIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MapPinHousePaths}</SvgIcon>;
}

const MapPinMinusPaths = (
  <>
    <path d="M18.977 14C19.6 12.701 20 11.343 20 10a8 8 0 0 0-16 0c0 4.993 5.539 10.193 7.399 11.799a1 1 0 0 0 1.202 0 32 32 0 0 0 .824-.738" />
    <circle cx="12" cy="10" r="3" />
    <path d="M16 18h6" />
  </>
);

export function MapPinMinusIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MapPinMinusPaths}</SvgIcon>;
}

const MapPinMinusInsidePaths = (
  <>
    <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
    <path d="M9 10h6" />
  </>
);

export function MapPinMinusInsideIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MapPinMinusInsidePaths}</SvgIcon>;
}

const MapPinOffPaths = (
  <>
    <path d="M12.75 7.09a3 3 0 0 1 2.16 2.16" />
    <path d="M17.072 17.072c-1.634 2.17-3.527 3.912-4.471 4.727a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 1.432-4.568" />
    <path d="m2 2 20 20" />
    <path d="M8.475 2.818A8 8 0 0 1 20 10c0 1.183-.31 2.377-.81 3.533" />
    <path d="M9.13 9.13a3 3 0 0 0 3.74 3.74" />
  </>
);

export function MapPinOffIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MapPinOffPaths}</SvgIcon>;
}

const MapPinPenPaths = (
  <>
    <path d="M17.97 9.304A8 8 0 0 0 2 10c0 4.69 4.887 9.562 7.022 11.468" />
    <path d="M21.378 16.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" />
    <circle cx="10" cy="10" r="3" />
  </>
);

export function MapPinPenIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MapPinPenPaths}</SvgIcon>;
}

const MapPinPlusPaths = (
  <>
    <path d="M19.914 11.105A7 7 0 0 0 20 10a8 8 0 0 0-16 0c0 4.993 5.539 10.193 7.399 11.799a1 1 0 0 0 1.202 0 32 32 0 0 0 .824-.738" />
    <circle cx="12" cy="10" r="3" />
    <path d="M16 18h6" />
    <path d="M19 15v6" />
  </>
);

export function MapPinPlusIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MapPinPlusPaths}</SvgIcon>;
}

const MapPinPlusInsidePaths = (
  <>
    <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
    <path d="M12 7v6" />
    <path d="M9 10h6" />
  </>
);

export function MapPinPlusInsideIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MapPinPlusInsidePaths}</SvgIcon>;
}

const MapPinXPaths = (
  <>
    <path d="M19.752 11.901A7.8 7.8 0 0 0 20 10a8 8 0 0 0-16 0c0 4.993 5.539 10.193 7.399 11.799a1 1 0 0 0 1.202 0l.09-.077" />
    <circle cx="12" cy="10" r="3" />
    <path d="m21.5 15.5-5 5" />
    <path d="m21.5 20.5-5-5" />
  </>
);

export function MapPinXIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MapPinXPaths}</SvgIcon>;
}

const MapPinXInsidePaths = (
  <>
    <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
    <path d="m14.5 7.5-5 5" />
    <path d="m9.5 7.5 5 5" />
  </>
);

export function MapPinXInsideIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MapPinXInsidePaths}</SvgIcon>;
}

const MapPinnedPaths = (
  <>
    <path d="M18 8c0 3.613-3.869 7.429-5.393 8.795a1 1 0 0 1-1.214 0C9.87 15.429 6 11.613 6 8a6 6 0 0 1 12 0" />
    <path d="M4.474 15h-.197a1 1 0 0 0-.969.753l-1.097 4.35a1.5 1.5 0 0 0 1.444 1.898L20.344 22a1.5 1.5 0 0 0 1.446-1.897l-1.098-4.35a1 1 0 0 0-.969-.753h-.197" />
    <circle cx="12" cy="8" r="2" />
  </>
);

export function MapPinnedIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MapPinnedPaths}</SvgIcon>;
}

const MapPlusPaths = (
  <>
    <path d="m11 19-1.106-.552a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0l4.212 2.106a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619V12" />
    <path d="M15 5.764V12" />
    <path d="M18 15v6" />
    <path d="M21 18h-6" />
    <path d="M9 3.236v15" />
  </>
);

export function MapPlusIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MapPlusPaths}</SvgIcon>;
}

const MegaphoneOffPaths = (
  <>
    <path d="M11.636 6A13 13 0 0 0 19.4 3.2 1 1 0 0 1 21 4v11.344" />
    <path d="M14.378 14.357A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h1" />
    <path d="m2 2 20 20" />
    <path d="M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14" />
    <path d="M8 8v6" />
  </>
);

export function MegaphoneOffIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MegaphoneOffPaths}</SvgIcon>;
}

const MemoryStickPaths = (
  <>
    <path d="M12 12v-2" />
    <path d="M12 18v-2" />
    <path d="M16 12v-2" />
    <path d="M16 18v-2" />
    <path d="M2 11h1.5" />
    <path d="M20 18v-2" />
    <path d="M20.5 11H22" />
    <path d="M4 18v-2" />
    <path d="M8 12v-2" />
    <path d="M8 18v-2" />
    <rect x="2" y="6" width="20" height="10" rx="2" />
  </>
);

export function MemoryStickIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MemoryStickPaths}</SvgIcon>;
}

const MergePaths = (
  <>
    <path d="m8 6 4-4 4 4" />
    <path d="M12 2v10.3a4 4 0 0 1-1.172 2.872L4 22" />
    <path d="m20 22-5-5" />
  </>
);

export function MergeIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MergePaths}</SvgIcon>;
}

const MessageCircleCodePaths = (
  <>
    <path d="m10 9-3 3 3 3" />
    <path d="m14 15 3-3-3-3" />
    <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />
  </>
);

export function MessageCircleCodeIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MessageCircleCodePaths}</SvgIcon>;
}

const MessageCircleDashedPaths = (
  <>
    <path d="M10.1 2.182a10 10 0 0 1 3.8 0" />
    <path d="M13.9 21.818a10 10 0 0 1-3.8 0" />
    <path d="M17.609 3.72a10 10 0 0 1 2.69 2.7" />
    <path d="M2.182 13.9a10 10 0 0 1 0-3.8" />
    <path d="M20.28 17.61a10 10 0 0 1-2.7 2.69" />
    <path d="M21.818 10.1a10 10 0 0 1 0 3.8" />
    <path d="M3.721 6.391a10 10 0 0 1 2.7-2.69" />
    <path d="m6.163 21.117-2.906.85a1 1 0 0 1-1.236-1.169l.965-2.98" />
  </>
);

export function MessageCircleDashedIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MessageCircleDashedPaths}</SvgIcon>;
}

const MessageCircleHeartPaths = (
  <>
    <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />
    <path d="M7.828 13.07A3 3 0 0 1 12 8.764a3 3 0 0 1 5.004 2.224 3 3 0 0 1-.832 2.083l-3.447 3.62a1 1 0 0 1-1.45-.001z" />
  </>
);

export function MessageCircleHeartIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MessageCircleHeartPaths}</SvgIcon>;
}

const MessageCircleMorePaths = (
  <>
    <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />
    <path d="M8 12h.01" />
    <path d="M12 12h.01" />
    <path d="M16 12h.01" />
  </>
);

export function MessageCircleMoreIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MessageCircleMorePaths}</SvgIcon>;
}

const MessageCircleOffPaths = (
  <>
    <path d="m2 2 20 20" />
    <path d="M4.93 4.929a10 10 0 0 0-1.938 11.412 2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 0 0 11.302-1.989" />
    <path d="M8.35 2.69A10 10 0 0 1 21.3 15.65" />
  </>
);

export function MessageCircleOffIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MessageCircleOffPaths}</SvgIcon>;
}

const MessageCirclePlusPaths = (
  <>
    <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />
    <path d="M8 12h8" />
    <path d="M12 8v8" />
  </>
);

export function MessageCirclePlusIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MessageCirclePlusPaths}</SvgIcon>;
}

const MessageCircleQuestionMarkPaths = (
  <>
    <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />
    <path d="M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5" />
    <path d="M12 17h.01" />
  </>
);

export function MessageCircleQuestionMarkIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MessageCircleQuestionMarkPaths}</SvgIcon>;
}

const MessageCircleReplyPaths = (
  <>
    <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />
    <path d="M8 12h6a2 2 0 0 1 2 2v1" />
    <path d="m11 15-3-3 3-3" />
  </>
);

export function MessageCircleReplyIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MessageCircleReplyPaths}</SvgIcon>;
}

const MessageCircleWarningPaths = (
  <>
    <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />
    <path d="M12 8v4" />
    <path d="M12 16h.01" />
  </>
);

export function MessageCircleWarningIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MessageCircleWarningPaths}</SvgIcon>;
}

const MessageCircleXPaths = (
  <>
    <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />
    <path d="m15 9-6 6" />
    <path d="m9 9 6 6" />
  </>
);

export function MessageCircleXIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MessageCircleXPaths}</SvgIcon>;
}

const MessageSquareCodePaths = (
  <>
    <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
    <path d="m10 8-3 3 3 3" />
    <path d="m14 14 3-3-3-3" />
  </>
);

export function MessageSquareCodeIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MessageSquareCodePaths}</SvgIcon>;
}

const MessageSquareDashedPaths = (
  <>
    <path d="M14 3h2" />
    <path d="M16 19h-2" />
    <path d="M2 12v-2" />
    <path d="M2 16v5.286a.71.71 0 0 0 1.212.502l1.149-1.149" />
    <path d="M20 19a2 2 0 0 0 2-2v-1" />
    <path d="M22 10v2" />
    <path d="M22 6V5a2 2 0 0 0-2-2" />
    <path d="M4 3a2 2 0 0 0-2 2v1" />
    <path d="M8 19h2" />
    <path d="M8 3h2" />
  </>
);

export function MessageSquareDashedIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MessageSquareDashedPaths}</SvgIcon>;
}

const MessageSquareDiffPaths = (
  <>
    <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
    <path d="M10 15h4" />
    <path d="M10 9h4" />
    <path d="M12 7v4" />
  </>
);

export function MessageSquareDiffIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MessageSquareDiffPaths}</SvgIcon>;
}

const MessageSquareDotPaths = (
  <>
    <path d="M12.7 3H4a2 2 0 0 0-2 2v16.286a.71.71 0 0 0 1.212.502l2.202-2.202A2 2 0 0 1 6.828 19H20a2 2 0 0 0 2-2v-4.7" />
    <circle cx="19" cy="6" r="3" />
  </>
);

export function MessageSquareDotIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MessageSquareDotPaths}</SvgIcon>;
}

const MessageSquareHeartPaths = (
  <>
    <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
    <path d="M7.5 9.5c0 .687.265 1.383.697 1.844l3.009 3.264a1.14 1.14 0 0 0 .407.314 1 1 0 0 0 .783-.004 1.14 1.14 0 0 0 .398-.31l3.008-3.264A2.77 2.77 0 0 0 16.5 9.5 2.5 2.5 0 0 0 12 8a2.5 2.5 0 0 0-4.5 1.5" />
  </>
);

export function MessageSquareHeartIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MessageSquareHeartPaths}</SvgIcon>;
}

const MessageSquareLockPaths = (
  <>
    <path d="M22 8.5V5a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v16.286a.71.71 0 0 0 1.212.502l2.202-2.202A2 2 0 0 1 6.828 19H10" />
    <path d="M20 15v-2a2 2 0 0 0-4 0v2" />
    <rect x="14" y="15" width="8" height="5" rx="1" />
  </>
);

export function MessageSquareLockIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MessageSquareLockPaths}</SvgIcon>;
}

const MessageSquareMorePaths = (
  <>
    <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
    <path d="M12 11h.01" />
    <path d="M16 11h.01" />
    <path d="M8 11h.01" />
  </>
);

export function MessageSquareMoreIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MessageSquareMorePaths}</SvgIcon>;
}

const MessageSquareOffPaths = (
  <>
    <path d="M19 19H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.7.7 0 0 1 2 21.286V5a2 2 0 0 1 1.184-1.826" />
    <path d="m2 2 20 20" />
    <path d="M8.656 3H20a2 2 0 0 1 2 2v11.344" />
  </>
);

export function MessageSquareOffIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MessageSquareOffPaths}</SvgIcon>;
}

const MessageSquarePlusPaths = (
  <>
    <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
    <path d="M12 8v6" />
    <path d="M9 11h6" />
  </>
);

export function MessageSquarePlusIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MessageSquarePlusPaths}</SvgIcon>;
}

const MessageSquareQuotePaths = (
  <>
    <path d="M14 14a2 2 0 0 0 2-2V8h-2" />
    <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
    <path d="M8 14a2 2 0 0 0 2-2V8H8" />
  </>
);

export function MessageSquareQuoteIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MessageSquareQuotePaths}</SvgIcon>;
}

const MessageSquareReplyPaths = (
  <>
    <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.7.7 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
    <path d="M16 14v-1a2 2 0 0 0-2-2H8" />
    <path d="m11 8-3 3 3 3" />
  </>
);

export function MessageSquareReplyIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MessageSquareReplyPaths}</SvgIcon>;
}

const MessageSquareSharePaths = (
  <>
    <path d="M12 3H4a2 2 0 0 0-2 2v16.286a.71.71 0 0 0 1.212.502l2.202-2.202A2 2 0 0 1 6.828 19H20a2 2 0 0 0 2-2v-4" />
    <path d="M16 3h6v6" />
    <path d="m16 9 6-6" />
  </>
);

export function MessageSquareShareIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MessageSquareSharePaths}</SvgIcon>;
}

const MessageSquareTextPaths = (
  <>
    <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
    <path d="M7 11h10" />
    <path d="M7 15h6" />
    <path d="M7 7h8" />
  </>
);

export function MessageSquareTextIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MessageSquareTextPaths}</SvgIcon>;
}

const MessageSquareWarningPaths = (
  <>
    <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
    <path d="M12 15h.01" />
    <path d="M12 7v4" />
  </>
);

export function MessageSquareWarningIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MessageSquareWarningPaths}</SvgIcon>;
}

const MessageSquareXPaths = (
  <>
    <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
    <path d="m14.5 8.5-5 5" />
    <path d="m9.5 8.5 5 5" />
  </>
);

export function MessageSquareXIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MessageSquareXPaths}</SvgIcon>;
}

const MessagesSquarePaths = (
  <>
    <path d="M16 10a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 14.286V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
    <path d="M20 9a2 2 0 0 1 2 2v10.286a.71.71 0 0 1-1.212.502l-2.202-2.202A2 2 0 0 0 17.172 19H10a2 2 0 0 1-2-2v-1" />
  </>
);

export function MessagesSquareIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MessagesSquarePaths}</SvgIcon>;
}

const MicrochipPaths = (
  <>
    <path d="M10 12h4" />
    <path d="M10 17h4" />
    <path d="M10 7h4" />
    <path d="M18 12h2" />
    <path d="M18 18h2" />
    <path d="M18 6h2" />
    <path d="M4 12h2" />
    <path d="M4 18h2" />
    <path d="M4 6h2" />
    <rect x="6" y="2" width="12" height="20" rx="2" />
  </>
);

export function MicrochipIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MicrochipPaths}</SvgIcon>;
}

const MilestonePaths = (
  <>
    <path d="M12 13v8" />
    <path d="M12 3v3" />
    <path d="M18.172 6a2 2 0 0 1 1.414.586l2.06 2.06a1.207 1.207 0 0 1 0 1.708l-2.06 2.06a2 2 0 0 1-1.414.586H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1z" />
  </>
);

export function MilestoneIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MilestonePaths}</SvgIcon>;
}

const MonitorCheckPaths = (
  <>
    <path d="m9 10 2 2 4-4" />
    <rect width="20" height="14" x="2" y="3" rx="2" />
    <path d="M12 17v4" />
    <path d="M8 21h8" />
  </>
);

export function MonitorCheckIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MonitorCheckPaths}</SvgIcon>;
}

const MonitorCogPaths = (
  <>
    <path d="M12 17v4" />
    <path d="m14.305 7.53.923-.382" />
    <path d="m15.228 4.852-.923-.383" />
    <path d="m16.852 3.228-.383-.924" />
    <path d="m16.852 8.772-.383.923" />
    <path d="m19.148 3.228.383-.924" />
    <path d="m19.53 9.696-.382-.924" />
    <path d="m20.772 4.852.924-.383" />
    <path d="m20.772 7.148.924.383" />
    <path d="M22 13v2a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7" />
    <path d="M8 21h8" />
    <circle cx="18" cy="6" r="3" />
  </>
);

export function MonitorCogIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MonitorCogPaths}</SvgIcon>;
}

const MonitorDotPaths = (
  <>
    <path d="M12 17v4" />
    <path d="M22 12.307V15a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8.693" />
    <path d="M8 21h8" />
    <circle cx="19" cy="6" r="3" />
  </>
);

export function MonitorDotIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MonitorDotPaths}</SvgIcon>;
}

const MonitorDownPaths = (
  <>
    <path d="M12 13V7" />
    <path d="m15 10-3 3-3-3" />
    <rect width="20" height="14" x="2" y="3" rx="2" />
    <path d="M12 17v4" />
    <path d="M8 21h8" />
  </>
);

export function MonitorDownIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MonitorDownPaths}</SvgIcon>;
}

const MonitorOffPaths = (
  <>
    <path d="M12 17v4" />
    <path d="M17 17H4a2 2 0 0 1-2-2V5a2 2 0 0 1 1.184-1.826" />
    <path d="m2 2 20 20" />
    <path d="M8 21h8" />
    <path d="M8.656 3H20a2 2 0 0 1 2 2v10a2 2 0 0 1-.293 1.042" />
  </>
);

export function MonitorOffIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MonitorOffPaths}</SvgIcon>;
}

const MonitorPausePaths = (
  <>
    <path d="M10 13V7" />
    <path d="M14 13V7" />
    <rect width="20" height="14" x="2" y="3" rx="2" />
    <path d="M12 17v4" />
    <path d="M8 21h8" />
  </>
);

export function MonitorPauseIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MonitorPausePaths}</SvgIcon>;
}

const MonitorPlayPaths = (
  <>
    <path d="M15.033 9.44a.647.647 0 0 1 0 1.12l-4.065 2.352a.645.645 0 0 1-.968-.56V7.648a.645.645 0 0 1 .967-.56z" />
    <path d="M12 17v4" />
    <path d="M8 21h8" />
    <rect x="2" y="3" width="20" height="14" rx="2" />
  </>
);

export function MonitorPlayIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MonitorPlayPaths}</SvgIcon>;
}

const MonitorSmartphonePaths = (
  <>
    <path d="M10 14v4" />
    <path d="M18 5a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h7" />
    <path d="M7 18h4" />
    <rect x="15" y="9" width="7" height="12" rx="2" />
  </>
);

export function MonitorSmartphoneIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MonitorSmartphonePaths}</SvgIcon>;
}

const MonitorSpeakerPaths = (
  <>
    <path d="M5.5 20H8" />
    <path d="M17 9h.01" />
    <rect width="10" height="16" x="12" y="4" rx="2" />
    <path d="M8 6H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h4" />
    <circle cx="17" cy="15" r="1" />
  </>
);

export function MonitorSpeakerIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MonitorSpeakerPaths}</SvgIcon>;
}

const MonitorStopPaths = (
  <>
    <path d="M12 17v4" />
    <path d="M8 21h8" />
    <rect x="2" y="3" width="20" height="14" rx="2" />
    <rect x="9" y="7" width="6" height="6" rx="1" />
  </>
);

export function MonitorStopIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MonitorStopPaths}</SvgIcon>;
}

const MonitorUpPaths = (
  <>
    <path d="m9 10 3-3 3 3" />
    <path d="M12 13V7" />
    <rect width="20" height="14" x="2" y="3" rx="2" />
    <path d="M12 17v4" />
    <path d="M8 21h8" />
  </>
);

export function MonitorUpIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MonitorUpPaths}</SvgIcon>;
}

const MonitorXPaths = (
  <>
    <path d="m14.5 12.5-5-5" />
    <path d="m9.5 12.5 5-5" />
    <rect width="20" height="14" x="2" y="3" rx="2" />
    <path d="M12 17v4" />
    <path d="M8 21h8" />
  </>
);

export function MonitorXIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MonitorXPaths}</SvgIcon>;
}

const MousePaths = (
  <>
    <rect x="5" y="2" width="14" height="20" rx="7" />
    <path d="M12 6v4" />
  </>
);

export function MouseIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MousePaths}</SvgIcon>;
}

const MouseOffPaths = (
  <>
    <path d="M12 6v.343" />
    <path d="M18.218 18.218A7 7 0 0 1 5 15V9a7 7 0 0 1 .782-3.218" />
    <path d="M19 13.343V9A7 7 0 0 0 8.56 2.902" />
    <path d="M22 22 2 2" />
  </>
);

export function MouseOffIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MouseOffPaths}</SvgIcon>;
}

const MousePointerPaths = (
  <>
    <path d="M12.79 14.52a3 3 0 0 1 1.73-1.73l4.98-1.92a1 1 0 0 0-.13-1.8l-15-6a1 1 0 0 0-1.3 1.3l6 15a1 1 0 0 0 1.86-.01z" />
    <path d="M13.47 13.47 21 21" />
  </>
);

export function MousePointerIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MousePointerPaths}</SvgIcon>;
}

const MousePointerBanPaths = (
  <>
    <path d="M2.034 2.681a.498.498 0 0 1 .647-.647l9 3.5a.5.5 0 0 1-.033.944L8.204 7.545a1 1 0 0 0-.66.66l-1.066 3.443a.5.5 0 0 1-.944.033z" />
    <circle cx="16" cy="16" r="6" />
    <path d="m11.8 11.8 8.4 8.4" />
  </>
);

export function MousePointerBanIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MousePointerBanPaths}</SvgIcon>;
}

const MousePointerClickPaths = (
  <>
    <path d="M14 4.1 12 6" />
    <path d="m5.1 8-2.9-.8" />
    <path d="m6 12-1.9 2" />
    <path d="M7.2 2.2 8 5.1" />
    <path d="M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z" />
  </>
);

export function MousePointerClickIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MousePointerClickPaths}</SvgIcon>;
}

const Move3dPaths = (
  <>
    <path d="M5 3v16h16" />
    <path d="m5 19 6-6" />
    <path d="m2 6 3-3 3 3" />
    <path d="m18 16 3 3-3 3" />
  </>
);

export function Move3dIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{Move3dPaths}</SvgIcon>;
}

const MoveDiagonalPaths = (
  <>
    <path d="M11 19H5v-6" />
    <path d="M13 5h6v6" />
    <path d="M19 5 5 19" />
  </>
);

export function MoveDiagonalIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MoveDiagonalPaths}</SvgIcon>;
}

const MoveDownPaths = (
  <>
    <path d="m8 18 4 4 4-4" />
    <path d="M12 2v20" />
  </>
);

export function MoveDownIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MoveDownPaths}</SvgIcon>;
}

const MoveDownLeftPaths = (
  <>
    <path d="M11 19H5v-6" />
    <path d="M19 5 5 19" />
  </>
);

export function MoveDownLeftIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MoveDownLeftPaths}</SvgIcon>;
}

const MoveDownRightPaths = (
  <>
    <path d="M19 13v6h-6" />
    <path d="m5 5 14 14" />
  </>
);

export function MoveDownRightIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MoveDownRightPaths}</SvgIcon>;
}

const MoveHorizontalPaths = (
  <>
    <path d="m18 8 4 4-4 4" />
    <path d="M2 12h20" />
    <path d="m6 8-4 4 4 4" />
  </>
);

export function MoveHorizontalIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MoveHorizontalPaths}</SvgIcon>;
}

const MoveLeftPaths = (
  <>
    <path d="m6 8-4 4 4 4" />
    <path d="M2 12h20" />
  </>
);

export function MoveLeftIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MoveLeftPaths}</SvgIcon>;
}

const MoveRightPaths = (
  <>
    <path d="m18 8 4 4-4 4" />
    <path d="M2 12h20" />
  </>
);

export function MoveRightIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MoveRightPaths}</SvgIcon>;
}

const MoveUpPaths = (
  <>
    <path d="m8 6 4-4 4 4" />
    <path d="M12 2v20" />
  </>
);

export function MoveUpIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MoveUpPaths}</SvgIcon>;
}

const MoveUpLeftPaths = (
  <>
    <path d="M5 11V5h6" />
    <path d="m5 5 14 14" />
  </>
);

export function MoveUpLeftIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MoveUpLeftPaths}</SvgIcon>;
}

const MoveUpRightPaths = (
  <>
    <path d="M13 5h6v6" />
    <path d="M19 5 5 19" />
  </>
);

export function MoveUpRightIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MoveUpRightPaths}</SvgIcon>;
}

const MoveVerticalPaths = (
  <>
    <path d="M12 2v20" />
    <path d="m8 18 4 4 4-4" />
    <path d="m8 6 4-4 4 4" />
  </>
);

export function MoveVerticalIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{MoveVerticalPaths}</SvgIcon>;
}

const NavigationPaths = (
  <path d="M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z" />
);

export function NavigationIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{NavigationPaths}</SvgIcon>;
}

const Navigation2OffPaths = (
  <>
    <path d="m10.26 4.6.81-1.98a1 1 0 0 1 1.86 0l3.25 7.9" />
    <path d="m2 2 20 20" />
    <path d="M20 19.97a1 1 0 0 1-1.43.93l-5.28-2.5a3 3 0 0 0-2.58 0l-5.28 2.5a1 1 0 0 1-1.36-1.28L8.61 8.61" />
  </>
);

export function Navigation2OffIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{Navigation2OffPaths}</SvgIcon>;
}

const NavigationOffPaths = (
  <>
    <path d="m11.9 6.25 7.72-3.18a1 1 0 0 1 1.3 1.31l-3.17 7.71" />
    <path d="m16.1 16.1-2.17 5.28a1 1 0 0 1-1.87-.04l-2.03-5.58a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8L7.9 7.9" />
    <path d="m2 2 20 20" />
  </>
);

export function NavigationOffIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{NavigationOffPaths}</SvgIcon>;
}

const NetworkPaths = (
  <>
    <rect x="16" y="16" width="6" height="6" rx="1" />
    <rect x="2" y="16" width="6" height="6" rx="1" />
    <rect x="9" y="2" width="6" height="6" rx="1" />
    <path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3" />
    <path d="M12 12V8" />
  </>
);

export function NetworkIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{NetworkPaths}</SvgIcon>;
}

const NewspaperPaths = (
  <>
    <path d="M15 18h-5" />
    <path d="M18 14h-8" />
    <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0v-9a2 2 0 0 1 2-2h2" />
    <rect width="8" height="4" x="10" y="6" rx="1" />
  </>
);

export function NewspaperIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{NewspaperPaths}</SvgIcon>;
}

const NfcPaths = (
  <>
    <path d="M6 8.32a7.43 7.43 0 0 1 0 7.36" />
    <path d="M9.46 6.21a11.76 11.76 0 0 1 0 11.58" />
    <path d="M12.91 4.1a15.91 15.91 0 0 1 .01 15.8" />
    <path d="M16.37 2a20.16 20.16 0 0 1 0 20" />
  </>
);

export function NfcIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{NfcPaths}</SvgIcon>;
}

const NotebookPaths = (
  <>
    <path d="M2 6h4" />
    <path d="M2 10h4" />
    <path d="M2 14h4" />
    <path d="M2 18h4" />
    <rect width="16" height="20" x="4" y="2" rx="2" />
    <path d="M16 2v20" />
  </>
);

export function NotebookIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{NotebookPaths}</SvgIcon>;
}

const NotebookPenPaths = (
  <>
    <path d="M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4" />
    <path d="M2 6h4" />
    <path d="M2 10h4" />
    <path d="M2 14h4" />
    <path d="M2 18h4" />
    <path d="M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" />
  </>
);

export function NotebookPenIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{NotebookPenPaths}</SvgIcon>;
}

const NotebookTabsPaths = (
  <>
    <path d="M2 6h4" />
    <path d="M2 10h4" />
    <path d="M2 14h4" />
    <path d="M2 18h4" />
    <rect width="16" height="20" x="4" y="2" rx="2" />
    <path d="M15 2v20" />
    <path d="M15 7h5" />
    <path d="M15 12h5" />
    <path d="M15 17h5" />
  </>
);

export function NotebookTabsIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{NotebookTabsPaths}</SvgIcon>;
}

const NotebookTextPaths = (
  <>
    <path d="M2 6h4" />
    <path d="M2 10h4" />
    <path d="M2 14h4" />
    <path d="M2 18h4" />
    <rect width="16" height="20" x="4" y="2" rx="2" />
    <path d="M9.5 8h5" />
    <path d="M9.5 12H16" />
    <path d="M9.5 16H14" />
  </>
);

export function NotebookTextIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{NotebookTextPaths}</SvgIcon>;
}

const NotepadTextPaths = (
  <>
    <path d="M8 2v4" />
    <path d="M12 2v4" />
    <path d="M16 2v4" />
    <rect width="16" height="18" x="4" y="4" rx="2" />
    <path d="M8 10h6" />
    <path d="M8 14h8" />
    <path d="M8 18h5" />
  </>
);

export function NotepadTextIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{NotepadTextPaths}</SvgIcon>;
}

const NotepadTextDashedPaths = (
  <>
    <path d="M8 2v4" />
    <path d="M12 2v4" />
    <path d="M16 2v4" />
    <path d="M16 4h2a2 2 0 0 1 2 2v2" />
    <path d="M20 12v2" />
    <path d="M20 18v2a2 2 0 0 1-2 2h-1" />
    <path d="M13 22h-2" />
    <path d="M7 22H6a2 2 0 0 1-2-2v-2" />
    <path d="M4 14v-2" />
    <path d="M4 8V6a2 2 0 0 1 2-2h2" />
    <path d="M8 10h6" />
    <path d="M8 14h8" />
    <path d="M8 18h5" />
  </>
);

export function NotepadTextDashedIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{NotepadTextDashedPaths}</SvgIcon>;
}

const OctagonPaths = (
  <path d="M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z" />
);

export function OctagonIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{OctagonPaths}</SvgIcon>;
}

const OctagonAlertPaths = (
  <>
    <path d="M12 16h.01" />
    <path d="M12 8v4" />
    <path d="M15.312 2a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586l-4.688-4.688A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2z" />
  </>
);

export function OctagonAlertIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{OctagonAlertPaths}</SvgIcon>;
}

const OctagonMinusPaths = (
  <>
    <path d="M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z" />
    <path d="M8 12h8" />
  </>
);

export function OctagonMinusIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{OctagonMinusPaths}</SvgIcon>;
}

const OctagonPausePaths = (
  <>
    <path d="M10 15V9" />
    <path d="M14 15V9" />
    <path d="M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z" />
  </>
);

export function OctagonPauseIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{OctagonPausePaths}</SvgIcon>;
}

const OctagonXPaths = (
  <>
    <path d="m15 9-6 6" />
    <path d="M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z" />
    <path d="m9 9 6 6" />
  </>
);

export function OctagonXIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{OctagonXPaths}</SvgIcon>;
}

const OptionPaths = (
  <>
    <path d="M14 3h7" />
    <path d="M3 3h5.28a1 1 0 0 1 .948.684l5.544 16.632a1 1 0 0 0 .949.684H21" />
  </>
);

export function OptionIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{OptionPaths}</SvgIcon>;
}

const PackageCheckPaths = (
  <>
    <path d="M12 22V12" />
    <path d="m16 17 2 2 4-4" />
    <path d="M21 11.127V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.729l7 4a2 2 0 0 0 2 .001l1.32-.753" />
    <path d="M3.29 7 12 12l8.71-5" />
    <path d="m7.5 4.27 8.997 5.148" />
  </>
);

export function PackageCheckIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PackageCheckPaths}</SvgIcon>;
}

const PackageMinusPaths = (
  <>
    <path d="M12 22V12" />
    <path d="M16 17h6" />
    <path d="M21 13V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.729l7 4a2 2 0 0 0 2 .001l1.675-.955" />
    <path d="M3.29 7 12 12l8.71-5" />
    <path d="m7.5 4.27 8.997 5.148" />
  </>
);

export function PackageMinusIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PackageMinusPaths}</SvgIcon>;
}

const PackageOpenPaths = (
  <>
    <path d="M12 22v-9" />
    <path d="M15.17 2.21a1.67 1.67 0 0 1 1.63 0L21 4.57a1.93 1.93 0 0 1 0 3.36L8.82 14.79a1.66 1.66 0 0 1-1.64 0L3 12.43a1.93 1.93 0 0 1 0-3.36z" />
    <path d="M20 13v3.87a2.06 2.06 0 0 1-1.11 1.83l-6 3.08a1.93 1.93 0 0 1-1.78 0l-6-3.08A2.06 2.06 0 0 1 4 16.87V13" />
    <path d="M21 12.43a1.93 1.93 0 0 0 0-3.36L8.83 2.2a1.64 1.64 0 0 0-1.63 0L3 4.57a1.93 1.93 0 0 0 0 3.36l12.18 6.86a1.64 1.64 0 0 0 1.63 0z" />
  </>
);

export function PackageOpenIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PackageOpenPaths}</SvgIcon>;
}

const PackagePlusPaths = (
  <>
    <path d="M12 22V12" />
    <path d="M16 17h6" />
    <path d="M19 14v6" />
    <path d="M21 10.535V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.729l7 4a2 2 0 0 0 2 .001l1.675-.955" />
    <path d="M3.29 7 12 12l8.71-5" />
    <path d="m7.5 4.27 8.997 5.148" />
  </>
);

export function PackagePlusIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PackagePlusPaths}</SvgIcon>;
}

const PackageSearchPaths = (
  <>
    <path d="M12 22V12" />
    <path d="M20.27 18.27 22 20" />
    <path d="M21 10.498V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.729l7 4a2 2 0 0 0 2 .001l.98-.559" />
    <path d="M3.29 7 12 12l8.71-5" />
    <path d="m7.5 4.27 8.997 5.148" />
    <circle cx="18.5" cy="16.5" r="2.5" />
  </>
);

export function PackageSearchIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PackageSearchPaths}</SvgIcon>;
}

const PackageXPaths = (
  <>
    <path d="M12 22V12" />
    <path d="m16.5 14.5 5 5" />
    <path d="m16.5 19.5 5-5" />
    <path d="M21 10.5V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.729l7 4a2 2 0 0 0 2 .001l.13-.074" />
    <path d="M3.29 7 12 12l8.71-5" />
    <path d="m7.5 4.27 8.997 5.148" />
  </>
);

export function PackageXIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PackageXPaths}</SvgIcon>;
}

const PaintBucketPaths = (
  <>
    <path d="M11 7 6 2" />
    <path d="M18.992 12H2.041" />
    <path d="M21.145 18.38A3.34 3.34 0 0 1 20 16.5a3.3 3.3 0 0 1-1.145 1.88c-.575.46-.855 1.02-.855 1.595A2 2 0 0 0 20 22a2 2 0 0 0 2-2.025c0-.58-.285-1.13-.855-1.595" />
    <path d="m8.5 4.5 2.148-2.148a1.205 1.205 0 0 1 1.704 0l7.296 7.296a1.205 1.205 0 0 1 0 1.704l-7.592 7.592a3.615 3.615 0 0 1-5.112 0l-3.888-3.888a3.615 3.615 0 0 1 0-5.112L5.67 7.33" />
  </>
);

export function PaintBucketIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PaintBucketPaths}</SvgIcon>;
}

const PaintRollerPaths = (
  <>
    <rect width="16" height="6" x="2" y="2" rx="2" />
    <path d="M10 16v-2a2 2 0 0 1 2-2h8a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
    <rect width="4" height="6" x="8" y="16" rx="1" />
  </>
);

export function PaintRollerIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PaintRollerPaths}</SvgIcon>;
}

const PaintbrushPaths = (
  <>
    <path d="m14.622 17.897-10.68-2.913" />
    <path d="M18.376 2.622a1 1 0 1 1 3.002 3.002L17.36 9.643a.5.5 0 0 0 0 .707l.944.944a2.41 2.41 0 0 1 0 3.408l-.944.944a.5.5 0 0 1-.707 0L8.354 7.348a.5.5 0 0 1 0-.707l.944-.944a2.41 2.41 0 0 1 3.408 0l.944.944a.5.5 0 0 0 .707 0z" />
    <path d="M9 8c-1.804 2.71-3.97 3.46-6.583 3.948a.507.507 0 0 0-.302.819l7.32 8.883a1 1 0 0 0 1.185.204C12.735 20.405 16 16.792 16 15" />
  </>
);

export function PaintbrushIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PaintbrushPaths}</SvgIcon>;
}

const PaintbrushVerticalPaths = (
  <>
    <path d="M10 2v2" />
    <path d="M14 2v4" />
    <path d="M17 2a1 1 0 0 1 1 1v9H6V3a1 1 0 0 1 1-1z" />
    <path d="M6 12a1 1 0 0 0-1 1v1a2 2 0 0 0 2 2h2a1 1 0 0 1 1 1v2.9a2 2 0 1 0 4 0V17a1 1 0 0 1 1-1h2a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1" />
  </>
);

export function PaintbrushVerticalIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PaintbrushVerticalPaths}</SvgIcon>;
}

const PanelBottomPaths = (
  <>
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <path d="M3 15h18" />
  </>
);

export function PanelBottomIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PanelBottomPaths}</SvgIcon>;
}

const PanelBottomClosePaths = (
  <>
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <path d="M3 15h18" />
    <path d="m15 8-3 3-3-3" />
  </>
);

export function PanelBottomCloseIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PanelBottomClosePaths}</SvgIcon>;
}

const PanelBottomDashedPaths = (
  <>
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <path d="M14 15h1" />
    <path d="M19 15h2" />
    <path d="M3 15h2" />
    <path d="M9 15h1" />
  </>
);

export function PanelBottomDashedIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PanelBottomDashedPaths}</SvgIcon>;
}

const PanelBottomOpenPaths = (
  <>
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <path d="M3 15h18" />
    <path d="m9 10 3-3 3 3" />
  </>
);

export function PanelBottomOpenIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PanelBottomOpenPaths}</SvgIcon>;
}

const PanelLeftClosePaths = (
  <>
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <path d="M9 3v18" />
    <path d="m16 15-3-3 3-3" />
  </>
);

export function PanelLeftCloseIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PanelLeftClosePaths}</SvgIcon>;
}

const PanelLeftDashedPaths = (
  <>
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <path d="M9 14v1" />
    <path d="M9 19v2" />
    <path d="M9 3v2" />
    <path d="M9 9v1" />
  </>
);

export function PanelLeftDashedIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PanelLeftDashedPaths}</SvgIcon>;
}

const PanelLeftOpenPaths = (
  <>
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <path d="M9 3v18" />
    <path d="m14 9 3 3-3 3" />
  </>
);

export function PanelLeftOpenIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PanelLeftOpenPaths}</SvgIcon>;
}

const PanelLeftRightDashedPaths = (
  <>
    <path d="M15 10V9" />
    <path d="M15 15v-1" />
    <path d="M15 21v-2" />
    <path d="M15 5V3" />
    <path d="M9 10V9" />
    <path d="M9 15v-1" />
    <path d="M9 21v-2" />
    <path d="M9 5V3" />
    <rect x="3" y="3" width="18" height="18" rx="2" />
  </>
);

export function PanelLeftRightDashedIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PanelLeftRightDashedPaths}</SvgIcon>;
}

const PanelRightClosePaths = (
  <>
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <path d="M15 3v18" />
    <path d="m8 9 3 3-3 3" />
  </>
);

export function PanelRightCloseIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PanelRightClosePaths}</SvgIcon>;
}

const PanelRightDashedPaths = (
  <>
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <path d="M15 14v1" />
    <path d="M15 19v2" />
    <path d="M15 3v2" />
    <path d="M15 9v1" />
  </>
);

export function PanelRightDashedIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PanelRightDashedPaths}</SvgIcon>;
}

const PanelRightOpenPaths = (
  <>
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <path d="M15 3v18" />
    <path d="m10 15-3-3 3-3" />
  </>
);

export function PanelRightOpenIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PanelRightOpenPaths}</SvgIcon>;
}

const PanelTopPaths = (
  <>
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <path d="M3 9h18" />
  </>
);

export function PanelTopIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PanelTopPaths}</SvgIcon>;
}

const PanelTopBottomDashedPaths = (
  <>
    <path d="M14 15h1" />
    <path d="M14 9h1" />
    <path d="M19 15h2" />
    <path d="M19 9h2" />
    <path d="M3 15h2" />
    <path d="M3 9h2" />
    <path d="M9 15h1" />
    <path d="M9 9h1" />
    <rect x="3" y="3" width="18" height="18" rx="2" />
  </>
);

export function PanelTopBottomDashedIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PanelTopBottomDashedPaths}</SvgIcon>;
}

const PanelTopClosePaths = (
  <>
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <path d="M3 9h18" />
    <path d="m9 16 3-3 3 3" />
  </>
);

export function PanelTopCloseIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PanelTopClosePaths}</SvgIcon>;
}

const PanelTopDashedPaths = (
  <>
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <path d="M14 9h1" />
    <path d="M19 9h2" />
    <path d="M3 9h2" />
    <path d="M9 9h1" />
  </>
);

export function PanelTopDashedIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PanelTopDashedPaths}</SvgIcon>;
}

const PanelTopOpenPaths = (
  <>
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <path d="M3 9h18" />
    <path d="m15 14-3 3-3-3" />
  </>
);

export function PanelTopOpenIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PanelTopOpenPaths}</SvgIcon>;
}

const PanelsLeftBottomPaths = (
  <>
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <path d="M9 3v18" />
    <path d="M9 15h12" />
  </>
);

export function PanelsLeftBottomIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PanelsLeftBottomPaths}</SvgIcon>;
}

const PanelsRightBottomPaths = (
  <>
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <path d="M3 15h12" />
    <path d="M15 3v18" />
  </>
);

export function PanelsRightBottomIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PanelsRightBottomPaths}</SvgIcon>;
}

const PanelsTopLeftPaths = (
  <>
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <path d="M3 9h18" />
    <path d="M9 21V9" />
  </>
);

export function PanelsTopLeftIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PanelsTopLeftPaths}</SvgIcon>;
}

const ParenthesesPaths = (
  <>
    <path d="M8 21s-4-3-4-9 4-9 4-9" />
    <path d="M16 3s4 3 4 9-4 9-4 9" />
  </>
);

export function ParenthesesIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ParenthesesPaths}</SvgIcon>;
}

const ParkingMeterPaths = (
  <>
    <path d="M11 15h2" />
    <path d="M12 12v3" />
    <path d="M12 19v3" />
    <path d="M15.282 19a1 1 0 0 0 .948-.68l2.37-6.988a7 7 0 1 0-13.2 0l2.37 6.988a1 1 0 0 0 .948.68z" />
    <path d="M9 9a3 3 0 1 1 6 0" />
  </>
);

export function ParkingMeterIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ParkingMeterPaths}</SvgIcon>;
}

const ParkingSquarePaths = (
  <>
    <path d="M9 12h4a2 2 0 0 0 0-4H9.5a.5.5 0 0 0-.5.5V16" />
    <rect width="18" height="18" x="3" y="3" rx="2" />
  </>
);

export function ParkingSquareIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ParkingSquarePaths}</SvgIcon>;
}

const SquareParkingPaths = (
  <>
    <path d="M9 12h4a2 2 0 0 0 0-4H9.5a.5.5 0 0 0-.5.5V16" />
    <rect width="18" height="18" x="3" y="3" rx="2" />
  </>
);

export function SquareParkingIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquareParkingPaths}</SvgIcon>;
}

const ParkingSquareOffPaths = (
  <>
    <path d="M12 12h1a2 2 0 0 0 0-4H9.5a.5.5 0 0 0-.5.5V9" />
    <path d="M15.343 21H5a2 2 0 0 1-2-2V8.657" />
    <path d="M22 22 2 2" />
    <path d="M3.586 3.586A2 2 0 0 1 5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-.586 1.414" />
    <path d="M9 14.657V16" />
  </>
);

export function ParkingSquareOffIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ParkingSquareOffPaths}</SvgIcon>;
}

const SquareParkingOffPaths = (
  <>
    <path d="M12 12h1a2 2 0 0 0 0-4H9.5a.5.5 0 0 0-.5.5V9" />
    <path d="M15.343 21H5a2 2 0 0 1-2-2V8.657" />
    <path d="M22 22 2 2" />
    <path d="M3.586 3.586A2 2 0 0 1 5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-.586 1.414" />
    <path d="M9 14.657V16" />
  </>
);

export function SquareParkingOffIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquareParkingOffPaths}</SvgIcon>;
}

const PcCasePaths = (
  <>
    <rect width="14" height="20" x="5" y="2" rx="2" />
    <path d="M15 14h.01" />
    <path d="M9 6h6" />
    <path d="M9 10h6" />
  </>
);

export function PcCaseIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PcCasePaths}</SvgIcon>;
}

const PenPaths = (
  <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
);

export function PenIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PenPaths}</SvgIcon>;
}

const PenLinePaths = (
  <>
    <path d="M13 21h8" />
    <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
  </>
);

export function PenLineIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PenLinePaths}</SvgIcon>;
}

const PenOffPaths = (
  <>
    <path d="m10 10-6.157 6.162a2 2 0 0 0-.5.833l-1.322 4.36a.5.5 0 0 0 .622.624l4.358-1.323a2 2 0 0 0 .83-.5L14 13.982" />
    <path d="m12.829 7.172 4.359-4.346a1 1 0 1 1 3.986 3.986l-4.353 4.353" />
    <path d="m2 2 20 20" />
  </>
);

export function PenOffIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PenOffPaths}</SvgIcon>;
}

const PenToolPaths = (
  <>
    <path d="m18 13-.654-4.736a4 4 0 0 0-2.756-3.266l-9.163-2.9a2 2 0 0 0-2.017.493l-.82.819a2 2 0 0 0-.492 2.017l2.9 9.163a4 4 0 0 0 3.266 2.756L13 18" />
    <path d="M18.648 12.352a1.205 1.205 0 0 1 1.704 0l1.296 1.296a1.205 1.205 0 0 1 0 1.704l-6.296 6.296a1.205 1.205 0 0 1-1.704 0l-1.296-1.296a1.205 1.205 0 0 1 0-1.704z" />
    <path d="m3 3 6.586 6.586" />
    <circle cx="11" cy="11" r="2" />
  </>
);

export function PenToolIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PenToolPaths}</SvgIcon>;
}

const PencilPaths = (
  <>
    <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
    <path d="m15 5 4 4" />
  </>
);

export function PencilIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PencilPaths}</SvgIcon>;
}

const PencilLinePaths = (
  <>
    <path d="M13 21h8" />
    <path d="m15 5 4 4" />
    <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
  </>
);

export function PencilLineIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PencilLinePaths}</SvgIcon>;
}

const PencilOffPaths = (
  <>
    <path d="m10 10-6.157 6.162a2 2 0 0 0-.5.833l-1.322 4.36a.5.5 0 0 0 .622.624l4.358-1.323a2 2 0 0 0 .83-.5L14 13.982" />
    <path d="m12.829 7.172 4.359-4.346a1 1 0 1 1 3.986 3.986l-4.353 4.353" />
    <path d="m15 5 4 4" />
    <path d="m2 2 20 20" />
  </>
);

export function PencilOffIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PencilOffPaths}</SvgIcon>;
}

const PencilRulerPaths = (
  <>
    <path d="M13 7 8.7 2.7a2.41 2.41 0 0 0-3.4 0L2.7 5.3a2.41 2.41 0 0 0 0 3.4L7 13" />
    <path d="m8 6 2-2" />
    <path d="m18 16 2-2" />
    <path d="m17 11 4.3 4.3c.94.94.94 2.46 0 3.4l-2.6 2.6c-.94.94-2.46.94-3.4 0L11 17" />
    <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
    <path d="m15 5 4 4" />
  </>
);

export function PencilRulerIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PencilRulerPaths}</SvgIcon>;
}

const PentagonPaths = (
  <path d="M10.83 2.38a2 2 0 0 1 2.34 0l8 5.74a2 2 0 0 1 .73 2.25l-3.04 9.26a2 2 0 0 1-1.9 1.37H7.04a2 2 0 0 1-1.9-1.37L2.1 10.37a2 2 0 0 1 .73-2.25z" />
);

export function PentagonIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PentagonPaths}</SvgIcon>;
}

const PersonStandingPaths = (
  <>
    <path d="M12 8v6" />
    <path d="m16 21-.59-1.27A32.6 32.6 0 0 0 12 14a32.6 32.6 0 0 0-3.41 5.73L8 21" />
    <path d="M5 6s3.5 2 7 2 7-2 7-2" />
    <circle cx="12" cy="4" r="1" fill="currentColor" />
  </>
);

export function PersonStandingIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PersonStandingPaths}</SvgIcon>;
}

const PhilippinePesoPaths = (
  <>
    <path d="M4 12h16" />
    <path d="M4 8h16" />
    <path d="M6 20V5a1 1 0 0 1 1-1h5a6 6 0 0 1 0 12H6" />
  </>
);

export function PhilippinePesoIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PhilippinePesoPaths}</SvgIcon>;
}

const PhoneCallPaths = (
  <>
    <path d="M13 2a9 9 0 0 1 9 9" />
    <path d="M13 6a5 5 0 0 1 5 5" />
    <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
  </>
);

export function PhoneCallIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PhoneCallPaths}</SvgIcon>;
}

const PhoneForwardedPaths = (
  <>
    <path d="M14 6h8" />
    <path d="m18 2 4 4-4 4" />
    <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
  </>
);

export function PhoneForwardedIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PhoneForwardedPaths}</SvgIcon>;
}

const PhoneIncomingPaths = (
  <>
    <path d="M16 2v6h6" />
    <path d="m22 2-6 6" />
    <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
  </>
);

export function PhoneIncomingIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PhoneIncomingPaths}</SvgIcon>;
}

const PhoneMissedPaths = (
  <>
    <path d="m16 2 6 6" />
    <path d="m22 2-6 6" />
    <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
  </>
);

export function PhoneMissedIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PhoneMissedPaths}</SvgIcon>;
}

const PhoneOffPaths = (
  <>
    <path d="M10.1 13.9a14 14 0 0 0 3.732 2.668 1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2 18 18 0 0 1-12.728-5.272" />
    <path d="M22 2 2 22" />
    <path d="M4.76 13.582A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 .244.473" />
  </>
);

export function PhoneOffIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PhoneOffPaths}</SvgIcon>;
}

const PhoneOutgoingPaths = (
  <>
    <path d="m16 8 6-6" />
    <path d="M22 8V2h-6" />
    <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
  </>
);

export function PhoneOutgoingIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PhoneOutgoingPaths}</SvgIcon>;
}

const PiPaths = (
  <>
    <line x1="9" x2="9" y1="4" y2="20" />
    <path d="M4 7c0-1.7 1.3-3 3-3h13" />
    <path d="M18 20c-1.7 0-3-1.3-3-3V4" />
  </>
);

export function PiIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PiPaths}</SvgIcon>;
}

const PictureInPicturePaths = (
  <>
    <path d="M2 10h6V4" />
    <path d="m2 4 6 6" />
    <path d="M21 10V7a2 2 0 0 0-2-2h-7" />
    <path d="M3 14v2a2 2 0 0 0 2 2h3" />
    <rect x="12" y="14" width="10" height="7" rx="1" />
  </>
);

export function PictureInPictureIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PictureInPicturePaths}</SvgIcon>;
}

const PiggyBankPaths = (
  <>
    <path d="M11 17h3v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-3a3.16 3.16 0 0 0 2-2h1a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1h-1a5 5 0 0 0-2-4V3a4 4 0 0 0-3.2 1.6l-.3.4H11a6 6 0 0 0-6 6v1a5 5 0 0 0 2 4v3a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1z" />
    <path d="M16 10h.01" />
    <path d="M2 8v1a2 2 0 0 0 2 2h1" />
  </>
);

export function PiggyBankIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PiggyBankPaths}</SvgIcon>;
}

const PilcrowPaths = (
  <>
    <path d="M13 4v16" />
    <path d="M17 4v16" />
    <path d="M19 4H9.5a4.5 4.5 0 0 0 0 9H13" />
  </>
);

export function PilcrowIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PilcrowPaths}</SvgIcon>;
}

const PilcrowLeftPaths = (
  <>
    <path d="M14 3v11" />
    <path d="M14 9h-3a3 3 0 0 1 0-6h9" />
    <path d="M18 3v11" />
    <path d="M22 18H2l4-4" />
    <path d="m6 22-4-4" />
  </>
);

export function PilcrowLeftIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PilcrowLeftPaths}</SvgIcon>;
}

const PilcrowRightPaths = (
  <>
    <path d="M10 3v11" />
    <path d="M10 9H7a1 1 0 0 1 0-6h8" />
    <path d="M14 3v11" />
    <path d="m18 14 4 4H2" />
    <path d="m22 18-4 4" />
  </>
);

export function PilcrowRightIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PilcrowRightPaths}</SvgIcon>;
}

const PinPaths = (
  <>
    <path d="M12 17v5" />
    <path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z" />
  </>
);

export function PinIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PinPaths}</SvgIcon>;
}

const PinOffPaths = (
  <>
    <path d="M12 17v5" />
    <path d="M15 9.34V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H7.89" />
    <path d="m2 2 20 20" />
    <path d="M9 9v1.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h11" />
  </>
);

export function PinOffIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PinOffPaths}</SvgIcon>;
}

const PlanePaths = (
  <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2" />
);

export function PlaneIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PlanePaths}</SvgIcon>;
}

const PlaneLandingPaths = (
  <>
    <path d="M2 22h20" />
    <path d="M3.77 10.77 2 9l2-4.5 1.1.55c.55.28.9.84.9 1.45s.35 1.17.9 1.45L8 8.5l3-6 1.05.53a2 2 0 0 1 1.09 1.52l.72 5.4a2 2 0 0 0 1.09 1.52l4.4 2.2c.42.22.78.55 1.01.96l.6 1.03c.49.88-.06 1.98-1.06 2.1l-1.18.15c-.47.06-.95-.02-1.37-.24L4.29 11.15a2 2 0 0 1-.52-.38" />
  </>
);

export function PlaneLandingIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PlaneLandingPaths}</SvgIcon>;
}

const PlaneTakeoffPaths = (
  <>
    <path d="M2 22h20" />
    <path d="M6.36 17.4 4 17l-2-4 1.1-.55a2 2 0 0 1 1.8 0l.17.1a2 2 0 0 0 1.8 0L8 12 5 6l.9-.45a2 2 0 0 1 2.09.2l4.02 3a2 2 0 0 0 2.1.2l4.19-2.06a2.4 2.4 0 0 1 1.73-.17L21 7a1.4 1.4 0 0 1 .87 1.99l-.38.76c-.23.46-.6.84-1.07 1.08L7.58 17.2a2 2 0 0 1-1.22.18Z" />
  </>
);

export function PlaneTakeoffIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PlaneTakeoffPaths}</SvgIcon>;
}

const PlugPaths = (
  <>
    <path d="M12 22v-5" />
    <path d="M15 8V2" />
    <path d="M17 8a1 1 0 0 1 1 1v4a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1z" />
    <path d="M9 8V2" />
  </>
);

export function PlugIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PlugPaths}</SvgIcon>;
}

const PlugZapPaths = (
  <>
    <path d="M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4Z" />
    <path d="m2 22 3-3" />
    <path d="M7.5 13.5 10 11" />
    <path d="M10.5 16.5 13 14" />
    <path d="m18 3-4 4h6l-4 4" />
  </>
);

export function PlugZapIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PlugZapPaths}</SvgIcon>;
}

const PocketPaths = (
  <>
    <path d="M20 3a2 2 0 0 1 2 2v6a1 1 0 0 1-20 0V5a2 2 0 0 1 2-2z" />
    <path d="m8 10 4 4 4-4" />
  </>
);

export function PocketIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PocketPaths}</SvgIcon>;
}

const PocketKnifePaths = (
  <>
    <path d="M3 2v1c0 1 2 1 2 2S3 6 3 7s2 1 2 2-2 1-2 2 2 1 2 2" />
    <path d="M18 6h.01" />
    <path d="M6 18h.01" />
    <path d="M20.83 8.83a4 4 0 0 0-5.66-5.66l-12 12a4 4 0 1 0 5.66 5.66Z" />
    <path d="M18 11.66V22a4 4 0 0 0 4-4V6" />
  </>
);

export function PocketKnifeIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PocketKnifePaths}</SvgIcon>;
}

const PodcastPaths = (
  <>
    <path d="M12 17v4" />
    <path d="M18 11a6 6 0 0 0-3-5.197" />
    <path d="M2 11a10 10 0 0 1 5-8.662" />
    <path d="M22 11a10 10 0 0 0-5-8.662" />
    <path d="M6 11a6 6 0 0 1 3-5.197" />
    <path d="M9 21h6" />
    <rect x="10" y="9" width="4" height="8" rx="2" />
  </>
);

export function PodcastIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PodcastPaths}</SvgIcon>;
}

const PointerPaths = (
  <>
    <path d="M22 14a8 8 0 0 1-8 8" />
    <path d="M18 11v-1a2 2 0 0 0-2-2 2 2 0 0 0-2 2" />
    <path d="M14 10V9a2 2 0 0 0-2-2 2 2 0 0 0-2 2v1" />
    <path d="M10 9.5V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v10" />
    <path d="M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
  </>
);

export function PointerIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PointerPaths}</SvgIcon>;
}

const PointerOffPaths = (
  <>
    <path d="M10 4.5V4a2 2 0 0 0-2.41-1.957" />
    <path d="M13.9 8.4a2 2 0 0 0-1.26-1.295" />
    <path d="M21.7 16.2A8 8 0 0 0 22 14v-3a2 2 0 1 0-4 0v-1a2 2 0 0 0-3.63-1.158" />
    <path d="m7 15-1.8-1.8a2 2 0 0 0-2.79 2.86L6 19.7a7.74 7.74 0 0 0 6 2.3h2a8 8 0 0 0 5.657-2.343" />
    <path d="M6 6v8" />
    <path d="m2 2 20 20" />
  </>
);

export function PointerOffIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PointerOffPaths}</SvgIcon>;
}

const PoundSterlingPaths = (
  <>
    <path d="M17 18a2 2 0 0 1-2 2H5a3 3 0 0 0 3-3V8a4 4 0 0 1 8 0" />
    <path d="M6 12h7" />
  </>
);

export function PoundSterlingIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PoundSterlingPaths}</SvgIcon>;
}

const PowerPaths = (
  <>
    <path d="M12 2v10" />
    <path d="M18.4 6.6a9 9 0 1 1-12.77.04" />
  </>
);

export function PowerIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PowerPaths}</SvgIcon>;
}

const PowerOffPaths = (
  <>
    <path d="M18.36 6.64A9 9 0 0 1 20.77 15" />
    <path d="M6.16 6.16a9 9 0 1 0 12.68 12.68" />
    <path d="M12 2v4" />
    <path d="m2 2 20 20" />
  </>
);

export function PowerOffIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PowerOffPaths}</SvgIcon>;
}

const PresentationPaths = (
  <>
    <path d="M2 3h20" />
    <path d="M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3" />
    <path d="m7 21 5-5 5 5" />
  </>
);

export function PresentationIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PresentationPaths}</SvgIcon>;
}

const PrinterPaths = (
  <>
    <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
    <path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6" />
    <rect x="6" y="14" width="12" height="8" rx="1" />
  </>
);

export function PrinterIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PrinterPaths}</SvgIcon>;
}

const PrinterCheckPaths = (
  <>
    <path d="M13.5 22H7a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v.5" />
    <path d="m16 19 2 2 4-4" />
    <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v2" />
    <path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6" />
  </>
);

export function PrinterCheckIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PrinterCheckPaths}</SvgIcon>;
}

const ProjectorPaths = (
  <>
    <path d="M5 7 3 5" />
    <path d="M9 6V3" />
    <path d="m13 7 2-2" />
    <circle cx="9" cy="13" r="3" />
    <path d="M11.83 12H20a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h2.17" />
    <path d="M16 16h2" />
  </>
);

export function ProjectorIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ProjectorPaths}</SvgIcon>;
}

const ProportionsPaths = (
  <>
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="M12 9v11" />
    <path d="M2 9h13a2 2 0 0 1 2 2v9" />
  </>
);

export function ProportionsIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ProportionsPaths}</SvgIcon>;
}

const PyramidPaths = (
  <>
    <path d="M2.5 16.88a1 1 0 0 1-.32-1.43l9-13.02a1 1 0 0 1 1.64 0l9 13.01a1 1 0 0 1-.32 1.44l-8.51 4.86a2 2 0 0 1-1.98 0Z" />
    <path d="M12 2v20" />
  </>
);

export function PyramidIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{PyramidPaths}</SvgIcon>;
}

const QrCodePaths = (
  <>
    <rect width="5" height="5" x="3" y="3" rx="1" />
    <rect width="5" height="5" x="16" y="3" rx="1" />
    <rect width="5" height="5" x="3" y="16" rx="1" />
    <path d="M21 16h-3a2 2 0 0 0-2 2v3" />
    <path d="M21 21v.01" />
    <path d="M12 7v3a2 2 0 0 1-2 2H7" />
    <path d="M3 12h.01" />
    <path d="M12 3h.01" />
    <path d="M12 16v.01" />
    <path d="M16 12h1" />
    <path d="M21 12v.01" />
    <path d="M12 21v-1" />
  </>
);

export function QrCodeIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{QrCodePaths}</SvgIcon>;
}

const QuotePaths = (
  <>
    <path d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" />
    <path d="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" />
  </>
);

export function QuoteIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{QuotePaths}</SvgIcon>;
}

const RadarPaths = (
  <>
    <path d="M19.07 4.93A10 10 0 0 0 6.99 3.34" />
    <path d="M4 6h.01" />
    <path d="M2.29 9.62a10 10 0 1 0 19.02-1.27" />
    <path d="M16.24 7.76a6 6 0 1 0-8.01 8.91" />
    <path d="M12 18h.01" />
    <path d="M17.99 11.66a6 6 0 0 1-2.22 5.01" />
    <circle cx="12" cy="12" r="2" />
    <path d="m13.41 10.59 5.66-5.66" />
  </>
);

export function RadarIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{RadarPaths}</SvgIcon>;
}

const RadicalPaths = (
  <path d="M3 12h3.28a1 1 0 0 1 .948.684l2.298 7.934a.5.5 0 0 0 .96-.044L13.82 4.771A1 1 0 0 1 14.792 4H21" />
);

export function RadicalIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{RadicalPaths}</SvgIcon>;
}

const RadioTowerPaths = (
  <>
    <path d="M4.9 16.1C1 12.2 1 5.8 4.9 1.9" />
    <path d="M7.8 4.7a6.14 6.14 0 0 0-.8 7.5" />
    <circle cx="12" cy="9" r="2" />
    <path d="M16.2 4.8c2 2 2.26 5.11.8 7.47" />
    <path d="M19.1 1.9a9.96 9.96 0 0 1 0 14.1" />
    <path d="M9.5 18h5" />
    <path d="m8 22 4-11 4 11" />
  </>
);

export function RadioTowerIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{RadioTowerPaths}</SvgIcon>;
}

const RadiusPaths = (
  <>
    <path d="M20.34 17.52a10 10 0 1 0-2.82 2.82" />
    <circle cx="19" cy="19" r="2" />
    <path d="m13.41 13.41 4.18 4.18" />
    <circle cx="12" cy="12" r="2" />
  </>
);

export function RadiusIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{RadiusPaths}</SvgIcon>;
}

const RailSymbolPaths = (
  <>
    <path d="M5 15h14" />
    <path d="M5 9h14" />
    <path d="m14 20-5-5 6-6-5-5" />
  </>
);

export function RailSymbolIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{RailSymbolPaths}</SvgIcon>;
}

const RatioPaths = (
  <>
    <rect width="12" height="20" x="6" y="2" rx="2" />
    <rect width="20" height="12" x="2" y="6" rx="2" />
  </>
);

export function RatioIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{RatioPaths}</SvgIcon>;
}

const ReceiptCentPaths = (
  <>
    <path d="M12 7v10" />
    <path d="M14.828 14.829a4 4 0 0 1-5.656 0 4 4 0 0 1 0-5.657 4 4 0 0 1 5.656 0" />
    <path d="M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z" />
  </>
);

export function ReceiptCentIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ReceiptCentPaths}</SvgIcon>;
}

const ReceiptEuroPaths = (
  <>
    <path d="M15.828 14.829a4 4 0 0 1-5.656 0 4 4 0 0 1 0-5.657 4 4 0 0 1 5.656 0" />
    <path d="M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z" />
    <path d="M8 12h5" />
  </>
);

export function ReceiptEuroIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ReceiptEuroPaths}</SvgIcon>;
}

const ReceiptIndianRupeePaths = (
  <>
    <path d="M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z" />
    <path d="M8 11h8" />
    <path d="M8 7h8" />
    <path d="M9 7a4 4 0 0 1 0 8H8l3 2" />
  </>
);

export function ReceiptIndianRupeeIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ReceiptIndianRupeePaths}</SvgIcon>;
}

const ReceiptJapaneseYenPaths = (
  <>
    <path d="m12 10 3-3" />
    <path d="M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z" />
    <path d="M9 11h6" />
    <path d="M9 15h6" />
    <path d="m9 7 3 3v7" />
  </>
);

export function ReceiptJapaneseYenIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ReceiptJapaneseYenPaths}</SvgIcon>;
}

const ReceiptPoundSterlingPaths = (
  <>
    <path d="M10 17V9.5a1 1 0 0 1 5 0" />
    <path d="M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z" />
    <path d="M8 13h5" />
    <path d="M8 17h7" />
  </>
);

export function ReceiptPoundSterlingIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ReceiptPoundSterlingPaths}</SvgIcon>;
}

const ReceiptRussianRublePaths = (
  <>
    <path d="M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z" />
    <path d="M8 11h5a2 2 0 0 0 0-4h-3v10" />
    <path d="M8 15h5" />
  </>
);

export function ReceiptRussianRubleIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ReceiptRussianRublePaths}</SvgIcon>;
}

const ReceiptSwissFrancPaths = (
  <>
    <path d="M10 11h4" />
    <path d="M10 17V7h5" />
    <path d="M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z" />
    <path d="M8 15h5" />
  </>
);

export function ReceiptSwissFrancIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ReceiptSwissFrancPaths}</SvgIcon>;
}

const ReceiptTextPaths = (
  <>
    <path d="M13 16H8" />
    <path d="M14 8H8" />
    <path d="M16 12H8" />
    <path d="M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z" />
  </>
);

export function ReceiptTextIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ReceiptTextPaths}</SvgIcon>;
}

const ReceiptTurkishLiraPaths = (
  <>
    <path d="M10 7v10a5 5 0 0 0 5-5" />
    <path d="m14 8-6 3" />
    <path d="M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z" />
  </>
);

export function ReceiptTurkishLiraIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ReceiptTurkishLiraPaths}</SvgIcon>;
}

const RectangleCirclePaths = (
  <>
    <path d="M14 4v16H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z" />
    <circle cx="14" cy="12" r="8" />
  </>
);

export function RectangleCircleIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{RectangleCirclePaths}</SvgIcon>;
}

const RectangleEllipsisPaths = (
  <>
    <rect width="20" height="12" x="2" y="6" rx="2" />
    <path d="M12 12h.01" />
    <path d="M17 12h.01" />
    <path d="M7 12h.01" />
  </>
);

export function RectangleEllipsisIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{RectangleEllipsisPaths}</SvgIcon>;
}

const RectangleHorizontalPaths = <rect x="2" y="5" width="20" height="14" rx="2" />;

export function RectangleHorizontalIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{RectangleHorizontalPaths}</SvgIcon>;
}

const RectangleVerticalPaths = <rect width="14" height="20" x="5" y="2" rx="2" />;

export function RectangleVerticalIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{RectangleVerticalPaths}</SvgIcon>;
}

const RecyclePaths = (
  <>
    <path d="M7 19H4.815a1.83 1.83 0 0 1-1.57-.881 1.79 1.79 0 0 1-.004-1.784L7.196 9.5" />
    <path d="M11 19h8.203a1.83 1.83 0 0 0 1.556-.89 1.78 1.78 0 0 0 0-1.775l-1.226-2.12" />
    <path d="m14 16-3 3 3 3" />
    <path d="M8.293 13.596 7.196 9.5 3.1 10.598" />
    <path d="m9.344 5.811 1.093-1.892A1.83 1.83 0 0 1 11.985 3a1.78 1.78 0 0 1 1.546.888l3.943 6.843" />
    <path d="m13.378 9.633 4.096 1.098 1.097-4.096" />
  </>
);

export function RecycleIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{RecyclePaths}</SvgIcon>;
}

const RedoDotPaths = (
  <>
    <circle cx="12" cy="17" r="1" />
    <path d="M21 7v6h-6" />
    <path d="M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3l3 2.7" />
  </>
);

export function RedoDotIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{RedoDotPaths}</SvgIcon>;
}

const RefreshCcwPaths = (
  <>
    <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
    <path d="M3 3v5h5" />
    <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
    <path d="M16 16h5v5" />
  </>
);

export function RefreshCcwIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{RefreshCcwPaths}</SvgIcon>;
}

const RefreshCcwDotPaths = (
  <>
    <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
    <path d="M3 3v5h5" />
    <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
    <path d="M16 16h5v5" />
    <circle cx="12" cy="12" r="1" />
  </>
);

export function RefreshCcwDotIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{RefreshCcwDotPaths}</SvgIcon>;
}

const RefreshCwPaths = (
  <>
    <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
    <path d="M21 3v5h-5" />
    <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
    <path d="M8 16H3v5" />
  </>
);

export function RefreshCwIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{RefreshCwPaths}</SvgIcon>;
}

const RefreshCwOffPaths = (
  <>
    <path d="m21 8-2.26-2.26A9.75 9.75 0 0 0 12 3c-1 0-1.97.16-2.87.47" />
    <path d="M8 16H3v5" />
    <path d="M3 12c0-2.49 1-4.74 2.64-6.36" />
    <path d="m3 16 2.26 2.26A9.75 9.75 0 0 0 12 21c2.49 0 4.74-1 6.36-2.64" />
    <path d="M21 12c0 1-.16 1.97-.47 2.87" />
    <path d="M21 3v5h-5" />
    <path d="M22 22 2 2" />
  </>
);

export function RefreshCwOffIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{RefreshCwOffPaths}</SvgIcon>;
}

const RegexPaths = (
  <>
    <path d="M17 3v10" />
    <path d="m12.67 5.5 8.66 5" />
    <path d="m12.67 10.5 8.66-5" />
    <path d="M9 17a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2z" />
  </>
);

export function RegexIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{RegexPaths}</SvgIcon>;
}

const RemoveFormattingPaths = (
  <>
    <path d="M4 7V4h16v3" />
    <path d="M5 20h6" />
    <path d="M13 4 8 20" />
    <path d="m15 15 5 5" />
    <path d="m20 15-5 5" />
  </>
);

export function RemoveFormattingIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{RemoveFormattingPaths}</SvgIcon>;
}

const RepeatPaths = (
  <>
    <path d="m17 2 4 4-4 4" />
    <path d="M3 11v-1a4 4 0 0 1 4-4h14" />
    <path d="m7 22-4-4 4-4" />
    <path d="M21 13v1a4 4 0 0 1-4 4H3" />
  </>
);

export function RepeatIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{RepeatPaths}</SvgIcon>;
}

const ReplacePaths = (
  <>
    <path d="M14 4a1 1 0 0 1 1-1" />
    <path d="M15 10a1 1 0 0 1-1-1" />
    <path d="M21 4a1 1 0 0 0-1-1" />
    <path d="M21 9a1 1 0 0 1-1 1" />
    <path d="m3 7 3 3 3-3" />
    <path d="M6 10V5a2 2 0 0 1 2-2h2" />
    <rect x="3" y="14" width="7" height="7" rx="1" />
  </>
);

export function ReplaceIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ReplacePaths}</SvgIcon>;
}

const ReplaceAllPaths = (
  <>
    <path d="M14 14a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1" />
    <path d="M14 4a1 1 0 0 1 1-1" />
    <path d="M15 10a1 1 0 0 1-1-1" />
    <path d="M19 14a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1" />
    <path d="M21 4a1 1 0 0 0-1-1" />
    <path d="M21 9a1 1 0 0 1-1 1" />
    <path d="m3 7 3 3 3-3" />
    <path d="M6 10V5a2 2 0 0 1 2-2h2" />
    <rect x="3" y="14" width="7" height="7" rx="1" />
  </>
);

export function ReplaceAllIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ReplaceAllPaths}</SvgIcon>;
}

const ReplyPaths = (
  <>
    <path d="M20 18v-2a4 4 0 0 0-4-4H4" />
    <path d="m9 17-5-5 5-5" />
  </>
);

export function ReplyIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ReplyPaths}</SvgIcon>;
}

const ReplyAllPaths = (
  <>
    <path d="m12 17-5-5 5-5" />
    <path d="M22 18v-2a4 4 0 0 0-4-4H7" />
    <path d="m7 17-5-5 5-5" />
  </>
);

export function ReplyAllIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ReplyAllPaths}</SvgIcon>;
}

const RewindPaths = (
  <>
    <path d="M12 6a2 2 0 0 0-3.414-1.414l-6 6a2 2 0 0 0 0 2.828l6 6A2 2 0 0 0 12 18z" />
    <path d="M22 6a2 2 0 0 0-3.414-1.414l-6 6a2 2 0 0 0 0 2.828l6 6A2 2 0 0 0 22 18z" />
  </>
);

export function RewindIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{RewindPaths}</SvgIcon>;
}

const Rotate3dPaths = (
  <>
    <path d="m15.194 13.707 3.814 1.86-1.86 3.814" />
    <path d="M16.472 7.528A5 10 0 1 0 13 21.798" />
    <path d="M21.798 11A10 5 0 1 0 19 15.57" />
  </>
);

export function Rotate3dIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{Rotate3dPaths}</SvgIcon>;
}

const RotateCcwPaths = (
  <>
    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
    <path d="M3 3v5h5" />
  </>
);

export function RotateCcwIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{RotateCcwPaths}</SvgIcon>;
}

const RotateCcwKeyPaths = (
  <>
    <path d="M12 7v6" />
    <path d="M12 9h2" />
    <path d="M3 12a9 9 0 1 0 9-9 9.74 9.74 0 0 0-6.74 2.74L3 8" />
    <path d="M3 3v5h5" />
    <circle cx="12" cy="15" r="2" />
  </>
);

export function RotateCcwKeyIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{RotateCcwKeyPaths}</SvgIcon>;
}

const RotateCcwSquarePaths = (
  <>
    <path d="M20 9V7a2 2 0 0 0-2-2h-6" />
    <path d="m15 2-3 3 3 3" />
    <path d="M20 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h2" />
  </>
);

export function RotateCcwSquareIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{RotateCcwSquarePaths}</SvgIcon>;
}

const RotateCwPaths = (
  <>
    <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
    <path d="M21 3v5h-5" />
  </>
);

export function RotateCwIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{RotateCwPaths}</SvgIcon>;
}

const RotateCwSquarePaths = (
  <>
    <path d="M12 5H6a2 2 0 0 0-2 2v3" />
    <path d="m9 8 3-3-3-3" />
    <path d="M4 14v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
  </>
);

export function RotateCwSquareIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{RotateCwSquarePaths}</SvgIcon>;
}

const RoutePaths = (
  <>
    <path d="M9 5h8.5a1 1 0 0 1 0 7h-11a1 1 0 0 0 0 7H15" />
    <circle cx="18" cy="19" r="3" />
    <circle cx="6" cy="5" r="3" />
  </>
);

export function RouteIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{RoutePaths}</SvgIcon>;
}

const RouteOffPaths = (
  <>
    <circle cx="6" cy="19" r="3" />
    <path d="M9 19h8.5c.4 0 .9-.1 1.3-.2" />
    <path d="M5.2 5.2A3.5 3.53 0 0 0 6.5 12H12" />
    <path d="m2 2 20 20" />
    <path d="M21 15.3a3.5 3.5 0 0 0-3.3-3.3" />
    <path d="M15 5h-4.3" />
    <circle cx="18" cy="5" r="3" />
  </>
);

export function RouteOffIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{RouteOffPaths}</SvgIcon>;
}

const RouterPaths = (
  <>
    <rect width="20" height="8" x="2" y="14" rx="2" />
    <path d="M6.01 18H6" />
    <path d="M10.01 18H10" />
    <path d="M15 10v4" />
    <path d="M17.84 7.17a4 4 0 0 0-5.66 0" />
    <path d="M20.66 4.34a8 8 0 0 0-11.31 0" />
  </>
);

export function RouterIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{RouterPaths}</SvgIcon>;
}

const RssPaths = (
  <>
    <path d="M4 11a9 9 0 0 1 9 9" />
    <path d="M4 4a16 16 0 0 1 16 16" />
    <circle cx="5" cy="19" r="1" />
  </>
);

export function RssIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{RssPaths}</SvgIcon>;
}

const RulerPaths = (
  <>
    <path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z" />
    <path d="m14.5 12.5 2-2" />
    <path d="m11.5 9.5 2-2" />
    <path d="m8.5 6.5 2-2" />
    <path d="m17.5 15.5 2-2" />
  </>
);

export function RulerIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{RulerPaths}</SvgIcon>;
}

const RulerDimensionLinePaths = (
  <>
    <path d="M10 15v-3" />
    <path d="M14 15v-3" />
    <path d="M18 15v-3" />
    <path d="M2 8V4" />
    <path d="M22 6H2" />
    <path d="M22 8V4" />
    <path d="M6 15v-3" />
    <rect x="2" y="12" width="20" height="8" rx="2" />
  </>
);

export function RulerDimensionLineIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{RulerDimensionLinePaths}</SvgIcon>;
}

const RussianRublePaths = (
  <>
    <path d="M4 16h6" />
    <path d="M7 20V5a1 1 0 0 1 1-1h6a4 4 0 0 1 0 8H4" />
  </>
);

export function RussianRubleIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{RussianRublePaths}</SvgIcon>;
}

const SatelliteDishPaths = (
  <>
    <path d="M18 12a6 6 0 0 0-6-6" />
    <path d="M2.824 10.459a8 8 0 0 0 10.717 10.717c.558-.276.623-1.012.183-1.452l-9.448-9.448c-.44-.44-1.176-.375-1.452.183" />
    <path d="M22 12A10 10 0 0 0 12 2" />
    <path d="m9 15 4-4" />
  </>
);

export function SatelliteDishIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SatelliteDishPaths}</SvgIcon>;
}

const SaudiRiyalPaths = (
  <>
    <path d="M10 2.977v13.19a2 2 0 0 1-1.23 1.846L4 19.999" />
    <path d="M14 4v9.523a1 1 0 0 0 1.371.928L19 13" />
    <path d="m19 18-5 2" />
    <path d="M19 8 4 14" />
  </>
);

export function SaudiRiyalIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SaudiRiyalPaths}</SvgIcon>;
}

const SaveAllPaths = (
  <>
    <path d="M10 2v3a1 1 0 0 0 1 1h5" />
    <path d="M18 18v-6a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v6" />
    <path d="M18 22H4a2 2 0 0 1-2-2V6" />
    <path d="M8 18a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9.172a2 2 0 0 1 1.414.586l2.828 2.828A2 2 0 0 1 22 6.828V16a2 2 0 0 1-2.01 2z" />
  </>
);

export function SaveAllIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SaveAllPaths}</SvgIcon>;
}

const SaveOffPaths = (
  <>
    <path d="M13 13H8a1 1 0 0 0-1 1v7" />
    <path d="M14 8h1" />
    <path d="M17 21v-4" />
    <path d="m2 2 20 20" />
    <path d="M20.41 20.41A2 2 0 0 1 19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 .59-1.41" />
    <path d="M9 3h6.2a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V15" />
  </>
);

export function SaveOffIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SaveOffPaths}</SvgIcon>;
}

const ScalePaths = (
  <>
    <path d="M12 3v18" />
    <path d="m19 8 3 8a5 5 0 0 1-6 0zV7" />
    <path d="M3 7h1a17 17 0 0 0 8-2 17 17 0 0 0 8 2h1" />
    <path d="m5 8 3 8a5 5 0 0 1-6 0zV7" />
    <path d="M7 21h10" />
  </>
);

export function ScaleIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ScalePaths}</SvgIcon>;
}

const Scale3dPaths = (
  <>
    <path d="M5 7v11a1 1 0 0 0 1 1h11" />
    <path d="M5.293 18.707 11 13" />
    <circle cx="19" cy="19" r="2" />
    <circle cx="5" cy="5" r="2" />
  </>
);

export function Scale3dIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{Scale3dPaths}</SvgIcon>;
}

const ScalingPaths = (
  <>
    <path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
    <path d="M14 15H9v-5" />
    <path d="M16 3h5v5" />
    <path d="M21 3 9 15" />
  </>
);

export function ScalingIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ScalingPaths}</SvgIcon>;
}

const ScanPaths = (
  <>
    <path d="M3 7V5a2 2 0 0 1 2-2h2" />
    <path d="M17 3h2a2 2 0 0 1 2 2v2" />
    <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
    <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
  </>
);

export function ScanIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ScanPaths}</SvgIcon>;
}

const ScanBarcodePaths = (
  <>
    <path d="M3 7V5a2 2 0 0 1 2-2h2" />
    <path d="M17 3h2a2 2 0 0 1 2 2v2" />
    <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
    <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
    <path d="M8 7v10" />
    <path d="M12 7v10" />
    <path d="M17 7v10" />
  </>
);

export function ScanBarcodeIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ScanBarcodePaths}</SvgIcon>;
}

const ScanEyePaths = (
  <>
    <path d="M3 7V5a2 2 0 0 1 2-2h2" />
    <path d="M17 3h2a2 2 0 0 1 2 2v2" />
    <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
    <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
    <circle cx="12" cy="12" r="1" />
    <path d="M18.944 12.33a1 1 0 0 0 0-.66 7.5 7.5 0 0 0-13.888 0 1 1 0 0 0 0 .66 7.5 7.5 0 0 0 13.888 0" />
  </>
);

export function ScanEyeIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ScanEyePaths}</SvgIcon>;
}

const ScanFacePaths = (
  <>
    <path d="M3 7V5a2 2 0 0 1 2-2h2" />
    <path d="M17 3h2a2 2 0 0 1 2 2v2" />
    <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
    <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
    <path d="M8 14s1.5 2 4 2 4-2 4-2" />
    <path d="M9 9h.01" />
    <path d="M15 9h.01" />
  </>
);

export function ScanFaceIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ScanFacePaths}</SvgIcon>;
}

const ScanLinePaths = (
  <>
    <path d="M3 7V5a2 2 0 0 1 2-2h2" />
    <path d="M17 3h2a2 2 0 0 1 2 2v2" />
    <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
    <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
    <path d="M7 12h10" />
  </>
);

export function ScanLineIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ScanLinePaths}</SvgIcon>;
}

const ScanQrCodePaths = (
  <>
    <path d="M17 12v4a1 1 0 0 1-1 1h-4" />
    <path d="M17 3h2a2 2 0 0 1 2 2v2" />
    <path d="M17 8V7" />
    <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
    <path d="M3 7V5a2 2 0 0 1 2-2h2" />
    <path d="M7 17h.01" />
    <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
    <rect x="7" y="7" width="5" height="5" rx="1" />
  </>
);

export function ScanQrCodeIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ScanQrCodePaths}</SvgIcon>;
}

const ScanSearchPaths = (
  <>
    <path d="M3 7V5a2 2 0 0 1 2-2h2" />
    <path d="M17 3h2a2 2 0 0 1 2 2v2" />
    <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
    <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
    <circle cx="12" cy="12" r="3" />
    <path d="m16 16-1.9-1.9" />
  </>
);

export function ScanSearchIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ScanSearchPaths}</SvgIcon>;
}

const ScanTextPaths = (
  <>
    <path d="M3 7V5a2 2 0 0 1 2-2h2" />
    <path d="M17 3h2a2 2 0 0 1 2 2v2" />
    <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
    <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
    <path d="M7 8h8" />
    <path d="M7 12h10" />
    <path d="M7 16h6" />
  </>
);

export function ScanTextIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ScanTextPaths}</SvgIcon>;
}

const SchoolPaths = (
  <>
    <path d="M14 21v-3a2 2 0 0 0-4 0v3" />
    <path d="M18 4.933V21" />
    <path d="m4 6 7.106-3.79a2 2 0 0 1 1.788 0L20 6" />
    <path d="m6 11-3.52 2.147a1 1 0 0 0-.48.854V19a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a1 1 0 0 0-.48-.853L18 11" />
    <path d="M6 4.933V21" />
    <circle cx="12" cy="9" r="2" />
  </>
);

export function SchoolIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SchoolPaths}</SvgIcon>;
}

const ScissorsLineDashedPaths = (
  <>
    <path d="M5.42 9.42 8 12" />
    <circle cx="4" cy="8" r="2" />
    <path d="m14 6-8.58 8.58" />
    <circle cx="4" cy="16" r="2" />
    <path d="M10.8 14.8 14 18" />
    <path d="M16 12h-2" />
    <path d="M22 12h-2" />
  </>
);

export function ScissorsLineDashedIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ScissorsLineDashedPaths}</SvgIcon>;
}

const ScreenSharePaths = (
  <>
    <path d="M13 3H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-3" />
    <path d="M8 21h8" />
    <path d="M12 17v4" />
    <path d="m17 8 5-5" />
    <path d="M17 3h5v5" />
  </>
);

export function ScreenShareIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ScreenSharePaths}</SvgIcon>;
}

const ScreenShareOffPaths = (
  <>
    <path d="M13 3H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-3" />
    <path d="M8 21h8" />
    <path d="M12 17v4" />
    <path d="m22 3-5 5" />
    <path d="m17 3 5 5" />
  </>
);

export function ScreenShareOffIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ScreenShareOffPaths}</SvgIcon>;
}

const ScrollPaths = (
  <>
    <path d="M19 17V5a2 2 0 0 0-2-2H4" />
    <path d="M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3" />
  </>
);

export function ScrollIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ScrollPaths}</SvgIcon>;
}

const ScrollTextPaths = (
  <>
    <path d="M15 12h-5" />
    <path d="M15 8h-5" />
    <path d="M19 17V5a2 2 0 0 0-2-2H4" />
    <path d="M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3" />
  </>
);

export function ScrollTextIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ScrollTextPaths}</SvgIcon>;
}

const SearchCheckPaths = (
  <>
    <path d="m8 11 2 2 4-4" />
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.3-4.3" />
  </>
);

export function SearchCheckIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SearchCheckPaths}</SvgIcon>;
}

const SearchCodePaths = (
  <>
    <path d="m13 13.5 2-2.5-2-2.5" />
    <path d="m21 21-4.3-4.3" />
    <path d="M9 8.5 7 11l2 2.5" />
    <circle cx="11" cy="11" r="8" />
  </>
);

export function SearchCodeIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SearchCodePaths}</SvgIcon>;
}

const SearchSlashPaths = (
  <>
    <path d="m13.5 8.5-5 5" />
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.3-4.3" />
  </>
);

export function SearchSlashIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SearchSlashPaths}</SvgIcon>;
}

const SearchXPaths = (
  <>
    <path d="m13.5 8.5-5 5" />
    <path d="m8.5 8.5 5 5" />
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.3-4.3" />
  </>
);

export function SearchXIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SearchXPaths}</SvgIcon>;
}

const SectionPaths = (
  <>
    <path d="M16 5a4 3 0 0 0-8 0c0 4 8 3 8 7a4 3 0 0 1-8 0" />
    <path d="M8 19a4 3 0 0 0 8 0c0-4-8-3-8-7a4 3 0 0 1 8 0" />
  </>
);

export function SectionIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SectionPaths}</SvgIcon>;
}

const SendHorizontalPaths = (
  <>
    <path d="M22 12H6" />
    <path d="M3.1 5.43a1 1 0 0 1 1.28-1.35l17 7a1 1 0 0 1 0 1.84l-17 7a1 1 0 0 1-1.28-1.35l2.5-5.28a3 3 0 0 0 0-2.58z" />
  </>
);

export function SendHorizontalIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SendHorizontalPaths}</SvgIcon>;
}

const SendToBackPaths = (
  <>
    <rect x="14" y="14" width="8" height="8" rx="2" />
    <rect x="2" y="2" width="8" height="8" rx="2" />
    <path d="M7 14v1a2 2 0 0 0 2 2h1" />
    <path d="M14 7h1a2 2 0 0 1 2 2v1" />
  </>
);

export function SendToBackIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SendToBackPaths}</SvgIcon>;
}

const SeparatorHorizontalPaths = (
  <>
    <path d="m16 16-4 4-4-4" />
    <path d="M3 12h18" />
    <path d="m8 8 4-4 4 4" />
  </>
);

export function SeparatorHorizontalIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SeparatorHorizontalPaths}</SvgIcon>;
}

const SeparatorVerticalPaths = (
  <>
    <path d="M12 3v18" />
    <path d="m16 16 4-4-4-4" />
    <path d="m8 8-4 4 4 4" />
  </>
);

export function SeparatorVerticalIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SeparatorVerticalPaths}</SvgIcon>;
}

const ServerCogPaths = (
  <>
    <path d="m10.852 14.772-.383.923" />
    <path d="M13.148 14.772a3 3 0 1 0-2.296-5.544l-.383-.923" />
    <path d="m13.148 9.228.383-.923" />
    <path d="m13.53 15.696-.382-.924a3 3 0 1 1-2.296-5.544" />
    <path d="m14.772 10.852.923-.383" />
    <path d="m14.772 13.148.923.383" />
    <path d="M4.5 10H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-.5" />
    <path d="M4.5 14H4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2h-.5" />
    <path d="M6 18h.01" />
    <path d="M6 6h.01" />
    <path d="m9.228 10.852-.923-.383" />
    <path d="m9.228 13.148-.923.383" />
  </>
);

export function ServerCogIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ServerCogPaths}</SvgIcon>;
}

const ServerCrashPaths = (
  <>
    <path d="M6 10H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2" />
    <path d="M6 14H4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2h-2" />
    <path d="M6 6h.01" />
    <path d="M6 18h.01" />
    <path d="m13 6-4 6h6l-4 6" />
  </>
);

export function ServerCrashIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ServerCrashPaths}</SvgIcon>;
}

const ServerOffPaths = (
  <>
    <path d="M7 2h13a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-5" />
    <path d="M10 10 2.5 2.5C2 2 2 2.5 2 5v3a2 2 0 0 0 2 2z" />
    <path d="M22 17v-1a2 2 0 0 0-2-2h-1" />
    <path d="M4 14a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h16.5l1-.5.5.5-8-8z" />
    <path d="M6 18h.01" />
    <path d="m2 2 20 20" />
  </>
);

export function ServerOffIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ServerOffPaths}</SvgIcon>;
}

const ShapesPaths = (
  <>
    <path d="M8.3 10a.7.7 0 0 1-.626-1.079L11.4 3a.7.7 0 0 1 1.198-.043L16.3 8.9a.7.7 0 0 1-.572 1.1Z" />
    <rect x="3" y="14" width="7" height="7" rx="1" />
    <circle cx="17.5" cy="17.5" r="3.5" />
  </>
);

export function ShapesIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ShapesPaths}</SvgIcon>;
}

const SheetPaths = (
  <>
    <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
    <line x1="3" x2="21" y1="9" y2="9" />
    <line x1="3" x2="21" y1="15" y2="15" />
    <line x1="9" x2="9" y1="9" y2="21" />
    <line x1="15" x2="15" y1="9" y2="21" />
  </>
);

export function SheetIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SheetPaths}</SvgIcon>;
}

const ShieldBanPaths = (
  <>
    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
    <path d="m4.243 5.21 14.39 12.472" />
  </>
);

export function ShieldBanIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ShieldBanPaths}</SvgIcon>;
}

const ShieldEllipsisPaths = (
  <>
    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
    <path d="M8 12h.01" />
    <path d="M12 12h.01" />
    <path d="M16 12h.01" />
  </>
);

export function ShieldEllipsisIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ShieldEllipsisPaths}</SvgIcon>;
}

const ShieldHalfPaths = (
  <>
    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
    <path d="M12 22V2" />
  </>
);

export function ShieldHalfIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ShieldHalfPaths}</SvgIcon>;
}

const ShieldMinusPaths = (
  <>
    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
    <path d="M9 12h6" />
  </>
);

export function ShieldMinusIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ShieldMinusPaths}</SvgIcon>;
}

const ShieldOffPaths = (
  <>
    <path d="m2 2 20 20" />
    <path d="M5 5a1 1 0 0 0-1 1v7c0 5 3.5 7.5 7.67 8.94a1 1 0 0 0 .67.01c2.35-.82 4.48-1.97 5.9-3.71" />
    <path d="M9.309 3.652A12.3 12.3 0 0 0 11.24 2.28a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1v7a10 10 0 0 1-.08 1.264" />
  </>
);

export function ShieldOffIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ShieldOffPaths}</SvgIcon>;
}

const ShieldPlusPaths = (
  <>
    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
    <path d="M9 12h6" />
    <path d="M12 9v6" />
  </>
);

export function ShieldPlusIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ShieldPlusPaths}</SvgIcon>;
}

const ShieldQuestionMarkPaths = (
  <>
    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
    <path d="M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5" />
    <path d="M12 17h.01" />
  </>
);

export function ShieldQuestionMarkIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ShieldQuestionMarkPaths}</SvgIcon>;
}

const ShieldUserPaths = (
  <>
    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
    <path d="M6.376 18.91a6 6 0 0 1 11.249.003" />
    <circle cx="12" cy="11" r="4" />
  </>
);

export function ShieldUserIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ShieldUserPaths}</SvgIcon>;
}

const ShieldXPaths = (
  <>
    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
    <path d="m14.5 9.5-5 5" />
    <path d="m9.5 9.5 5 5" />
  </>
);

export function ShieldXIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ShieldXPaths}</SvgIcon>;
}

const ShipPaths = (
  <>
    <path d="M12 2v2" />
    <path d="M12 9.189V13" />
    <path d="M19 12V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6" />
    <path d="M19.38 19A11.6 11.6 0 0 0 21 13l-8.188-3.639a2 2 0 0 0-1.624 0L3 13.001a11.6 11.6 0 0 0 2.81 7.76" />
    <path d="M2 20c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
  </>
);

export function ShipIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ShipPaths}</SvgIcon>;
}

const ShirtPaths = (
  <path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23" />
);

export function ShirtIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ShirtPaths}</SvgIcon>;
}

const ShoppingBasketPaths = (
  <>
    <path d="m15 11-1 9" />
    <path d="m19 11-4-7" />
    <path d="M2 11h20" />
    <path d="m3.5 11 1.6 7.4a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 2-1.6l1.7-7.4" />
    <path d="M4.5 15.5h15" />
    <path d="m5 11 4-7" />
    <path d="m9 11 1 9" />
  </>
);

export function ShoppingBasketIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ShoppingBasketPaths}</SvgIcon>;
}

const ShredderPaths = (
  <>
    <path d="M4 13V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v5" />
    <path d="M14 2v5a1 1 0 0 0 1 1h5" />
    <path d="M10 22v-5" />
    <path d="M14 19v-2" />
    <path d="M18 20v-3" />
    <path d="M2 13h20" />
    <path d="M6 20v-3" />
  </>
);

export function ShredderIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ShredderPaths}</SvgIcon>;
}

const ShufflePaths = (
  <>
    <path d="m18 14 4 4-4 4" />
    <path d="m18 2 4 4-4 4" />
    <path d="M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22" />
    <path d="M2 6h1.972a4 4 0 0 1 3.6 2.2" />
    <path d="M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45" />
  </>
);

export function ShuffleIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ShufflePaths}</SvgIcon>;
}

const SignalPaths = (
  <>
    <path d="M2 20h.01" />
    <path d="M7 20v-4" />
    <path d="M12 20v-8" />
    <path d="M17 20V8" />
    <path d="M22 4v16" />
  </>
);

export function SignalIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SignalPaths}</SvgIcon>;
}

const SignalHighPaths = (
  <>
    <path d="M2 20h.01" />
    <path d="M7 20v-4" />
    <path d="M12 20v-8" />
    <path d="M17 20V8" />
  </>
);

export function SignalHighIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SignalHighPaths}</SvgIcon>;
}

const SignalLowPaths = (
  <>
    <path d="M2 20h.01" />
    <path d="M7 20v-4" />
  </>
);

export function SignalLowIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SignalLowPaths}</SvgIcon>;
}

const SignalMediumPaths = (
  <>
    <path d="M2 20h.01" />
    <path d="M7 20v-4" />
    <path d="M12 20v-8" />
  </>
);

export function SignalMediumIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SignalMediumPaths}</SvgIcon>;
}

const SignalZeroPaths = <path d="M2 20h.01" />;

export function SignalZeroIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SignalZeroPaths}</SvgIcon>;
}

const SignaturePaths = (
  <>
    <path d="m21 17-2.156-1.868A.5.5 0 0 0 18 15.5v.5a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1c0-2.545-3.991-3.97-8.5-4a1 1 0 0 0 0 5c4.153 0 4.745-11.295 5.708-13.5a2.5 2.5 0 1 1 3.31 3.284" />
    <path d="M3 21h18" />
  </>
);

export function SignatureIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SignaturePaths}</SvgIcon>;
}

const SignpostPaths = (
  <>
    <path d="M12 13v8" />
    <path d="M12 3v3" />
    <path d="M2.354 10.354a1.207 1.207 0 0 1 0-1.708l2.06-2.06A2 2 0 0 1 5.828 6h12.344a2 2 0 0 1 1.414.586l2.06 2.06a1.207 1.207 0 0 1 0 1.708l-2.06 2.06a2 2 0 0 1-1.414.586H5.828a2 2 0 0 1-1.414-.586z" />
  </>
);

export function SignpostIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SignpostPaths}</SvgIcon>;
}

const SignpostBigPaths = (
  <>
    <path d="M10 9H4L2 7l2-2h6" />
    <path d="M14 5h6l2 2-2 2h-6" />
    <path d="M10 22V4a2 2 0 1 1 4 0v18" />
    <path d="M8 22h8" />
  </>
);

export function SignpostBigIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SignpostBigPaths}</SvgIcon>;
}

const SirenPaths = (
  <>
    <path d="M7 18v-6a5 5 0 1 1 10 0v6" />
    <path d="M5 21a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2z" />
    <path d="M21 12h1" />
    <path d="M18.5 4.5 18 5" />
    <path d="M2 12h1" />
    <path d="M12 2v1" />
    <path d="m4.929 4.929.707.707" />
    <path d="M12 12v6" />
  </>
);

export function SirenIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SirenPaths}</SvgIcon>;
}

const SkipBackPaths = (
  <>
    <path d="M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z" />
    <path d="M3 20V4" />
  </>
);

export function SkipBackIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SkipBackPaths}</SvgIcon>;
}

const SkipForwardPaths = (
  <>
    <path d="M21 4v16" />
    <path d="M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z" />
  </>
);

export function SkipForwardIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SkipForwardPaths}</SvgIcon>;
}

const SlashPaths = <path d="M22 2 2 22" />;

export function SlashIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SlashPaths}</SvgIcon>;
}

const SlicePaths = (
  <path d="M11 16.586V19a1 1 0 0 1-1 1H2L18.37 3.63a1 1 0 1 1 3 3l-9.663 9.663a1 1 0 0 1-1.414 0L8 14" />
);

export function SliceIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SlicePaths}</SvgIcon>;
}

const SlidersVerticalPaths = (
  <>
    <path d="M10 8h4" />
    <path d="M12 21v-9" />
    <path d="M12 8V3" />
    <path d="M17 16h4" />
    <path d="M19 12V3" />
    <path d="M19 21v-5" />
    <path d="M3 14h4" />
    <path d="M5 10V3" />
    <path d="M5 21v-7" />
  </>
);

export function SlidersVerticalIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SlidersVerticalPaths}</SvgIcon>;
}

const SmartphoneChargingPaths = (
  <>
    <path d="M12.667 8 10 12h4l-2.667 4" />
    <rect x="6" y="2" width="12" height="20" rx="2" ry="2" />
  </>
);

export function SmartphoneChargingIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SmartphoneChargingPaths}</SvgIcon>;
}

const SmartphoneNfcPaths = (
  <>
    <rect width="7" height="12" x="2" y="6" rx="2" />
    <path d="M13 8.32a7.43 7.43 0 0 1 0 7.36" />
    <path d="M16.46 6.21a11.76 11.76 0 0 1 0 11.58" />
    <path d="M19.91 4.1a15.91 15.91 0 0 1 .01 15.8" />
  </>
);

export function SmartphoneNfcIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SmartphoneNfcPaths}</SvgIcon>;
}

const SpacePaths = <path d="M22 17v1c0 .5-.5 1-1 1H3c-.5 0-1-.5-1-1v-1" />;

export function SpaceIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SpacePaths}</SvgIcon>;
}

const SparklePaths = (
  <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" />
);

export function SparkleIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SparklePaths}</SvgIcon>;
}

const SpeakerPaths = (
  <>
    <rect width="16" height="20" x="4" y="2" rx="2" />
    <path d="M12 6h.01" />
    <circle cx="12" cy="14" r="4" />
    <path d="M12 14h.01" />
  </>
);

export function SpeakerIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SpeakerPaths}</SvgIcon>;
}

const SpeechPaths = (
  <>
    <path d="M8.8 20v-4.1l1.9.2a2.3 2.3 0 0 0 2.164-2.1V8.3A5.37 5.37 0 0 0 2 8.25c0 2.8.656 3.054 1 4.55a5.8 5.8 0 0 1 .029 2.758L2 20" />
    <path d="M19.8 17.8a7.5 7.5 0 0 0 .003-10.603" />
    <path d="M17 15a3.5 3.5 0 0 0-.025-4.975" />
  </>
);

export function SpeechIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SpeechPaths}</SvgIcon>;
}

const SpellCheckPaths = (
  <>
    <path d="m20 15-5.5 5.5L12 18" />
    <path d="m4 16 6-12 5.115 10.23" />
    <path d="M6 12h8" />
  </>
);

export function SpellCheckIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SpellCheckPaths}</SvgIcon>;
}

const SplinePaths = (
  <>
    <circle cx="19" cy="5" r="2" />
    <circle cx="5" cy="19" r="2" />
    <path d="M5 17A12 12 0 0 1 17 5" />
  </>
);

export function SplineIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SplinePaths}</SvgIcon>;
}

const SplinePointerPaths = (
  <>
    <path d="M12.034 12.681a.498.498 0 0 1 .647-.647l9 3.5a.5.5 0 0 1-.033.943l-3.444 1.068a1 1 0 0 0-.66.66l-1.067 3.443a.5.5 0 0 1-.943.033z" />
    <path d="M5 17A12 12 0 0 1 17 5" />
    <circle cx="19" cy="5" r="2" />
    <circle cx="5" cy="19" r="2" />
  </>
);

export function SplinePointerIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SplinePointerPaths}</SvgIcon>;
}

const SplitPaths = (
  <>
    <path d="M16 3h5v5" />
    <path d="M8 3H3v5" />
    <path d="M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3" />
    <path d="m15 9 6-6" />
  </>
);

export function SplitIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SplitPaths}</SvgIcon>;
}

const SpoolPaths = (
  <>
    <path d="M17 13.44 4.442 17.082A2 2 0 0 0 4.982 21H19a2 2 0 0 0 .558-3.921l-1.115-.32A2 2 0 0 1 17 14.837V7.66" />
    <path d="m7 10.56 12.558-3.642A2 2 0 0 0 19.018 3H5a2 2 0 0 0-.558 3.921l1.115.32A2 2 0 0 1 7 9.163v7.178" />
  </>
);

export function SpoolIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SpoolPaths}</SvgIcon>;
}

const SpotlightPaths = (
  <>
    <path d="M15.295 19.562 16 22" />
    <path d="m17 16 3.758 2.098" />
    <path d="m19 12.5 3.026-.598" />
    <path d="M7.61 6.3a3 3 0 0 0-3.92 1.3l-1.38 2.79a3 3 0 0 0 1.3 3.91l6.89 3.597a1 1 0 0 0 1.342-.447l3.106-6.211a1 1 0 0 0-.447-1.341z" />
    <path d="M8 9V2" />
  </>
);

export function SpotlightIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SpotlightPaths}</SvgIcon>;
}

const SprayCanPaths = (
  <>
    <path d="m12 19 8-3" />
    <path d="M14 6h-2" />
    <path d="M18 8.172V5a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v3.172" />
    <path d="m20 11-8 3" />
    <path d="M20 20a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-9a3 3 0 0 1 3-3h2a3 3 0 0 1 3 3z" />
    <path d="M4 10h.01" />
    <path d="M4 2h.01" />
    <path d="M4 6h.01" />
    <path d="M8 4h.01" />
    <path d="M8 8h.01" />
  </>
);

export function SprayCanIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SprayCanPaths}</SvgIcon>;
}

const SquarePaths = <rect width="18" height="18" x="3" y="3" rx="2" />;

export function SquareIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquarePaths}</SvgIcon>;
}

const SquareActivityPaths = (
  <>
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <path d="M17 12h-2l-2 5-2-10-2 5H7" />
  </>
);

export function SquareActivityIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquareActivityPaths}</SvgIcon>;
}

const SquareArrowLeftPaths = (
  <>
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <path d="m12 8-4 4 4 4" />
    <path d="M16 12H8" />
  </>
);

export function SquareArrowLeftIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquareArrowLeftPaths}</SvgIcon>;
}

const SquareArrowOutDownLeftPaths = (
  <>
    <path d="M13 21h6a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v6" />
    <path d="m3 21 9-9" />
    <path d="M9 21H3v-6" />
  </>
);

export function SquareArrowOutDownLeftIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquareArrowOutDownLeftPaths}</SvgIcon>;
}

const SquareArrowOutDownRightPaths = (
  <>
    <path d="M21 11V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6" />
    <path d="m21 21-9-9" />
    <path d="M21 15v6h-6" />
  </>
);

export function SquareArrowOutDownRightIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquareArrowOutDownRightPaths}</SvgIcon>;
}

const SquareArrowOutUpLeftPaths = (
  <>
    <path d="M13 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-6" />
    <path d="m3 3 9 9" />
    <path d="M3 9V3h6" />
  </>
);

export function SquareArrowOutUpLeftIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquareArrowOutUpLeftPaths}</SvgIcon>;
}

const SquareArrowOutUpRightPaths = (
  <>
    <path d="M21 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h6" />
    <path d="m21 3-9 9" />
    <path d="M15 3h6v6" />
  </>
);

export function SquareArrowOutUpRightIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquareArrowOutUpRightPaths}</SvgIcon>;
}

const SquareArrowRightPaths = (
  <>
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <path d="M8 12h8" />
    <path d="m12 16 4-4-4-4" />
  </>
);

export function SquareArrowRightIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquareArrowRightPaths}</SvgIcon>;
}

const SquareArrowUpPaths = (
  <>
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <path d="m16 12-4-4-4 4" />
    <path d="M12 16V8" />
  </>
);

export function SquareArrowUpIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquareArrowUpPaths}</SvgIcon>;
}

const SquareArrowUpLeftPaths = (
  <>
    <path d="M15 15 9 9" />
    <path d="M9 15V9h6" />
    <rect x="3" y="3" width="18" height="18" rx="2" />
  </>
);

export function SquareArrowUpLeftIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquareArrowUpLeftPaths}</SvgIcon>;
}

const SquareArrowUpRightPaths = (
  <>
    <path d="M15 15V9H9" />
    <path d="m9 15 6-6" />
    <rect x="3" y="3" width="18" height="18" rx="2" />
  </>
);

export function SquareArrowUpRightIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquareArrowUpRightPaths}</SvgIcon>;
}

const SquareAsteriskPaths = (
  <>
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <path d="M12 8v8" />
    <path d="m8.5 14 7-4" />
    <path d="m8.5 10 7 4" />
  </>
);

export function SquareAsteriskIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquareAsteriskPaths}</SvgIcon>;
}

const SquareBottomDashedScissorsPaths = (
  <>
    <path d="M14 21h1" />
    <path d="m17 17-2.18-2.18" />
    <path d="M5 21a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2" />
    <path d="M9 21h1" />
    <path d="M9.56 14.44 17 7" />
    <path d="M9.56 9.56 12 12" />
    <circle cx="8.5" cy="15.5" r="1.5" />
    <circle cx="8.5" cy="8.5" r="1.5" />
  </>
);

export function SquareBottomDashedScissorsIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquareBottomDashedScissorsPaths}</SvgIcon>;
}

const SquareChartGanttPaths = (
  <>
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <path d="M9 8h7" />
    <path d="M8 12h6" />
    <path d="M11 16h5" />
  </>
);

export function SquareChartGanttIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquareChartGanttPaths}</SvgIcon>;
}

const SquareCheckPaths = (
  <>
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <path d="m16 9-5.5 5.5L8 12" />
  </>
);

export function SquareCheckIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquareCheckPaths}</SvgIcon>;
}

const SquareCheckBigPaths = (
  <>
    <path d="M21 10.656V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h12.344" />
    <path d="m9 11 3 3L22 4" />
  </>
);

export function SquareCheckBigIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquareCheckBigPaths}</SvgIcon>;
}

const SquareChevronDownPaths = (
  <>
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <path d="m16 10-4 4-4-4" />
  </>
);

export function SquareChevronDownIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquareChevronDownPaths}</SvgIcon>;
}

const SquareChevronLeftPaths = (
  <>
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <path d="m14 16-4-4 4-4" />
  </>
);

export function SquareChevronLeftIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquareChevronLeftPaths}</SvgIcon>;
}

const SquareChevronRightPaths = (
  <>
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <path d="m10 8 4 4-4 4" />
  </>
);

export function SquareChevronRightIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquareChevronRightPaths}</SvgIcon>;
}

const SquareChevronUpPaths = (
  <>
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <path d="m8 14 4-4 4 4" />
  </>
);

export function SquareChevronUpIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquareChevronUpPaths}</SvgIcon>;
}

const SquareCodePaths = (
  <>
    <path d="m10 9-3 3 3 3" />
    <path d="m14 15 3-3-3-3" />
    <rect x="3" y="3" width="18" height="18" rx="2" />
  </>
);

export function SquareCodeIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquareCodePaths}</SvgIcon>;
}

const SquareDashedPaths = (
  <>
    <path d="M5 3a2 2 0 0 0-2 2" />
    <path d="M19 3a2 2 0 0 1 2 2" />
    <path d="M21 19a2 2 0 0 1-2 2" />
    <path d="M5 21a2 2 0 0 1-2-2" />
    <path d="M9 3h1" />
    <path d="M9 21h1" />
    <path d="M14 3h1" />
    <path d="M14 21h1" />
    <path d="M3 9v1" />
    <path d="M21 9v1" />
    <path d="M3 14v1" />
    <path d="M21 14v1" />
  </>
);

export function SquareDashedIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquareDashedPaths}</SvgIcon>;
}

const SquareDashedBottomPaths = (
  <>
    <path d="M5 21a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2" />
    <path d="M9 21h1" />
    <path d="M14 21h1" />
  </>
);

export function SquareDashedBottomIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquareDashedBottomPaths}</SvgIcon>;
}

const SquareDashedBottomCodePaths = (
  <>
    <path d="M10 9.5 8 12l2 2.5" />
    <path d="M14 21h1" />
    <path d="m14 9.5 2 2.5-2 2.5" />
    <path d="M5 21a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2" />
    <path d="M9 21h1" />
  </>
);

export function SquareDashedBottomCodeIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquareDashedBottomCodePaths}</SvgIcon>;
}

const SquareDashedKanbanPaths = (
  <>
    <path d="M8 7v7" />
    <path d="M12 7v4" />
    <path d="M16 7v9" />
    <path d="M5 3a2 2 0 0 0-2 2" />
    <path d="M9 3h1" />
    <path d="M14 3h1" />
    <path d="M19 3a2 2 0 0 1 2 2" />
    <path d="M21 9v1" />
    <path d="M21 14v1" />
    <path d="M21 19a2 2 0 0 1-2 2" />
    <path d="M14 21h1" />
    <path d="M9 21h1" />
    <path d="M5 21a2 2 0 0 1-2-2" />
    <path d="M3 14v1" />
    <path d="M3 9v1" />
  </>
);

export function SquareDashedKanbanIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquareDashedKanbanPaths}</SvgIcon>;
}

const SquareDashedMousePointerPaths = (
  <>
    <path d="M12.034 12.681a.498.498 0 0 1 .647-.647l9 3.5a.5.5 0 0 1-.033.943l-3.444 1.068a1 1 0 0 0-.66.66l-1.067 3.443a.5.5 0 0 1-.943.033z" />
    <path d="M5 3a2 2 0 0 0-2 2" />
    <path d="M19 3a2 2 0 0 1 2 2" />
    <path d="M5 21a2 2 0 0 1-2-2" />
    <path d="M9 3h1" />
    <path d="M9 21h2" />
    <path d="M14 3h1" />
    <path d="M3 9v1" />
    <path d="M21 9v2" />
    <path d="M3 14v1" />
  </>
);

export function SquareDashedMousePointerIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquareDashedMousePointerPaths}</SvgIcon>;
}

const SquareDashedTopSolidPaths = (
  <>
    <path d="M14 21h1" />
    <path d="M21 14v1" />
    <path d="M21 19a2 2 0 0 1-2 2" />
    <path d="M21 9v1" />
    <path d="M3 14v1" />
    <path d="M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2" />
    <path d="M3 9v1" />
    <path d="M5 21a2 2 0 0 1-2-2" />
    <path d="M9 21h1" />
  </>
);

export function SquareDashedTopSolidIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquareDashedTopSolidPaths}</SvgIcon>;
}

const SquareDividePaths = (
  <>
    <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
    <line x1="8" x2="16" y1="12" y2="12" />
    <line x1="12" x2="12" y1="16" y2="16" />
    <line x1="12" x2="12" y1="8" y2="8" />
  </>
);

export function SquareDivideIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquareDividePaths}</SvgIcon>;
}

const SquareDotPaths = (
  <>
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <circle cx="12" cy="12" r="1" />
  </>
);

export function SquareDotIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquareDotPaths}</SvgIcon>;
}

const SquareEqualPaths = (
  <>
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <path d="M7 10h10" />
    <path d="M7 14h10" />
  </>
);

export function SquareEqualIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquareEqualPaths}</SvgIcon>;
}

const SquareFunctionPaths = (
  <>
    <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
    <path d="M9 17c2 0 2.8-1 2.8-2.8V10c0-2 1-3.3 3.2-3" />
    <path d="M9 11.2h5.7" />
  </>
);

export function SquareFunctionIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquareFunctionPaths}</SvgIcon>;
}

const SquareKanbanPaths = (
  <>
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <path d="M8 7v7" />
    <path d="M12 7v4" />
    <path d="M16 7v9" />
  </>
);

export function SquareKanbanIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquareKanbanPaths}</SvgIcon>;
}

const SquareLibraryPaths = (
  <>
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <path d="M7 7v10" />
    <path d="M11 7v10" />
    <path d="m15 7 2 10" />
  </>
);

export function SquareLibraryIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquareLibraryPaths}</SvgIcon>;
}

const SquareMenuPaths = (
  <>
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <path d="M7 8h10" />
    <path d="M7 12h10" />
    <path d="M7 16h10" />
  </>
);

export function SquareMenuIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquareMenuPaths}</SvgIcon>;
}

const SquareMinusPaths = (
  <>
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <path d="M8 12h8" />
  </>
);

export function SquareMinusIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquareMinusPaths}</SvgIcon>;
}

const SquareMousePointerPaths = (
  <>
    <path d="M12.034 12.681a.498.498 0 0 1 .647-.647l9 3.5a.5.5 0 0 1-.033.943l-3.444 1.068a1 1 0 0 0-.66.66l-1.067 3.443a.5.5 0 0 1-.943.033z" />
    <path d="M21 11V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6" />
  </>
);

export function SquareMousePointerIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquareMousePointerPaths}</SvgIcon>;
}

const SquarePausePaths = (
  <>
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <line x1="10" x2="10" y1="15" y2="9" />
    <line x1="14" x2="14" y1="15" y2="9" />
  </>
);

export function SquarePauseIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquarePausePaths}</SvgIcon>;
}

const SquarePenPaths = (
  <>
    <path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
    <path d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z" />
  </>
);

export function SquarePenIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquarePenPaths}</SvgIcon>;
}

const SquarePercentPaths = (
  <>
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <path d="m15 9-6 6" />
    <path d="M9 9h.01" />
    <path d="M15 15h.01" />
  </>
);

export function SquarePercentIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquarePercentPaths}</SvgIcon>;
}

const SquarePiPaths = (
  <>
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <path d="M7 7h10" />
    <path d="M10 7v10" />
    <path d="M16 17a2 2 0 0 1-2-2V7" />
  </>
);

export function SquarePiIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquarePiPaths}</SvgIcon>;
}

const SquarePilcrowPaths = (
  <>
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <path d="M12 12H9.5a2.5 2.5 0 0 1 0-5H17" />
    <path d="M12 7v10" />
    <path d="M16 7v10" />
  </>
);

export function SquarePilcrowIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquarePilcrowPaths}</SvgIcon>;
}

const SquarePlayPaths = (
  <>
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <path d="M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z" />
  </>
);

export function SquarePlayIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquarePlayPaths}</SvgIcon>;
}

const SquarePlusPaths = (
  <>
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <path d="M8 12h8" />
    <path d="M12 8v8" />
  </>
);

export function SquarePlusIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquarePlusPaths}</SvgIcon>;
}

const SquarePowerPaths = (
  <>
    <path d="M12 7v4" />
    <path d="M7.998 9.003a5 5 0 1 0 8-.005" />
    <rect x="3" y="3" width="18" height="18" rx="2" />
  </>
);

export function SquarePowerIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquarePowerPaths}</SvgIcon>;
}

const SquareRadicalPaths = (
  <>
    <path d="M7 12h2l2 5 2-10h4" />
    <rect x="3" y="3" width="18" height="18" rx="2" />
  </>
);

export function SquareRadicalIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquareRadicalPaths}</SvgIcon>;
}

const SquareRoundCornerPaths = (
  <>
    <path d="M21 11a8 8 0 0 0-8-8" />
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
  </>
);

export function SquareRoundCornerIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquareRoundCornerPaths}</SvgIcon>;
}

const SquareScissorsPaths = (
  <>
    <path d="m17 17-2.18-2.18" />
    <path d="M9.56 14.44 17 7" />
    <path d="M9.56 9.56 12 12" />
    <circle cx="8.5" cy="15.5" r="1.5" />
    <circle cx="8.5" cy="8.5" r="1.5" />
    <rect x="3" y="3" width="18" height="18" rx="2" />
  </>
);

export function SquareScissorsIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquareScissorsPaths}</SvgIcon>;
}

const SquareSigmaPaths = (
  <>
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <path d="M15 9a1 1 0 0 0-.999-1H9.499a.5.5 0 0 0-.416.777l1.774 2.67a1 1 0 0 1 0 1.107l-1.774 2.67a.5.5 0 0 0 .416.776h4.602a.9.9 0 0 0 .9-.9" />
  </>
);

export function SquareSigmaIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquareSigmaPaths}</SvgIcon>;
}

const SquareSlashPaths = (
  <>
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <line x1="9" x2="15" y1="15" y2="9" />
  </>
);

export function SquareSlashIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquareSlashPaths}</SvgIcon>;
}

const SquareSplitHorizontalPaths = (
  <>
    <path d="M12 2v20" />
    <path d="M16 3h3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-3" />
    <path d="M8 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3" />
  </>
);

export function SquareSplitHorizontalIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquareSplitHorizontalPaths}</SvgIcon>;
}

const SquareSplitVerticalPaths = (
  <>
    <path d="M21 16v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-3" />
    <path d="M21 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v3" />
    <path d="M22 12H2" />
  </>
);

export function SquareSplitVerticalIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquareSplitVerticalPaths}</SvgIcon>;
}

const SquareSquarePaths = (
  <>
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <rect x="8" y="8" width="8" height="8" rx="1" />
  </>
);

export function SquareSquareIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquareSquarePaths}</SvgIcon>;
}

const SquareStackPaths = (
  <>
    <path d="M4 10c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h4c1.1 0 2 .9 2 2" />
    <path d="M10 16c-1.1 0-2-.9-2-2v-4c0-1.1.9-2 2-2h4c1.1 0 2 .9 2 2" />
    <rect width="8" height="8" x="14" y="14" rx="2" />
  </>
);

export function SquareStackIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquareStackPaths}</SvgIcon>;
}

const SquareStarPaths = (
  <>
    <path d="M11.035 7.69a1 1 0 0 1 1.909.024l.737 1.452a1 1 0 0 0 .737.535l1.634.256a1 1 0 0 1 .588 1.806l-1.172 1.168a1 1 0 0 0-.282.866l.259 1.613a1 1 0 0 1-1.541 1.134l-1.465-.75a1 1 0 0 0-.912 0l-1.465.75a1 1 0 0 1-1.539-1.133l.258-1.613a1 1 0 0 0-.282-.866l-1.156-1.153a1 1 0 0 1 .572-1.822l1.633-.256a1 1 0 0 0 .737-.535z" />
    <rect x="3" y="3" width="18" height="18" rx="2" />
  </>
);

export function SquareStarIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquareStarPaths}</SvgIcon>;
}

const SquareStopPaths = (
  <>
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <rect x="9" y="9" width="6" height="6" rx="1" />
  </>
);

export function SquareStopIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquareStopPaths}</SvgIcon>;
}

const SquareTerminalPaths = (
  <>
    <path d="m7 11 2-2-2-2" />
    <path d="M11 13h4" />
    <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
  </>
);

export function SquareTerminalIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquareTerminalPaths}</SvgIcon>;
}

const SquareUserPaths = (
  <>
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <circle cx="12" cy="10" r="3" />
    <path d="M7 21v-2a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2" />
  </>
);

export function SquareUserIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquareUserPaths}</SvgIcon>;
}

const SquareUserRoundPaths = (
  <>
    <path d="M18 21a6 6 0 0 0-12 0" />
    <circle cx="12" cy="11" r="4" />
    <rect width="18" height="18" x="3" y="3" rx="2" />
  </>
);

export function SquareUserRoundIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquareUserRoundPaths}</SvgIcon>;
}

const SquareXPaths = (
  <>
    <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
    <path d="m15 9-6 6" />
    <path d="m9 9 6 6" />
  </>
);

export function SquareXIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquareXPaths}</SvgIcon>;
}

const SquaresExcludePaths = (
  <>
    <path d="M16 12v2a2 2 0 0 1-2 2H9a1 1 0 0 0-1 1v3a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2" />
    <path d="M4 16a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3a1 1 0 0 1-1 1h-5a2 2 0 0 0-2 2v2" />
  </>
);

export function SquaresExcludeIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquaresExcludePaths}</SvgIcon>;
}

const SquaresIntersectPaths = (
  <>
    <path d="M10 22a2 2 0 0 1-2-2" />
    <path d="M14 2a2 2 0 0 1 2 2" />
    <path d="M16 22h-2" />
    <path d="M2 10V8" />
    <path d="M2 4a2 2 0 0 1 2-2" />
    <path d="M20 8a2 2 0 0 1 2 2" />
    <path d="M22 14v2" />
    <path d="M22 20a2 2 0 0 1-2 2" />
    <path d="M4 16a2 2 0 0 1-2-2" />
    <path d="M8 10a2 2 0 0 1 2-2h5a1 1 0 0 1 1 1v5a2 2 0 0 1-2 2H9a1 1 0 0 1-1-1z" />
    <path d="M8 2h2" />
  </>
);

export function SquaresIntersectIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquaresIntersectPaths}</SvgIcon>;
}

const SquaresSubtractPaths = (
  <>
    <path d="M10 22a2 2 0 0 1-2-2" />
    <path d="M16 22h-2" />
    <path d="M16 4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h3a1 1 0 0 0 1-1v-5a2 2 0 0 1 2-2h5a1 1 0 0 0 1-1z" />
    <path d="M20 8a2 2 0 0 1 2 2" />
    <path d="M22 14v2" />
    <path d="M22 20a2 2 0 0 1-2 2" />
  </>
);

export function SquaresSubtractIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquaresSubtractPaths}</SvgIcon>;
}

const SquaresUnitePaths = (
  <path d="M4 16a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3a1 1 0 0 0 1 1h3a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2v-3a1 1 0 0 0-1-1z" />
);

export function SquaresUniteIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquaresUnitePaths}</SvgIcon>;
}

const SquirclePaths = <path d="M12 3c7.2 0 9 1.8 9 9s-1.8 9-9 9-9-1.8-9-9 1.8-9 9-9" />;

export function SquircleIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquirclePaths}</SvgIcon>;
}

const SquircleDashedPaths = (
  <>
    <path d="M13.77 3.043a34 34 0 0 0-3.54 0" />
    <path d="M13.771 20.956a33 33 0 0 1-3.541.001" />
    <path d="M20.18 17.74c-.51 1.15-1.29 1.93-2.439 2.44" />
    <path d="M20.18 6.259c-.51-1.148-1.291-1.929-2.44-2.438" />
    <path d="M20.957 10.23a33 33 0 0 1 0 3.54" />
    <path d="M3.043 10.23a34 34 0 0 0 .001 3.541" />
    <path d="M6.26 20.179c-1.15-.508-1.93-1.29-2.44-2.438" />
    <path d="M6.26 3.82c-1.149.51-1.93 1.291-2.44 2.44" />
  </>
);

export function SquircleDashedIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SquircleDashedPaths}</SvgIcon>;
}

const StampPaths = (
  <>
    <path d="M14 13V8.5C14 7 15 7 15 5a3 3 0 0 0-6 0c0 2 1 2 1 3.5V13" />
    <path d="M20 15.5a2.5 2.5 0 0 0-2.5-2.5h-11A2.5 2.5 0 0 0 4 15.5V17a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1z" />
    <path d="M5 22h14" />
  </>
);

export function StampIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{StampPaths}</SvgIcon>;
}

const StarHalfPaths = (
  <path d="M12 18.338a2.1 2.1 0 0 0-.987.244L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16l2.309-4.679A.53.53 0 0 1 12 2" />
);

export function StarHalfIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{StarHalfPaths}</SvgIcon>;
}

const StarOffPaths = (
  <>
    <path d="m10.344 4.688 1.181-2.393a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.237 3.152" />
    <path d="m17.945 17.945.43 2.505a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a8 8 0 0 0 .4-.099" />
    <path d="m2 2 20 20" />
  </>
);

export function StarOffIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{StarOffPaths}</SvgIcon>;
}

const StepBackPaths = (
  <>
    <path d="M13.971 4.285A2 2 0 0 1 17 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z" />
    <path d="M21 20V4" />
  </>
);

export function StepBackIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{StepBackPaths}</SvgIcon>;
}

const StepForwardPaths = (
  <>
    <path d="M10.029 4.285A2 2 0 0 0 7 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z" />
    <path d="M3 4v16" />
  </>
);

export function StepForwardIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{StepForwardPaths}</SvgIcon>;
}

const StickerPaths = (
  <>
    <path d="M21 9a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 15 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2z" />
    <path d="M15 3v5a1 1 0 0 0 1 1h5" />
    <path d="M8 13h.01" />
    <path d="M16 13h.01" />
    <path d="M10 16s.8 1 2 1c1.3 0 2-1 2-1" />
  </>
);

export function StickerIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{StickerPaths}</SvgIcon>;
}

const StickyNotePaths = (
  <>
    <path d="M21 9a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 15 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2z" />
    <path d="M15 3v5a1 1 0 0 0 1 1h5" />
  </>
);

export function StickyNoteIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{StickyNotePaths}</SvgIcon>;
}

const StorePaths = (
  <>
    <path d="M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5" />
    <path d="M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244" />
    <path d="M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05" />
  </>
);

export function StoreIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{StorePaths}</SvgIcon>;
}

const StretchHorizontalPaths = (
  <>
    <rect width="20" height="6" x="2" y="4" rx="2" />
    <rect width="20" height="6" x="2" y="14" rx="2" />
  </>
);

export function StretchHorizontalIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{StretchHorizontalPaths}</SvgIcon>;
}

const StretchVerticalPaths = (
  <>
    <rect width="6" height="20" x="4" y="2" rx="2" />
    <rect width="6" height="20" x="14" y="2" rx="2" />
  </>
);

export function StretchVerticalIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{StretchVerticalPaths}</SvgIcon>;
}

const StrikethroughPaths = (
  <>
    <path d="M16 4H9a3 3 0 0 0-2.83 4" />
    <path d="M14 12a4 4 0 0 1 0 8H6" />
    <line x1="4" x2="20" y1="12" y2="12" />
  </>
);

export function StrikethroughIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{StrikethroughPaths}</SvgIcon>;
}

const SubscriptPaths = (
  <>
    <path d="m4 5 8 8" />
    <path d="m12 5-8 8" />
    <path d="M20 19h-4c0-1.5.44-2 1.5-2.5S20 15.33 20 14c0-.47-.17-.93-.48-1.29a2.11 2.11 0 0 0-2.62-.44c-.42.24-.74.62-.9 1.07" />
  </>
);

export function SubscriptIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SubscriptPaths}</SvgIcon>;
}

const SunMoonPaths = (
  <>
    <path d="M12 2v2" />
    <path d="M14.837 16.385a6 6 0 1 1-7.223-7.222c.624-.147.97.66.715 1.248a4 4 0 0 0 5.26 5.259c.589-.255 1.396.09 1.248.715" />
    <path d="M16 12a4 4 0 0 0-4-4" />
    <path d="m19 5-1.256 1.256" />
    <path d="M20 12h2" />
  </>
);

export function SunMoonIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SunMoonPaths}</SvgIcon>;
}

const SuperscriptPaths = (
  <>
    <path d="m4 19 8-8" />
    <path d="m12 19-8-8" />
    <path d="M20 12h-4c0-1.5.442-2 1.5-2.5S20 8.334 20 7.002c0-.472-.17-.93-.484-1.29a2.105 2.105 0 0 0-2.617-.436c-.42.239-.738.614-.899 1.06" />
  </>
);

export function SuperscriptIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SuperscriptPaths}</SvgIcon>;
}

const SwatchBookPaths = (
  <>
    <path d="M11 17a4 4 0 0 1-8 0V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2Z" />
    <path d="M16.7 13H19a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H7" />
    <path d="M7 17h.01" />
    <path d="m11 8 2.3-2.3a2.4 2.4 0 0 1 3.404.004L18.6 7.6a2.4 2.4 0 0 1 .026 3.434L9.9 19.8" />
  </>
);

export function SwatchBookIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SwatchBookPaths}</SvgIcon>;
}

const SwissFrancPaths = (
  <>
    <path d="M10 10h7" />
    <path d="M10 20V5a1 1 0 0 1 1-1h7" />
    <path d="M6 16h9" />
  </>
);

export function SwissFrancIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SwissFrancPaths}</SvgIcon>;
}

const SwitchCameraPaths = (
  <>
    <path d="M11 19H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h5" />
    <path d="M13 5h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-5" />
    <circle cx="12" cy="12" r="3" />
    <path d="m18 22-3-3 3-3" />
    <path d="m6 2 3 3-3 3" />
  </>
);

export function SwitchCameraIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{SwitchCameraPaths}</SvgIcon>;
}

const TableCellsMergePaths = (
  <>
    <path d="M12 21v-6" />
    <path d="M12 9V3" />
    <path d="M3 15h18" />
    <path d="M3 9h18" />
    <rect width="18" height="18" x="3" y="3" rx="2" />
  </>
);

export function TableCellsMergeIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{TableCellsMergePaths}</SvgIcon>;
}

const TableCellsSplitPaths = (
  <>
    <path d="M12 15V9" />
    <path d="M3 15h18" />
    <path d="M3 9h18" />
    <rect width="18" height="18" x="3" y="3" rx="2" />
  </>
);

export function TableCellsSplitIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{TableCellsSplitPaths}</SvgIcon>;
}

const TableColumnsSplitPaths = (
  <>
    <path d="M14 14v2" />
    <path d="M14 20v2" />
    <path d="M14 2v2" />
    <path d="M14 8v2" />
    <path d="M2 15h8" />
    <path d="M2 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H2" />
    <path d="M2 9h8" />
    <path d="M22 15h-4" />
    <path d="M22 3h-2a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h2" />
    <path d="M22 9h-4" />
    <path d="M5 3v18" />
  </>
);

export function TableColumnsSplitIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{TableColumnsSplitPaths}</SvgIcon>;
}

const TableOfContentsPaths = (
  <>
    <path d="M16 5H3" />
    <path d="M16 12H3" />
    <path d="M16 19H3" />
    <path d="M21 5h.01" />
    <path d="M21 12h.01" />
    <path d="M21 19h.01" />
  </>
);

export function TableOfContentsIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{TableOfContentsPaths}</SvgIcon>;
}

const TablePropertiesPaths = (
  <>
    <path d="M15 3v18" />
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <path d="M21 9H3" />
    <path d="M21 15H3" />
  </>
);

export function TablePropertiesIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{TablePropertiesPaths}</SvgIcon>;
}

const TableRowsSplitPaths = (
  <>
    <path d="M14 10h2" />
    <path d="M15 22v-8" />
    <path d="M15 2v4" />
    <path d="M2 10h2" />
    <path d="M20 10h2" />
    <path d="M3 19h18" />
    <path d="M3 22v-6a2 2 135 0 1 2-2h14a2 2 45 0 1 2 2v6" />
    <path d="M3 2v2a2 2 45 0 0 2 2h14a2 2 135 0 0 2-2V2" />
    <path d="M8 10h2" />
    <path d="M9 22v-8" />
    <path d="M9 2v4" />
  </>
);

export function TableRowsSplitIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{TableRowsSplitPaths}</SvgIcon>;
}

const TabletPaths = (
  <>
    <rect width="16" height="20" x="4" y="2" rx="2" ry="2" />
    <line x1="12" x2="12.01" y1="18" y2="18" />
  </>
);

export function TabletIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{TabletPaths}</SvgIcon>;
}

const TabletSmartphonePaths = (
  <>
    <path d="M5 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2h-4.4" />
    <path d="M7 18h.01" />
    <rect x="3" y="8" width="8" height="14" rx="2" />
  </>
);

export function TabletSmartphoneIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{TabletSmartphonePaths}</SvgIcon>;
}

const TagsPaths = (
  <>
    <path d="M13.172 2a2 2 0 0 1 1.414.586l6.71 6.71a2.4 2.4 0 0 1 0 3.408l-4.592 4.592a2.4 2.4 0 0 1-3.408 0l-6.71-6.71A2 2 0 0 1 6 9.172V3a1 1 0 0 1 1-1z" />
    <path d="M2 7v6.172a2 2 0 0 0 .586 1.414l6.71 6.71a2.4 2.4 0 0 0 3.191.193" />
    <circle cx="10.5" cy="6.5" r=".5" fill="currentColor" />
  </>
);

export function TagsIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{TagsPaths}</SvgIcon>;
}

const TangentPaths = (
  <>
    <circle cx="17" cy="4" r="2" />
    <path d="M15.59 5.41 5.41 15.59" />
    <circle cx="4" cy="17" r="2" />
    <path d="M12 22s-4-9-1.5-11.5S22 12 22 12" />
  </>
);

export function TangentIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{TangentPaths}</SvgIcon>;
}

const TextAlignJustifyPaths = (
  <>
    <path d="M3 5h18" />
    <path d="M3 12h18" />
    <path d="M3 19h18" />
  </>
);

export function TextAlignJustifyIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{TextAlignJustifyPaths}</SvgIcon>;
}

const TextCursorPaths = (
  <>
    <path d="M17 22h-1a4 4 0 0 1-4-4V6a4 4 0 0 1 4-4h1" />
    <path d="M7 22h1a4 4 0 0 0 4-4" />
    <path d="M7 2h1a4 4 0 0 1 4 4" />
  </>
);

export function TextCursorIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{TextCursorPaths}</SvgIcon>;
}

const TextCursorInputPaths = (
  <>
    <path d="M12 20h-1a2 2 0 0 1-2-2 2 2 0 0 1-2 2H6" />
    <path d="M13 8h7a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-7" />
    <path d="M5 16H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h1" />
    <path d="M6 4h1a2 2 0 0 1 2 2 2 2 0 0 1 2-2h1" />
    <path d="M9 6v12" />
  </>
);

export function TextCursorInputIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{TextCursorInputPaths}</SvgIcon>;
}

const TextInitialPaths = (
  <>
    <path d="M15 5h6" />
    <path d="M15 12h6" />
    <path d="M3 19h18" />
    <path d="m3 12 3.553-7.724a.5.5 0 0 1 .894 0L11 12" />
    <path d="M3.92 10h6.16" />
  </>
);

export function TextInitialIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{TextInitialPaths}</SvgIcon>;
}

const TextQuotePaths = (
  <>
    <path d="M17 5H3" />
    <path d="M21 12H8" />
    <path d="M21 19H8" />
    <path d="M3 12v7" />
  </>
);

export function TextQuoteIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{TextQuotePaths}</SvgIcon>;
}

const TextSearchPaths = (
  <>
    <path d="M21 5H3" />
    <path d="M10 12H3" />
    <path d="M10 19H3" />
    <circle cx="17" cy="15" r="3" />
    <path d="m21 19-1.9-1.9" />
  </>
);

export function TextSearchIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{TextSearchPaths}</SvgIcon>;
}

const TextSelectPaths = (
  <>
    <path d="M14 21h1" />
    <path d="M14 3h1" />
    <path d="M19 3a2 2 0 0 1 2 2" />
    <path d="M21 14v1" />
    <path d="M21 19a2 2 0 0 1-2 2" />
    <path d="M21 9v1" />
    <path d="M3 14v1" />
    <path d="M3 9v1" />
    <path d="M5 21a2 2 0 0 1-2-2" />
    <path d="M5 3a2 2 0 0 0-2 2" />
    <path d="M7 12h10" />
    <path d="M7 16h6" />
    <path d="M7 8h8" />
    <path d="M9 21h1" />
    <path d="M9 3h1" />
  </>
);

export function TextSelectIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{TextSelectPaths}</SvgIcon>;
}

const TextWrapPaths = (
  <>
    <path d="m16 16-3 3 3 3" />
    <path d="M3 12h14.5a1 1 0 0 1 0 7H13" />
    <path d="M3 19h6" />
    <path d="M3 5h18" />
  </>
);

export function TextWrapIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{TextWrapPaths}</SvgIcon>;
}

const TicketPaths = (
  <>
    <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
    <path d="M13 5v2" />
    <path d="M13 17v2" />
    <path d="M13 11v2" />
  </>
);

export function TicketIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{TicketPaths}</SvgIcon>;
}

const TicketCheckPaths = (
  <>
    <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
    <path d="m9 12 2 2 4-4" />
  </>
);

export function TicketCheckIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{TicketCheckPaths}</SvgIcon>;
}

const TicketMinusPaths = (
  <>
    <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
    <path d="M9 12h6" />
  </>
);

export function TicketMinusIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{TicketMinusPaths}</SvgIcon>;
}

const TicketPercentPaths = (
  <>
    <path d="M2 9a3 3 0 1 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 1 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
    <path d="M9 9h.01" />
    <path d="m15 9-6 6" />
    <path d="M15 15h.01" />
  </>
);

export function TicketPercentIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{TicketPercentPaths}</SvgIcon>;
}

const TicketPlusPaths = (
  <>
    <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
    <path d="M9 12h6" />
    <path d="M12 9v6" />
  </>
);

export function TicketPlusIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{TicketPlusPaths}</SvgIcon>;
}

const TicketSlashPaths = (
  <>
    <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
    <path d="m9.5 14.5 5-5" />
  </>
);

export function TicketSlashIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{TicketSlashPaths}</SvgIcon>;
}

const TicketXPaths = (
  <>
    <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
    <path d="m9.5 14.5 5-5" />
    <path d="m9.5 9.5 5 5" />
  </>
);

export function TicketXIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{TicketXPaths}</SvgIcon>;
}

const TicketsPaths = (
  <>
    <path d="m3.173 8.18 11-5a2 2 0 0 1 2.647.993L18.56 8" />
    <path d="M6 10V8" />
    <path d="M6 14v1" />
    <path d="M6 19v2" />
    <rect x="2" y="8" width="20" height="13" rx="2" />
  </>
);

export function TicketsIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{TicketsPaths}</SvgIcon>;
}

const TimerOffPaths = (
  <>
    <path d="M10 2h4" />
    <path d="M4.6 11a8 8 0 0 0 1.7 8.7 8 8 0 0 0 8.7 1.7" />
    <path d="M7.4 7.4a8 8 0 0 1 10.3 1 8 8 0 0 1 .9 10.2" />
    <path d="m2 2 20 20" />
    <path d="M12 12v-2" />
  </>
);

export function TimerOffIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{TimerOffPaths}</SvgIcon>;
}

const TimerResetPaths = (
  <>
    <path d="M10 2h4" />
    <path d="M12 14v-4" />
    <path d="M4 13a8 8 0 0 1 8-7 8 8 0 1 1-5.3 14L4 17.6" />
    <path d="M9 17H4v5" />
  </>
);

export function TimerResetIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{TimerResetPaths}</SvgIcon>;
}

const ToggleLeftPaths = (
  <>
    <circle cx="9" cy="12" r="3" />
    <rect width="20" height="14" x="2" y="5" rx="7" />
  </>
);

export function ToggleLeftIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ToggleLeftPaths}</SvgIcon>;
}

const ToggleRightPaths = (
  <>
    <circle cx="15" cy="12" r="3" />
    <rect width="20" height="14" x="2" y="5" rx="7" />
  </>
);

export function ToggleRightIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ToggleRightPaths}</SvgIcon>;
}

const ToolCasePaths = (
  <>
    <path d="M10 15h4" />
    <path d="m14.5 4.058.571-1.429a1 1 0 0 1 1.3-.558l5 2a1 1 0 0 1 .549.534.88.88 0 0 1 .01.765l-2.332 5.83" />
    <path d="M15.634 11a2 2 0 0 0-.186-.34l-1.17-1.757 1.31-1.656a2 2 0 0 0-2.109-3.165l-2.032.57-1.17-1.758a2 2 0 0 0-3.664 1.028l-.086 2.11-2.032.568a2 2 0 0 0-.155 3.8l1.617.6" />
    <path d="M4 12.006A1 1 0 0 1 4.994 11H19a1 1 0 0 1 1 1v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" />
  </>
);

export function ToolCaseIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ToolCasePaths}</SvgIcon>;
}

const TouchpadPaths = (
  <>
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="M2 14h20" />
    <path d="M12 20v-6" />
  </>
);

export function TouchpadIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{TouchpadPaths}</SvgIcon>;
}

const TouchpadOffPaths = (
  <>
    <path d="M12 20v-6" />
    <path d="M19.656 14H22" />
    <path d="M2 14h12" />
    <path d="m2 2 20 20" />
    <path d="M20 20H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2" />
    <path d="M9.656 4H20a2 2 0 0 1 2 2v10.344" />
  </>
);

export function TouchpadOffIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{TouchpadOffPaths}</SvgIcon>;
}

const TrafficConePaths = (
  <>
    <path d="M16.05 10.966a5 2.5 0 0 1-8.1 0" />
    <path d="m16.923 14.049 4.48 2.04a1 1 0 0 1 .001 1.831l-8.574 3.9a2 2 0 0 1-1.66 0l-8.574-3.91a1 1 0 0 1 0-1.83l4.484-2.04" />
    <path d="M16.949 14.14a5 2.5 0 1 1-9.9 0L10.063 3.5a2 2 0 0 1 3.874 0z" />
    <path d="M9.194 6.57a5 2.5 0 0 0 5.61 0" />
  </>
);

export function TrafficConeIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{TrafficConePaths}</SvgIcon>;
}

const TrainFrontPaths = (
  <>
    <path d="M8 3.1V7a4 4 0 0 0 8 0V3.1" />
    <path d="m9 15-1-1" />
    <path d="m15 15 1-1" />
    <path d="M9 19c-2.8 0-5-2.2-5-5v-4a8 8 0 0 1 16 0v4c0 2.8-2.2 5-5 5Z" />
    <path d="m8 19-2 3" />
    <path d="m16 19 2 3" />
  </>
);

export function TrainFrontIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{TrainFrontPaths}</SvgIcon>;
}

const TrainFrontTunnelPaths = (
  <>
    <path d="M2 22V12a10 10 0 1 1 20 0v10" />
    <path d="M15 6.8v1.4a3 2.8 0 1 1-6 0V6.8" />
    <path d="M10 15h.01" />
    <path d="M14 15h.01" />
    <path d="M10 19a4 4 0 0 1-4-4v-3a6 6 0 1 1 12 0v3a4 4 0 0 1-4 4Z" />
    <path d="m9 19-2 3" />
    <path d="m15 19 2 3" />
  </>
);

export function TrainFrontTunnelIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{TrainFrontTunnelPaths}</SvgIcon>;
}

const TrainTrackPaths = (
  <>
    <path d="M2 17 17 2" />
    <path d="m2 14 8 8" />
    <path d="m5 11 8 8" />
    <path d="m8 8 8 8" />
    <path d="m11 5 8 8" />
    <path d="m14 2 8 8" />
    <path d="M7 22 22 7" />
  </>
);

export function TrainTrackIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{TrainTrackPaths}</SvgIcon>;
}

const TrendingUpDownPaths = (
  <>
    <path d="M14.828 14.828 21 21" />
    <path d="M21 16v5h-5" />
    <path d="m21 3-9 9-4-4-6 6" />
    <path d="M21 8V3h-5" />
  </>
);

export function TrendingUpDownIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{TrendingUpDownPaths}</SvgIcon>;
}

const TrianglePaths = (
  <path d="M13.73 4a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
);

export function TriangleIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{TrianglePaths}</SvgIcon>;
}

const TriangleAlertPaths = (
  <>
    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
    <path d="M12 9v4" />
    <path d="M12 17h.01" />
  </>
);

export function TriangleAlertIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{TriangleAlertPaths}</SvgIcon>;
}

const TriangleDashedPaths = (
  <>
    <path d="M10.17 4.193a2 2 0 0 1 3.666.013" />
    <path d="M14 21h2" />
    <path d="m15.874 7.743 1 1.732" />
    <path d="m18.849 12.952 1 1.732" />
    <path d="M21.824 18.18a2 2 0 0 1-1.835 2.824" />
    <path d="M4.024 21a2 2 0 0 1-1.839-2.839" />
    <path d="m5.136 12.952-1 1.732" />
    <path d="M8 21h2" />
    <path d="m8.102 7.743-1 1.732" />
  </>
);

export function TriangleDashedIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{TriangleDashedPaths}</SvgIcon>;
}

const TriangleRightPaths = (
  <path d="M22 18a2 2 0 0 1-2 2H3c-1.1 0-1.3-.6-.4-1.3L20.4 4.3c.9-.7 1.6-.4 1.6.7Z" />
);

export function TriangleRightIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{TriangleRightPaths}</SvgIcon>;
}

const TruckElectricPaths = (
  <>
    <path d="M14 19V7a2 2 0 0 0-2-2H9" />
    <path d="M15 19H9" />
    <path d="M19 19h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62L18.3 9.38a1 1 0 0 0-.78-.38H14" />
    <path d="M2 13v5a1 1 0 0 0 1 1h2" />
    <path d="M4 3 2.15 5.15a.495.495 0 0 0 .35.86h2.15a.47.47 0 0 1 .35.86L3 9.02" />
    <circle cx="17" cy="19" r="2" />
    <circle cx="7" cy="19" r="2" />
  </>
);

export function TruckElectricIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{TruckElectricPaths}</SvgIcon>;
}

const TurkishLiraPaths = (
  <>
    <path d="m14 10-8 4" />
    <path d="M14 5 6 9" />
    <path d="M18 12a8 8 0 0 1-7.003 7.937c-.547.07-.997-.385-.997-.937V4" />
  </>
);

export function TurkishLiraIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{TurkishLiraPaths}</SvgIcon>;
}

const TvPaths = (
  <>
    <path d="m17 2-5 5-5-5" />
    <rect width="20" height="15" x="2" y="7" rx="2" />
  </>
);

export function TvIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{TvPaths}</SvgIcon>;
}

const TvMinimalPaths = (
  <>
    <path d="M7 21h10" />
    <rect width="20" height="14" x="2" y="3" rx="2" />
  </>
);

export function TvMinimalIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{TvMinimalPaths}</SvgIcon>;
}

const TvMinimalPlayPaths = (
  <>
    <path d="M15.033 9.44a.647.647 0 0 1 0 1.12l-4.065 2.352a.645.645 0 0 1-.968-.56V7.648a.645.645 0 0 1 .967-.56z" />
    <path d="M7 21h10" />
    <rect width="20" height="14" x="2" y="3" rx="2" />
  </>
);

export function TvMinimalPlayIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{TvMinimalPlayPaths}</SvgIcon>;
}

const TypeOutlinePaths = (
  <path d="M14 16.5a.5.5 0 0 0 .5.5h.5a2 2 0 0 1 0 4H9a2 2 0 0 1 0-4h.5a.5.5 0 0 0 .5-.5v-9a.5.5 0 0 0-.5-.5h-3a.5.5 0 0 0-.5.5V8a2 2 0 0 1-4 0V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v3a2 2 0 0 1-4 0v-.5a.5.5 0 0 0-.5-.5h-3a.5.5 0 0 0-.5.5Z" />
);

export function TypeOutlineIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{TypeOutlinePaths}</SvgIcon>;
}

const UndoDotPaths = (
  <>
    <path d="M21 17a9 9 0 0 0-15-6.7L3 13" />
    <path d="M3 7v6h6" />
    <circle cx="12" cy="17" r="1" />
  </>
);

export function UndoDotIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{UndoDotPaths}</SvgIcon>;
}

const UnfoldHorizontalPaths = (
  <>
    <path d="M12 10V8" />
    <path d="M12 16v-2" />
    <path d="M12 22v-2" />
    <path d="M12 4V2" />
    <path d="m19 15 3-3-3-3" />
    <path d="M22 12h-6" />
    <path d="m5 15-3-3 3-3" />
    <path d="M8 12H2" />
  </>
);

export function UnfoldHorizontalIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{UnfoldHorizontalPaths}</SvgIcon>;
}

const UnfoldVerticalPaths = (
  <>
    <path d="M10 12H8" />
    <path d="M12 16v6" />
    <path d="M12 2v6" />
    <path d="M16 12h-2" />
    <path d="M22 12h-2" />
    <path d="M4 12H2" />
    <path d="m9 19 3 3 3-3" />
    <path d="m9 5 3-3 3 3" />
  </>
);

export function UnfoldVerticalIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{UnfoldVerticalPaths}</SvgIcon>;
}

const UngroupPaths = (
  <>
    <rect x="11" y="14" width="10" height="7" rx="2" />
    <rect x="3" y="3" width="10" height="7" rx="2" />
  </>
);

export function UngroupIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{UngroupPaths}</SvgIcon>;
}

const UniversityPaths = (
  <>
    <path d="M14 21v-3a2 2 0 0 0-4 0v3" />
    <path d="M18 12h.01" />
    <path d="M18 16h.01" />
    <path d="M22 7a1 1 0 0 0-1-1h-2a2 2 0 0 1-1.143-.359L13.143 2.36a2 2 0 0 0-2.286-.001L6.143 5.64A2 2 0 0 1 5 6H3a1 1 0 0 0-1 1v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2z" />
    <path d="M6 12h.01" />
    <path d="M6 16h.01" />
    <circle cx="12" cy="10" r="2" />
  </>
);

export function UniversityIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{UniversityPaths}</SvgIcon>;
}

const UnplugPaths = (
  <>
    <path d="m19 5 3-3" />
    <path d="m2 22 3-3" />
    <path d="M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4Z" />
    <path d="M7.5 13.5 10 11" />
    <path d="M10.5 16.5 13 14" />
    <path d="m12 6 6 6 2.3-2.3a2.4 2.4 0 0 0 0-3.4l-2.6-2.6a2.4 2.4 0 0 0-3.4 0Z" />
  </>
);

export function UnplugIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{UnplugPaths}</SvgIcon>;
}

const UsbPaths = (
  <>
    <circle cx="10" cy="7" r="1" />
    <circle cx="4" cy="20" r="1" />
    <path d="M4.7 19.3 19 5" />
    <path d="m21 3-3 1 2 2Z" />
    <path d="M9.26 7.68 5 12l2 5" />
    <path d="m10 14 5 2 3.5-3.5" />
    <path d="m18 12 1-1 1 1-1 1Z" />
  </>
);

export function UsbIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{UsbPaths}</SvgIcon>;
}

const UserCogPaths = (
  <>
    <path d="M10 15H6a4 4 0 0 0-4 4v2" />
    <path d="m14.305 16.53.923-.382" />
    <path d="m15.228 13.852-.923-.383" />
    <path d="m16.852 12.228-.383-.923" />
    <path d="m16.852 17.772-.383.924" />
    <path d="m19.148 12.228.383-.923" />
    <path d="m19.53 18.696-.382-.924" />
    <path d="m20.772 13.852.924-.383" />
    <path d="m20.772 16.148.924.383" />
    <circle cx="18" cy="15" r="3" />
    <circle cx="9" cy="7" r="4" />
  </>
);

export function UserCogIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{UserCogPaths}</SvgIcon>;
}

const UserLockPaths = (
  <>
    <path d="M19 16v-2a2 2 0 0 0-4 0v2" />
    <path d="M9.5 15H7a4 4 0 0 0-4 4v2" />
    <circle cx="10" cy="7" r="4" />
    <rect x="13" y="16" width="8" height="5" rx=".899" />
  </>
);

export function UserLockIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{UserLockPaths}</SvgIcon>;
}

const UserMinusPaths = (
  <>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <line x1="22" x2="16" y1="11" y2="11" />
  </>
);

export function UserMinusIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{UserMinusPaths}</SvgIcon>;
}

const UserPenPaths = (
  <>
    <path d="M11.5 15H7a4 4 0 0 0-4 4v2" />
    <path d="M21.378 16.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" />
    <circle cx="10" cy="7" r="4" />
  </>
);

export function UserPenIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{UserPenPaths}</SvgIcon>;
}

const UserRoundPaths = (
  <>
    <circle cx="12" cy="8" r="5" />
    <path d="M20 21a8 8 0 0 0-16 0" />
  </>
);

export function UserRoundIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{UserRoundPaths}</SvgIcon>;
}

const UserRoundCheckPaths = (
  <>
    <path d="M2 21a8 8 0 0 1 13.292-6" />
    <circle cx="10" cy="8" r="5" />
    <path d="m16 19 2 2 4-4" />
  </>
);

export function UserRoundCheckIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{UserRoundCheckPaths}</SvgIcon>;
}

const UserRoundCogPaths = (
  <>
    <path d="m14.305 19.53.923-.382" />
    <path d="m15.228 16.852-.923-.383" />
    <path d="m16.852 15.228-.383-.923" />
    <path d="m16.852 20.772-.383.924" />
    <path d="m19.148 15.228.383-.923" />
    <path d="m19.53 21.696-.382-.924" />
    <path d="M2 21a8 8 0 0 1 10.434-7.62" />
    <path d="m20.772 16.852.924-.383" />
    <path d="m20.772 19.148.924.383" />
    <circle cx="10" cy="8" r="5" />
    <circle cx="18" cy="18" r="3" />
  </>
);

export function UserRoundCogIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{UserRoundCogPaths}</SvgIcon>;
}

const UserRoundMinusPaths = (
  <>
    <path d="M2 21a8 8 0 0 1 13.292-6" />
    <circle cx="10" cy="8" r="5" />
    <path d="M22 19h-6" />
  </>
);

export function UserRoundMinusIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{UserRoundMinusPaths}</SvgIcon>;
}

const UserRoundPenPaths = (
  <>
    <path d="M2 21a8 8 0 0 1 10.821-7.487" />
    <path d="M21.378 16.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" />
    <circle cx="10" cy="8" r="5" />
  </>
);

export function UserRoundPenIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{UserRoundPenPaths}</SvgIcon>;
}

const UserRoundPlusPaths = (
  <>
    <path d="M2 21a8 8 0 0 1 13.292-6" />
    <circle cx="10" cy="8" r="5" />
    <path d="M19 16v6" />
    <path d="M22 19h-6" />
  </>
);

export function UserRoundPlusIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{UserRoundPlusPaths}</SvgIcon>;
}

const UserRoundSearchPaths = (
  <>
    <circle cx="10" cy="8" r="5" />
    <path d="M2 21a8 8 0 0 1 10.434-7.62" />
    <circle cx="18" cy="18" r="3" />
    <path d="m22 22-1.9-1.9" />
  </>
);

export function UserRoundSearchIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{UserRoundSearchPaths}</SvgIcon>;
}

const UserRoundXPaths = (
  <>
    <path d="m16.5 16.5 5 5" />
    <path d="M2 21a8 8 0 0 1 11.531-7.18" />
    <path d="m21.5 16.5-5 5" />
    <circle cx="10" cy="8" r="5" />
  </>
);

export function UserRoundXIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{UserRoundXPaths}</SvgIcon>;
}

const UserSearchPaths = (
  <>
    <circle cx="10" cy="7" r="4" />
    <path d="M10.3 15H7a4 4 0 0 0-4 4v2" />
    <circle cx="17" cy="17" r="3" />
    <path d="m21 21-1.9-1.9" />
  </>
);

export function UserSearchIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{UserSearchPaths}</SvgIcon>;
}

const UserStarPaths = (
  <>
    <path d="M16.051 12.616a1 1 0 0 1 1.909.024l.737 1.452a1 1 0 0 0 .737.535l1.634.256a1 1 0 0 1 .588 1.806l-1.172 1.168a1 1 0 0 0-.282.866l.259 1.613a1 1 0 0 1-1.541 1.134l-1.465-.75a1 1 0 0 0-.912 0l-1.465.75a1 1 0 0 1-1.539-1.133l.258-1.613a1 1 0 0 0-.282-.866l-1.156-1.153a1 1 0 0 1 .572-1.822l1.633-.256a1 1 0 0 0 .737-.535z" />
    <path d="M8 15H7a4 4 0 0 0-4 4v2" />
    <circle cx="10" cy="7" r="4" />
  </>
);

export function UserStarIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{UserStarPaths}</SvgIcon>;
}

const UserXPaths = (
  <>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <line x1="17" x2="22" y1="8" y2="13" />
    <line x1="22" x2="17" y1="8" y2="13" />
  </>
);

export function UserXIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{UserXPaths}</SvgIcon>;
}

const UsersRoundPaths = (
  <>
    <path d="M18 21a8 8 0 0 0-16 0" />
    <circle cx="10" cy="8" r="5" />
    <path d="M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3" />
  </>
);

export function UsersRoundIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{UsersRoundPaths}</SvgIcon>;
}

const UtilityPolePaths = (
  <>
    <path d="M12 2v20" />
    <path d="M2 5h20" />
    <path d="M3 3v2" />
    <path d="M7 3v2" />
    <path d="M17 3v2" />
    <path d="M21 3v2" />
    <path d="m19 5-7 7-7-7" />
  </>
);

export function UtilityPoleIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{UtilityPolePaths}</SvgIcon>;
}

const VariablePaths = (
  <>
    <path d="M8 21s-4-3-4-9 4-9 4-9" />
    <path d="M16 3s4 3 4 9-4 9-4 9" />
    <line x1="15" x2="9" y1="9" y2="15" />
    <line x1="9" x2="15" y1="9" y2="15" />
  </>
);

export function VariableIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{VariablePaths}</SvgIcon>;
}

const VaultPaths = (
  <>
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <circle cx="7.5" cy="7.5" r=".5" fill="currentColor" />
    <path d="m7.9 7.9 2.7 2.7" />
    <circle cx="16.5" cy="7.5" r=".5" fill="currentColor" />
    <path d="m13.4 10.6 2.7-2.7" />
    <circle cx="7.5" cy="16.5" r=".5" fill="currentColor" />
    <path d="m7.9 16.1 2.7-2.7" />
    <circle cx="16.5" cy="16.5" r=".5" fill="currentColor" />
    <path d="m13.4 13.4 2.7 2.7" />
    <circle cx="12" cy="12" r="2" />
  </>
);

export function VaultIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{VaultPaths}</SvgIcon>;
}

const VectorSquarePaths = (
  <>
    <path d="M17.055 4.533a24 24 0 0 0-10.11 0" />
    <path d="M19.467 17.055a24 24 0 0 0 0-10.11" />
    <path d="M4.533 6.945a24 24 0 0 0 0 10.11" />
    <path d="M6.945 19.467a24 24 0 0 0 10.11 0" />
    <circle cx="19" cy="19" r="2" />
    <circle cx="19" cy="5" r="2" />
    <circle cx="5" cy="19" r="2" />
    <circle cx="5" cy="5" r="2" />
  </>
);

export function VectorSquareIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{VectorSquarePaths}</SvgIcon>;
}

const VibratePaths = (
  <>
    <path d="m2 8 2 2-2 2 2 2-2 2" />
    <path d="m22 8-2 2 2 2-2 2 2 2" />
    <rect x="8" y="5" width="8" height="14" rx="2" />
  </>
);

export function VibrateIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{VibratePaths}</SvgIcon>;
}

const VibrateOffPaths = (
  <>
    <path d="M10.657 5H14a2 2 0 0 1 2 2v3.343" />
    <path d="M16 16v1a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V8" />
    <path d="m2 2 20 20" />
    <path d="m2 8 2 2-2 2 2 2-2 2" />
    <path d="m22 8-2 2 2 2-2 2 2 2" />
  </>
);

export function VibrateOffIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{VibrateOffPaths}</SvgIcon>;
}

const VideoOffPaths = (
  <>
    <path d="M10.66 6H14a2 2 0 0 1 2 2v2.5l5.248-3.062A.5.5 0 0 1 22 7.87v8.196" />
    <path d="M16 16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2" />
    <path d="m2 2 20 20" />
  </>
);

export function VideoOffIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{VideoOffPaths}</SvgIcon>;
}

const ViewPaths = (
  <>
    <path d="M21 17v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2" />
    <path d="M21 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2" />
    <circle cx="12" cy="12" r="1" />
    <path d="M18.944 12.33a1 1 0 0 0 0-.66 7.5 7.5 0 0 0-13.888 0 1 1 0 0 0 0 .66 7.5 7.5 0 0 0 13.888 0" />
  </>
);

export function ViewIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ViewPaths}</SvgIcon>;
}

const VoicemailPaths = (
  <>
    <circle cx="6" cy="12" r="4" />
    <circle cx="18" cy="12" r="4" />
    <line x1="6" x2="18" y1="16" y2="16" />
  </>
);

export function VoicemailIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{VoicemailPaths}</SvgIcon>;
}

const VolumeOffPaths = (
  <>
    <path d="M16 9a5 5 0 0 1 .95 2.293" />
    <path d="M19.364 5.636a9 9 0 0 1 1.889 9.96" />
    <path d="m2 2 20 20" />
    <path d="m7 7-.587.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298V11" />
    <path d="M9.828 4.172A.686.686 0 0 1 11 4.657v.686" />
  </>
);

export function VolumeOffIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{VolumeOffPaths}</SvgIcon>;
}

const VotePaths = (
  <>
    <path d="m9 12 2 2 4-4" />
    <path d="M5 7c0-1.1.9-2 2-2h10a2 2 0 0 1 2 2v12H5z" />
    <path d="M22 19H2" />
  </>
);

export function VoteIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{VotePaths}</SvgIcon>;
}

const WalletCardsPaths = (
  <>
    <path d="M3 11h3.75a2 2 0 0 1 1.6.8l.45.6a4 4 0 0 0 6.4 0l.45-.6a2 2 0 0 1 1.6-.8H21" />
    <path d="M3 7h18" />
    <rect x="3" y="3" width="18" height="18" rx="2" />
  </>
);

export function WalletCardsIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{WalletCardsPaths}</SvgIcon>;
}

const WalletMinimalPaths = (
  <>
    <path d="M17 14h.01" />
    <path d="M7 7h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14" />
  </>
);

export function WalletMinimalIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{WalletMinimalPaths}</SvgIcon>;
}

const WallpaperPaths = (
  <>
    <path d="M12 17v4" />
    <path d="M8 21h8" />
    <path d="m9 17 6.1-6.1a2 2 0 0 1 2.81.01L22 15" />
    <circle cx="8" cy="9" r="2" />
    <rect x="2" y="3" width="20" height="14" rx="2" />
  </>
);

export function WallpaperIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{WallpaperPaths}</SvgIcon>;
}

const WarehousePaths = (
  <>
    <path d="M18 21V10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1v11" />
    <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 1.132-1.803l7.95-3.974a2 2 0 0 1 1.837 0l7.948 3.974A2 2 0 0 1 22 8z" />
    <path d="M6 13h12" />
    <path d="M6 17h12" />
  </>
);

export function WarehouseIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{WarehousePaths}</SvgIcon>;
}

const WatchPaths = (
  <>
    <path d="M12 10v2.2l1.6 1" />
    <path d="m16.13 7.66-.81-4.05a2 2 0 0 0-2-1.61h-2.68a2 2 0 0 0-2 1.61l-.78 4.05" />
    <path d="m7.88 16.36.8 4a2 2 0 0 0 2 1.61h2.72a2 2 0 0 0 2-1.61l.81-4.05" />
    <circle cx="12" cy="12" r="6" />
  </>
);

export function WatchIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{WatchPaths}</SvgIcon>;
}

const WavesPaths = (
  <>
    <path d="M2 12q2.5 2 5 0t5 0 5 0 5 0" />
    <path d="M2 19q2.5 2 5 0t5 0 5 0 5 0" />
    <path d="M2 5q2.5 2 5 0t5 0 5 0 5 0" />
  </>
);

export function WavesIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{WavesPaths}</SvgIcon>;
}

const WaypointsPaths = (
  <>
    <path d="m10.586 5.414-5.172 5.172" />
    <path d="m18.586 13.414-5.172 5.172" />
    <path d="M6 12h12" />
    <circle cx="12" cy="20" r="2" />
    <circle cx="12" cy="4" r="2" />
    <circle cx="20" cy="12" r="2" />
    <circle cx="4" cy="12" r="2" />
  </>
);

export function WaypointsIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{WaypointsPaths}</SvgIcon>;
}

const WebcamPaths = (
  <>
    <circle cx="12" cy="10" r="8" />
    <circle cx="12" cy="10" r="3" />
    <path d="M7 22h10" />
    <path d="M12 22v-4" />
  </>
);

export function WebcamIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{WebcamPaths}</SvgIcon>;
}

const WebhookPaths = (
  <>
    <path d="M18 16.98h-5.99c-1.1 0-1.95.94-2.48 1.9A4 4 0 0 1 2 17c.01-.7.2-1.4.57-2" />
    <path d="m6 17 3.13-5.78c.53-.97.1-2.18-.5-3.1a4 4 0 1 1 6.89-4.06" />
    <path d="m12 6 3.13 5.73C15.66 12.7 16.9 13 18 13a4 4 0 0 1 0 8" />
  </>
);

export function WebhookIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{WebhookPaths}</SvgIcon>;
}

const WebhookOffPaths = (
  <>
    <path d="M17 17h-5c-1.09-.02-1.94.92-2.5 1.9A3 3 0 1 1 2.57 15" />
    <path d="M9 3.4a4 4 0 0 1 6.52.66" />
    <path d="m6 17 3.1-5.8a2.5 2.5 0 0 0 .057-2.05" />
    <path d="M20.3 20.3a4 4 0 0 1-2.3.7" />
    <path d="M18.6 13a4 4 0 0 1 3.357 3.414" />
    <path d="m12 6 .6 1" />
    <path d="m2 2 20 20" />
  </>
);

export function WebhookOffIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{WebhookOffPaths}</SvgIcon>;
}

const WeightPaths = (
  <>
    <circle cx="12" cy="5" r="3" />
    <path d="M6.5 8a2 2 0 0 0-1.905 1.46L2.1 18.5A2 2 0 0 0 4 21h16a2 2 0 0 0 1.925-2.54L19.4 9.5A2 2 0 0 0 17.48 8Z" />
  </>
);

export function WeightIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{WeightPaths}</SvgIcon>;
}

const WholeWordPaths = (
  <>
    <circle cx="7" cy="12" r="3" />
    <path d="M10 9v6" />
    <circle cx="17" cy="12" r="3" />
    <path d="M14 7v8" />
    <path d="M22 17v1c0 .5-.5 1-1 1H3c-.5 0-1-.5-1-1v-1" />
  </>
);

export function WholeWordIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{WholeWordPaths}</SvgIcon>;
}

const WifiCogPaths = (
  <>
    <path d="m14.305 19.53.923-.382" />
    <path d="m15.228 16.852-.923-.383" />
    <path d="m16.852 15.228-.383-.923" />
    <path d="m16.852 20.772-.383.924" />
    <path d="m19.148 15.228.383-.923" />
    <path d="m19.53 21.696-.382-.924" />
    <path d="M2 8.82a15 15 0 0 1 20 0" />
    <path d="m20.772 16.852.924-.383" />
    <path d="m20.772 19.148.924.383" />
    <path d="M5 12.859a10 10 0 0 1 10.18-2.342" />
    <path d="M8.5 16.429a5 5 0 0 1 1.998-1.2" />
    <circle cx="18" cy="18" r="3" />
  </>
);

export function WifiCogIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{WifiCogPaths}</SvgIcon>;
}

const WifiHighPaths = (
  <>
    <path d="M12 20h.01" />
    <path d="M5 12.859a10 10 0 0 1 14 0" />
    <path d="M8.5 16.429a5 5 0 0 1 7 0" />
  </>
);

export function WifiHighIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{WifiHighPaths}</SvgIcon>;
}

const WifiLowPaths = (
  <>
    <path d="M12 20h.01" />
    <path d="M8.5 16.429a5 5 0 0 1 7 0" />
  </>
);

export function WifiLowIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{WifiLowPaths}</SvgIcon>;
}

const WifiOffPaths = (
  <>
    <path d="M12 20h.01" />
    <path d="M8.5 16.429a5 5 0 0 1 7 0" />
    <path d="M5 12.859a10 10 0 0 1 5.17-2.69" />
    <path d="M19 12.859a10 10 0 0 0-2.007-1.523" />
    <path d="M2 8.82a15 15 0 0 1 4.177-2.643" />
    <path d="M22 8.82a15 15 0 0 0-11.288-3.764" />
    <path d="m2 2 20 20" />
  </>
);

export function WifiOffIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{WifiOffPaths}</SvgIcon>;
}

const WifiPenPaths = (
  <>
    <path d="M2 8.82a15 15 0 0 1 20 0" />
    <path d="M21.378 16.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" />
    <path d="M5 12.859a10 10 0 0 1 10.5-2.222" />
    <path d="M8.5 16.429a5 5 0 0 1 3-1.406" />
  </>
);

export function WifiPenIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{WifiPenPaths}</SvgIcon>;
}

const WifiSyncPaths = (
  <>
    <path d="M11.965 10.105v4L13.5 12.5a5 5 0 0 1 8 1.5" />
    <path d="M11.965 14.105h4" />
    <path d="M17.965 18.105h4L20.43 19.71a5 5 0 0 1-8-1.5" />
    <path d="M2 8.82a15 15 0 0 1 20 0" />
    <path d="M21.965 22.105v-4" />
    <path d="M5 12.86a10 10 0 0 1 3-2.032" />
    <path d="M8.5 16.429h.01" />
  </>
);

export function WifiSyncIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{WifiSyncPaths}</SvgIcon>;
}

const WifiZeroPaths = <path d="M12 20h.01" />;

export function WifiZeroIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{WifiZeroPaths}</SvgIcon>;
}

const WorkflowPaths = (
  <>
    <rect width="8" height="8" x="3" y="3" rx="2" />
    <path d="M7 11v4a2 2 0 0 0 2 2h4" />
    <rect width="8" height="8" x="13" y="13" rx="2" />
  </>
);

export function WorkflowIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{WorkflowPaths}</SvgIcon>;
}

const WrenchPaths = (
  <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z" />
);

export function WrenchIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{WrenchPaths}</SvgIcon>;
}

const ZoomInPaths = (
  <>
    <circle cx="11" cy="11" r="8" />
    <line x1="21" x2="16.65" y1="21" y2="16.65" />
    <line x1="11" x2="11" y1="8" y2="14" />
    <line x1="8" x2="14" y1="11" y2="11" />
  </>
);

export function ZoomInIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ZoomInPaths}</SvgIcon>;
}

const ZoomOutPaths = (
  <>
    <circle cx="11" cy="11" r="8" />
    <line x1="21" x2="16.65" y1="21" y2="16.65" />
    <line x1="8" x2="14" y1="11" y2="11" />
  </>
);

export function ZoomOutIcon(props: IconComponentProps) {
  return <SvgIcon {...props}>{ZoomOutPaths}</SvgIcon>;
}

export const ICONS: Record<IconName, ReactNode> = {
  check: CheckPaths,
  x: XPaths,
  'chevron-down': ChevronDownPaths,
  'chevron-up': ChevronUpPaths,
  'chevron-left': ChevronLeftPaths,
  'chevron-right': ChevronRightPaths,
  'arrow-left': ArrowLeftPaths,
  'arrow-right': ArrowRightPaths,
  plus: PlusPaths,
  minus: MinusPaths,
  search: SearchPaths,
  filter: FilterPaths,
  settings: SettingsPaths,
  user: UserPaths,
  bell: BellPaths,
  mail: MailPaths,
  home: HomePaths,
  edit: EditPaths,
  trash: TrashPaths,
  download: DownloadPaths,
  upload: UploadPaths,
  copy: CopyPaths,
  'check-circle': CheckCirclePaths,
  refresh: RefreshPaths,
  info: InfoPaths,
  'alert-circle': AlertCirclePaths,
  'circle-alert': CircleAlertPaths,
  'alert-triangle': AlertTrianglePaths,
  'help-circle': HelpCirclePaths,
  'circle-help': CircleHelpPaths,
  calendar: CalendarPaths,
  clock: ClockPaths,
  eye: EyePaths,
  'eye-off': EyeOffPaths,
  'external-link': ExternalLinkPaths,
  inbox: InboxPaths,
  lock: LockPaths,
  menu: MenuPaths,
  'more-horizontal': MoreHorizontalPaths,
  ellipsis: EllipsisPaths,
  'arrow-up': ArrowUpPaths,
  'arrow-down': ArrowDownPaths,
  'arrow-up-right': ArrowUpRightPaths,
  'chevrons-left': ChevronsLeftPaths,
  'chevrons-right': ChevronsRightPaths,
  'chevrons-up': ChevronsUpPaths,
  'chevrons-down': ChevronsDownPaths,
  move: MovePaths,
  maximize: MaximizePaths,
  minimize: MinimizePaths,
  'layout-grid': LayoutGridPaths,
  'layout-list': LayoutListPaths,
  table: TablePaths,
  columns: ColumnsPaths,
  rows: RowsPaths,
  'panel-left': PanelLeftPaths,
  'panel-right': PanelRightPaths,
  'app-window': AppWindowPaths,
  expand: ExpandPaths,
  shrink: ShrinkPaths,
  file: FilePaths,
  'file-text': FileTextPaths,
  'file-plus': FilePlusPaths,
  'file-check': FileCheckPaths,
  folder: FolderPaths,
  'folder-open': FolderOpenPaths,
  'folder-plus': FolderPlusPaths,
  save: SavePaths,
  archive: ArchivePaths,
  paperclip: PaperclipPaths,
  link: LinkPaths,
  unlink: UnlinkPaths,
  database: DatabasePaths,
  server: ServerPaths,
  'hard-drive': HardDrivePaths,
  cloud: CloudPaths,
  image: ImagePaths,
  package: PackagePaths,
  'bar-chart': BarChartPaths,
  'chart-column': ChartColumnPaths,
  'chart-no-axes-column-increasing': ChartNoAxesColumnIncreasingPaths,
  'line-chart': LineChartPaths,
  'chart-line': ChartLinePaths,
  'pie-chart': PieChartPaths,
  'chart-pie': ChartPiePaths,
  'trending-up': TrendingUpPaths,
  'trending-down': TrendingDownPaths,
  activity: ActivityPaths,
  gauge: GaugePaths,
  users: UsersPaths,
  'user-plus': UserPlusPaths,
  'user-check': UserCheckPaths,
  'user-circle': UserCirclePaths,
  'circle-user': CircleUserPaths,
  building: BuildingPaths,
  briefcase: BriefcasePaths,
  'id-card': IdCardPaths,
  shield: ShieldPaths,
  'shield-check': ShieldCheckPaths,
  'shield-alert': ShieldAlertPaths,
  key: KeyPaths,
  'log-in': LogInPaths,
  'log-out': LogOutPaths,
  'lock-open': LockOpenPaths,
  'message-circle': MessageCirclePaths,
  'message-square': MessageSquarePaths,
  send: SendPaths,
  phone: PhonePaths,
  video: VideoPaths,
  'at-sign': AtSignPaths,
  share: SharePaths,
  megaphone: MegaphonePaths,
  'shopping-cart': ShoppingCartPaths,
  'shopping-bag': ShoppingBagPaths,
  'credit-card': CreditCardPaths,
  'dollar-sign': DollarSignPaths,
  receipt: ReceiptPaths,
  truck: TruckPaths,
  percent: PercentPaths,
  gift: GiftPaths,
  wallet: WalletPaths,
  tag: TagPaths,
  bookmark: BookmarkPaths,
  star: StarPaths,
  heart: HeartPaths,
  flag: FlagPaths,
  'thumbs-up': ThumbsUpPaths,
  'thumbs-down': ThumbsDownPaths,
  timer: TimerPaths,
  'alarm-clock': AlarmClockPaths,
  history: HistoryPaths,
  hourglass: HourglassPaths,
  play: PlayPaths,
  pause: PausePaths,
  volume: VolumePaths,
  'volume-x': VolumeXPaths,
  mic: MicPaths,
  'mic-off': MicOffPaths,
  camera: CameraPaths,
  sun: SunPaths,
  moon: MoonPaths,
  monitor: MonitorPaths,
  smartphone: SmartphonePaths,
  laptop: LaptopPaths,
  wifi: WifiPaths,
  bluetooth: BluetoothPaths,
  'battery-full': BatteryFullPaths,
  globe: GlobePaths,
  'map-pin': MapPinPaths,
  map: MapPaths,
  zap: ZapPaths,
  target: TargetPaths,
  award: AwardPaths,
  sparkles: SparklesPaths,
  terminal: TerminalPaths,
  code: CodePaths,
  'git-branch': GitBranchPaths,
  cpu: CpuPaths,
  layers: LayersPaths,
  scissors: ScissorsPaths,
  undo: UndoPaths,
  redo: RedoPaths,
  'sliders-horizontal': SlidersHorizontalPaths,
  type: TypePaths,
  bold: BoldPaths,
  italic: ItalicPaths,
  underline: UnderlinePaths,
  'align-left': AlignLeftPaths,
  'text-align-start': TextAlignStartPaths,
  'align-center': AlignCenterPaths,
  'text-align-center': TextAlignCenterPaths,
  'align-right': AlignRightPaths,
  'text-align-end': TextAlignEndPaths,
  palette: PalettePaths,
  'a-arrow-down': AArrowDownPaths,
  'a-arrow-up': AArrowUpPaths,
  'a-large-small': ALargeSmallPaths,
  accessibility: AccessibilityPaths,
  airplay: AirplayPaths,
  'alarm-clock-check': AlarmClockCheckPaths,
  'alarm-clock-minus': AlarmClockMinusPaths,
  'alarm-clock-off': AlarmClockOffPaths,
  'alarm-clock-plus': AlarmClockPlusPaths,
  'alarm-smoke': AlarmSmokePaths,
  'align-center-horizontal': AlignCenterHorizontalPaths,
  'align-center-vertical': AlignCenterVerticalPaths,
  'align-end-horizontal': AlignEndHorizontalPaths,
  'align-end-vertical': AlignEndVerticalPaths,
  'align-horizontal-distribute-center': AlignHorizontalDistributeCenterPaths,
  'align-horizontal-distribute-end': AlignHorizontalDistributeEndPaths,
  'align-horizontal-distribute-start': AlignHorizontalDistributeStartPaths,
  'align-horizontal-justify-center': AlignHorizontalJustifyCenterPaths,
  'align-horizontal-justify-end': AlignHorizontalJustifyEndPaths,
  'align-horizontal-justify-start': AlignHorizontalJustifyStartPaths,
  'align-horizontal-space-around': AlignHorizontalSpaceAroundPaths,
  'align-horizontal-space-between': AlignHorizontalSpaceBetweenPaths,
  'align-start-horizontal': AlignStartHorizontalPaths,
  'align-start-vertical': AlignStartVerticalPaths,
  'align-vertical-distribute-center': AlignVerticalDistributeCenterPaths,
  'align-vertical-distribute-end': AlignVerticalDistributeEndPaths,
  'align-vertical-distribute-start': AlignVerticalDistributeStartPaths,
  'align-vertical-justify-center': AlignVerticalJustifyCenterPaths,
  'align-vertical-justify-end': AlignVerticalJustifyEndPaths,
  'align-vertical-justify-start': AlignVerticalJustifyStartPaths,
  'align-vertical-space-around': AlignVerticalSpaceAroundPaths,
  'align-vertical-space-between': AlignVerticalSpaceBetweenPaths,
  ampersand: AmpersandPaths,
  ampersands: AmpersandsPaths,
  anchor: AnchorPaths,
  antenna: AntennaPaths,
  aperture: AperturePaths,
  'app-window-mac': AppWindowMacPaths,
  'archive-restore': ArchiveRestorePaths,
  'archive-x': ArchiveXPaths,
  'arrow-big-down': ArrowBigDownPaths,
  'arrow-big-down-dash': ArrowBigDownDashPaths,
  'arrow-big-left': ArrowBigLeftPaths,
  'arrow-big-left-dash': ArrowBigLeftDashPaths,
  'arrow-big-right': ArrowBigRightPaths,
  'arrow-big-right-dash': ArrowBigRightDashPaths,
  'arrow-big-up': ArrowBigUpPaths,
  'arrow-big-up-dash': ArrowBigUpDashPaths,
  'arrow-down-a-z': ArrowDownAZPaths,
  'arrow-down-from-line': ArrowDownFromLinePaths,
  'arrow-down-left': ArrowDownLeftPaths,
  'arrow-down-left-square': ArrowDownLeftSquarePaths,
  'square-arrow-down-left': SquareArrowDownLeftPaths,
  'arrow-down-narrow-wide': ArrowDownNarrowWidePaths,
  'arrow-down-right': ArrowDownRightPaths,
  'arrow-down-right-square': ArrowDownRightSquarePaths,
  'square-arrow-down-right': SquareArrowDownRightPaths,
  'arrow-down-square': ArrowDownSquarePaths,
  'square-arrow-down': SquareArrowDownPaths,
  'arrow-down-to-dot': ArrowDownToDotPaths,
  'arrow-down-to-line': ArrowDownToLinePaths,
  'arrow-down-up': ArrowDownUpPaths,
  'arrow-down-wide-narrow': ArrowDownWideNarrowPaths,
  'arrow-down-z-a': ArrowDownZAPaths,
  'arrow-left-from-line': ArrowLeftFromLinePaths,
  'arrow-left-right': ArrowLeftRightPaths,
  'arrow-left-to-line': ArrowLeftToLinePaths,
  'arrow-right-from-line': ArrowRightFromLinePaths,
  'arrow-right-left': ArrowRightLeftPaths,
  'arrow-right-to-line': ArrowRightToLinePaths,
  'arrow-up-a-z': ArrowUpAZPaths,
  'arrow-up-down': ArrowUpDownPaths,
  'arrow-up-from-dot': ArrowUpFromDotPaths,
  'arrow-up-from-line': ArrowUpFromLinePaths,
  'arrow-up-left': ArrowUpLeftPaths,
  'arrow-up-narrow-wide': ArrowUpNarrowWidePaths,
  'arrow-up-to-line': ArrowUpToLinePaths,
  'arrow-up-wide-narrow': ArrowUpWideNarrowPaths,
  'arrow-up-z-a': ArrowUpZAPaths,
  'arrows-up-from-line': ArrowsUpFromLinePaths,
  asterisk: AsteriskPaths,
  'axis-3d': Axis3dPaths,
  badge: BadgePaths,
  'badge-alert': BadgeAlertPaths,
  'badge-cent': BadgeCentPaths,
  'badge-check': BadgeCheckPaths,
  'badge-dollar-sign': BadgeDollarSignPaths,
  'badge-euro': BadgeEuroPaths,
  'badge-indian-rupee': BadgeIndianRupeePaths,
  'badge-info': BadgeInfoPaths,
  'badge-japanese-yen': BadgeJapaneseYenPaths,
  'badge-minus': BadgeMinusPaths,
  'badge-percent': BadgePercentPaths,
  'badge-plus': BadgePlusPaths,
  'badge-pound-sterling': BadgePoundSterlingPaths,
  'badge-question-mark': BadgeQuestionMarkPaths,
  'badge-russian-ruble': BadgeRussianRublePaths,
  'badge-swiss-franc': BadgeSwissFrancPaths,
  'badge-turkish-lira': BadgeTurkishLiraPaths,
  'badge-x': BadgeXPaths,
  ban: BanPaths,
  banknote: BanknotePaths,
  'banknote-arrow-down': BanknoteArrowDownPaths,
  'banknote-arrow-up': BanknoteArrowUpPaths,
  'banknote-x': BanknoteXPaths,
  barcode: BarcodePaths,
  baseline: BaselinePaths,
  battery: BatteryPaths,
  'battery-charging': BatteryChargingPaths,
  'battery-low': BatteryLowPaths,
  'battery-medium': BatteryMediumPaths,
  'battery-plus': BatteryPlusPaths,
  'battery-warning': BatteryWarningPaths,
  'bell-dot': BellDotPaths,
  'bell-electric': BellElectricPaths,
  'bell-minus': BellMinusPaths,
  'bell-off': BellOffPaths,
  'bell-plus': BellPlusPaths,
  'bell-ring': BellRingPaths,
  'between-horizontal-end': BetweenHorizontalEndPaths,
  'between-horizontal-start': BetweenHorizontalStartPaths,
  'between-vertical-end': BetweenVerticalEndPaths,
  'between-vertical-start': BetweenVerticalStartPaths,
  binary: BinaryPaths,
  bitcoin: BitcoinPaths,
  blend: BlendPaths,
  blocks: BlocksPaths,
  'bluetooth-connected': BluetoothConnectedPaths,
  'bluetooth-off': BluetoothOffPaths,
  'bluetooth-searching': BluetoothSearchingPaths,
  bolt: BoltPaths,
  bomb: BombPaths,
  book: BookPaths,
  'book-a': BookAPaths,
  'book-alert': BookAlertPaths,
  'book-check': BookCheckPaths,
  'book-copy': BookCopyPaths,
  'book-dashed': BookDashedPaths,
  'book-down': BookDownPaths,
  'book-heart': BookHeartPaths,
  'book-image': BookImagePaths,
  'book-key': BookKeyPaths,
  'book-lock': BookLockPaths,
  'book-marked': BookMarkedPaths,
  'book-minus': BookMinusPaths,
  'book-open': BookOpenPaths,
  'book-open-check': BookOpenCheckPaths,
  'book-open-text': BookOpenTextPaths,
  'book-plus': BookPlusPaths,
  'book-text': BookTextPaths,
  'book-type': BookTypePaths,
  'book-up': BookUpPaths,
  'book-user': BookUserPaths,
  'book-x': BookXPaths,
  'bookmark-check': BookmarkCheckPaths,
  'bookmark-minus': BookmarkMinusPaths,
  'bookmark-plus': BookmarkPlusPaths,
  'bookmark-x': BookmarkXPaths,
  bot: BotPaths,
  'bot-message-square': BotMessageSquarePaths,
  'bot-off': BotOffPaths,
  box: BoxPaths,
  boxes: BoxesPaths,
  braces: BracesPaths,
  brackets: BracketsPaths,
  brain: BrainPaths,
  'brain-circuit': BrainCircuitPaths,
  'brain-cog': BrainCogPaths,
  'brick-wall': BrickWallPaths,
  'brick-wall-fire': BrickWallFirePaths,
  'brick-wall-shield': BrickWallShieldPaths,
  'briefcase-business': BriefcaseBusinessPaths,
  'briefcase-conveyor-belt': BriefcaseConveyorBeltPaths,
  'bring-to-front': BringToFrontPaths,
  brush: BrushPaths,
  'brush-cleaning': BrushCleaningPaths,
  bug: BugPaths,
  cable: CablePaths,
  calculator: CalculatorPaths,
  'calendar-arrow-down': CalendarArrowDownPaths,
  'calendar-arrow-up': CalendarArrowUpPaths,
  'calendar-check': CalendarCheckPaths,
  'calendar-clock': CalendarClockPaths,
  'calendar-cog': CalendarCogPaths,
  'calendar-days': CalendarDaysPaths,
  'calendar-fold': CalendarFoldPaths,
  'calendar-heart': CalendarHeartPaths,
  'calendar-minus': CalendarMinusPaths,
  'calendar-off': CalendarOffPaths,
  'calendar-plus': CalendarPlusPaths,
  'calendar-range': CalendarRangePaths,
  'calendar-search': CalendarSearchPaths,
  'calendar-sync': CalendarSyncPaths,
  'calendar-x': CalendarXPaths,
  'camera-off': CameraOffPaths,
  captions: CaptionsPaths,
  'captions-off': CaptionsOffPaths,
  'card-sim': CardSimPaths,
  'case-lower': CaseLowerPaths,
  'case-sensitive': CaseSensitivePaths,
  'case-upper': CaseUpperPaths,
  cast: CastPaths,
  cctv: CctvPaths,
  'chart-area': ChartAreaPaths,
  'chart-bar': ChartBarPaths,
  'chart-bar-big': ChartBarBigPaths,
  'chart-bar-decreasing': ChartBarDecreasingPaths,
  'chart-bar-increasing': ChartBarIncreasingPaths,
  'chart-bar-stacked': ChartBarStackedPaths,
  'chart-candlestick': ChartCandlestickPaths,
  'chart-column-big': ChartColumnBigPaths,
  'chart-column-decreasing': ChartColumnDecreasingPaths,
  'chart-column-increasing': ChartColumnIncreasingPaths,
  'chart-column-stacked': ChartColumnStackedPaths,
  'chart-gantt': ChartGanttPaths,
  'chart-network': ChartNetworkPaths,
  'chart-no-axes-column': ChartNoAxesColumnPaths,
  'chart-no-axes-column-decreasing': ChartNoAxesColumnDecreasingPaths,
  'chart-no-axes-combined': ChartNoAxesCombinedPaths,
  'chart-no-axes-gantt': ChartNoAxesGanttPaths,
  'chart-scatter': ChartScatterPaths,
  'chart-spline': ChartSplinePaths,
  'check-check': CheckCheckPaths,
  'check-line': CheckLinePaths,
  'chevron-first': ChevronFirstPaths,
  'chevron-last': ChevronLastPaths,
  'chevrons-down-up': ChevronsDownUpPaths,
  'chevrons-left-right': ChevronsLeftRightPaths,
  'chevrons-left-right-ellipsis': ChevronsLeftRightEllipsisPaths,
  'chevrons-right-left': ChevronsRightLeftPaths,
  'chevrons-up-down': ChevronsUpDownPaths,
  church: ChurchPaths,
  circle: CirclePaths,
  'circle-arrow-down': CircleArrowDownPaths,
  'circle-arrow-left': CircleArrowLeftPaths,
  'circle-arrow-out-down-left': CircleArrowOutDownLeftPaths,
  'circle-arrow-out-down-right': CircleArrowOutDownRightPaths,
  'circle-arrow-out-up-left': CircleArrowOutUpLeftPaths,
  'circle-arrow-out-up-right': CircleArrowOutUpRightPaths,
  'circle-arrow-right': CircleArrowRightPaths,
  'circle-arrow-up': CircleArrowUpPaths,
  'circle-check': CircleCheckPaths,
  'circle-check-big': CircleCheckBigPaths,
  'circle-chevron-down': CircleChevronDownPaths,
  'circle-chevron-left': CircleChevronLeftPaths,
  'circle-chevron-right': CircleChevronRightPaths,
  'circle-chevron-up': CircleChevronUpPaths,
  'circle-dashed': CircleDashedPaths,
  'circle-divide': CircleDividePaths,
  'circle-dollar-sign': CircleDollarSignPaths,
  'circle-dot': CircleDotPaths,
  'circle-dot-dashed': CircleDotDashedPaths,
  'circle-ellipsis': CircleEllipsisPaths,
  'circle-equal': CircleEqualPaths,
  'circle-fading-arrow-up': CircleFadingArrowUpPaths,
  'circle-fading-plus': CircleFadingPlusPaths,
  'circle-minus': CircleMinusPaths,
  'circle-off': CircleOffPaths,
  'circle-parking': CircleParkingPaths,
  'circle-parking-off': CircleParkingOffPaths,
  'circle-pause': CirclePausePaths,
  'circle-percent': CirclePercentPaths,
  'circle-play': CirclePlayPaths,
  'circle-plus': CirclePlusPaths,
  'circle-pound-sterling': CirclePoundSterlingPaths,
  'circle-power': CirclePowerPaths,
  'circle-question-mark': CircleQuestionMarkPaths,
  'circle-slash': CircleSlashPaths,
  'circle-slashed': CircleSlashedPaths,
  'circle-small': CircleSmallPaths,
  'circle-star': CircleStarPaths,
  'circle-stop': CircleStopPaths,
  'circle-user-round': CircleUserRoundPaths,
  'circle-x': CircleXPaths,
  'circuit-board': CircuitBoardPaths,
  clipboard: ClipboardPaths,
  'clipboard-check': ClipboardCheckPaths,
  'clipboard-clock': ClipboardClockPaths,
  'clipboard-copy': ClipboardCopyPaths,
  'clipboard-list': ClipboardListPaths,
  'clipboard-minus': ClipboardMinusPaths,
  'clipboard-paste': ClipboardPastePaths,
  'clipboard-pen': ClipboardPenPaths,
  'clipboard-pen-line': ClipboardPenLinePaths,
  'clipboard-plus': ClipboardPlusPaths,
  'clipboard-type': ClipboardTypePaths,
  'clipboard-x': ClipboardXPaths,
  'clock-alert': ClockAlertPaths,
  'clock-arrow-down': ClockArrowDownPaths,
  'clock-arrow-up': ClockArrowUpPaths,
  'clock-fading': ClockFadingPaths,
  'clock-plus': ClockPlusPaths,
  'closed-caption': ClosedCaptionPaths,
  'cloud-alert': CloudAlertPaths,
  'cloud-check': CloudCheckPaths,
  'cloud-cog': CloudCogPaths,
  'cloud-download': CloudDownloadPaths,
  'cloud-upload': CloudUploadPaths,
  'code-xml': CodeXmlPaths,
  cog: CogPaths,
  coins: CoinsPaths,
  'columns-3-cog': Columns3CogPaths,
  combine: CombinePaths,
  command: CommandPaths,
  compass: CompassPaths,
  component: ComponentPaths,
  computer: ComputerPaths,
  'concierge-bell': ConciergeBellPaths,
  cone: ConePaths,
  construction: ConstructionPaths,
  contact: ContactPaths,
  'contact-round': ContactRoundPaths,
  container: ContainerPaths,
  contrast: ContrastPaths,
  'copy-check': CopyCheckPaths,
  'copy-minus': CopyMinusPaths,
  'copy-plus': CopyPlusPaths,
  'copy-slash': CopySlashPaths,
  'copy-x': CopyXPaths,
  copyleft: CopyleftPaths,
  copyright: CopyrightPaths,
  'corner-down-left': CornerDownLeftPaths,
  'corner-down-right': CornerDownRightPaths,
  'corner-left-down': CornerLeftDownPaths,
  'corner-left-up': CornerLeftUpPaths,
  'corner-right-down': CornerRightDownPaths,
  'corner-right-up': CornerRightUpPaths,
  'corner-up-left': CornerUpLeftPaths,
  'corner-up-right': CornerUpRightPaths,
  'creative-commons': CreativeCommonsPaths,
  crop: CropPaths,
  cross: CrossPaths,
  crosshair: CrosshairPaths,
  currency: CurrencyPaths,
  cylinder: CylinderPaths,
  dam: DamPaths,
  'database-backup': DatabaseBackupPaths,
  'database-zap': DatabaseZapPaths,
  'decimals-arrow-left': DecimalsArrowLeftPaths,
  'decimals-arrow-right': DecimalsArrowRightPaths,
  delete: DeletePaths,
  diameter: DiameterPaths,
  'diamond-minus': DiamondMinusPaths,
  'diamond-percent': DiamondPercentPaths,
  'diamond-plus': DiamondPlusPaths,
  diff: DiffPaths,
  divide: DividePaths,
  dock: DockPaths,
  'door-closed': DoorClosedPaths,
  'door-closed-locked': DoorClosedLockedPaths,
  'door-open': DoorOpenPaths,
  dot: DotPaths,
  'drafting-compass': DraftingCompassPaths,
  drill: DrillPaths,
  drone: DronePaths,
  earth: EarthPaths,
  'earth-lock': EarthLockPaths,
  'ellipsis-vertical': EllipsisVerticalPaths,
  equal: EqualPaths,
  'equal-approximately': EqualApproximatelyPaths,
  'equal-not': EqualNotPaths,
  eraser: EraserPaths,
  'ethernet-port': EthernetPortPaths,
  euro: EuroPaths,
  'ev-charger': EvChargerPaths,
  'eye-closed': EyeClosedPaths,
  factory: FactoryPaths,
  'fast-forward': FastForwardPaths,
  fence: FencePaths,
  'file-archive': FileArchivePaths,
  'file-audio': FileAudioPaths,
  'file-axis-3d': FileAxis3dPaths,
  'file-badge': FileBadgePaths,
  'file-box': FileBoxPaths,
  'file-chart-column': FileChartColumnPaths,
  'file-chart-column-increasing': FileChartColumnIncreasingPaths,
  'file-chart-line': FileChartLinePaths,
  'file-chart-pie': FileChartPiePaths,
  'file-clock': FileClockPaths,
  'file-code': FileCodePaths,
  'file-cog': FileCogPaths,
  'file-diff': FileDiffPaths,
  'file-digit': FileDigitPaths,
  'file-down': FileDownPaths,
  'file-heart': FileHeartPaths,
  'file-image': FileImagePaths,
  'file-input': FileInputPaths,
  'file-json': FileJsonPaths,
  'file-key': FileKeyPaths,
  'file-lock': FileLockPaths,
  'file-minus': FileMinusPaths,
  'file-output': FileOutputPaths,
  'file-pen': FilePenPaths,
  'file-pen-line': FilePenLinePaths,
  'file-play': FilePlayPaths,
  'file-question-mark': FileQuestionMarkPaths,
  'file-scan': FileScanPaths,
  'file-search': FileSearchPaths,
  'file-sliders': FileSlidersPaths,
  'file-spreadsheet': FileSpreadsheetPaths,
  'file-stack': FileStackPaths,
  'file-symlink': FileSymlinkPaths,
  'file-terminal': FileTerminalPaths,
  'file-type': FileTypePaths,
  'file-up': FileUpPaths,
  'file-user': FileUserPaths,
  'file-video-camera': FileVideoCameraPaths,
  'file-volume': FileVolumePaths,
  'file-warning': FileWarningPaths,
  'file-x': FileXPaths,
  files: FilesPaths,
  fingerprint: FingerprintPaths,
  'fire-extinguisher': FireExtinguisherPaths,
  'flag-off': FlagOffPaths,
  'flag-triangle-left': FlagTriangleLeftPaths,
  'flag-triangle-right': FlagTriangleRightPaths,
  flashlight: FlashlightPaths,
  'flashlight-off': FlashlightOffPaths,
  'flip-horizontal': FlipHorizontalPaths,
  'flip-vertical': FlipVerticalPaths,
  focus: FocusPaths,
  'fold-horizontal': FoldHorizontalPaths,
  'fold-vertical': FoldVerticalPaths,
  'folder-archive': FolderArchivePaths,
  'folder-check': FolderCheckPaths,
  'folder-clock': FolderClockPaths,
  'folder-closed': FolderClosedPaths,
  'folder-code': FolderCodePaths,
  'folder-cog': FolderCogPaths,
  'folder-dot': FolderDotPaths,
  'folder-down': FolderDownPaths,
  'folder-git': FolderGitPaths,
  'folder-heart': FolderHeartPaths,
  'folder-input': FolderInputPaths,
  'folder-kanban': FolderKanbanPaths,
  'folder-key': FolderKeyPaths,
  'folder-lock': FolderLockPaths,
  'folder-minus': FolderMinusPaths,
  'folder-open-dot': FolderOpenDotPaths,
  'folder-output': FolderOutputPaths,
  'folder-pen': FolderPenPaths,
  'folder-root': FolderRootPaths,
  'folder-search': FolderSearchPaths,
  'folder-symlink': FolderSymlinkPaths,
  'folder-sync': FolderSyncPaths,
  'folder-tree': FolderTreePaths,
  'folder-up': FolderUpPaths,
  'folder-x': FolderXPaths,
  folders: FoldersPaths,
  footprints: FootprintsPaths,
  forklift: ForkliftPaths,
  forward: ForwardPaths,
  frame: FramePaths,
  fuel: FuelPaths,
  fullscreen: FullscreenPaths,
  funnel: FunnelPaths,
  'funnel-plus': FunnelPlusPaths,
  'funnel-x': FunnelXPaths,
  'gallery-horizontal': GalleryHorizontalPaths,
  'gallery-horizontal-end': GalleryHorizontalEndPaths,
  'gallery-thumbnails': GalleryThumbnailsPaths,
  'gallery-vertical': GalleryVerticalPaths,
  'gallery-vertical-end': GalleryVerticalEndPaths,
  'gauge-circle': GaugeCirclePaths,
  'circle-gauge': CircleGaugePaths,
  gavel: GavelPaths,
  'georgian-lari': GeorgianLariPaths,
  'git-branch-plus': GitBranchPlusPaths,
  'git-commit-horizontal': GitCommitHorizontalPaths,
  'git-commit-vertical': GitCommitVerticalPaths,
  'git-compare': GitComparePaths,
  'git-compare-arrows': GitCompareArrowsPaths,
  'git-fork': GitForkPaths,
  'git-graph': GitGraphPaths,
  'git-merge': GitMergePaths,
  'git-pull-request': GitPullRequestPaths,
  'git-pull-request-arrow': GitPullRequestArrowPaths,
  'git-pull-request-closed': GitPullRequestClosedPaths,
  'git-pull-request-create': GitPullRequestCreatePaths,
  'git-pull-request-create-arrow': GitPullRequestCreateArrowPaths,
  'git-pull-request-draft': GitPullRequestDraftPaths,
  glasses: GlassesPaths,
  'globe-lock': GlobeLockPaths,
  gpu: GpuPaths,
  'graduation-cap': GraduationCapPaths,
  'grid-2x2': Grid2x2Paths,
  'grid-2x2-check': Grid2x2CheckPaths,
  'grid-2x2-plus': Grid2x2PlusPaths,
  'grid-2x2-x': Grid2x2XPaths,
  'grid-3x2': Grid3x2Paths,
  'grid-3x3': Grid3x3Paths,
  grip: GripPaths,
  'grip-horizontal': GripHorizontalPaths,
  'grip-vertical': GripVerticalPaths,
  group: GroupPaths,
  hammer: HammerPaths,
  hand: HandPaths,
  'hand-coins': HandCoinsPaths,
  'hand-grab': HandGrabPaths,
  'hand-heart': HandHeartPaths,
  handbag: HandbagPaths,
  handshake: HandshakePaths,
  'hard-drive-download': HardDriveDownloadPaths,
  'hard-drive-upload': HardDriveUploadPaths,
  'hard-hat': HardHatPaths,
  hash: HashPaths,
  'hat-glasses': HatGlassesPaths,
  'hdmi-port': HdmiPortPaths,
  heading: HeadingPaths,
  'headphone-off': HeadphoneOffPaths,
  headphones: HeadphonesPaths,
  headset: HeadsetPaths,
  'heart-handshake': HeartHandshakePaths,
  'heart-minus': HeartMinusPaths,
  'heart-off': HeartOffPaths,
  'heart-plus': HeartPlusPaths,
  'helping-hand': HelpingHandPaths,
  'hand-helping': HandHelpingPaths,
  hexagon: HexagonPaths,
  highlighter: HighlighterPaths,
  house: HousePaths,
  'house-plug': HousePlugPaths,
  'house-wifi': HouseWifiPaths,
  'id-card-lanyard': IdCardLanyardPaths,
  'image-down': ImageDownPaths,
  'image-minus': ImageMinusPaths,
  'image-off': ImageOffPaths,
  'image-play': ImagePlayPaths,
  'image-plus': ImagePlusPaths,
  'image-up': ImageUpPaths,
  'image-upscale': ImageUpscalePaths,
  images: ImagesPaths,
  import: ImportPaths,
  'indian-rupee': IndianRupeePaths,
  infinity: InfinityPaths,
  'inspection-panel': InspectionPanelPaths,
  'iteration-ccw': IterationCcwPaths,
  'iteration-cw': IterationCwPaths,
  'japanese-yen': JapaneseYenPaths,
  kanban: KanbanPaths,
  'key-round': KeyRoundPaths,
  'key-square': KeySquarePaths,
  keyboard: KeyboardPaths,
  'keyboard-off': KeyboardOffPaths,
  'land-plot': LandPlotPaths,
  landmark: LandmarkPaths,
  languages: LanguagesPaths,
  'laptop-minimal': LaptopMinimalPaths,
  'laptop-minimal-check': LaptopMinimalCheckPaths,
  lasso: LassoPaths,
  'lasso-select': LassoSelectPaths,
  'layout-dashboard': LayoutDashboardPaths,
  'layout-panel-left': LayoutPanelLeftPaths,
  'layout-panel-top': LayoutPanelTopPaths,
  'layout-template': LayoutTemplatePaths,
  lectern: LecternPaths,
  library: LibraryPaths,
  'library-big': LibraryBigPaths,
  'life-buoy': LifeBuoyPaths,
  ligature: LigaturePaths,
  lightbulb: LightbulbPaths,
  'lightbulb-off': LightbulbOffPaths,
  'line-squiggle': LineSquigglePaths,
  'link-2-off': Link2OffPaths,
  list: ListPaths,
  'list-check': ListCheckPaths,
  'list-checks': ListChecksPaths,
  'list-chevrons-down-up': ListChevronsDownUpPaths,
  'list-chevrons-up-down': ListChevronsUpDownPaths,
  'list-collapse': ListCollapsePaths,
  'list-end': ListEndPaths,
  'list-filter': ListFilterPaths,
  'list-filter-plus': ListFilterPlusPaths,
  'list-indent-decrease': ListIndentDecreasePaths,
  'list-indent-increase': ListIndentIncreasePaths,
  'list-minus': ListMinusPaths,
  'list-ordered': ListOrderedPaths,
  'list-plus': ListPlusPaths,
  'list-restart': ListRestartPaths,
  'list-start': ListStartPaths,
  'list-todo': ListTodoPaths,
  'list-tree': ListTreePaths,
  'list-video': ListVideoPaths,
  'list-x': ListXPaths,
  loader: LoaderPaths,
  'loader-circle': LoaderCirclePaths,
  'loader-pinwheel': LoaderPinwheelPaths,
  locate: LocatePaths,
  'locate-fixed': LocateFixedPaths,
  'locate-off': LocateOffPaths,
  'lock-keyhole': LockKeyholePaths,
  'lock-keyhole-open': LockKeyholeOpenPaths,
  logs: LogsPaths,
  'm-square': MSquarePaths,
  'square-m': SquareMPaths,
  magnet: MagnetPaths,
  'mail-check': MailCheckPaths,
  'mail-minus': MailMinusPaths,
  'mail-open': MailOpenPaths,
  'mail-plus': MailPlusPaths,
  'mail-question-mark': MailQuestionMarkPaths,
  'mail-search': MailSearchPaths,
  'mail-warning': MailWarningPaths,
  'mail-x': MailXPaths,
  mailbox: MailboxPaths,
  mails: MailsPaths,
  'map-minus': MapMinusPaths,
  'map-pin-check': MapPinCheckPaths,
  'map-pin-check-inside': MapPinCheckInsidePaths,
  'map-pin-house': MapPinHousePaths,
  'map-pin-minus': MapPinMinusPaths,
  'map-pin-minus-inside': MapPinMinusInsidePaths,
  'map-pin-off': MapPinOffPaths,
  'map-pin-pen': MapPinPenPaths,
  'map-pin-plus': MapPinPlusPaths,
  'map-pin-plus-inside': MapPinPlusInsidePaths,
  'map-pin-x': MapPinXPaths,
  'map-pin-x-inside': MapPinXInsidePaths,
  'map-pinned': MapPinnedPaths,
  'map-plus': MapPlusPaths,
  'megaphone-off': MegaphoneOffPaths,
  'memory-stick': MemoryStickPaths,
  merge: MergePaths,
  'message-circle-code': MessageCircleCodePaths,
  'message-circle-dashed': MessageCircleDashedPaths,
  'message-circle-heart': MessageCircleHeartPaths,
  'message-circle-more': MessageCircleMorePaths,
  'message-circle-off': MessageCircleOffPaths,
  'message-circle-plus': MessageCirclePlusPaths,
  'message-circle-question-mark': MessageCircleQuestionMarkPaths,
  'message-circle-reply': MessageCircleReplyPaths,
  'message-circle-warning': MessageCircleWarningPaths,
  'message-circle-x': MessageCircleXPaths,
  'message-square-code': MessageSquareCodePaths,
  'message-square-dashed': MessageSquareDashedPaths,
  'message-square-diff': MessageSquareDiffPaths,
  'message-square-dot': MessageSquareDotPaths,
  'message-square-heart': MessageSquareHeartPaths,
  'message-square-lock': MessageSquareLockPaths,
  'message-square-more': MessageSquareMorePaths,
  'message-square-off': MessageSquareOffPaths,
  'message-square-plus': MessageSquarePlusPaths,
  'message-square-quote': MessageSquareQuotePaths,
  'message-square-reply': MessageSquareReplyPaths,
  'message-square-share': MessageSquareSharePaths,
  'message-square-text': MessageSquareTextPaths,
  'message-square-warning': MessageSquareWarningPaths,
  'message-square-x': MessageSquareXPaths,
  'messages-square': MessagesSquarePaths,
  microchip: MicrochipPaths,
  milestone: MilestonePaths,
  'monitor-check': MonitorCheckPaths,
  'monitor-cog': MonitorCogPaths,
  'monitor-dot': MonitorDotPaths,
  'monitor-down': MonitorDownPaths,
  'monitor-off': MonitorOffPaths,
  'monitor-pause': MonitorPausePaths,
  'monitor-play': MonitorPlayPaths,
  'monitor-smartphone': MonitorSmartphonePaths,
  'monitor-speaker': MonitorSpeakerPaths,
  'monitor-stop': MonitorStopPaths,
  'monitor-up': MonitorUpPaths,
  'monitor-x': MonitorXPaths,
  mouse: MousePaths,
  'mouse-off': MouseOffPaths,
  'mouse-pointer': MousePointerPaths,
  'mouse-pointer-ban': MousePointerBanPaths,
  'mouse-pointer-click': MousePointerClickPaths,
  'move-3d': Move3dPaths,
  'move-diagonal': MoveDiagonalPaths,
  'move-down': MoveDownPaths,
  'move-down-left': MoveDownLeftPaths,
  'move-down-right': MoveDownRightPaths,
  'move-horizontal': MoveHorizontalPaths,
  'move-left': MoveLeftPaths,
  'move-right': MoveRightPaths,
  'move-up': MoveUpPaths,
  'move-up-left': MoveUpLeftPaths,
  'move-up-right': MoveUpRightPaths,
  'move-vertical': MoveVerticalPaths,
  navigation: NavigationPaths,
  'navigation-2-off': Navigation2OffPaths,
  'navigation-off': NavigationOffPaths,
  network: NetworkPaths,
  newspaper: NewspaperPaths,
  nfc: NfcPaths,
  notebook: NotebookPaths,
  'notebook-pen': NotebookPenPaths,
  'notebook-tabs': NotebookTabsPaths,
  'notebook-text': NotebookTextPaths,
  'notepad-text': NotepadTextPaths,
  'notepad-text-dashed': NotepadTextDashedPaths,
  octagon: OctagonPaths,
  'octagon-alert': OctagonAlertPaths,
  'octagon-minus': OctagonMinusPaths,
  'octagon-pause': OctagonPausePaths,
  'octagon-x': OctagonXPaths,
  option: OptionPaths,
  'package-check': PackageCheckPaths,
  'package-minus': PackageMinusPaths,
  'package-open': PackageOpenPaths,
  'package-plus': PackagePlusPaths,
  'package-search': PackageSearchPaths,
  'package-x': PackageXPaths,
  'paint-bucket': PaintBucketPaths,
  'paint-roller': PaintRollerPaths,
  paintbrush: PaintbrushPaths,
  'paintbrush-vertical': PaintbrushVerticalPaths,
  'panel-bottom': PanelBottomPaths,
  'panel-bottom-close': PanelBottomClosePaths,
  'panel-bottom-dashed': PanelBottomDashedPaths,
  'panel-bottom-open': PanelBottomOpenPaths,
  'panel-left-close': PanelLeftClosePaths,
  'panel-left-dashed': PanelLeftDashedPaths,
  'panel-left-open': PanelLeftOpenPaths,
  'panel-left-right-dashed': PanelLeftRightDashedPaths,
  'panel-right-close': PanelRightClosePaths,
  'panel-right-dashed': PanelRightDashedPaths,
  'panel-right-open': PanelRightOpenPaths,
  'panel-top': PanelTopPaths,
  'panel-top-bottom-dashed': PanelTopBottomDashedPaths,
  'panel-top-close': PanelTopClosePaths,
  'panel-top-dashed': PanelTopDashedPaths,
  'panel-top-open': PanelTopOpenPaths,
  'panels-left-bottom': PanelsLeftBottomPaths,
  'panels-right-bottom': PanelsRightBottomPaths,
  'panels-top-left': PanelsTopLeftPaths,
  parentheses: ParenthesesPaths,
  'parking-meter': ParkingMeterPaths,
  'parking-square': ParkingSquarePaths,
  'square-parking': SquareParkingPaths,
  'parking-square-off': ParkingSquareOffPaths,
  'square-parking-off': SquareParkingOffPaths,
  'pc-case': PcCasePaths,
  pen: PenPaths,
  'pen-line': PenLinePaths,
  'pen-off': PenOffPaths,
  'pen-tool': PenToolPaths,
  pencil: PencilPaths,
  'pencil-line': PencilLinePaths,
  'pencil-off': PencilOffPaths,
  'pencil-ruler': PencilRulerPaths,
  pentagon: PentagonPaths,
  'person-standing': PersonStandingPaths,
  'philippine-peso': PhilippinePesoPaths,
  'phone-call': PhoneCallPaths,
  'phone-forwarded': PhoneForwardedPaths,
  'phone-incoming': PhoneIncomingPaths,
  'phone-missed': PhoneMissedPaths,
  'phone-off': PhoneOffPaths,
  'phone-outgoing': PhoneOutgoingPaths,
  pi: PiPaths,
  'picture-in-picture': PictureInPicturePaths,
  'piggy-bank': PiggyBankPaths,
  pilcrow: PilcrowPaths,
  'pilcrow-left': PilcrowLeftPaths,
  'pilcrow-right': PilcrowRightPaths,
  pin: PinPaths,
  'pin-off': PinOffPaths,
  plane: PlanePaths,
  'plane-landing': PlaneLandingPaths,
  'plane-takeoff': PlaneTakeoffPaths,
  plug: PlugPaths,
  'plug-zap': PlugZapPaths,
  pocket: PocketPaths,
  'pocket-knife': PocketKnifePaths,
  podcast: PodcastPaths,
  pointer: PointerPaths,
  'pointer-off': PointerOffPaths,
  'pound-sterling': PoundSterlingPaths,
  power: PowerPaths,
  'power-off': PowerOffPaths,
  presentation: PresentationPaths,
  printer: PrinterPaths,
  'printer-check': PrinterCheckPaths,
  projector: ProjectorPaths,
  proportions: ProportionsPaths,
  pyramid: PyramidPaths,
  'qr-code': QrCodePaths,
  quote: QuotePaths,
  radar: RadarPaths,
  radical: RadicalPaths,
  'radio-tower': RadioTowerPaths,
  radius: RadiusPaths,
  'rail-symbol': RailSymbolPaths,
  ratio: RatioPaths,
  'receipt-cent': ReceiptCentPaths,
  'receipt-euro': ReceiptEuroPaths,
  'receipt-indian-rupee': ReceiptIndianRupeePaths,
  'receipt-japanese-yen': ReceiptJapaneseYenPaths,
  'receipt-pound-sterling': ReceiptPoundSterlingPaths,
  'receipt-russian-ruble': ReceiptRussianRublePaths,
  'receipt-swiss-franc': ReceiptSwissFrancPaths,
  'receipt-text': ReceiptTextPaths,
  'receipt-turkish-lira': ReceiptTurkishLiraPaths,
  'rectangle-circle': RectangleCirclePaths,
  'rectangle-ellipsis': RectangleEllipsisPaths,
  'rectangle-horizontal': RectangleHorizontalPaths,
  'rectangle-vertical': RectangleVerticalPaths,
  recycle: RecyclePaths,
  'redo-dot': RedoDotPaths,
  'refresh-ccw': RefreshCcwPaths,
  'refresh-ccw-dot': RefreshCcwDotPaths,
  'refresh-cw': RefreshCwPaths,
  'refresh-cw-off': RefreshCwOffPaths,
  regex: RegexPaths,
  'remove-formatting': RemoveFormattingPaths,
  repeat: RepeatPaths,
  replace: ReplacePaths,
  'replace-all': ReplaceAllPaths,
  reply: ReplyPaths,
  'reply-all': ReplyAllPaths,
  rewind: RewindPaths,
  'rotate-3d': Rotate3dPaths,
  'rotate-ccw': RotateCcwPaths,
  'rotate-ccw-key': RotateCcwKeyPaths,
  'rotate-ccw-square': RotateCcwSquarePaths,
  'rotate-cw': RotateCwPaths,
  'rotate-cw-square': RotateCwSquarePaths,
  route: RoutePaths,
  'route-off': RouteOffPaths,
  router: RouterPaths,
  rss: RssPaths,
  ruler: RulerPaths,
  'ruler-dimension-line': RulerDimensionLinePaths,
  'russian-ruble': RussianRublePaths,
  'satellite-dish': SatelliteDishPaths,
  'saudi-riyal': SaudiRiyalPaths,
  'save-all': SaveAllPaths,
  'save-off': SaveOffPaths,
  scale: ScalePaths,
  'scale-3d': Scale3dPaths,
  scaling: ScalingPaths,
  scan: ScanPaths,
  'scan-barcode': ScanBarcodePaths,
  'scan-eye': ScanEyePaths,
  'scan-face': ScanFacePaths,
  'scan-line': ScanLinePaths,
  'scan-qr-code': ScanQrCodePaths,
  'scan-search': ScanSearchPaths,
  'scan-text': ScanTextPaths,
  school: SchoolPaths,
  'scissors-line-dashed': ScissorsLineDashedPaths,
  'screen-share': ScreenSharePaths,
  'screen-share-off': ScreenShareOffPaths,
  scroll: ScrollPaths,
  'scroll-text': ScrollTextPaths,
  'search-check': SearchCheckPaths,
  'search-code': SearchCodePaths,
  'search-slash': SearchSlashPaths,
  'search-x': SearchXPaths,
  section: SectionPaths,
  'send-horizontal': SendHorizontalPaths,
  'send-to-back': SendToBackPaths,
  'separator-horizontal': SeparatorHorizontalPaths,
  'separator-vertical': SeparatorVerticalPaths,
  'server-cog': ServerCogPaths,
  'server-crash': ServerCrashPaths,
  'server-off': ServerOffPaths,
  shapes: ShapesPaths,
  sheet: SheetPaths,
  'shield-ban': ShieldBanPaths,
  'shield-ellipsis': ShieldEllipsisPaths,
  'shield-half': ShieldHalfPaths,
  'shield-minus': ShieldMinusPaths,
  'shield-off': ShieldOffPaths,
  'shield-plus': ShieldPlusPaths,
  'shield-question-mark': ShieldQuestionMarkPaths,
  'shield-user': ShieldUserPaths,
  'shield-x': ShieldXPaths,
  ship: ShipPaths,
  shirt: ShirtPaths,
  'shopping-basket': ShoppingBasketPaths,
  shredder: ShredderPaths,
  shuffle: ShufflePaths,
  signal: SignalPaths,
  'signal-high': SignalHighPaths,
  'signal-low': SignalLowPaths,
  'signal-medium': SignalMediumPaths,
  'signal-zero': SignalZeroPaths,
  signature: SignaturePaths,
  signpost: SignpostPaths,
  'signpost-big': SignpostBigPaths,
  siren: SirenPaths,
  'skip-back': SkipBackPaths,
  'skip-forward': SkipForwardPaths,
  slash: SlashPaths,
  slice: SlicePaths,
  'sliders-vertical': SlidersVerticalPaths,
  'smartphone-charging': SmartphoneChargingPaths,
  'smartphone-nfc': SmartphoneNfcPaths,
  space: SpacePaths,
  sparkle: SparklePaths,
  speaker: SpeakerPaths,
  speech: SpeechPaths,
  'spell-check': SpellCheckPaths,
  spline: SplinePaths,
  'spline-pointer': SplinePointerPaths,
  split: SplitPaths,
  spool: SpoolPaths,
  spotlight: SpotlightPaths,
  'spray-can': SprayCanPaths,
  square: SquarePaths,
  'square-activity': SquareActivityPaths,
  'square-arrow-left': SquareArrowLeftPaths,
  'square-arrow-out-down-left': SquareArrowOutDownLeftPaths,
  'square-arrow-out-down-right': SquareArrowOutDownRightPaths,
  'square-arrow-out-up-left': SquareArrowOutUpLeftPaths,
  'square-arrow-out-up-right': SquareArrowOutUpRightPaths,
  'square-arrow-right': SquareArrowRightPaths,
  'square-arrow-up': SquareArrowUpPaths,
  'square-arrow-up-left': SquareArrowUpLeftPaths,
  'square-arrow-up-right': SquareArrowUpRightPaths,
  'square-asterisk': SquareAsteriskPaths,
  'square-bottom-dashed-scissors': SquareBottomDashedScissorsPaths,
  'square-chart-gantt': SquareChartGanttPaths,
  'square-check': SquareCheckPaths,
  'square-check-big': SquareCheckBigPaths,
  'square-chevron-down': SquareChevronDownPaths,
  'square-chevron-left': SquareChevronLeftPaths,
  'square-chevron-right': SquareChevronRightPaths,
  'square-chevron-up': SquareChevronUpPaths,
  'square-code': SquareCodePaths,
  'square-dashed': SquareDashedPaths,
  'square-dashed-bottom': SquareDashedBottomPaths,
  'square-dashed-bottom-code': SquareDashedBottomCodePaths,
  'square-dashed-kanban': SquareDashedKanbanPaths,
  'square-dashed-mouse-pointer': SquareDashedMousePointerPaths,
  'square-dashed-top-solid': SquareDashedTopSolidPaths,
  'square-divide': SquareDividePaths,
  'square-dot': SquareDotPaths,
  'square-equal': SquareEqualPaths,
  'square-function': SquareFunctionPaths,
  'square-kanban': SquareKanbanPaths,
  'square-library': SquareLibraryPaths,
  'square-menu': SquareMenuPaths,
  'square-minus': SquareMinusPaths,
  'square-mouse-pointer': SquareMousePointerPaths,
  'square-pause': SquarePausePaths,
  'square-pen': SquarePenPaths,
  'square-percent': SquarePercentPaths,
  'square-pi': SquarePiPaths,
  'square-pilcrow': SquarePilcrowPaths,
  'square-play': SquarePlayPaths,
  'square-plus': SquarePlusPaths,
  'square-power': SquarePowerPaths,
  'square-radical': SquareRadicalPaths,
  'square-round-corner': SquareRoundCornerPaths,
  'square-scissors': SquareScissorsPaths,
  'square-sigma': SquareSigmaPaths,
  'square-slash': SquareSlashPaths,
  'square-split-horizontal': SquareSplitHorizontalPaths,
  'square-split-vertical': SquareSplitVerticalPaths,
  'square-square': SquareSquarePaths,
  'square-stack': SquareStackPaths,
  'square-star': SquareStarPaths,
  'square-stop': SquareStopPaths,
  'square-terminal': SquareTerminalPaths,
  'square-user': SquareUserPaths,
  'square-user-round': SquareUserRoundPaths,
  'square-x': SquareXPaths,
  'squares-exclude': SquaresExcludePaths,
  'squares-intersect': SquaresIntersectPaths,
  'squares-subtract': SquaresSubtractPaths,
  'squares-unite': SquaresUnitePaths,
  squircle: SquirclePaths,
  'squircle-dashed': SquircleDashedPaths,
  stamp: StampPaths,
  'star-half': StarHalfPaths,
  'star-off': StarOffPaths,
  'step-back': StepBackPaths,
  'step-forward': StepForwardPaths,
  sticker: StickerPaths,
  'sticky-note': StickyNotePaths,
  store: StorePaths,
  'stretch-horizontal': StretchHorizontalPaths,
  'stretch-vertical': StretchVerticalPaths,
  strikethrough: StrikethroughPaths,
  subscript: SubscriptPaths,
  'sun-moon': SunMoonPaths,
  superscript: SuperscriptPaths,
  'swatch-book': SwatchBookPaths,
  'swiss-franc': SwissFrancPaths,
  'switch-camera': SwitchCameraPaths,
  'table-cells-merge': TableCellsMergePaths,
  'table-cells-split': TableCellsSplitPaths,
  'table-columns-split': TableColumnsSplitPaths,
  'table-of-contents': TableOfContentsPaths,
  'table-properties': TablePropertiesPaths,
  'table-rows-split': TableRowsSplitPaths,
  tablet: TabletPaths,
  'tablet-smartphone': TabletSmartphonePaths,
  tags: TagsPaths,
  tangent: TangentPaths,
  'text-align-justify': TextAlignJustifyPaths,
  'text-cursor': TextCursorPaths,
  'text-cursor-input': TextCursorInputPaths,
  'text-initial': TextInitialPaths,
  'text-quote': TextQuotePaths,
  'text-search': TextSearchPaths,
  'text-select': TextSelectPaths,
  'text-wrap': TextWrapPaths,
  ticket: TicketPaths,
  'ticket-check': TicketCheckPaths,
  'ticket-minus': TicketMinusPaths,
  'ticket-percent': TicketPercentPaths,
  'ticket-plus': TicketPlusPaths,
  'ticket-slash': TicketSlashPaths,
  'ticket-x': TicketXPaths,
  tickets: TicketsPaths,
  'timer-off': TimerOffPaths,
  'timer-reset': TimerResetPaths,
  'toggle-left': ToggleLeftPaths,
  'toggle-right': ToggleRightPaths,
  'tool-case': ToolCasePaths,
  touchpad: TouchpadPaths,
  'touchpad-off': TouchpadOffPaths,
  'traffic-cone': TrafficConePaths,
  'train-front': TrainFrontPaths,
  'train-front-tunnel': TrainFrontTunnelPaths,
  'train-track': TrainTrackPaths,
  'trending-up-down': TrendingUpDownPaths,
  triangle: TrianglePaths,
  'triangle-alert': TriangleAlertPaths,
  'triangle-dashed': TriangleDashedPaths,
  'triangle-right': TriangleRightPaths,
  'truck-electric': TruckElectricPaths,
  'turkish-lira': TurkishLiraPaths,
  tv: TvPaths,
  'tv-minimal': TvMinimalPaths,
  'tv-minimal-play': TvMinimalPlayPaths,
  'type-outline': TypeOutlinePaths,
  'undo-dot': UndoDotPaths,
  'unfold-horizontal': UnfoldHorizontalPaths,
  'unfold-vertical': UnfoldVerticalPaths,
  ungroup: UngroupPaths,
  university: UniversityPaths,
  unplug: UnplugPaths,
  usb: UsbPaths,
  'user-cog': UserCogPaths,
  'user-lock': UserLockPaths,
  'user-minus': UserMinusPaths,
  'user-pen': UserPenPaths,
  'user-round': UserRoundPaths,
  'user-round-check': UserRoundCheckPaths,
  'user-round-cog': UserRoundCogPaths,
  'user-round-minus': UserRoundMinusPaths,
  'user-round-pen': UserRoundPenPaths,
  'user-round-plus': UserRoundPlusPaths,
  'user-round-search': UserRoundSearchPaths,
  'user-round-x': UserRoundXPaths,
  'user-search': UserSearchPaths,
  'user-star': UserStarPaths,
  'user-x': UserXPaths,
  'users-round': UsersRoundPaths,
  'utility-pole': UtilityPolePaths,
  variable: VariablePaths,
  vault: VaultPaths,
  'vector-square': VectorSquarePaths,
  vibrate: VibratePaths,
  'vibrate-off': VibrateOffPaths,
  'video-off': VideoOffPaths,
  view: ViewPaths,
  voicemail: VoicemailPaths,
  'volume-off': VolumeOffPaths,
  vote: VotePaths,
  'wallet-cards': WalletCardsPaths,
  'wallet-minimal': WalletMinimalPaths,
  wallpaper: WallpaperPaths,
  warehouse: WarehousePaths,
  watch: WatchPaths,
  waves: WavesPaths,
  waypoints: WaypointsPaths,
  webcam: WebcamPaths,
  webhook: WebhookPaths,
  'webhook-off': WebhookOffPaths,
  weight: WeightPaths,
  'whole-word': WholeWordPaths,
  'wifi-cog': WifiCogPaths,
  'wifi-high': WifiHighPaths,
  'wifi-low': WifiLowPaths,
  'wifi-off': WifiOffPaths,
  'wifi-pen': WifiPenPaths,
  'wifi-sync': WifiSyncPaths,
  'wifi-zero': WifiZeroPaths,
  workflow: WorkflowPaths,
  wrench: WrenchPaths,
  'zoom-in': ZoomInPaths,
  'zoom-out': ZoomOutPaths,
};
