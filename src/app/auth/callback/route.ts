import { NextResponse, type NextRequest } from "next/server";

import { NEXT_PARAM, ROUTES } from "@/constants/routes.constants";
import { completeSignIn } from "@/server/services/auth.service";
import { getSafeRedirect } from "@/utils/safe-redirect";

/** Google and email confirmation links return here. */
export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const isSignedIn = await completeSignIn(searchParams.get("code"));
  const destination = isSignedIn ? getSafeRedirect(searchParams.get(NEXT_PARAM)) : `${ROUTES.signIn}?error=callback`;
  return NextResponse.redirect(new URL(destination, request.url));
}
