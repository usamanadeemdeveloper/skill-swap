"use client";

import { SendHorizontal, Square } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { ASSISTANT_LIMITS, ASSISTANT_SUGGESTIONS } from "@/features/assistant/constants/assistant.constants";
import { useAssistant } from "@/features/assistant/hooks/use-assistant";

import { AssistantMessage } from "./assistant-message";

export function AssistantPanel() {
  const assistant = useAssistant();
  const isEmpty = assistant.messages.length === 0;

  return (
    <div className="flex min-h-[60vh] flex-col gap-6">
      <div className="flex-1 space-y-6" aria-live="polite">
        {isEmpty && (
          <ul className="grid gap-3 sm:grid-cols-2">
            {ASSISTANT_SUGGESTIONS.map((suggestion) => (
              <li key={suggestion}>
                <button
                  type="button"
                  onClick={() => assistant.ask(suggestion)}
                  className="h-full w-full rounded-xl border bg-card p-4 text-left font-medium transition-colors hover:border-primary hover:bg-accent"
                >
                  {suggestion}
                </button>
              </li>
            ))}
          </ul>
        )}
        {assistant.messages.map((message) => (
          <AssistantMessage key={message.id} message={message} />
        ))}
        {assistant.isWaiting && (
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <Spinner /> Looking into it
          </p>
        )}
        {assistant.hasError && (
          <div className="flex flex-wrap items-center gap-3 rounded-xl border border-destructive/40 p-4 text-sm">
            The assistant couldn&apos;t answer. Everything else on SkillSwap still works.
            <Button variant="outline" size="sm" onClick={assistant.retry}>
              Try again
            </Button>
          </div>
        )}
      </div>
      <div className="sticky bottom-4 space-y-2">
        <form onSubmit={assistant.onSubmit} className="flex gap-2 rounded-xl border bg-card p-2 shadow-lg">
          <Input
            name="question"
            autoComplete="off"
            aria-label="Ask the assistant"
            placeholder="Ask about skills, matches or your exchanges"
            className="h-10 border-0 bg-transparent text-base shadow-none focus-visible:ring-0 dark:bg-transparent"
            maxLength={ASSISTANT_LIMITS.messageMax}
            value={assistant.input}
            onChange={(event) => assistant.setInput(event.target.value)}
          />
          {assistant.isBusy ? (
            <Button type="button" size="icon-lg" variant="secondary" onClick={assistant.stop} aria-label="Stop">
              <Square />
            </Button>
          ) : (
            <Button type="submit" size="icon-lg" aria-label="Send">
              <SendHorizontal />
            </Button>
          )}
        </form>
        {!isEmpty && !assistant.isBusy && (
          <Button variant="link" size="sm" onClick={assistant.startAgain}>
            Start a new conversation
          </Button>
        )}
      </div>
    </div>
  );
}
