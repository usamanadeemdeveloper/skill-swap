import Link from "next/link";

import { SkillList } from "@/components/shared/skill-list";
import { StudentHeading } from "@/components/shared/student-heading";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { ROUTES } from "@/constants/routes.constants";
import type { StudentSummary } from "@/types/student.types";

const VISIBLE_SKILLS = 3;

export function StudentCard({ student }: { student: StudentSummary }) {
  return (
    <Card className="h-full">
      <CardHeader>
        <StudentHeading {...student} />
      </CardHeader>
      <CardContent className="flex-1 space-y-4">
        <SkillList label="Teaches" kind="offered" skills={student.offered} limit={VISIBLE_SKILLS} />
        <SkillList label="Wants to learn" kind="wanted" skills={student.wanted} limit={VISIBLE_SKILLS} />
      </CardContent>
      <CardFooter>
        <Button asChild variant="outline" className="w-full">
          <Link href={ROUTES.student(student.id)}>View profile</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
