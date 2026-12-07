"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";
import { SIDEBAR_DATA } from "@/config/sidebar.data";

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <nav className="p-4">
      <ul className="space-y-1">
        {SIDEBAR_DATA.map((item) => {
          const Icon = item.icon;

          const isActive =
            pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <li key={item.href}>
              <Link
                href={item.href}
                className={cn(
                  "flex items-center gap-2.5 rounded-md px-3 py-2 text-sm transition-colors",
                  "text-muted-foreground hover:bg-secondary hover:text-foreground",
                  isActive && "bg-secondary font-medium text-foreground",
                )}
              >
                <Icon className="size-4.5" />
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
