import { ArrowLeftRight } from "lucide-react";
import Link from "next/link";

import { siteConfig } from "@/config/site";

export function Logo({ href }: { href: string }) {
  return (
    <Link href={href} className="flex items-center gap-2 font-heading text-lg font-bold tracking-tight">
      <span className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground">
        <ArrowLeftRight className="size-4" aria-hidden />
      </span>
      {siteConfig.name}
    </Link>
  );
}
