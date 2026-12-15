import "server-only";

import { createTransport } from "nodemailer";

import { env } from "@/config/env";
import { siteConfig } from "@/config/site";

type Email = { to: string; subject: string; text: string; html: string };

export const isEmailEnabled = Boolean(env.SMTP_HOST && env.SMTP_USER && env.SMTP_PASSWORD);

export async function sendEmail(email: Email): Promise<void> {
  const transport = createTransport({
    host: env.SMTP_HOST,
    port: env.SMTP_PORT,
    secure: env.SMTP_PORT === 465,
    auth: { user: env.SMTP_USER, pass: env.SMTP_PASSWORD },
    connectionTimeout: 10_000,
  });
  await transport.sendMail({
    from: env.EMAIL_FROM ?? { name: siteConfig.name, address: env.SMTP_USER ?? "" },
    ...email,
  });
}
