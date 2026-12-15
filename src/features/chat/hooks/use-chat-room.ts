"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { toast } from "sonner";

import { markReadAction } from "@/features/chat/actions/mark-read.action";
import { fetchEarlierMessages, postMessage } from "@/features/chat/api/messages.api";
import { CHAT_LIMITS } from "@/features/chat/constants/chat.constants";
import type { ChatMessage } from "@/types/chat.types";

import { useLiveMessages } from "./use-live-messages";

export function useChatRoom(exchangeId: string, initialMessages: ChatMessage[]) {
  const [messages, setMessages] = useState(initialMessages);
  const [draft, setDraft] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [hasEarlier, setHasEarlier] = useState(initialMessages.length === CHAT_LIMITS.pageSize);
  const listRef = useRef<HTMLUListElement>(null);
  const latestId = messages.at(-1)?.id;

  // Our own message arrives twice: from the reply and from the live channel.
  const addMessage = (message: ChatMessage) =>
    setMessages((current) => (current.some(({ id }) => id === message.id) ? current : [...current, message]));
  useLiveMessages(exchangeId, addMessage);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
    if (latestId) void markReadAction({ exchangeId });
  }, [exchangeId, latestId]);

  const send = async (event: FormEvent) => {
    event.preventDefault();
    const body = draft.trim();
    if (!body || isSending) return;
    setIsSending(true);
    const result = await postMessage(exchangeId, body);
    setIsSending(false);
    if (!result.success) {
      toast.error(result.error.message);
      return;
    }
    addMessage(result.data);
    setDraft("");
  };

  const loadEarlier = async () => {
    const oldest = messages[0];
    if (!oldest) return;
    const result = await fetchEarlierMessages(exchangeId, oldest.id);
    if (!result.success) {
      toast.error(result.error.message);
      return;
    }
    setMessages((current) => [...result.data, ...current]);
    setHasEarlier(result.data.length === CHAT_LIMITS.pageSize);
  };

  return { messages, draft, setDraft, isSending, hasEarlier, listRef, send, loadEarlier };
}
