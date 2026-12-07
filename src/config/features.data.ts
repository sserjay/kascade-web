import {
  type LucideIcon,
  Layers,
  Folders,
  SquareKanban,
  SquareCheck,
} from "lucide-react";

export type StatItem = {
  icon: LucideIcon;
  title: string;
  description: string;
  iconStyles: string;
};

export const FEATURES_DATA: StatItem[] = [
  {
    icon: Layers,
    title: "Workspaces",
    description:
      "Separate personal life, freelance clients, and agency teams with an instant Workspace Switcher.",
    iconStyles: "bg-chart-1/15 text-chart-1",
  },
  {
    icon: Folders,
    title: "Collections",
    description:
      "Group related boards by client, department, or quarter — and share entire Collections with clients on Pro.",
    iconStyles: "bg-chart-3/15 text-chart-3",
  },
  {
    icon: SquareKanban,
    title: "Boards",
    description:
      "The heart of every project. View any board as Kanban columns, a structured List, Table, or Calendar.",
    iconStyles: "bg-chart-4/15 text-chart-4",
  },
  {
    icon: SquareCheck,
    title: "Tasks",
    description:
      "Capture subtasks, assignees, due dates, priority tags, files, and client visibility per task.",
    iconStyles: "bg-chart-5/15 text-chart-5",
  },
];
