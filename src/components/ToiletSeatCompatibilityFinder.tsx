"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  BOWL_SHAPES,
  TOILET_BRANDS,
  TOILET_MODELS_DB,
  UNIVERSAL_RECOMMENDATIONS,
  type BowlShape,
  type FixingType,
  type ToiletModelEntry,
} from "@/lib/toilet-finder-data";
import AmazonButton from "@/components/AmazonButton";
import { openChat, PREFILL_FINDER_EVENT } from "@/lib/chat-constants";

interface FinderProps {
  publishedSlugs?: string[];
  initialTab?: "measures" | "models";
}

export default function ToiletSeatCompatibilityFinder({
  publishedSlugs = [],
  initialTab = "measures",
}: FinderProps) {
  const [tab, setTab] = useState<"measures" | "models">(initialTab);
  const [shape, setShape] = useState<BowlShape | "Todas">("Todas");
  const [brand, setBrand] = useState<string>("Todas");
  const [fixing, setFixing] = useState<FixingType | "Todos">("Todos");
  const [lengthCm, setLengthCm] = useState<number>(43.5);
  const [widthCm, setWidthCm] = useState<number>(36.0);
  const [hingeMm, setHingeMm] = useState<number>(155);
  const [useDimensions, setUseDimensions] = useState<boolean>(true);
  const [query, setQuery] = useState<string>("");

  const publishedSet = useMemo(() => new Set(publishedSlugs), [publishedSlugs]);

  useEffect(() => {
    const onPrefill = (ev: Event) => {
      const detail = (
        ev as CustomEvent<{
          query?: string;
          brand?: string;
          shape?: BowlShape | "Todas";
          tab?: "measures" | "models";
        }>
      ).detail;
      if (detail?.tab) setTab(detail.tab);
      if (detail?.brand) setBrand(detail.brand);
      if (detail?.shape) setShape(detail.shape);
      if (typeof detail?.query === "string") setQuery(detail.query);
    };
    window.addEventListener(PREFILL_FINDER_EVENT, onPrefill);
    return () => window.removeEventListener(PREFILL_FINDER_EVENT, onPrefill);
  }, []);

  const inferredShape: BowlShape = useMemo(() => {
    if (shape !== "Todas") return shape;
    if (lengthCm >= 45.8 && hingeMm <= 148) return "Elongated USA (18.5\")";
    if (lengthCm <= 42.3 && hingeMm <= 148) return "Round USA (16.5\")";
    if (lengthCm <= 41.8) return "Compacta Fondo Corto";
    if (hingeMm >= 158) return "Semicuadrada (Forma D)";
    return "Ovalada (Forma O)";
  }, [shape, lengthCm, hingeMm]);

  const universalRec = UNIVERSAL_RECOMMENDATIONS[inferredShape];

  const matchedByMeasures = useMemo(() => {
    const scored = TOILET_MODELS_DB.filter((m) => {
      if (shape !== "Todas" && m.shape !== shape) return false;
      if (brand !== "Todas" && m.brand !== brand) return false;
      if (fixing !== "Todos" && m.fixingType !== fixing) return false;
      if (!useDimensions) return true;
      const dLen = Math.abs(m.lengthCm - lengthCm);
      const dWid = Math.abs(m.widthCm - widthCm);
      const dHinge = Math.abs(m.hingeMm - hingeMm);
      return dLen <= 2.2 && dWid <= 2.2 && dHinge <= 20;
    }).map((m) => {
      const score =
        Math.abs(m.lengthCm - lengthCm) * 10 +
        Math.abs(m.widthCm - widthCm) * 8 +
        Math.abs(m.hingeMm - hingeMm) * 0.5;
      return { item: m, score };
    });

    scored.sort((a, b) => a.score - b.score);
    return scored.map((s) => s.item);
  }, [shape, brand, fixing, useDimensions, lengthCm, widthCm, hingeMm]);

  const filteredModels = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TOILET_MODELS_DB.filter((item) => {
      if (brand !== "Todas" && item.brand !== brand) return false;
      if (!q) return true;
      const hay = `${item.brand} ${item.model} ${item.shape} ${item.oemRef} ${item.fixingType} ${item.criticalNote}`.toLowerCase();
      return hay.includes(q);
    });
  }, [query, brand]);

  const activeList: ToiletModelEntry[] = tab === "measures" ? matchedByMeasures : filteredModels;

  return (
    <section id="buscador-tapas" className="scroll-mt-20 py-14 sm:py-20">
      <div className="wrap">
        <div className="reveal flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="font-script-note text-2xl font-bold text-[#c67d4e]">
              herramienta gratuita al milímetro
            </span>
            <h2 className="mt-1 font-display text-3xl font-black tracking-tight text-[#162a2c] sm:text-5xl">
              Buscador Interactivo de Tapas Compatibles
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#3a5255]">
              Introduce el <strong>largo, ancho, distancia entre tornillos, forma</strong> y <strong>marca</strong> de tu sanitario para descubrir qué modelo exacto tienes y qué tapa original o universal encaja sin holguras.
            </p>
          </div>

          <div
            className="inline-flex rounded-full border border-[#162a2c]/15 bg-[#ebf1ef] p-1 self-start"
            role="tablist"
          >
            <button
              type="button"
              role="tab"
              aria-selected={tab === "measures"}
              onClick={() => setTab("measures")}
              className={`rounded-full px-4 py-2 text-xs font-extrabold transition-colors cursor-pointer ${
                tab === "measures"
                  ? "bg-[#162a2c] text-[#f7f9f8]"
                  : "text-[#3a5255] hover:text-[#162a2c]"
              }`}
            >
              📏 Por Medidas y Forma
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "models"}
              onClick={() => setTab("models")}
              className={`rounded-full px-4 py-2 text-xs font-extrabold transition-colors cursor-pointer ${
                tab === "models"
                  ? "bg-[#162a2c] text-[#f7f9f8]"
                  : "text-[#3a5255] hover:text-[#162a2c]"
              }`}
            >
              🔍 Por Marca y Modelo ({TOILET_MODELS_DB.length})
            </button>
          </div>
        </div>

        <div className="mt-7 rounded-[2rem] border border-[#d7e2df] bg-white p-5 sm:p-7 shadow-sm">
          {tab === "measures" ? (
            <>
              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                <div className="rounded-2xl border border-[#d7e2df] bg-[#f7f9f8] p-4">
                  <div className="flex items-center justify-between">
                    <label htmlFor="qtlp-length" className="text-xs font-extrabold uppercase tracking-wide text-[#162a2c]">
                      B · Largo de taza (cm)
                    </label>
                    <span className="rounded-full bg-[#162a2c] px-2.5 py-0.5 font-mono text-xs font-black text-[#a8c8c0]">
                      {lengthCm.toFixed(1)} cm
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-[#5c7477]">
                    Desde el centro de los agujeros de tornillos hasta el borde delantero.
                  </p>
                  <input
                    id="qtlp-length"
                    type="range"
                    min={39}
                    max={49}
                    step={0.5}
                    value={lengthCm}
                    onChange={(e) => {
                      setUseDimensions(true);
                      setLengthCm(Number(e.target.value));
                    }}
                    className="mt-3 w-full accent-[#162a2c] cursor-pointer"
                  />
                  <div className="mt-1 flex justify-between font-mono text-[10px] text-[#5c7477]">
                    <span>39 cm (Compacta)</span>
                    <span>43.5 cm (EU)</span>
                    <span>47 cm (Elongated)</span>
                  </div>
                </div>

                <div className="rounded-2xl border border-[#d7e2df] bg-[#f7f9f8] p-4">
                  <div className="flex items-center justify-between">
                    <label htmlFor="qtlp-width" className="text-xs font-extrabold uppercase tracking-wide text-[#162a2c]">
                      A · Ancho máximo (cm)
                    </label>
                    <span className="rounded-full bg-[#162a2c] px-2.5 py-0.5 font-mono text-xs font-black text-[#a8c8c0]">
                      {widthCm.toFixed(1)} cm
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-[#5c7477]">
                    Parte más ancha exterior de la porcelana de tu sanitario.
                  </p>
                  <input
                    id="qtlp-width"
                    type="range"
                    min={33}
                    max={39}
                    step={0.5}
                    value={widthCm}
                    onChange={(e) => {
                      setUseDimensions(true);
                      setWidthCm(Number(e.target.value));
                    }}
                    className="mt-3 w-full accent-[#162a2c] cursor-pointer"
                  />
                  <div className="mt-1 flex justify-between font-mono text-[10px] text-[#5c7477]">
                    <span>33 cm</span>
                    <span>36 cm (Estándar)</span>
                    <span>39 cm</span>
                  </div>
                </div>

                <div className="rounded-2xl border border-[#d7e2df] bg-[#f7f9f8] p-4">
                  <div className="flex items-center justify-between">
                    <label htmlFor="qtlp-hinge" className="text-xs font-extrabold uppercase tracking-wide text-[#162a2c]">
                      C · Distancia tornillos (mm)
                    </label>
                    <span className="rounded-full bg-[#162a2c] px-2.5 py-0.5 font-mono text-xs font-black text-[#a8c8c0]">
                      {hingeMm} mm
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-[#5c7477]">
                    Separación de centro a centro entre los dos orificios (intereje).
                  </p>
                  <input
                    id="qtlp-hinge"
                    type="range"
                    min={130}
                    max={275}
                    step={5}
                    value={hingeMm}
                    onChange={(e) => {
                      setUseDimensions(true);
                      setHingeMm(Number(e.target.value));
                    }}
                    className="mt-3 w-full accent-[#162a2c] cursor-pointer"
                  />
                  <div className="mt-1 flex justify-between font-mono text-[10px] text-[#5c7477]">
                    <span>140 (USA)</span>
                    <span>150–160 (EU)</span>
                    <span>270 (Starck 3)</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                <div>
                  <label htmlFor="qtlp-shape" className="block text-[11px] font-extrabold uppercase tracking-wider text-[#3a5255]">
                    Forma de la taza
                  </label>
                  <select
                    id="qtlp-shape"
                    value={shape}
                    onChange={(e) => setShape(e.target.value as BowlShape | "Todas")}
                    className="mt-1.5 w-full rounded-full border border-[#d7e2df] bg-[#f7f9f8] px-4 py-2.5 text-xs font-bold text-[#162a2c] outline-none focus:border-[#162a2c]"
                  >
                    <option value="Todas">Todas las formas</option>
                    {BOWL_SHAPES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="qtlp-brand" className="block text-[11px] font-extrabold uppercase tracking-wider text-[#3a5255]">
                    Marca del sanitario (opcional)
                  </label>
                  <select
                    id="qtlp-brand"
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    className="mt-1.5 w-full rounded-full border border-[#d7e2df] bg-[#f7f9f8] px-4 py-2.5 text-xs font-bold text-[#162a2c] outline-none focus:border-[#162a2c]"
                  >
                    <option value="Todas">Todas las marcas ({TOILET_BRANDS.length})</option>
                    {TOILET_BRANDS.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="qtlp-fixing" className="block text-[11px] font-extrabold uppercase tracking-wider text-[#3a5255]">
                    Tipo de anclaje
                  </label>
                  <select
                    id="qtlp-fixing"
                    value={fixing}
                    onChange={(e) => setFixing(e.target.value as FixingType | "Todos")}
                    className="mt-1.5 w-full rounded-full border border-[#d7e2df] bg-[#f7f9f8] px-4 py-2.5 text-xs font-bold text-[#162a2c] outline-none focus:border-[#162a2c]"
                  >
                    <option value="Todos">Cualquier fijación</option>
                    <option value="Agujero ciego (Superior)">Agujero ciego (Fijación superior)</option>
                    <option value="Pasante (Inferior)">Pasante (Tuerca inferior)</option>
                  </select>
                </div>
              </div>

              {/* Instant Universal Match Banner */}
              <div className="mt-5 rounded-3xl border border-[#a8c8c0] bg-[#ebf1ef] p-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-2xl">
                  <span className="inline-flex rounded-full bg-[#162a2c] px-3 py-0.5 font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#a8c8c0]">
                    Diagnóstico Universal Recomendado · {universalRec.shape}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-black text-[#162a2c]">
                    {universalRec.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#3a5255]">
                    {universalRec.recommendation}
                  </p>
                  <p className="mt-2 font-mono text-[11px] font-bold text-[#2a7b76]">
                    Rango compatible: Largo {universalRec.lengthRange} · Ancho {universalRec.widthRange} · Ejes {universalRec.hingeRange}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <AmazonButton
                    queryES={universalRec.queryES}
                    queryUS={universalRec.queryUS}
                    label="Ver compatibles en Amazon"
                  />
                  {publishedSet.has(universalRec.guideSlug) && (
                    <Link
                      href={`/${universalRec.guideSlug}/`}
                      className="rounded-full border border-[#162a2c]/25 bg-white px-4 py-2.5 text-xs font-extrabold text-[#162a2c] hover:border-[#162a2c]"
                    >
                      Ver comparativa →
                    </Link>
                  )}
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="flex flex-col gap-3 md:flex-row">
                <div className="relative flex-1">
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Escribe marca, modelo o código OEM: ej. Roca Dama Senso, The Gap, Victoria, Gala Marina, Odeon Up, Kohler Cachet..."
                    className="w-full rounded-full border border-[#d7e2df] bg-[#f7f9f8] px-5 py-3.5 text-sm font-medium text-[#162a2c] placeholder:text-[#5c7477] outline-none focus:border-[#162a2c] focus:bg-white transition-colors"
                  />
                </div>
                {(query || brand !== "Todas") && (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery("");
                      setBrand("Todas");
                    }}
                    className="rounded-full border border-[#d7e2df] px-5 py-3 text-xs font-bold text-[#3a5255] hover:border-[#162a2c] hover:text-[#162a2c] cursor-pointer"
                  >
                    Limpiar filtro
                  </button>
                )}
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {["Todas", ...TOILET_BRANDS].map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setBrand(b)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                      brand === b
                        ? "bg-[#162a2c] text-[#f7f9f8]"
                        : "bg-[#ebf1ef] text-[#3a5255] hover:bg-[#a8c8c0]/60 hover:text-[#162a2c]"
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </>
          )}

          {/* Matched Toilet Models Grid */}
          <div className="mt-6 flex items-center justify-between">
            <p className="font-mono text-xs font-bold text-[#3a5255]">
              {tab === "measures"
                ? `Sanitarios coincidentes por medidas (±2.2 cm / ±20 mm): ${activeList.length}`
                : `Modelos verificados encontrados: ${activeList.length}`}
            </p>
            {tab === "measures" && !useDimensions && (
              <button
                type="button"
                onClick={() => setUseDimensions(true)}
                className="text-xs font-bold text-[#2a7b76] underline cursor-pointer"
              >
                Activar filtro milimétrico
              </button>
            )}
          </div>

          {activeList.length > 0 ? (
            <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {activeList.slice(0, 12).map((item) => {
                const hasGuide = Boolean(item.guideSlug && publishedSet.has(item.guideSlug));
                return (
                  <div
                    key={item.id}
                    className="qtlp-card flex flex-col justify-between rounded-3xl border border-[#d7e2df] bg-[#f7f9f8]/70 p-5"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-full bg-[#a8c8c0]/55 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#162a2c]">
                          {item.shape}
                        </span>
                        <span className="font-mono text-[11px] font-bold text-[#2a7b76]">
                          Ejes {item.hingeMm} mm
                        </span>
                      </div>
                      <h3 className="mt-3 font-display text-base font-black text-[#162a2c]">
                        {item.brand} {item.model}
                      </h3>

                      <div className="mt-3 rounded-2xl border border-[#162a2c]/10 bg-white p-3">
                        <span className="block font-mono text-[10px] uppercase tracking-wider text-[#5c7477]">
                          Medidas Oficiales y Referencia
                        </span>
                        <p className="mt-0.5 font-mono text-xs font-black text-[#162a2c]">
                          Largo {item.lengthCm} cm × Ancho {item.widthCm} cm · {item.hingeMm} mm
                        </p>
                        <p className="mt-1 text-[11px] text-[#3a5255]">
                          {item.fixingType} · Ref: {item.oemRef}
                        </p>
                      </div>

                      <p className="mt-3 text-xs leading-relaxed text-[#3a5255]">
                        {item.criticalNote}
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#d7e2df]/80 pt-3">
                      <AmazonButton
                        queryES={item.queryES}
                        queryUS={item.queryUS}
                        compact
                        label="Ver en Amazon"
                      />
                      {hasGuide && item.guideSlug && (
                        <Link
                          href={`/${item.guideSlug}/`}
                          className="rounded-full border border-[#162a2c]/20 bg-white px-3.5 py-2 text-xs font-bold text-[#162a2c] hover:border-[#162a2c]"
                        >
                          Ver guía →
                        </Link>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="mt-6 rounded-3xl border border-dashed border-[#a8c8c0] bg-[#f7f9f8] p-7 text-center">
              <p className="font-display text-lg font-black text-[#162a2c]">
                No hay coincidencia exacta con esas medidas combinadas
              </p>
              <p className="mt-1.5 text-xs text-[#3a5255]">
                Es habitual en sanitarios descatalogados o con intereje especial. Consulta con nuestro asesor IA indicando tu largo ({lengthCm} cm), ancho ({widthCm} cm) y distancia entre tornillos ({hingeMm} mm).
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    openChat(
                      `Mi inodoro mide ${lengthCm} cm de largo, ${widthCm} cm de ancho y ${hingeMm} mm entre tornillos (forma: ${shape}). ¿Qué tapa compatible me recomiendas?`
                    )
                  }
                  className="rounded-full bg-[#162a2c] px-5 py-2.5 text-xs font-extrabold text-[#f7f9f8] hover:bg-[#234144] cursor-pointer"
                >
                  💬 Preguntar al Asesor con mis medidas
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShape("Todas");
                    setBrand("Todas");
                    setFixing("Todos");
                    setUseDimensions(false);
                  }}
                  className="rounded-full border border-[#162a2c]/25 bg-white px-4 py-2.5 text-xs font-bold text-[#162a2c] cursor-pointer"
                >
                  Ver todos los modelos
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
