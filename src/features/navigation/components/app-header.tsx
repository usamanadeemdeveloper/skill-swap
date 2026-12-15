import { Logo } from "@/components/shared/logo";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { ROUTES } from "@/constants/routes.constants";
import { PERMISSIONS } from "@/constants/permissions.constants";
import type { NavigationArea } from "@/features/navigation/constants/navigation.constants";
import { hasPermission } from "@/utils/permissions";
import type { CurrentUser } from "@/types/user.types";

import { DesktopNavigation } from "./desktop-navigation";
import { MobileNavigation } from "./mobile-navigation";
import { UserMenu } from "./user-menu";

export function AppHeader({ user, area }: { user: CurrentUser; area: NavigationArea }) {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex items-center gap-2 md:gap-6">
          <MobileNavigation area={area} />
          <Logo href={ROUTES.dashboard} />
          <DesktopNavigation area={area} />
        </div>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <UserMenu
            fullName={user.profile.full_name}
            email={user.email}
            avatarUrl={user.profile.avatar_url}
            isAdmin={hasPermission(user.profile.role, PERMISSIONS.viewAdmin)}
          />
        </div>
      </div>
    </header>
  );
}
