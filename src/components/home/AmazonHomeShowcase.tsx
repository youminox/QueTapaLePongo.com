"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { detectUserAmazonRegion, type AmazonStoreRegion } from "@/lib/amazon";
import {
  fetchAmazonCreatorsBundle,
  formatAmazonFetchedAt,
  normalizeQueryKey,
  type AmazonLiveProduct,
} from "@/lib/amazon-creators-client";
import AmazonButton from "@/components/AmazonButton";

interface ShowcaseItem {
  id: string;
  badge: string;
  name: string;
  fitSpec: string;
  material: string;
  queryES: string;
  queryUS: string;
  guideSlug: string;
}

const STAR_PRODUCTS: ShowcaseItem[] = [
  {
    id: "roca-victoria",
    badge: "Top Ventas Roca",
    name: "Tapa Inodoro Roca Victoria Cierre Amortiguado",
    fitSpec: "Forma O · 43 × 36.5 cm · Intereje 150 mm",
    material: "Supralit / Duroplast antibacteriano",
    queryES: "tapa inodoro Roca Victoria cierre amortiguado",
    queryUS: "Roca Victoria soft close toilet seat",
    guideSlug: "tapa-inodoro-roca-victoria-analisis-medidas",
  },
  {
    id: "universal-duroplast",
    badge: "Universal Más Fiable",
    name: "Tapa WC Universal Forma O Duroplast Soft-Close",
    fitSpec: "Ajuste excéntrico 135–165 mm · Fijación superior",
    material: "Duroplast rígido + Desenganche rápido Inox 304",
    queryES: "tapa wc universal duroplast caida amortiguada",
    queryUS: "universal duroplast soft close toilet seat",
    guideSlug: "mejores-tapas-inodoro-universales-cierre-amortiguado",
  },
  {
    id: "roca-dama-senso",
    badge: "Molde Cuadrado",
    name: "Tapa WC Roca Dama Senso Cierre Amortiguado",
    fitSpec: "Forma Square · 43.5 × 35.5 cm · Ejes 160 mm",
    material: "Duroplast / Supralit específico Dama Senso",
    queryES: "tapa inodoro Roca Dama Senso cierre amortiguado",
    queryUS: "Roca Dama Senso soft close toilet seat",
    guideSlug: "tapa-inodoro-roca-dama-senso-medidas-repuestos",
  },
  {
    id: "luxe-bidet-neo120",
    badge: "Bidé Sin Electricidad",
    name: "LUXE Bidet NEO 120 Ultra-Slim Autolimpieza",
    fitSpec: "Acople universal bajo tapa · Toma agua 3/8\" / 7/8\"",
    material: "Doble boquilla retráctil + válvula metálica",
    queryES: "luxe bidet neo 120 bide acoplable inodoro",
    queryUS: "LUXE Bidet NEO 120 self cleaning bidet attachment",
    guideSlug: "luxe-bidet-neo-120-analisis-instalacion",
  },
];

