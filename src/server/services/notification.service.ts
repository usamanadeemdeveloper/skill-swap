import "server-only";

import { after } from "next/server";

import { createNotificationEmail, type NotificationEvent } from "@/server/email/email-templates";
import { isEmailEnabled, sendEmail } from "@/server/email/send-email";
import { logger } from "@/server/logger/logger";
import { findEmailRecipient } from "@/server/repositories/email-recipient.repository";

type Notification = { event: NotificationEvent; exchangeId: string; recipientIds: string[]; actorName: string };

/** Runs after the response, so email never slows a request down or makes it fail. */
export function notifyLater({ event, exchangeId, recipientIds, actorName }: Notification): void {
  if (!isEmailEnabled || recipientIds.length === 0) return;

  after(async () => {
    const email = createNotificationEmail(event, actorName, exchangeId);
    const results = await Promise.allSettled(
      recipientIds.map(async (userId) => {
        const to = await findEmailRecipient(userId);
        if (to) await sendEmail({ to, ...email });
      }),
    );
    for (const result of results) {
      if (result.status === "rejected") logger.error({ event, err: result.reason }, "Email could not be sent");
    }
  });
}
