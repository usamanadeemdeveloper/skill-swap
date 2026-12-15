import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { AdminStudent } from "@/types/admin.types";

import { StudentActions } from "./student-actions";

const ROLE_LABELS = { student: "Student", admin: "Admin", super_admin: "Super admin" } as const;

export function StudentTable({ students, canManageAdmins }: { students: AdminStudent[]; canManageAdmins: boolean }) {
  return (
    <div className="rounded-xl border bg-card">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Department</TableHead>
            <TableHead>Role</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>
              <span className="sr-only">Actions</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {students.map((student) => (
            <TableRow key={student.id}>
              <TableCell className="font-medium">{student.fullName}</TableCell>
              <TableCell>{student.department ?? "Not set up yet"}</TableCell>
              <TableCell>{ROLE_LABELS[student.role]}</TableCell>
              <TableCell>
                <Badge variant={student.isSuspended ? "destructive" : "secondary"}>
                  {student.isSuspended ? "Suspended" : "Active"}
                </Badge>
              </TableCell>
              <TableCell>
                <StudentActions student={student} canManageAdmins={canManageAdmins} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
