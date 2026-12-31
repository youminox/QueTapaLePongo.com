import { AMAZON_TAG_ES, type AmazonStoreRegion } from "@/lib/amazon";

export const AMAZON_PRODUCTS_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/amazon-products";

export interface AmazonLiveProduct {
  asin: string;
  country: string;
  partner_tag: string;
  marketplace: string;
  title: string | null;
  detail_page_url: string | null;
  image_large_url: string | null;
  image_medium_url: string | null;
  price_amount: number | null;
  price_currency: string | null;
  price_display: string | null;
  savings_amount: number | null;
  savings_percentage: number | null;
  list_price_display: string | null;
  availability_type: string | null;
  availability_message: string | null;
  is_buy_box_winner: boolean | null;
  merchant_name: string | null;
  in_stock: boolean;
  is_out_of_stock: boolean;
  fetched_at: string;
  expires_at?: string;
}

export interface AmazonProductVariation {
  asin: string;
  title: string | null;
  label: string;
  attributes: Record<string, string>;
  detail_page_url: string;
  image_url: string | null;
  price_amount: number | null;
  price_display: string | null;
  savings_percentage: number | null;
  list_price_display: string | null;
  in_stock: boolean;
  is_out_of_stock: boolean;
}

export interface AmazonBundleResult {
  live: boolean;
  reason?: string;
  items: Record<string, AmazonLiveProduct>;
  searches: Record<string, AmazonLiveProduct[]>;
  dimensions: string[];
  variations: AmazonProductVariation[];
}

export interface AmazonBundleRequest {
  asins?: string[];
  searchQueries?: string[];
  variationAsin?: string;
  country?: AmazonStoreRegion;
  partnerTag?: string;
}

const ASIN_RE = /^[A-Z0-9]{10}$/;
const MAX_SEARCH_QUERIES_PER_CALL = 6;
const MAX_ASINS_PER_CALL = 10;
const LIVE_CACHE_TTL_MS = 15 * 60 * 1000;
const EMPTY_CACHE_TTL_MS = 2 * 60 * 1000;

interface CacheEntry<T> {
  value: T;
  expiresAt: number;
}

const bundleCache = new Map<string, CacheEntry<AmazonBundleResult>>();
const inflightBundle = new Map<string, Promise<AmazonBundleResult>>();

const variationsCache = new Map<
  string,
  CacheEntry<{ live: boolean; dimensions: string[]; variations: AmazonProductVariation[] }>
>();
const inflightVariations = new Map<
  string,
  Promise<{ live: boolean; dimensions: string[]; variations: AmazonProductVariation[] }>
>();

function chunkArray<T>(arr: T[], size: number): T[][] {
  const chunks: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    chunks.push(arr.slice(i, i + size));
  }
  return chunks;
}

export function normalizeQueryKey(query: string): string {
  return query.trim();
}

export function formatAmazonFetchedAt(iso?: string | null): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  try {
    return new Intl.DateTimeFormat("es-ES", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(d);
  } catch {
    return iso.slice(0, 16).replace("T", " ");
  }
}

async function fetchSingleBundleChunk(
  asins: string[],
  searchQueries: string[],
  variationAsin: string | undefined,
  partnerTag: string
): Promise<AmazonBundleResult> {
  const cacheKey = JSON.stringify({
    c: "ES",
    t: partnerTag,
    a: [...asins].sort(),
    q: [...searchQueries].sort(),
    v: variationAsin || "",
  });

  const now = Date.now();
  const cached = bundleCache.get(cacheKey);
  if (cached && cached.expiresAt > now) {
    return cached.value;
  }

  const inflight = inflightBundle.get(cacheKey);
  if (inflight) {
    return inflight;
  }

  const promise = (async (): Promise<AmazonBundleResult> => {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 8000);
      const res = await fetch(AMAZON_PRODUCTS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "bundle",
          country: "ES",
          partner_tag: partnerTag,
          ...(asins.length > 0 ? { asins } : {}),
          ...(searchQueries.length > 0 ? { search_queries: searchQueries } : {}),
          ...(variationAsin && ASIN_RE.test(variationAsin)
            ? { variation_asin: variationAsin }
            : {}),
        }),
        signal: controller.signal,
      });
      clearTimeout(timeoutId);

      if (!res.ok) {
        const empty: AmazonBundleResult = {
          live: false,
          reason: `HTTP_${res.status}`,
          items: {},
          searches: {},
          dimensions: [],
          variations: [],
        };
        bundleCache.set(cacheKey, {
          value: empty,
          expiresAt: Date.now() + EMPTY_CACHE_TTL_MS,
        });
        return empty;
      }

      const data = await res.json();
      const result: AmazonBundleResult = {
        live: Boolean(data?.live),
        reason: typeof data?.reason === "string" ? data.reason : undefined,
        items:
          data?.items && typeof data.items === "object"
            ? (data.items as Record<string, AmazonLiveProduct>)
            : {},
        searches:
          data?.searches && typeof data.searches === "object"
            ? (data.searches as Record<string, AmazonLiveProduct[]>)
            : {},
        dimensions: Array.isArray(data?.dimensions) ? data.dimensions : [],
        variations: Array.isArray(data?.variations) ? data.variations : [],
      };

      bundleCache.set(cacheKey, {
        value: result,
        expiresAt:
          Date.now() + (result.live ? LIVE_CACHE_TTL_MS : EMPTY_CACHE_TTL_MS),
      });
      return result;
    } catch {
      const empty: AmazonBundleResult = {
        live: false,
        reason: "NETWORK_ERROR",
        items: {},
        searches: {},
        dimensions: [],
        variations: [],
      };
      bundleCache.set(cacheKey, {
        value: empty,
        expiresAt: Date.now() + EMPTY_CACHE_TTL_MS,
      });
      return empty;
    } finally {
      inflightBundle.delete(cacheKey);
    }
  })();

  inflightBundle.set(cacheKey, promise);
  return promise;
}

