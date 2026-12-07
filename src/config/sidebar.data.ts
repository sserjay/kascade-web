import { Inbox, LayoutDashboard, type LucideIcon } from "lucide-react";

export type NavigationLink = {
  label: string;
  href: string;
  icon: LucideIcon;
};

export const SIDEBAR_DATA: NavigationLink[] = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  //   {
  //     label: "Boards",
  //     href: "/boards",
  //     icon: Kanban,
  //   },
  {
    label: "Inbox",
    href: "/inbox",
    icon: Inbox,
  },
] as const;
