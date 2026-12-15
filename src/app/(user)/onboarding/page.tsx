import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { ROUTES } from "@/constants/routes.constants";
import { ProfileForm } from "@/features/profile/components/profile-form";
import { getProfileForm } from "@/server/services/profile.service";
import { isOnboarded, requirePageUser } from "@/server/services/session.service";
import { getSkillOptions } from "@/server/services/skill.service";

export const metadata: Metadata = { title: "Set up your profile" };

export default async function OnboardingPage() {
  const user = await requirePageUser();
  if (isOnboarded(user)) redirect(ROUTES.profile);
  const [defaultValues, skillOptions] = await Promise.all([getProfileForm(user), getSkillOptions()]);

  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <PageHeader
        title="Set up your profile"
        description="This takes about two minutes. Then we'll show you your matches."
      />
      <Card>
        <CardContent>
          <ProfileForm
            defaultValues={defaultValues}
            skillOptions={skillOptions}
            submitLabel="Find my matches"
            redirectTo={ROUTES.matches}
          />
        </CardContent>
      </Card>
    </div>
  );
}
