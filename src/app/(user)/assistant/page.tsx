import type { Metadata } from "next";

import { PageHeader } from "@/components/shared/page-header";
import { AssistantPanel } from "@/features/assistant/components/assistant-panel";
import { requireOnboardedPageUser } from "@/server/services/session.service";

export const metadata: Metadata = { title: "Assistant" };

export default async function AssistantPage() {
  await requireOnboardedPageUser();

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <PageHeader
        title="Assistant"
        description="Ask about live skills, matches and exchanges. It can prepare a request, and you decide whether to send it."
      />
      <AssistantPanel />
    </div>
  );
}
