"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import type { ArticleProduct } from "@/lib/types";
import { detectUserAmazonRegion, type AmazonStoreRegion } from "@/lib/amazon";
import {
  fetchAmazonCreatorsBundle,
  fetchAmazonVariations,
  formatAmazonFetchedAt,
  normalizeQueryKey,
  type AmazonLiveProduct,
  type AmazonProductVariation,
} from "@/lib/amazon-creators-client";
import AmazonProductCard from "@/components/AmazonProductCard";
import AmazonButton from "@/components/AmazonButton";

interface AmazonLiveComparisonBlockProps {
  products: ArticleProduct[];
  heading: string;
}

export default function AmazonLiveComparisonBlock({
  products,
  heading,
}: AmazonLiveComparisonBlockProps) {
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");
  const [liveByIndex, setLiveByIndex] = useState<Record<number, AmazonLiveProduct>>({});
  const [alternativesByIndex, setAlternativesByIndex] = useState<
    Record<number, AmazonLiveProduct[]>
  >({});
  const [variationsByIndex, setVariationsByIndex] = useState<
    Record<number, AmazonProductVariation[]>
  >({});
  const [isLiveAvailable, setIsLiveAvailable] = useState(false);

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onChange = (e: Event) => {
      const detail = (e as CustomEvent<AmazonStoreRegion>).detail;
      if (detail === "ES" || detail === "US") setRegion(detail);
    };
    window.addEventListener("qtlp-region-change", onChange);
    return () => window.removeEventListener("qtlp-region-change", onChange);
  }, []);

  const bundleSignature = useMemo(
    () =>
      products
        .map((p) => `${p.asinES || ""}|${normalizeQueryKey(p.queryES || "")}`)
        .join("::"),
    [products]
  );

  useEffect(() => {
    let cancelled = false;
    if (region !== "ES" || products.length === 0) {
      setLiveByIndex({});
      setAlternativesByIndex({});
      setVariationsByIndex({});
      setIsLiveAvailable(false);
      return;
    }

    const asins = products
      .map((p) => (p.asinES || "").trim().toUpperCase())
      .filter(Boolean);
    const searchQueries = products
      .map((p) => normalizeQueryKey(p.queryES || ""))
      .filter(Boolean);
    const firstExplicitAsin = asins[0];

    fetchAmazonCreatorsBundle({
      asins,
      searchQueries,
      variationAsin: firstExplicitAsin,
      country: "ES",
    }).then(async (bundle) => {
      if (cancelled) return;
      const nextLive: Record<number, AmazonLiveProduct> = {};
      const nextAlts: Record<number, AmazonLiveProduct[]> = {};
      const nextVars: Record<number, AmazonProductVariation[]> = {};

      products.forEach((prod, idx) => {
        const asinKey = (prod.asinES || "").trim().toUpperCase();
        const qKey = normalizeQueryKey(prod.queryES || "");
        const searchList = bundle.searches[qKey] || [];
        const directItem = asinKey ? bundle.items[asinKey] : undefined;
        const primary =
          directItem ||
          searchList.find((item) => item.in_stock && !item.is_out_of_stock) ||
          searchList[0] ||
          null;

        if (primary) {
          nextLive[idx] = primary;
          nextAlts[idx] = searchList.filter((item) => item.asin !== primary.asin);
        }
      });

      if (firstExplicitAsin && bundle.variations.length > 1) {
        const varIdx = products.findIndex(
          (p) => (p.asinES || "").trim().toUpperCase() === firstExplicitAsin
        );
        if (varIdx >= 0) nextVars[varIdx] = bundle.variations;
      }

      setLiveByIndex(nextLive);
      setAlternativesByIndex(nextAlts);
      setVariationsByIndex(nextVars);
      setIsLiveAvailable(bundle.live && Object.keys(nextLive).length > 0);

      // If top resolved item came from search (no explicit asinES), check variations once
      if (!firstExplicitAsin && nextLive[0]?.asin) {
        const varRes = await fetchAmazonVariations(nextLive[0].asin);
        if (!cancelled && varRes.live && varRes.variations.length > 1) {
          setVariationsByIndex((prev) => ({ ...prev, 0: varRes.variations }));
        }
      }
    });

    return () => {
      cancelled = true;
    };
  }, [region, bundleSignature, products]);

  const latestFetchedAt = useMemo(() => {
    const firstWithPrice = Object.values(liveByIndex).find(
      (item) => item.price_display && item.fetched_at
    );
    return firstWithPrice ? formatAmazonFetchedAt(firstWithPrice.fetched_at) : "";
  }, [liveByIndex]);

  if (!products || products.length === 0) return null;

  return (
    <section id="modelos-analizados" className="scroll-mt-24 space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            {region === "ES" && isLiveAvailable && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-0.5 font-mono text-[10px] font-extrabold uppercase tracking-wider text-emerald-900">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                Amazon.es en directo
              </span>
            )}
          </div>
          <h2 className="mt-1 font-display text-2xl font-black tracking-tight text-[#162a2c] sm:text-3xl">
            {heading}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {products.length > 1 && (
            <div
              className="inline-flex rounded-full border border-[#162a2c]/15 bg-[#ebf1ef] p-1"
              role="tablist"
              aria-label="Modo de visualización de productos"
            >
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === "cards"}
                onClick={() => setViewMode("cards")}
                className={`rounded-full px-3.5 py-1.5 text-xs font-extrabold transition-colors cursor-pointer ${
                  viewMode === "cards"
                    ? "bg-[#162a2c] text-[#f7f9f8]"
                    : "text-[#3a5255] hover:text-[#162a2c]"
                }`}
              >
                Tarjetas
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === "table"}
                onClick={() => setViewMode("table")}
                className={`rounded-full px-3.5 py-1.5 text-xs font-extrabold transition-colors cursor-pointer ${
                  viewMode === "table"
                    ? "bg-[#162a2c] text-[#f7f9f8]"
                    : "text-[#3a5255] hover:text-[#162a2c]"
                }`}
              >
                Tabla Comparativa
              </button>
            </div>
          )}

          <Link
            href="/buscador/"
            className="font-mono text-xs font-bold text-[#2a7b76] underline hover:text-[#162a2c]"
          >
            Comprobar medidas en el buscador →
          </Link>
        </div>
      </div>

      {viewMode === "cards" ? (
        <div className="space-y-5">
          {products.map((prod, idx) => (
            <AmazonProductCard
              key={prod.name}
              product={prod}
              index={idx}
              region={region}
              liveItem={region === "ES" ? liveByIndex[idx] || null : null}
              alternatives={region === "ES" ? alternativesByIndex[idx] || [] : []}
              variations={region === "ES" ? variationsByIndex[idx] || [] : []}
            />
          ))}
        </div>
      ) : (
        <div className="space-y-2.5">
          <div className="qtlp-table-wrap">
            <table className="qtlp-table">
              <thead>
                <tr>
                  <th>Modelo</th>
                  <th>Material y Forma</th>
                  <th>Fijación / Herraje</th>
                  <th>{region === "ES" && isLiveAvailable ? "Precio Amazon.es" : "Disponibilidad"}</th>
                  <th>Acción</th>
                </tr>
              </thead>
              <tbody>
                {products.map((prod, idx) => {
                  const live = region === "ES" ? liveByIndex[idx] || null : null;
                  const showPrice = Boolean(region === "ES" && live?.price_display);
                  const imgUrl =
                    region === "ES"
                      ? live?.image_medium_url || live?.image_large_url || null
                      : null;

                  return (
                    <tr key={prod.name}>
                      <td>
                        <div className="flex items-center gap-3 min-w-[200px]">
                          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#d7e2df] bg-white p-1.5">
                            {imgUrl ? (
                              <img
                                src={imgUrl}
                                alt={live?.title || prod.name}
                                loading="lazy"
                                className="max-h-full max-w-full object-contain"
                              />
                            ) : (
                              <span className="text-base">🚽</span>
                            )}
                          </div>
                          <div>
                            {prod.badge && (
                              <span className="inline-block rounded-full bg-[#a8c8c0]/55 px-2 py-0.5 text-[10px] font-extrabold uppercase text-[#162a2c]">
                                {prod.badge}
                              </span>
                            )}
                            <p className="mt-1 text-xs font-extrabold text-[#162a2c]">
                              {prod.name}
                            </p>
                            <p className="mt-0.5 text-[11px] text-[#5c7477]">
                              {prod.bestFor}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="text-xs">
                        <p className="font-bold text-[#162a2c]">
                          {prod.material || "Duroplast / Técnico"}
                        </p>
                        {prod.shapeCompatibility && (
                          <p className="mt-0.5 text-[11px] text-[#3a5255]">
                            {prod.shapeCompatibility}
                          </p>
                        )}
                      </td>
                      <td className="text-xs text-[#243d40]">
                        {prod.hingeSpec || "Consultar ficha técnica"}
                      </td>
                      <td className="whitespace-nowrap">
                        {showPrice && live ? (
                          <div className="space-y-0.5">
                            <div className="flex items-baseline gap-1.5">
                              <span className="font-display text-base font-black text-[#162a2c]">
                                {live.price_display}
                              </span>
                              {typeof live.savings_percentage === "number" &&
                                live.savings_percentage > 0 && (
                                  <span className="rounded-full bg-emerald-600 px-1.5 py-0.5 font-mono text-[10px] font-black text-white">
                                    -{live.savings_percentage}%
                                  </span>
                                )}
                            </div>
                            {live.list_price_display &&
                              live.list_price_display !== live.price_display && (
                                <p className="font-mono text-[11px] text-[#5c7477] line-through">
                                  {live.list_price_display}
                                </p>
                              )}
                            {live.is_out_of_stock ? (
                              <span className="inline-block rounded-full bg-amber-100 px-2 py-0.5 font-mono text-[10px] font-bold text-amber-900">
                                Sin stock
                              </span>
                            ) : live.in_stock ? (
                              <span className="inline-block rounded-full bg-emerald-100 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-900">
                                ✓ En stock
                              </span>
                            ) : null}
                          </div>
                        ) : (
                          <span className="text-xs font-semibold text-[#5c7477]">
                            Consultar en {region === "ES" ? "Amazon.es" : "Amazon.com"}
                          </span>
                        )}
                      </td>
                      <td className="whitespace-nowrap">
                        <AmazonButton
                          queryES={prod.queryES}
                          queryUS={prod.queryUS}
                          asinES={live?.asin || prod.asinES}
                          asinUS={prod.asinUS}
                          directUrlES={live?.detail_page_url || null}
                          regionOverride={region}
                          compact
                          label="Ver oferta"
                        />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {region === "ES" && latestFetchedAt && (
            <p className="text-[11px] text-[#5c7477]">
              Precios y disponibilidad consultados en Amazon.es a fecha de {latestFetchedAt}. Sujetos a cambios en la tienda.
            </p>
          )}
        </div>
      )}
    </section>
  );
}
