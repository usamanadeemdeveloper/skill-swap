import {
  createLoader,
  createSerializer,
  parseAsInteger,
  parseAsString,
  parseAsStringLiteral,
  type inferParserType,
} from "nuqs/server";

import { MARKETPLACE_VIEWS } from "@/features/marketplace/constants/marketplace.constants";

/** The URL holds every filter, so a search can be shared, reloaded and loaded on the server. */
export const marketplaceParsers = {
  view: parseAsStringLiteral(MARKETPLACE_VIEWS).withDefault("students"),
  q: parseAsString.withDefault(""),
  category: parseAsString.withDefault(""),
  skill: parseAsString.withDefault(""),
  page: parseAsInteger.withDefault(1),
};

export type MarketplaceFilters = inferParserType<typeof marketplaceParsers>;

export const loadMarketplaceFilters = createLoader(marketplaceParsers);
export const serializeMarketplace = createSerializer(marketplaceParsers);
