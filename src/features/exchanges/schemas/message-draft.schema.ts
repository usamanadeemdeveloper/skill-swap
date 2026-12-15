import { z } from "zod";

const shortText = z.string().trim().min(1).max(80);

export const messageDraftSchema = z.object({ recipientName: shortText, youLearn: shortText, youTeach: shortText });

export type MessageDraftInput = z.infer<typeof messageDraftSchema>;
