import { ROUTES } from "@/constants/routes.constants";

const PLACEHOLDER_ORIGIN = "http://internal.invalid";

/** Only allows paths inside this application, so links cannot send users to another site. */
export function getSafeRedirect(path: string | null | undefined, fallback: string = ROUTES.dashboard): string {
  if (!path?.startsWith("/")) return fallback;
  try {
    const url = new URL(path, PLACEHOLDER_ORIGIN);
    return url.origin === PLACEHOLDER_ORIGIN ? `${url.pathname}${url.search}` : fallback;
  } catch {
    return fallback;
  }
}
