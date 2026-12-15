import "server-only";

import { env } from "@/config/env";
import { siteConfig } from "@/config/site";
import { ROUTES } from "@/constants/routes.constants";

export type NotificationEvent = "requested" | "accepted" | "rejected" | "completed" | "message";

const COPY: Record<NotificationEvent, (name: string) => { subject: string; text: string; action: string }> = {
  requested: (name) => ({
    subject: `${name} wants to swap skills with you`,
    text: `${name} sent you an exchange request. Have a look and let them know.`,
    action: "See the request",
  }),
  accepted: (name) => ({
    subject: `${name} accepted your swap`,
    text: `Your exchange with ${name} can begin. Open the chat to agree on a time.`,
    action: "Open the chat",
  }),
  rejected: (name) => ({
    subject: `${name} declined your swap`,
    text: `${name} can't swap right now. You may have other matches waiting.`,
    action: "See the exchange",
  }),
  completed: (name) => ({
    subject: "Your exchange is complete",
    text: `${name} confirmed too, so your exchange is complete. You can now leave a review.`,
    action: "Leave a review",
  }),
  message: (name) => ({
    subject: `New message from ${name}`,
    text: `${name} sent you a message about your exchange.`,
    action: "Read the message",
  }),
};

const escapeHtml = (value: string) => value.replace(/[&<>"']/g, (character) => `&#${character.charCodeAt(0)};`);

export function createNotificationEmail(event: NotificationEvent, actorName: string, exchangeId: string) {
  const { subject, text, action } = COPY[event](actorName.replace(/[\r\n]+/g, " "));
  const link = new URL(ROUTES.exchange(exchangeId), env.NEXT_PUBLIC_APP_URL).toString();
  const note = `You can turn these emails off in your ${siteConfig.name} profile.`;

  return {
    subject,
    text: `${text}\n\n${action}: ${link}\n\n${note}`,
    html: `<div style="font-family:Arial,sans-serif;max-width:480px;margin:auto;padding:24px;color:#1b2236">
  <p style="font-size:18px;font-weight:bold">${siteConfig.name}</p>
  <p style="font-size:16px;line-height:1.5">${escapeHtml(text)}</p>
  <p><a href="${link}" style="display:inline-block;padding:12px 20px;border-radius:8px;background:#2554d8;color:#ffffff;text-decoration:none">${action}</a></p>
  <p style="font-size:13px;color:#667">${note}</p>
</div>`,
  };
}
