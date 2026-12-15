import type { Metadata } from "next";

import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PERMISSIONS } from "@/constants/permissions.constants";
import { StudentTable } from "@/features/admin/components/student-table";
import { getAdminStudents } from "@/server/services/admin.service";
import { requirePagePermission } from "@/server/services/session.service";
import { hasPermission } from "@/utils/permissions";

export const metadata: Metadata = { title: "Students" };

export default async function AdminStudentsPage({ searchParams }: PageProps<"/admin/students">) {
  const admin = await requirePagePermission(PERMISSIONS.manageStudents);
  const { q } = await searchParams;
  const search = typeof q === "string" ? q : "";
  const students = await getAdminStudents(admin, search);

  return (
    <div className="space-y-6">
      <PageHeader title="Students" description="The 50 newest accounts that fit your search." />
      <search>
        <form className="flex max-w-sm gap-2">
          <Input
            name="q"
            type="search"
            defaultValue={search}
            placeholder="Search by name"
            aria-label="Search by name"
          />
          <Button type="submit" variant="outline">
            Search
          </Button>
        </form>
      </search>
      <StudentTable students={students} canManageAdmins={hasPermission(admin.profile.role, PERMISSIONS.manageAdmins)} />
    </div>
  );
}
