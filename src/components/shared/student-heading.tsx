import { describeStudent } from "@/utils/describe-student";

import { UserAvatar } from "./user-avatar";

type StudentHeadingProps = {
  fullName: string;
  avatarUrl: string | null;
  department: string | null;
  semester: number | null;
};

export function StudentHeading({ fullName, avatarUrl, department, semester }: StudentHeadingProps) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <UserAvatar name={fullName} imageUrl={avatarUrl} size="lg" />
      <div className="min-w-0">
        <p className="truncate font-heading font-semibold">{fullName}</p>
        <p className="truncate text-sm text-muted-foreground">{describeStudent(department, semester)}</p>
      </div>
    </div>
  );
}
