"use client";

import { usePathname } from "next/navigation";

export function useActivePath() {
  const pathname = usePathname();
  const isActive = (href: string, isExact = false) =>
    pathname === href || (!isExact && pathname.startsWith(`${href}/`));
  return { isActive };
}
