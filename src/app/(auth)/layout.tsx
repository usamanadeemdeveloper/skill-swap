import { Logo } from "@/components/shared/logo";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { ROUTES } from "@/constants/routes.constants";
import { AuthAside } from "@/features/auth/components/auth-aside";

export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="grid flex-1 lg:grid-cols-2">
      <AuthAside />
      <div className="flex flex-col">
        <header className="flex items-center justify-between px-4 py-4 sm:px-8">
          <Logo href={ROUTES.home} />
          <ThemeToggle />
        </header>
        <main className="flex flex-1 items-center justify-center px-4 py-8">{children}</main>
      </div>
    </div>
  );
}
