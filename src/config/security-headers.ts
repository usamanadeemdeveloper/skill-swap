import { env } from "@/config/env";

const TURNSTILE_ORIGIN = "https://challenges.cloudflare.com";
const GOOGLE_AVATAR_ORIGIN = "https://lh3.googleusercontent.com";

export function buildContentSecurityPolicy(nonce: string): string {
  const supabaseOrigin = new URL(env.NEXT_PUBLIC_SUPABASE_URL).origin;
  const supabaseSocket = supabaseOrigin.replace(/^http/, "ws");
  const isDevelopment = process.env.NODE_ENV === "development";
  const isHttps = env.NEXT_PUBLIC_APP_URL.startsWith("https://");

  return [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${isDevelopment ? " 'unsafe-eval'" : ""}`,
    "style-src 'self' 'unsafe-inline'",
    `img-src 'self' blob: data: ${GOOGLE_AVATAR_ORIGIN}`,
    "font-src 'self'",
    `connect-src 'self' ${supabaseOrigin} ${supabaseSocket} ${TURNSTILE_ORIGIN}${isDevelopment ? " ws:" : ""}`,
    `frame-src ${TURNSTILE_ORIGIN}`,
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    ...(isHttps ? ["upgrade-insecure-requests"] : []),
  ].join("; ");
}
