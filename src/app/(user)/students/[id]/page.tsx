import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { z } from "zod";

import { ROUTES } from "@/constants/routes.constants";
import { SwapAction } from "@/features/exchanges/components/swap-action";
import { StudentProfile } from "@/features/profile/components/student-profile";
import { getOpenExchangesByPartner } from "@/server/services/exchange.service";
import { ReviewList } from "@/features/reviews/components/review-list";
import { getStudentReviews } from "@/server/services/review.service";
import { getStudent } from "@/server/services/profile.service";
import { requireOnboardedPageUser } from "@/server/services/session.service";
import { findSharedSkills } from "@/utils/find-shared-skills";

export const metadata: Metadata = { title: "Student profile" };

export default async function StudentPage({ params }: PageProps<"/students/[id]">) {
  const user = await requireOnboardedPageUser();
  const { id } = await params;
  if (id === user.id) redirect(ROUTES.profile);
  if (!z.guid().safeParse(id).success) notFound();

  const [student, you, openExchanges, reviews] = await Promise.all([
    getStudent(id),
    getStudent(user.id),
    getOpenExchangesByPartner(user),
    getStudentReviews(id),
  ]);
  if (!student || !you) notFound();

  const theyTeach = findSharedSkills(student.offered, you.wanted);
  const youTeach = findSharedSkills(you.offered, student.wanted);
  const isMatch = theyTeach.length > 0 && youTeach.length > 0;

  return (
    <div className="space-y-10">
      <StudentProfile
        student={student}
        action={
          isMatch ? (
            <SwapAction
              userId={user.id}
              student={student}
              theyTeach={theyTeach}
              youTeach={youTeach}
              openExchangeId={openExchanges.get(id) ?? null}
            />
          ) : (
            <p className="max-w-xs text-sm text-muted-foreground">
              To swap, you each need to teach something the other wants to learn.
            </p>
          )
        }
      />
      <ReviewList reviews={reviews} />
    </div>
  );
}
