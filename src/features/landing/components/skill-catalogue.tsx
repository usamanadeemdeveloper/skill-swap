import Link from "next/link";

import { ROUTES } from "@/constants/routes.constants";
import type { SkillOption } from "@/types/skill.types";
import { groupByCategory } from "@/utils/group-by-category";

export function SkillCatalogue({ skills }: { skills: SkillOption[] }) {
  return (
    <section id="skills" className="scroll-mt-16 border-y bg-card">
      <div className="mx-auto max-w-6xl space-y-10 px-4 py-20 sm:px-6">
        <div className="max-w-xl space-y-3">
          <h2 className="text-4xl font-bold">What you can swap</h2>
          <p className="text-muted-foreground">
            {skills.length} skills so far. Choose one to see who teaches it. You&apos;ll need to sign in first.
          </p>
        </div>
        <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {groupByCategory(skills).map(({ category, items }) => (
            <div key={category} className="space-y-3 border-t-2 border-primary pt-4">
              <dt className="font-heading text-lg font-semibold">{category}</dt>
              <dd>
                <ul className="space-y-2">
                  {items.map(({ slug, name }) => (
                    <li key={slug}>
                      <Link
                        href={`${ROUTES.marketplace}?skill=${slug}`}
                        className="text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
                      >
                        {name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
