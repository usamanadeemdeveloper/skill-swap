import Link from "next/link";

import { Logo } from "@/components/shared/logo";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes.constants";
import { LANDING_SECTIONS } from "@/features/landing/constants/landing.constants";

export function LandingHeader({ isSignedIn }: { isSignedIn: boolean }) {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Logo href={ROUTES.home} />
        <nav aria-label="On this page" className="hidden gap-6 md:flex">
          {LANDING_SECTIONS.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-1 sm:gap-2">
          <ThemeToggle />
          {isSignedIn ? (
            <Button asChild>
              <Link href={ROUTES.dashboard}>Open dashboard</Link>
            </Button>
          ) : (
            <>
              <Button asChild variant="ghost">
                <Link href={ROUTES.signIn}>Sign in</Link>
              </Button>
              <Button asChild className="hidden sm:inline-flex">
                <Link href={ROUTES.signUp}>Create account</Link>
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
