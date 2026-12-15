import { Check } from "lucide-react";

import { TOOL_LABELS } from "@/features/assistant/constants/assistant.constants";
import type { AssistantMessage as Message } from "@/server/ai/tools/assistant-tools";

import { RequestPreview } from "./request-preview";

export function AssistantMessage({ message }: { message: Message }) {
  if (message.role === "user") {
    return (
      <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-primary px-4 py-2.5 whitespace-pre-wrap text-primary-foreground">
        {message.parts.map((part) => (part.type === "text" ? part.text : "")).join("")}
      </p>
    );
  }

  return (
    <div className="max-w-[90%] space-y-3">
      {message.parts.map((part, index) => {
        if (part.type === "text") {
          return (
            <p key={index} className="leading-relaxed whitespace-pre-wrap">
              {part.text}
            </p>
          );
        }
        if (part.type === "tool-prepareRequest" && part.state === "output-available" && part.output.isReady) {
          return <RequestPreview key={index} request={part.output} />;
        }
        const label = TOOL_LABELS[part.type];
        if (!label || !("state" in part) || part.state !== "output-available") return null;
        return (
          <p key={index} className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <Check className="size-3.5" aria-hidden /> {label}
          </p>
        );
      })}
    </div>
  );
}
