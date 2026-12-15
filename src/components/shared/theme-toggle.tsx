"use client";

import { Moon, Sun } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useThemeToggle } from "@/hooks/use-theme-toggle";

export function ThemeToggle() {
  const { toggleTheme } = useThemeToggle();

  return (
    <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label="Switch between light and dark mode">
      <Sun className="dark:hidden" />
      <Moon className="hidden dark:block" />
    </Button>
  );
}
