import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty";

type StatusMessageProps = { title: string; description: string; linkHref?: string; linkLabel?: string };

export function StatusMessage({ title, description, linkHref, linkLabel }: StatusMessageProps) {
  return (
    <Empty className="min-h-72 border">
      <EmptyHeader>
        <EmptyTitle>{title}</EmptyTitle>
        <EmptyDescription>{description}</EmptyDescription>
      </EmptyHeader>
      {linkHref && linkLabel && (
        <EmptyContent>
          <Button asChild>
            <Link href={linkHref}>{linkLabel}</Link>
          </Button>
        </EmptyContent>
      )}
    </Empty>
  );
}
