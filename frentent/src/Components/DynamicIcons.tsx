"use client";

import dynamic from "next/dynamic";
import type { LucideIcon, LucideProps } from "lucide-react";

const iconFallback = () => null;

const createIcon = (name: string) =>
  dynamic<LucideProps>(
    () =>
      import("lucide-react").then(
        (icons) => icons[name as keyof typeof icons] as React.ComponentType<LucideProps>
      ),
    { ssr: true, loading: iconFallback }
  ) as unknown as LucideIcon;

export const Activity = createIcon("Activity");
export const AlertCircle = createIcon("AlertCircle");
export const AlertTriangle = createIcon("AlertTriangle");
export const Archive = createIcon("Archive");
export const ArrowDownIcon = createIcon("ArrowDownIcon");
export const ArrowLeft = createIcon("ArrowLeft");
export const ArrowRight = createIcon("ArrowRight");
export const ArrowUpRight = createIcon("ArrowUpRight");
export const Badge = createIcon("Badge");
export const BarChart3 = createIcon("BarChart3");
export const BookOpen = createIcon("BookOpen");
export const Brackets = createIcon("Brackets");
export const Briefcase = createIcon("Briefcase");
export const Bug = createIcon("Bug");
export const Building2 = createIcon("Building2");
export const Calendar = createIcon("Calendar");
export const Check = createIcon("Check");
export const CheckCircle = createIcon("CheckCircle");
export const CheckCircle2 = createIcon("CheckCircle2");
export const CheckIcon = createIcon("CheckIcon");
export const ChevronDown = createIcon("ChevronDown");
export const ChevronDownIcon = createIcon("ChevronDownIcon");
export const ChevronLeftIcon = createIcon("ChevronLeftIcon");
export const ChevronRight = createIcon("ChevronRight");
export const ChevronRightIcon = createIcon("ChevronRightIcon");
export const ChevronUpIcon = createIcon("ChevronUpIcon");
export const ChevronsUpDown = createIcon("ChevronsUpDown");
export const Circle = createIcon("Circle");
export const CircleDot = createIcon("CircleDot");
export const Cloud = createIcon("Cloud");
export const Code = createIcon("Code");
export const Code2 = createIcon("Code2");
export const Copy = createIcon("Copy");
export const Cpu = createIcon("Cpu");
export const CreditCard = createIcon("CreditCard");
export const Database = createIcon("Database");
export const Eye = createIcon("Eye");
export const EyeOff = createIcon("EyeOff");
export const ExternalLink = createIcon("ExternalLink");
export const FileJson = createIcon("FileJson");
export const FileSearch = createIcon("FileSearch");
export const FileText = createIcon("FileText");
export const FolderOpen = createIcon("FolderOpen");
export const FolderPlus = createIcon("FolderPlus");
export const GitBranch = createIcon("GitBranch");
export const Globe = createIcon("Globe");
export const GraduationCap = createIcon("GraduationCap");
export const Headset = createIcon("Headset");
export const Heart = createIcon("Heart");
export const HelpCircle = createIcon("HelpCircle");
export const Home = createIcon("Home");
export const Image = createIcon("Image");
export const ImageIcon = createIcon("Image");
export const ImagePlus = createIcon("ImagePlus");
export const Info = createIcon("Info");
export const Key = createIcon("Key");
export const KeyRound = createIcon("KeyRound");
export const Layers = createIcon("Layers");
export const LayoutDashboard = createIcon("LayoutDashboard");
export const LayoutGrid = createIcon("LayoutGrid");
export const LifeBuoy = createIcon("LifeBuoy");
export const Lightbulb = createIcon("Lightbulb");
export const Loader2 = createIcon("Loader2");
export const Loader2Icon = createIcon("Loader2Icon");
export const LoaderCircle = createIcon("LoaderCircle");
export const Lock = createIcon("Lock");
export const LockKeyhole = createIcon("LockKeyhole");
export const LogIn = createIcon("LogIn");
export const LogOut = createIcon("LogOut");
export const MailCheck = createIcon("MailCheck");
export const Menu = createIcon("Menu");
export const MessageCircle = createIcon("MessageCircle");
export const MinusIcon = createIcon("MinusIcon");
export const Monitor = createIcon("Monitor");
export const MoreHorizontalIcon = createIcon("MoreHorizontalIcon");
export const MoreVertical = createIcon("MoreVertical");
export const MoveRight = createIcon("MoveRight");
export const Palette = createIcon("Palette");
export const PanelLeftIcon = createIcon("PanelLeftIcon");
export const Pencil = createIcon("Pencil");
export const Pill = createIcon("Pill");
export const Plus = createIcon("Plus");
export const PlusCircle = createIcon("PlusCircle");
export const Radar = createIcon("Radar");
export const RefreshCw = createIcon("RefreshCw");
export const Rocket = createIcon("Rocket");
export const RotateCcw = createIcon("RotateCcw");
export const Rows3 = createIcon("Rows3");
export const Save = createIcon("Save");
export const Search = createIcon("Search");
export const SearchIcon = createIcon("SearchIcon");
export const Send = createIcon("Send");
export const Server = createIcon("Server");
export const Settings = createIcon("Settings");
export const Settings2 = createIcon("Settings2");
export const Shield = createIcon("Shield");
export const ShieldCheck = createIcon("ShieldCheck");
export const SlidersHorizontal = createIcon("SlidersHorizontal");
export const Smartphone = createIcon("Smartphone");
export const Sparkles = createIcon("Sparkles");
export const Star = createIcon("Star");
export const Tag = createIcon("Tag");
export const Target = createIcon("Target");
export const Terminal = createIcon("Terminal");
export const TerminalSquare = createIcon("TerminalSquare");
export const Trash2 = createIcon("Trash2");
export const TrendingUp = createIcon("TrendingUp");
export const Upload = createIcon("Upload");
export const User = createIcon("User");
export const Users = createIcon("Users");
export const X = createIcon("X");
export const XCircle = createIcon("XCircle");
export const XIcon = createIcon("XIcon");
export const Zap = createIcon("Zap");
export const Mail = createIcon("Mail");
export const Video = createIcon("Video");
export const Book = createIcon("Book");
export const Clock = createIcon("Clock");
export const Phone = createIcon("Phone");
export const Radio = createIcon("Radio");
export const UploadCloud = createIcon("UploadCloud");
export const Table = createIcon("Table");
export const Grid = createIcon("Grid");
export const GitBranchIcon = createIcon("GitBranchIcon");
export const CircleQuestionMark = createIcon("CircleQuestionMark");

export * from "lucide-react";




