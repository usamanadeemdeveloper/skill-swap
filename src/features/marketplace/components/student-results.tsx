import { StatusMessage } from "@/components/shared/status-message";
import { ROUTES } from "@/constants/routes.constants";
import type { MarketplaceFilters } from "@/features/marketplace/utils/search-params";
import type { StudentSummary } from "@/types/student.types";

import { MarketplacePagination } from "./marketplace-pagination";
import { StudentCard } from "./student-card";

type StudentResultsProps = {
  students: StudentSummary[];
  total: number;
  page: number;
  pageCount: number;
  filters: MarketplaceFilters;
};

export function StudentResults({ students, total, page, pageCount, filters }: StudentResultsProps) {
  if (students.length === 0) {
    return (
      <StatusMessage
        title="No students found"
        description="Try another skill or category."
        linkHref={ROUTES.marketplace}
        linkLabel="Show everyone"
      />
    );
  }

  return (
    <section className="space-y-5" aria-label="Students">
      <p className="text-sm text-muted-foreground" aria-live="polite">
        {total === 1 ? "1 student" : `${total} students`}
      </p>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {students.map((student) => (
          <li key={student.id}>
            <StudentCard student={student} />
          </li>
        ))}
      </ul>
      {pageCount > 1 && <MarketplacePagination page={page} pageCount={pageCount} filters={filters} />}
    </section>
  );
}
