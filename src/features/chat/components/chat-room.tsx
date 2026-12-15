"use client";

import { format } from "date-fns";
import { SendHorizontal } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { CHAT_LIMITS } from "@/features/chat/constants/chat.constants";
import { useChatRoom } from "@/features/chat/hooks/use-chat-room";
import { cn } from "@/lib/utils";
import type { ChatMessage } from "@/types/chat.types";

type ChatRoomProps = {
  exchangeId: string;
  userId: string;
  memberNames: Record<string, string>;
  initialMessages: ChatMessage[];
};

export function ChatRoom({ exchangeId, userId, memberNames, initialMessages }: ChatRoomProps) {
  const { listRef, ...chat } = useChatRoom(exchangeId, initialMessages);

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h2>Chat</h2>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ul ref={listRef} className="flex h-80 flex-col gap-3 overflow-y-auto pr-1" aria-live="polite">
          {chat.hasEarlier && (
            <li className="text-center">
              <Button variant="ghost" size="sm" onClick={chat.loadEarlier}>
                Show earlier messages
              </Button>
            </li>
          )}
          {chat.messages.length === 0 && (
            <li className="m-auto text-center text-muted-foreground">Say hello and agree on your first session.</li>
          )}
          {chat.messages.map(({ id, senderId, body, createdAt }) => {
            const isYou = senderId === userId;
            return (
              <li key={id} className={cn("max-w-[80%] space-y-1", isYou ? "ml-auto" : "mr-auto")}>
                <p
                  className={cn(
                    "rounded-2xl px-3.5 py-2 break-words whitespace-pre-wrap",
                    isYou ? "rounded-br-sm bg-primary text-primary-foreground" : "rounded-bl-sm bg-muted",
                  )}
                >
                  {body}
                </p>
                <p className={cn("text-xs text-muted-foreground", isYou && "text-right")} suppressHydrationWarning>
                  {isYou ? "You" : memberNames[senderId]}, {format(new Date(createdAt), "d MMM, HH:mm")}
                </p>
              </li>
            );
          })}
        </ul>
      </CardContent>
      <CardFooter>
        <form onSubmit={chat.send} className="flex w-full gap-2">
          <Input
            name="message"
            autoComplete="off"
            aria-label="Message"
            placeholder="Write a message"
            className="h-10"
            maxLength={CHAT_LIMITS.messageMax}
            value={chat.draft}
            onChange={(event) => chat.setDraft(event.target.value)}
          />
          <Button type="submit" size="icon-lg" disabled={chat.isSending} aria-label="Send message">
            {chat.isSending ? <Spinner /> : <SendHorizontal />}
          </Button>
        </form>
      </CardFooter>
    </Card>
  );
}
