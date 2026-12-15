import Link from "next/link";

import { SkillBadge } from "@/components/shared/skill-badge";
import { SubmitButton } from "@/components/shared/submit-button";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { ROUTES } from "@/constants/routes.constants";
import { useConfirmRequest } from "@/features/assistant/hooks/use-confirm-request";
import { EXCHANGE_MESSAGE_MAX } from "@/features/exchanges/constants/exchange.constants";
import type { AssistantTools } from "@/server/ai/tools/assistant-tools";

type PreparedRequest = Extract<AssistantTools["prepareRequest"]["output"], { isReady: true }>;

export function RequestPreview({ request }: { request: PreparedRequest }) {
  const { message, setMessage, exchangeId, confirm, isPending } = useConfirmRequest(request);

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Swap with {request.fullName}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <SkillBadge kind="wanted">You learn {request.learn.name}</SkillBadge>
          <SkillBadge kind="offered">You teach {request.teach.name}</SkillBadge>
        </div>
        <Textarea
          name="request-message"
          aria-label="Message"
          rows={4}
          maxLength={EXCHANGE_MESSAGE_MAX}
          value={message}
          disabled={exchangeId !== null}
          onChange={(event) => setMessage(event.target.value)}
        />
      </CardContent>
      <CardFooter>
        {exchangeId ? (
          <Button asChild variant="outline">
            <Link href={ROUTES.exchange(exchangeId)}>Sent. Open the exchange</Link>
          </Button>
        ) : (
          <SubmitButton type="button" isPending={isPending} onClick={confirm}>
            Send request
          </SubmitButton>
        )}
      </CardFooter>
    </Card>
  );
}
