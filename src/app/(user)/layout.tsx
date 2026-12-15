import { StatusMessage } from "@/components/shared/status-message";
import { AppHeader } from "@/features/navigation/components/app-header";
import { requirePageUser } from "@/server/services/session.service";

export default async function UserLayout({ children }: LayoutProps<"/">) {
  const user = await requirePageUser();

  return (
    <>
      <AppHeader user={user} area="user" />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
        {user.profile.suspended_at ? (
          <StatusMessage
            title="Your account is suspended"
            description="You can't use SkillSwap right now. Please contact an admin if you think this is a mistake."
          />
        ) : (
          children
        )}
      </main>
    </>
  );
}
