import "server-only";

import type { CurrentUser } from "@/types/user.types";

import { getExchangeCounts, getExchanges } from "./exchange.service";
import { getMatches } from "./match.service";

const PREVIEW_LIMIT = 3;

export async function getDashboard(user: CurrentUser) {
  const [counts, open, matches] = await Promise.all([
    getExchangeCounts(user),
    getExchanges(user, ["pending", "accepted"]),
    getMatches(user, PREVIEW_LIMIT),
  ]);

  // Anything that needs an answer comes first.
  const exchanges = open
    .toSorted((a, b) => Number(b.needsYourResponse) - Number(a.needsYourResponse))
    .slice(0, PREVIEW_LIMIT);
  return { counts, exchanges, matches, requestCount: open.filter(({ needsYourResponse }) => needsYourResponse).length };
}
