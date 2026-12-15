"use client";

import { useEffect, useEffectEvent } from "react";

import { createBrowserSupabase } from "@/lib/supabase/browser-client";
import type { Tables } from "@/types/database.types";
import type { ChatMessage } from "@/types/chat.types";

/** Row Level Security also applies here: only members of the exchange receive its messages. */
export function useLiveMessages(exchangeId: string, onMessage: (message: ChatMessage) => void) {
  const handleMessage = useEffectEvent(onMessage);

  useEffect(() => {
    const supabase = createBrowserSupabase();
    const channel = supabase
      .channel(`exchange:${exchangeId}`)
      .on<Tables<"messages">>(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "messages", filter: `exchange_id=eq.${exchangeId}` },
        ({ new: row }) =>
          handleMessage({ id: row.id, senderId: row.sender_id, body: row.body, createdAt: row.created_at }),
      );
    let isActive = true;
    supabase.realtime.setAuth().then(() => {
      if (isActive) channel.subscribe();
    });

    return () => {
      isActive = false;
      supabase.removeChannel(channel);
    };
  }, [exchangeId]);
}
