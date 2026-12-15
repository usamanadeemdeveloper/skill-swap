import type { Metadata } from "next";

import { PageHeader } from "@/components/shared/page-header";
import { PERMISSIONS } from "@/constants/permissions.constants";
import { removeSkillAction } from "@/features/admin/actions/remove-skill.action";
import { CatalogueForms } from "@/features/admin/components/catalogue-forms";
import { RemoveButton } from "@/features/admin/components/remove-button";
import { requirePagePermission } from "@/server/services/session.service";
import { getCategories, getSkillOverview } from "@/server/services/skill.service";
import { groupByCategory } from "@/utils/group-by-category";

export const metadata: Metadata = { title: "Skills" };

export default async function AdminSkillsPage() {
  await requirePagePermission(PERMISSIONS.manageCatalogue);
  const [skills, categories] = await Promise.all([getSkillOverview(), getCategories()]);

  return (
    <div className="space-y-8">
      <PageHeader
        title="Skills"
        description="Students choose from this list. A skill that is in use can't be removed."
      />
      <CatalogueForms categories={categories} />
      <div className="grid gap-6 md:grid-cols-2">
        {groupByCategory(skills).map(({ category, items }) => (
          <section key={category} className="rounded-xl border bg-card p-4">
            <h2 className="mb-2 font-semibold">{category}</h2>
            <ul className="divide-y">
              {items.map(({ id, name, studentCount }) => (
                <li key={id} className="flex items-center gap-3 py-1.5 text-sm">
                  <span className="flex-1">{name}</span>
                  <span className="text-muted-foreground tabular-nums">
                    {studentCount === 1 ? "1 student" : `${studentCount} students`}
                  </span>
                  <RemoveButton
                    id={id}
                    label={name}
                    description="Students won't be able to choose it any more."
                    action={removeSkillAction}
                  />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
