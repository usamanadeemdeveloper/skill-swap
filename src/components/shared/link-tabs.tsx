import Link from "next/link";

import { cn } from "@/lib/utils";

type LinkTab = { label: string; href: string; isActive: boolean; count?: number };

/** Tabs that change the URL, so every tab can be shared and reloaded. */
export function LinkTabs({ label, tabs }: { label: string; tabs: LinkTab[] }) {
  return (
    <nav aria-label={label} className="flex gap-1 overflow-x-auto border-b">
      {tabs.map((tab) => (
        <Link
          key={tab.href}
          href={tab.href}
          aria-current={tab.isActive ? "page" : undefined}
          className={cn(
            "-mb-px border-b-2 px-3 py-2.5 text-sm font-medium whitespace-nowrap transition-colors",
            tab.isActive
              ? "border-primary text-foreground"
              : "border-transparent text-muted-foreground hover:text-foreground",
          )}
        >
          {tab.label}
          {tab.count !== undefined && <span className="ml-1.5 text-muted-foreground tabular-nums">{tab.count}</span>}
        </Link>
      ))}
    </nav>
  );
}