/**
 * Fetches live Amazon ES product data (items, search queries chunked up to 6 per request,
 * and optional variation ASIN) with in-memory deduplication & caching.
 * Strict Hybrid Mode: returns empty non-live bundle immediately for non-ES regions.
 */
export async function fetchAmazonCreatorsBundle(
  req: AmazonBundleRequest
): Promise<AmazonBundleResult> {
  const country = req.country || "ES";
  if (country !== "ES") {
    return {
      live: false,
      reason: "NON_ES_REGION",
      items: {},
      searches: {},
      dimensions: [],
      variations: [],
    };
  }

  const partnerTag = req.partnerTag || AMAZON_TAG_ES;
  const cleanAsins = Array.from(
    new Set(
      (req.asins || [])
        .map((a) => String(a || "").trim().toUpperCase())
        .filter((a) => ASIN_RE.test(a))
    )
  );
  const cleanQueries = Array.from(
    new Set(
      (req.searchQueries || [])
        .map((q) => normalizeQueryKey(String(q || "")))
        .filter(Boolean)
    )
  );
  const cleanVariationAsin = req.variationAsin
    ? req.variationAsin.trim().toUpperCase()
    : undefined;

  if (
    cleanAsins.length === 0 &&
    cleanQueries.length === 0 &&
    (!cleanVariationAsin || !ASIN_RE.test(cleanVariationAsin))
  ) {
    return {
      live: false,
      items: {},
      searches: {},
      dimensions: [],
      variations: [],
    };
  }

  const asinChunks =
    cleanAsins.length > 0 ? chunkArray(cleanAsins, MAX_ASINS_PER_CALL) : [[]];
  const queryChunks =
    cleanQueries.length > 0
      ? chunkArray(cleanQueries, MAX_SEARCH_QUERIES_PER_CALL)
      : [[]];
  const totalChunks = Math.max(asinChunks.length, queryChunks.length);

  const calls: Promise<AmazonBundleResult>[] = [];
  for (let i = 0; i < totalChunks; i++) {
    calls.push(
      fetchSingleBundleChunk(
        asinChunks[i] || [],
        queryChunks[i] || [],
        i === 0 ? cleanVariationAsin : undefined,
        partnerTag
      )
    );
  }

  const settled = await Promise.all(calls);
  const merged: AmazonBundleResult = {
    live: false,
    items: {},
    searches: {},
    dimensions: [],
    variations: [],
  };

  for (const part of settled) {
    if (part.live) merged.live = true;
    if (!merged.reason && part.reason) merged.reason = part.reason;
    Object.assign(merged.items, part.items);
    Object.assign(merged.searches, part.searches);
    if (part.variations.length > 0 && merged.variations.length === 0) {
      merged.variations = part.variations;
      merged.dimensions = part.dimensions;
    }
  }

  return merged;
}

export async function fetchAmazonVariations(
  asin: string,
  partnerTag: string = AMAZON_TAG_ES
): Promise<{
  live: boolean;
  dimensions: string[];
  variations: AmazonProductVariation[];
}> {
  const cleanAsin = asin.trim().toUpperCase();
  if (!ASIN_RE.test(cleanAsin)) {
    return { live: false, dimensions: [], variations: [] };
  }

  const cacheKey = `${cleanAsin}:${partnerTag}`;
  const now = Date.now();
  const cached = variationsCache.get(cacheKey);
  if (cached && cached.expiresAt > now) {
    return cached.value;
  }

  const inflight = inflightVariations.get(cacheKey);
  if (inflight) {
    return inflight;
  }

  const promise = (async () => {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 7000);
      const res = await fetch(AMAZON_PRODUCTS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "variations",
          country: "ES",
          partner_tag: partnerTag,
          asin: cleanAsin,
        }),
        signal: controller.signal,
      });
      clearTimeout(timeoutId);
      if (!res.ok) {
        const empty = { live: false, dimensions: [], variations: [] };
        variationsCache.set(cacheKey, {
          value: empty,
          expiresAt: Date.now() + EMPTY_CACHE_TTL_MS,
        });
        return empty;
      }
      const data = await res.json();
      const result = {
        live: Boolean(data?.live),
        dimensions: Array.isArray(data?.dimensions) ? data.dimensions : [],
        variations: Array.isArray(data?.variations) ? data.variations : [],
      };
      variationsCache.set(cacheKey, {
        value: result,
        expiresAt:
          Date.now() + (result.live ? LIVE_CACHE_TTL_MS : EMPTY_CACHE_TTL_MS),
      });
      return result;
    } catch {
      const empty = { live: false, dimensions: [], variations: [] };
      variationsCache.set(cacheKey, {
        value: empty,
        expiresAt: Date.now() + EMPTY_CACHE_TTL_MS,
      });
      return empty;
    } finally {
      inflightVariations.delete(cacheKey);
    }
  })();

  inflightVariations.set(cacheKey, promise);
  return promise;
}
