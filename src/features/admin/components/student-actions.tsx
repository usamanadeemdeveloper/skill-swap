"use client";

import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { Button } from "@/components/ui/button";
import { setRoleAction } from "@/features/admin/actions/set-role.action";
import { setSuspensionAction } from "@/features/admin/actions/set-suspension.action";
import { useServerAction } from "@/hooks/use-server-action";
import type { AdminStudent } from "@/types/admin.types";

type StudentActionsProps = { student: AdminStudent; canManageAdmins: boolean };

export function StudentActions({ student, canManageAdmins }: StudentActionsProps) {
  const suspension = useServerAction(setSuspensionAction, {
    successMessage: student.isSuspended ? "Account restored." : "Account suspended.",
  });
  const role = useServerAction(setRoleAction, { successMessage: "Role updated." });
  const isAdmin = student.role === "admin";
  if (student.role === "super_admin" || (isAdmin && !canManageAdmins)) return null;

  return (
    <div className="flex justify-end gap-2">
      {canManageAdmins && (
        <ConfirmDialog
          trigger={
            <Button variant="outline" size="sm" disabled={role.isPending}>
              {isAdmin ? "Remove admin" : "Make admin"}
            </Button>
          }
          title={isAdmin ? `Remove ${student.fullName} as admin?` : `Make ${student.fullName} an admin?`}
          description={
            isAdmin
              ? "They keep their student account but lose access to the admin panel."
              : "They will be able to suspend students, edit the skill list and remove reviews."
          }
          confirmLabel={isAdmin ? "Remove admin" : "Make admin"}
          onConfirm={() => role.execute({ userId: student.id, role: isAdmin ? "student" : "admin" })}
        />
      )}
      <ConfirmDialog
        trigger={
          <Button variant="outline" size="sm" disabled={suspension.isPending}>
            {student.isSuspended ? "Restore" : "Suspend"}
          </Button>
        }
        title={student.isSuspended ? `Restore ${student.fullName}?` : `Suspend ${student.fullName}?`}
        description={
          student.isSuspended
            ? "They can use SkillSwap again straight away."
            : "They can't use SkillSwap until you restore their account."
        }
        confirmLabel={student.isSuspended ? "Restore account" : "Suspend account"}
        isDestructive={!student.isSuspended}
        onConfirm={() => suspension.execute({ userId: student.id, isSuspended: !student.isSuspended })}
      />
    </div>
  );
}