export default function AmazonHomeShowcase() {
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");
  const [liveById, setLiveById] = useState<Record<string, AmazonLiveProduct>>({});
  const [altsById, setAltsById] = useState<Record<string, AmazonLiveProduct[]>>({});
  const [failedImgs, setFailedImgs] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onChange = (e: Event) => {
      const detail = (e as CustomEvent<AmazonStoreRegion>).detail;
      if (detail === "ES" || detail === "US") setRegion(detail);
    };
    window.addEventListener("qtlp-region-change", onChange);
    return () => window.removeEventListener("qtlp-region-change", onChange);
  }, []);

  useEffect(() => {
    let cancelled = false;
    if (region !== "ES") {
      setLiveById({});
      setAltsById({});
      return;
    }

    const queries = STAR_PRODUCTS.map((p) => normalizeQueryKey(p.queryES));
    fetchAmazonCreatorsBundle({ searchQueries: queries, country: "ES" }).then(
      (bundle) => {
        if (cancelled) return;
        const nextLive: Record<string, AmazonLiveProduct> = {};
        const nextAlts: Record<string, AmazonLiveProduct[]> = {};

        for (const item of STAR_PRODUCTS) {
          const list = bundle.searches[normalizeQueryKey(item.queryES)] || [];
          const primary =
            list.find((r) => r.in_stock && !r.is_out_of_stock) || list[0] || null;
          if (primary) {
            nextLive[item.id] = primary;
            nextAlts[item.id] = list.filter((r) => r.asin !== primary.asin);
          }
        }
        setLiveById(nextLive);
        setAltsById(nextAlts);
      }
    );

    return () => {
      cancelled = true;
    };
  }, [region]);

  const latestFetchedAt = useMemo(() => {
    const first = Object.values(liveById).find(
      (item) => item.price_display && item.fetched_at
    );
    return first ? formatAmazonFetchedAt(first.fetched_at) : "";
  }, [liveById]);

  const hasAnyLive = region === "ES" && Object.keys(liveById).length > 0;

  return (
    <section
      id="vitrina-amazon"
      className="scroll-mt-20 border-t border-[#d7e2df] bg-[#ebf1ef]/55 py-16 sm:py-22"
    >
      <div className="wrap">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-script-note text-2xl font-bold text-[#c67d4e]">
                selección verificada en Amazon
              </span>
              {hasAnyLive && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-2.5 py-0.5 font-mono text-[10px] font-extrabold uppercase text-emerald-900">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                  Datos en vivo ES
                </span>
              )}
            </div>
            <h2 className="mt-1 font-display text-3xl font-black tracking-tight text-[#162a2c] sm:text-4xl">
              4 Tapas de Inodoro y Bidés Estrella en{" "}
              {region === "ES" ? "Amazon España" : "Amazon USA / Latam"}
            </h2>
            <p className="mt-2 text-sm text-[#3a5255]">
              Los recambios más demandados por compatibilidad real en baños españoles y americanos: Roca Victoria, Duroplast universal, Dama Senso y bidé acoplable ultra-slim.
            </p>
          </div>

          <Link
            href="/buscador/"
            className="inline-flex items-center gap-2 rounded-full border border-[#162a2c]/20 bg-white px-4 py-2 text-xs font-extrabold text-[#162a2c] hover:border-[#162a2c] self-start"
          >
            Filtrar por mis medidas →
          </Link>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STAR_PRODUCTS.map((item) => {
            const live = region === "ES" ? liveById[item.id] || null : null;
            const altInStock =
              region === "ES" && live?.is_out_of_stock
                ? (altsById[item.id] || []).find(
                    (a) => a.in_stock && !a.is_out_of_stock
                  ) || null
                : null;
            const imgUrl =
              region === "ES" && !failedImgs[item.id]
                ? live?.image_large_url || live?.image_medium_url || null
                : null;
            const showLivePrice = Boolean(region === "ES" && live?.price_display);

            return (
              <article
                key={item.id}
                className="qtlp-card flex flex-col justify-between rounded-3xl border border-[#d7e2df] bg-white p-5 shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#a8c8c0]/55 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#162a2c]">
                      {item.badge}
                    </span>
                    {showLivePrice && live?.in_stock && !live?.is_out_of_stock && (
                      <span className="rounded-full bg-emerald-100 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-900">
                        ✓ En stock
                      </span>
                    )}
                    {region === "ES" && live?.is_out_of_stock && (
                      <span className="rounded-full bg-amber-100 px-2 py-0.5 font-mono text-[10px] font-bold text-amber-900">
                        Sin stock
                      </span>
                    )}
                  </div>

                  {/* White-frame HD product image */}
                  <div className="mt-3 flex h-36 w-full items-center justify-center overflow-hidden rounded-2xl border border-[#e6eeec] bg-white p-3">
                    {imgUrl ? (
                      <img
                        src={imgUrl}
                        alt={live?.title || item.name}
                        loading="lazy"
                        onError={() =>
                          setFailedImgs((prev) => ({ ...prev, [item.id]: true }))
                        }
                        className="max-h-full max-w-full object-contain"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center text-center">
                        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#ebf1ef] text-xl">
                          🚽
                        </span>
                        <span className="mt-1.5 font-mono text-[10px] font-bold text-[#5c7477]">
                          {region === "ES" ? "Amazon.es" : "Amazon.com"}
                        </span>
                      </div>
                    )}
                  </div>

                  <h3 className="mt-3.5 font-display text-base font-black leading-snug text-[#162a2c]">
                    {item.name}
                  </h3>
                  <p className="mt-1.5 font-mono text-[11px] font-semibold text-[#2a7b76]">
                    {item.fitSpec}
                  </p>
                  <p className="mt-1 text-xs text-[#3a5255]">{item.material}</p>

                  {showLivePrice && live && (
                    <div className="mt-3 flex flex-wrap items-baseline gap-2">
                      <span className="font-display text-xl font-black text-[#162a2c]">
                        {live.price_display}
                      </span>
                      {live.list_price_display &&
                        live.list_price_display !== live.price_display && (
                          <span className="font-mono text-xs text-[#5c7477] line-through">
                            {live.list_price_display}
                          </span>
                        )}
                      {typeof live.savings_percentage === "number" &&
                        live.savings_percentage > 0 && (
                          <span className="rounded-full bg-emerald-600 px-2 py-0.5 font-mono text-[10px] font-black text-white">
                            -{live.savings_percentage}%
                          </span>
                        )}
                    </div>
                  )}

                  {altInStock && (
                    <a
                      href={altInStock.detail_page_url || "#"}
                      target="_blank"
                      rel="nofollow sponsored noopener noreferrer"
                      className="mt-2.5 block rounded-xl border border-amber-200 bg-amber-50 px-2.5 py-2 text-[11px] text-amber-950 hover:border-amber-400"
                    >
                      <span className="font-bold">Alternativa en stock:</span>{" "}
                      <span className="line-clamp-1">{altInStock.title}</span>
                    </a>
                  )}
                </div>

                <div className="mt-4 space-y-2 border-t border-[#e6eeec] pt-3.5">
                  <AmazonButton
                    queryES={item.queryES}
                    queryUS={item.queryUS}
                    asinES={live?.asin}
                    directUrlES={live?.detail_page_url || null}
                    regionOverride={region}
                    compact
                    className="w-full"
                    label={
                      showLivePrice
                        ? "Ver oferta en Amazon.es"
                        : region === "ES"
                        ? "Ver en Amazon España"
                        : "Ver en Amazon USA/Latam"
                    }
                  />
                  <Link
                    href={`/${item.guideSlug}/`}
                    className="block text-center text-[11px] font-bold text-[#3a5255] hover:text-[#162a2c] underline"
                  >
                    Leer análisis y medidas →
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {region === "ES" && latestFetchedAt && (
          <p className="mt-4 text-[11px] text-[#5c7477]">
            Precios y disponibilidad consultados en Amazon.es a fecha de {latestFetchedAt}. Sujetos a cambios.
          </p>
        )}
      </div>
    </section>
  );
}
