import type { ReactNode } from "react";

import { SkillBadge } from "@/components/shared/skill-badge";
import { UserAvatar } from "@/components/shared/user-avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SKILL_LEVEL_LABELS } from "@/constants/skill.constants";
import type { SkillKind, SkillTag } from "@/types/skill.types";
import type { StudentSummary } from "@/types/student.types";
import { describeStudent } from "@/utils/describe-student";

export function StudentProfile({ student, action }: { student: StudentSummary; action: ReactNode }) {
  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-center gap-5">
        <UserAvatar name={student.fullName} imageUrl={student.avatarUrl} className="size-20 text-2xl" />
        <div className="min-w-0 flex-1">
          <h1 className="text-3xl font-bold">{student.fullName}</h1>
          <p className="text-muted-foreground">{describeStudent(student.department, student.semester)}</p>
        </div>
        {action}
      </header>
      {student.bio && <p className="max-w-prose whitespace-pre-wrap">{student.bio}</p>}
      <div className="grid gap-4 md:grid-cols-2">
        <SkillCard title="Can teach" kind="offered" skills={student.offered} />
        <SkillCard title="Wants to learn" kind="wanted" skills={student.wanted} />
      </div>
    </div>
  );
}

function SkillCard({ title, kind, skills }: { title: string; kind: SkillKind; skills: SkillTag[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h2>{title}</h2>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3">
          {skills.map(({ id, name, level }) => (
            <li key={id} className="flex items-center justify-between gap-3">
              <SkillBadge kind={kind}>{name}</SkillBadge>
              {level && <span className="text-sm text-muted-foreground">{SKILL_LEVEL_LABELS[level]}</span>}
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
