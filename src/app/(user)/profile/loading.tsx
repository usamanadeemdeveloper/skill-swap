import { PageHeaderSkeleton } from "@/components/shared/page-header-skeleton";
import { ProfileFormSkeleton } from "@/features/profile/components/profile-form-skeleton";

export default function Loading() {
  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <PageHeaderSkeleton />
      <ProfileFormSkeleton />
    </div>
  );
}
