import Link from "next/link";

import { ROUTES } from "@/constants/routes.constants";
import { serializeMarketplace } from "@/features/marketplace/utils/search-params";
import type { SkillOverview } from "@/types/skill.types";
import { groupByCategory } from "@/utils/group-by-category";

export function SkillDirectory({ skills }: { skills: SkillOverview[] }) {
  return (
    <div className="space-y-10">
      {groupByCategory(skills).map(({ category, items }) => (
        <section key={category} className="space-y-4">
          <h2 className="text-xl font-semibold">{category}</h2>
          <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {items.map(({ id, name, slug, studentCount }) => (
              <li key={id}>
                <Link
                  href={serializeMarketplace(ROUTES.marketplace, { skill: slug })}
                  className="flex items-center justify-between gap-3 rounded-lg border bg-card px-4 py-3 text-sm font-medium transition-colors hover:border-primary hover:bg-accent"
                >
                  {name}
                  <span className="text-muted-foreground tabular-nums">
                    {studentCount}
                    <span className="sr-only"> students</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
