"use client";

import Link from "next/link";

import { NAVIGATION, type NavigationArea } from "@/features/navigation/constants/navigation.constants";
import { useActivePath } from "@/features/navigation/hooks/use-active-path";

export function DesktopNavigation({ area }: { area: NavigationArea }) {
  const { isActive } = useActivePath();

  return (
    <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
      {NAVIGATION[area].map(({ label, href, isExact }) => (
        <Link
          key={href}
          href={href}
          aria-current={isActive(href, isExact) ? "page" : undefined}
          className="rounded-lg px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground aria-[current=page]:bg-accent aria-[current=page]:text-accent-foreground"
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
