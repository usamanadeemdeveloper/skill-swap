import Link from "next/link";
import type { ReactNode } from "react";

type DashboardSectionProps = { title: string; href: string; linkLabel: string; children: ReactNode };

export function DashboardSection({ title, href, linkLabel, children }: DashboardSectionProps) {
  return (
    <section className="space-y-4">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="text-xl font-semibold">{title}</h2>
        <Link href={href} className="text-sm font-medium text-primary underline-offset-4 hover:underline">
          {linkLabel}
        </Link>
      </div>
      {children}
    </section>
  );
}
