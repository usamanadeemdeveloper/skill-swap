import type { Metadata } from "next";

import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { EmailNotificationsCard } from "@/features/profile/components/email-notifications-card";
import { ProfileForm } from "@/features/profile/components/profile-form";
import { getProfileForm } from "@/server/services/profile.service";
import { requireOnboardedPageUser } from "@/server/services/session.service";
import { getSkillOptions } from "@/server/services/skill.service";

export const metadata: Metadata = { title: "Your profile" };

export default async function ProfilePage() {
  const user = await requireOnboardedPageUser();
  const [defaultValues, skillOptions] = await Promise.all([getProfileForm(user), getSkillOptions()]);

  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <PageHeader title="Your profile" description="Other students see this when they look for a swap." />
      <Card>
        <CardContent>
          <ProfileForm defaultValues={defaultValues} skillOptions={skillOptions} submitLabel="Save profile" />
        </CardContent>
      </Card>
      <EmailNotificationsCard initialValue={user.profile.email_notifications} />
    </div>
  );
}
