"use client";

import { useEffect, useMemo, useState } from "react";
import type { ArticleProduct } from "@/lib/types";
import { detectUserAmazonRegion, type AmazonStoreRegion } from "@/lib/amazon";
import {
  formatAmazonFetchedAt,
  type AmazonLiveProduct,
  type AmazonProductVariation,
} from "@/lib/amazon-creators-client";
import AmazonButton from "@/components/AmazonButton";

interface AmazonProductCardProps {
  product: ArticleProduct;
  index?: number;
  region?: AmazonStoreRegion;
  liveItem?: AmazonLiveProduct | null;
  alternatives?: AmazonLiveProduct[];
  variations?: AmazonProductVariation[];
}

export default function AmazonProductCard({
  product,
  index,
  region: regionProp,
  liveItem = null,
  alternatives = [],
  variations = [],
}: AmazonProductCardProps) {
  const [region, setRegion] = useState<AmazonStoreRegion>(regionProp || "ES");
  const [selectedVariationAsin, setSelectedVariationAsin] = useState<string | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    if (regionProp) {
      setRegion(regionProp);
      return;
    }
    setRegion(detectUserAmazonRegion());
    const onChange = (e: Event) => {
      const detail = (e as CustomEvent<AmazonStoreRegion>).detail;
      if (detail === "ES" || detail === "US") setRegion(detail);
    };
    window.addEventListener("qtlp-region-change", onChange);
    return () => window.removeEventListener("qtlp-region-change", onChange);
  }, [regionProp]);

  const effectiveRegion = regionProp || region;
  const isESLive = effectiveRegion === "ES" && Boolean(liveItem);

  const activeVariation = useMemo(() => {
    if (!isESLive || variations.length <= 1) return null;
    if (selectedVariationAsin) {
      return variations.find((v) => v.asin === selectedVariationAsin) || null;
    }
    return null;
  }, [isESLive, variations, selectedVariationAsin]);

  const activeAsin = isESLive
    ? activeVariation?.asin || liveItem?.asin || product.asinES
    : product.asinUS;
  const activeImage = isESLive
    ? activeVariation?.image_url ||
      liveItem?.image_large_url ||
      liveItem?.image_medium_url ||
      null
    : null;
  const activeDirectUrlES = isESLive
    ? activeVariation?.detail_page_url || liveItem?.detail_page_url || null
    : null;

  // Strict Hybrid Mode: live price, discount & stock ONLY in ES with live data & price_display
  const activePriceDisplay = isESLive
    ? activeVariation?.price_display || liveItem?.price_display || null
    : null;
  const activeListPriceDisplay = isESLive
    ? activeVariation?.list_price_display || liveItem?.list_price_display || null
    : null;
  const activeSavingsPct = isESLive
    ? activeVariation?.savings_percentage ?? liveItem?.savings_percentage ?? null
    : null;
  const activeOutOfStock = isESLive
    ? activeVariation
      ? activeVariation.is_out_of_stock
      : Boolean(liveItem?.is_out_of_stock)
    : false;
  const activeInStock = isESLive
    ? activeVariation
      ? activeVariation.in_stock && !activeVariation.is_out_of_stock
      : Boolean(liveItem?.in_stock && !liveItem?.is_out_of_stock)
    : false;

  const showLivePrice = Boolean(isESLive && activePriceDisplay);
  const fetchedAtFormatted = showLivePrice
    ? formatAmazonFetchedAt(liveItem?.fetched_at)
    : "";

  const inStockAlternatives = useMemo(() => {
    if (!isESLive || !activeOutOfStock) return [];
    return alternatives
      .filter(
        (alt) =>
          alt.asin !== activeAsin &&
          alt.in_stock &&
          !alt.is_out_of_stock
      )
      .slice(0, 2);
  }, [isESLive, activeOutOfStock, alternatives, activeAsin]);

  useEffect(() => {
    setImgFailed(false);
  }, [activeImage]);

  return (
    <article className="qtlp-card rounded-3xl border border-[#d7e2df] bg-white p-5 sm:p-6 shadow-xs">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
        {/* White-Frame HD Product Visual (or Clean Fallback) */}
        <div className="shrink-0 sm:w-40">
          <div className="flex h-36 w-full items-center justify-center overflow-hidden rounded-2xl border border-[#d7e2df] bg-white p-3 sm:h-40 sm:w-40">
            {activeImage && !imgFailed ? (
              <img
                src={activeImage}
                alt={liveItem?.title || product.name}
                loading="lazy"
                onError={() => setImgFailed(true)}
                className="max-h-full max-w-full object-contain"
              />
            ) : (
              <div className="flex flex-col items-center justify-center text-center px-2">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#ebf1ef] text-xl">
                  🚽
                </span>
                <span className="mt-2 font-mono text-[10px] font-bold uppercase tracking-wider text-[#5c7477]">
                  {effectiveRegion === "ES" ? "Amazon.es" : "Amazon.com"}
                </span>
                <span className="mt-0.5 text-[10px] text-[#5c7477]">
                  Ficha verificada
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Main Header + Strict Hybrid Live Price Block */}
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                {typeof index === "number" && (
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#162a2c] font-mono text-xs font-extrabold text-[#a8c8c0]">
                    #{index + 1}
                  </span>
                )}
                {product.badge && (
                  <span className="inline-flex rounded-full bg-[#a8c8c0]/55 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wide text-[#162a2c]">
                    {product.badge}
                  </span>
                )}
                {showLivePrice && activeInStock && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-emerald-900">
                    ✓ En stock
                  </span>
                )}
                {isESLive && activeOutOfStock && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-amber-900">
                    ⚠ Temporalmente sin stock
                  </span>
                )}
              </div>

              <h3 className="mt-2.5 font-display text-xl font-black tracking-tight text-[#162a2c]">
                {product.name}
              </h3>
              <p className="mt-1 text-xs font-semibold text-[#c67d4e]">
                Ideal para: <span className="text-[#162a2c]">{product.bestFor}</span>
              </p>

              {/* Live Price Row — STRICTLY ES + LIVE + price_display */}
              {showLivePrice && (
                <div className="mt-3 flex flex-wrap items-baseline gap-2.5">
                  <span className="font-display text-2xl font-black text-[#162a2c]">
                    {activePriceDisplay}
                  </span>
                  {activeListPriceDisplay &&
                    activeListPriceDisplay !== activePriceDisplay && (
                      <span className="font-mono text-xs font-semibold text-[#5c7477] line-through">
                        {activeListPriceDisplay}
                      </span>
                    )}
                  {typeof activeSavingsPct === "number" && activeSavingsPct > 0 && (
                    <span className="rounded-full bg-emerald-600 px-2 py-0.5 font-mono text-[11px] font-black text-white">
                      -{activeSavingsPct}%
                    </span>
                  )}
                </div>
              )}
            </div>

            <AmazonButton
              queryES={product.queryES}
              queryUS={product.queryUS}
              asinES={activeAsin || product.asinES}
              asinUS={product.asinUS}
              directUrlES={activeDirectUrlES}
              regionOverride={effectiveRegion}
              label={
                showLivePrice
                  ? "Ver oferta en Amazon.es"
                  : effectiveRegion === "ES"
                  ? "Ver disponibilidad en Amazon.es"
                  : "Ver en Amazon USA/Latam"
              }
            />
          </div>

          {/* Interactive GetVariations Selector (only when ES live & > 1 variations) */}
          {isESLive && variations.length > 1 && (
            <div className="mt-4 rounded-2xl border border-[#d7e2df] bg-[#f7f9f8] p-3">
              <p className="font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#3a5255]">
                Opciones y variantes disponibles en Amazon.es:
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {variations.slice(0, 8).map((v) => {
                  const isSelected = activeVariation
                    ? activeVariation.asin === v.asin
                    : liveItem?.asin === v.asin;
                  return (
                    <button
                      key={v.asin}
                      type="button"
                      onClick={() => setSelectedVariationAsin(v.asin)}
                      className={`rounded-full px-3 py-1 text-[11px] font-bold transition-colors cursor-pointer ${
                        isSelected
                          ? "bg-[#162a2c] text-[#f7f9f8]"
                          : "border border-[#d7e2df] bg-white text-[#162a2c] hover:border-[#c67d4e]"
                      } ${v.is_out_of_stock ? "opacity-60" : ""}`}
                    >
                      <span>{v.label}</span>
                      {v.price_display && !v.is_out_of_stock ? (
                        <span className="ml-1.5 font-mono text-[10px] opacity-85">
                          · {v.price_display}
                        </span>
                      ) : null}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Amber Out-of-Stock Alert + Automatic In-Stock Alternatives via SearchItems */}
      {isESLive && activeOutOfStock && (
        <div className="mt-4 rounded-2xl border border-amber-300 bg-amber-50 p-4">
          <p className="font-mono text-xs font-extrabold uppercase tracking-wider text-amber-900">
            ⚠ Temporalmente sin stock en Amazon España
          </p>
          <p className="mt-1 text-xs text-amber-950">
            Este modelo exacto figura sin disponibilidad inmediata ahora mismo.
            {inStockAlternatives.length > 0
              ? " Estas alternativas compatibles sí están en stock hoy:"
              : " Puedes revisar vendedores externos o modelos equivalentes directamente en Amazon.es."}
          </p>

          {inStockAlternatives.length > 0 && (
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {inStockAlternatives.map((alt) => (
                <a
                  key={alt.asin}
                  href={alt.detail_page_url || "#"}
                  target="_blank"
                  rel="nofollow sponsored noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-amber-200 bg-white p-2.5 hover:border-[#162a2c] transition-colors"
                >
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg border border-[#e6eeec] bg-white p-1">
                    {alt.image_medium_url || alt.image_large_url ? (
                      <img
                        src={alt.image_medium_url || alt.image_large_url || ""}
                        alt={alt.title || "Alternativa en stock"}
                        loading="lazy"
                        className="max-h-full max-w-full object-contain"
                      />
                    ) : (
                      <span className="text-base">🚽</span>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-2 text-xs font-bold text-[#162a2c]">
                      {alt.title || "Alternativa compatible"}
                    </p>
                    <div className="mt-1 flex flex-wrap items-center gap-1.5">
                      {alt.price_display && (
                        <span className="font-mono text-xs font-black text-[#162a2c]">
                          {alt.price_display}
                        </span>
                      )}
                      <span className="rounded-full bg-emerald-100 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-900">
                        ✓ En stock
                      </span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      )}

      {(product.material || product.shapeCompatibility || product.hingeSpec) && (
        <div className="mt-4 grid gap-2 rounded-2xl bg-[#f7f9f8] p-3.5 sm:grid-cols-3">
          {product.material && (
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-wider text-[#5c7477]">
                Material / Acabado
              </span>
              <span className="text-xs font-bold text-[#162a2c]">{product.material}</span>
            </div>
          )}
          {product.shapeCompatibility && (
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-wider text-[#5c7477]">
                Forma / Compatibilidad
              </span>
              <span className="text-xs font-bold text-[#162a2c]">
                {product.shapeCompatibility}
              </span>
            </div>
          )}
          {product.hingeSpec && (
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-wider text-[#5c7477]">
                Herraje / Fijación
              </span>
              <span className="text-xs font-bold text-[#162a2c]">{product.hingeSpec}</span>
            </div>
          )}
        </div>
      )}

      <p className="mt-4 text-sm leading-relaxed text-[#243d40]">{product.analysis}</p>

      {product.keySpecs && product.keySpecs.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {product.keySpecs.map((spec) => (
            <span
              key={spec}
              className="rounded-full border border-[#d7e2df] bg-[#f7f9f8] px-3 py-1 font-mono text-[11px] font-semibold text-[#3a5255]"
            >
              {spec}
            </span>
          ))}
        </div>
      )}

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-emerald-900/10 bg-emerald-50/70 p-3.5">
          <p className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-emerald-900">
            ✓ Puntos Fuertes
          </p>
          <ul className="mt-2 space-y-1.5 text-xs text-emerald-950">
            {product.pros.map((pro) => (
              <li key={pro} className="flex gap-2">
                <span className="font-bold text-emerald-700">+</span>
                <span>{pro}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-amber-900/10 bg-amber-50/70 p-3.5">
          <p className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-amber-900">
            ✕ A Tener en Cuenta
          </p>
          <ul className="mt-2 space-y-1.5 text-xs text-amber-950">
            {product.cons.map((con) => (
              <li key={con} className="flex gap-2">
                <span className="font-bold text-amber-700">−</span>
                <span>{con}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#e6eeec] pt-4">
        <span className="text-[11px] text-[#5c7477]">
          {fetchedAtFormatted
            ? `Precio y disponibilidad en Amazon.es a fecha de ${fetchedAtFormatted}. Pueden variar en Amazon.`
            : "Enlace de afiliado Amazon con detección automática España / USA-Latam"}
        </span>
        <AmazonButton
          queryES={product.queryES}
          queryUS={product.queryUS}
          asinES={activeAsin || product.asinES}
          asinUS={product.asinUS}
          directUrlES={activeDirectUrlES}
          regionOverride={effectiveRegion}
          compact
        />
      </div>
    </article>
  );
}
