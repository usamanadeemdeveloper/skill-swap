import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

import { env } from "@/config/env";

/** Refreshes the session cookies and reports whether someone is signed in. */
export async function refreshSession(request: NextRequest, requestHeaders: Headers) {
  const createResponse = () => {
    requestHeaders.set("cookie", request.cookies.toString());
    return NextResponse.next({ request: { headers: requestHeaders } });
  };
  let response = createResponse();

  const client = createServerClient(env.NEXT_PUBLIC_SUPABASE_URL, env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (cookiesToSet, headers) => {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = createResponse();
        cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
        Object.entries(headers).forEach(([key, value]) => response.headers.set(key, value));
      },
    },
  });

  const { data } = await client.auth.getClaims();
  return { response, isSignedIn: Boolean(data?.claims) };
}
