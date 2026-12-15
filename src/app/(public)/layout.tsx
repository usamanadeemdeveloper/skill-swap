import { siteConfig } from "@/config/site";
import { LandingHeader } from "@/features/landing/components/landing-header";
import { getCurrentUser } from "@/server/services/session.service";

export default async function PublicLayout({ children }: LayoutProps<"/">) {
  const user = await getCurrentUser();

  return (
    <>
      <LandingHeader isSignedIn={user !== null} />
      <main className="flex-1">{children}</main>
      <footer className="mx-auto w-full max-w-6xl px-4 py-8 text-sm text-muted-foreground sm:px-6">
        {siteConfig.name}. Built for students, free for everyone.
      </footer>
    </>
  );
}
