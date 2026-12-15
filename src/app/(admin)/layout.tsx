import { PERMISSIONS } from "@/constants/permissions.constants";
import { AppHeader } from "@/features/navigation/components/app-header";
import { requirePagePermission } from "@/server/services/session.service";

export default async function AdminLayout({ children }: LayoutProps<"/">) {
  const user = await requirePagePermission(PERMISSIONS.viewAdmin);

  return (
    <>
      <AppHeader user={user} area="admin" />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-10">{children}</main>
    </>
  );
}
