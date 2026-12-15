import { Button } from "@/components/ui/button";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty";

export function ErrorMessage({ onRetry }: { onRetry: () => void }) {
  return (
    <Empty className="min-h-72">
      <EmptyHeader>
        <EmptyTitle>This page didn&apos;t load</EmptyTitle>
        <EmptyDescription>Something went wrong on our side. Your data is safe.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button onClick={onRetry}>Try again</Button>
      </EmptyContent>
    </Empty>
  );
}
