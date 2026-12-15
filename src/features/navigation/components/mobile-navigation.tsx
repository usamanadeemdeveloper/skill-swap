"use client";

import { Menu } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { NAVIGATION, type NavigationArea } from "@/features/navigation/constants/navigation.constants";
import { useActivePath } from "@/features/navigation/hooks/use-active-path";

export function MobileNavigation({ area }: { area: NavigationArea }) {
  const { isActive } = useActivePath();

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden" aria-label="Open menu">
          <Menu />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" aria-describedby={undefined}>
        <SheetHeader>
          <SheetTitle>Menu</SheetTitle>
        </SheetHeader>
        <nav aria-label="Main" className="grid gap-1 px-4">
          {NAVIGATION[area].map(({ label, href, isExact }) => (
            <SheetClose asChild key={href}>
              <Link
                href={href}
                aria-current={isActive(href, isExact) ? "page" : undefined}
                className="rounded-lg px-3 py-2.5 font-medium aria-[current=page]:bg-accent aria-[current=page]:text-accent-foreground"
              >
                {label}
              </Link>
            </SheetClose>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  );
}
