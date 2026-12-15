import { NextResponse, type NextRequest } from "next/server";

import { buildContentSecurityPolicy } from "@/config/security-headers";
import { AUTH_ROUTES, NEXT_PARAM, PUBLIC_ROUTES, ROUTES } from "@/constants/routes.constants";
import { refreshSession } from "@/server/supabase/proxy-session";

/** Refreshes sessions and redirects early. Services and Row Level Security enforce the real permissions. */
export async function proxy(request: NextRequest) {
  const nonce = btoa(crypto.randomUUID());
  const policy = buildContentSecurityPolicy(nonce);
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-nonce", nonce);
  requestHeaders.set("content-security-policy", policy);

  const { response, isSignedIn } = await refreshSession(request, requestHeaders);
  const { pathname, search } = request.nextUrl;
  const isApi = pathname.startsWith("/api/");

  const redirectTo = (path: string) => {
    const redirect = NextResponse.redirect(new URL(path, request.url));
    response.cookies.getAll().forEach((cookie) => redirect.cookies.set(cookie));
    return redirect;
  };

  if (!isSignedIn && !isApi && !PUBLIC_ROUTES.includes(pathname)) {
    return redirectTo(`${ROUTES.signIn}?${NEXT_PARAM}=${encodeURIComponent(pathname + search)}`);
  }
  if (isSignedIn && AUTH_ROUTES.includes(pathname)) {
    return redirectTo(ROUTES.dashboard);
  }

  response.headers.set("content-security-policy", policy);
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|webp|ico)$).*)"],
};
