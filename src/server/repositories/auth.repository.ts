import "server-only";

import { createSessionClient } from "@/server/supabase/session-client";

type Credentials = { email: string; password: string; captchaToken: string };

export async function findSessionClaims() {
  const client = await createSessionClient();
  const { data } = await client.auth.getClaims();
  return data?.claims ?? null;
}

export async function signInWithPassword({ email, password, captchaToken }: Credentials) {
  const client = await createSessionClient();
  return client.auth.signInWithPassword({ email, password, options: { captchaToken } });
}

export async function signUpWithPassword(
  { email, password, captchaToken, fullName }: Credentials & { fullName: string },
  redirectTo: string,
) {
  const client = await createSessionClient();
  return client.auth.signUp({
    email,
    password,
    options: { captchaToken, emailRedirectTo: redirectTo, data: { full_name: fullName } },
  });
}

export async function createGoogleSignInUrl(redirectTo: string) {
  const client = await createSessionClient();
  return client.auth.signInWithOAuth({ provider: "google", options: { redirectTo, skipBrowserRedirect: true } });
}

export async function exchangeCodeForSession(code: string) {
  const client = await createSessionClient();
  return client.auth.exchangeCodeForSession(code);
}

export async function signOut() {
  const client = await createSessionClient();
  return client.auth.signOut({ scope: "local" });
}
