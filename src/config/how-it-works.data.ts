import {
  type LucideIcon,
  Kanban,
  Share2,
  CalendarCheck,
  PenTool,
} from "lucide-react";

export type StatItem = {
  icon: LucideIcon;
  title: string;
  description: string;
  iconStyles: string;
};

export const HOW_IT_WORKS_DATA: StatItem[] = [
  {
    icon: PenTool,
    title: "Capture",
    description:
      "Add tasks, ideas, and to-dos to a board as they come. Keep client projects, personal goals, and everyday plans organized in one place.",
    iconStyles: "bg-chart-1/15 text-chart-1",
  },
  {
    icon: Kanban,
    title: "Organize",
    description:
      "Move cards between stages, set priorities and deadlines, and break bigger tasks into manageable subtasks. Always know what needs to happen next.",
    iconStyles: "bg-chart-4/15 text-chart-4",
  },
  {
    icon: CalendarCheck,
    title: "Track",
    description:
      "Follow your work across boards, lists, and calendars. Keep deadlines visible, track what's moving forward, and never lose sight of the bigger picture.",
    iconStyles: "bg-chart-5/15 text-chart-5",
  },
  {
    icon: Share2,
    title: "Share",
    description:
      "Invite clients to their own project portal where they can follow progress, leave feedback, suggest changes, and approve completed work — all in one place.",
    iconStyles: "bg-chart-3/15 text-chart-3",
  },
];
