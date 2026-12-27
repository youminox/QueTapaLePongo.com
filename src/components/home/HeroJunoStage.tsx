"use client";

import Link from "next/link";
import { scrollToFinder } from "@/lib/chat-constants";

export default function HeroJunoStage({
  activeCount,
  imagesCount,
}: {
  activeCount: number;
  imagesCount: number;
}) {
  return (
    <section className="juno-hero pt-6 pb-10 sm:pt-10 sm:pb-14">
      <div className="wrap relative z-10">
        {/* Top oversized lowercase brand wordmark inspired by Juno ("Protein Iced Tea") */}
        <div className="text-center">
          <p className="font-display text-4xl font-black tracking-[-0.05em] text-[#162a2c] lowercase sm:text-6xl">
            quetapalepongo
          </p>
          <p className="mt-1 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#243d40]">
            Guía Técnica en Español · Compatibilidad de Tapas de Inodoro &amp; Amazon
          </p>
        </div>

        {/* Main 2-column Juno composition */}
        <div className="mt-8 grid items-center gap-10 lg:grid-cols-12 lg:gap-6">
          {/* Left Visual Centerpiece: Pure White Circular Ring + Floating Architectural WC Seat SVG + 3 Badges */}
          <div className="relative mx-auto flex w-full max-w-[440px] items-center justify-center py-6 lg:col-span-6">
            {/* Handwritten callout + curved arrow (top-left) */}
            <div className="pointer-events-none absolute -top-2 left-2 z-20 sm:left-6">
              <p className="font-script-note text-xl font-bold leading-none text-[#162a2c] sm:text-2xl">
                Medida exacta.
                <br />
                Cero tapas que bailan.
              </p>
              <svg
                width="54"
                height="44"
                viewBox="0 0 54 44"
                fill="none"
                className="mt-1 ml-6 text-[#162a2c]"
                aria-hidden="true"
              >
                <path
                  d="M8 4C18 14 26 24 22 38M22 38L14 31M22 38L31 32"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Signature Pure White Circular Ring */}
            <div className="relative flex h-[310px] w-[310px] items-center justify-center sm:h-[380px] sm:w-[380px]">
              <svg
                viewBox="0 0 400 400"
                className="absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <circle
                  cx="200"
                  cy="200"
                  r="176"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="12"
                  className="juno-ring-stroke"
                />
              </svg>

              {/* Centerpiece Architectural Soft-Close Duroplast Toilet Seat + Dimension Guides */}
              <div className="juno-seat-float relative z-10 flex items-center justify-center">
                <svg
                  width="255"
                  height="305"
                  viewBox="0 0 255 305"
                  fill="none"
                  role="img"
                  aria-label="Ilustración técnica de asiento y tapa de inodoro Duroplast cierre amortiguado con cotas de ancho, largo e intereje de tornillos"
                  className="drop-shadow-[0_24px_30px_rgba(22,42,44,0.24)]"
                >
                  <defs>
                    <linearGradient id="porcelainRim" x1="40" y1="30" x2="215" y2="275" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#FFFFFF" />
                      <stop offset="55%" stopColor="#EEF3F1" />
                      <stop offset="100%" stopColor="#CFDCD8" />
                    </linearGradient>
                    <linearGradient id="innerBowl" x1="75" y1="90" x2="180" y2="250" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#162A2C" />
                      <stop offset="100%" stopColor="#284A4E" />
                    </linearGradient>
                    <linearGradient id="chromeHinge" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#F5F7F7" />
                      <stop offset="45%" stopColor="#C67D4E" />
                      <stop offset="100%" stopColor="#8E502B" />
                    </linearGradient>
                  </defs>

                  {/* Outer Duroplast D/O Hybrid Seat Profile */}
                  <path
                    d="M52 56C52 44 62 34 74 34H181C193 34 203 44 203 56V165C203 226 169 266 127.5 266C86 266 52 226 52 165V56Z"
                    fill="url(#porcelainRim)"
                    stroke="#FFFFFF"
                    strokeWidth="3"
                  />

                  {/* Subtle Gloss Bevel */}
                  <path
                    d="M64 62C64 52 72 44 82 44H173C183 44 191 52 191 62V162C191 215 162 252 127.5 252C93 252 64 215 64 162V62Z"
                    fill="none"
                    stroke="#D7E2DF"
                    strokeWidth="2"
                  />

                  {/* Inner Bowl Aperture */}
                  <path
                    d="M84 108C84 95 95 86 108 86H147C160 86 171 95 171 108V166C171 201 151 226 127.5 226C104 226 84 201 84 166V108Z"
                    fill="url(#innerBowl)"
                  />

                  {/* Brushed Stainless/Brass Top-Fix Quick-Release Hinges */}
                  <circle cx="94" cy="58" r="14" fill="url(#chromeHinge)" stroke="#FFFFFF" strokeWidth="2.5" />
                  <circle cx="94" cy="58" r="4.5" fill="#162A2C" />
                  <circle cx="161" cy="58" r="14" fill="url(#chromeHinge)" stroke="#FFFFFF" strokeWidth="2.5" />
                  <circle cx="161" cy="58" r="4.5" fill="#162A2C" />

                  {/* C: Intereje (Hinge Distance) Dimension Line */}
                  <line x1="94" y1="22" x2="161" y2="22" stroke="#162A2C" strokeWidth="2" strokeDasharray="3 3" />
                  <rect x="103" y="9" width="49" height="17" rx="8.5" fill="#162A2C" />
                  <text x="127.5" y="20.5" textAnchor="middle" fill="#A8C8C0" fontFamily="monospace" fontSize="9.5" fontWeight="800">
                    C:155mm
                  </text>

                  {/* B: Length Dimension Vertical Callout */}
                  <line x1="222" y1="58" x2="222" y2="266" stroke="#162A2C" strokeWidth="2" strokeDasharray="3 3" />
                  <rect x="196" y="146" width="54" height="20" rx="10" fill="#162A2C" />
                  <text x="223" y="159" textAnchor="middle" fill="#FFFFFF" fontFamily="monospace" fontSize="9.5" fontWeight="800">
                    B:43.5cm
                  </text>

                  {/* A: Width Dimension Horizontal Callout */}
                  <line x1="52" y1="286" x2="203" y2="286" stroke="#162A2C" strokeWidth="2" strokeDasharray="3 3" />
                  <rect x="96" y="276" width="63" height="20" rx="10" fill="#C67D4E" />
                  <text x="127.5" y="289" textAnchor="middle" fill="#FFFFFF" fontFamily="monospace" fontSize="9.5" fontWeight="800">
                    A:36.0cm
                  </text>

                  {/* Editorial Technical Tag inside Aperture */}
                  <text x="127.5" y="150" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontSize="13" fontWeight="900" letterSpacing="1">
                    SOFT-CLOSE
                  </text>
                  <text x="127.5" y="169" textAnchor="middle" fill="#A8C8C0" fontFamily="monospace" fontSize="9.5" fontWeight="700">
                    DUROPLAST
                  </text>
                </svg>
              </div>

              {/* 3 Floating Cream Circular Stat Badges overlapping the left arc */}
              <div className="juno-badge-float-1 absolute -left-2 top-[22%] z-20 flex h-20 w-20 flex-col items-center justify-center rounded-full border border-white/80 bg-[#ebf1ef] text-center shadow-lg sm:-left-6 sm:h-24 sm:w-24">
                <span className="font-display text-base font-black leading-none text-[#162a2c] sm:text-lg">
                  135–160
                </span>
                <span className="mt-1 text-[10px] font-bold leading-tight text-[#3a5255]">
                  mm tornillos
                </span>
              </div>

              <div className="juno-badge-float-2 absolute -left-4 top-[52%] z-20 flex h-20 w-20 flex-col items-center justify-center rounded-full border border-white/80 bg-[#ebf1ef] text-center shadow-lg sm:-left-8 sm:h-24 sm:w-24">
                <span className="font-display text-lg font-black leading-none text-[#162a2c] sm:text-xl">
                  85+
                </span>
                <span className="mt-1 text-[10px] font-bold leading-tight text-[#3a5255]">
                  modelos WC
                </span>
              </div>

              <div className="juno-badge-float-3 absolute left-6 bottom-[1%] z-20 flex h-20 w-20 flex-col items-center justify-center rounded-full border border-white/80 bg-[#ebf1ef] text-center shadow-lg sm:left-4 sm:h-24 sm:w-24">
                <span className="font-display text-lg font-black leading-none text-[#162a2c] sm:text-xl">
                  6
                </span>
                <span className="mt-1 text-[10px] font-bold leading-tight text-[#3a5255]">
                  formas taza
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Two-Tone Condensed Stacked Display Headline + Wavy Underline + Pill CTAs */}
          <div className="lg:col-span-6">
            <h1 className="font-display text-5xl font-black uppercase leading-[0.93] tracking-[-0.03em] sm:text-7xl">
              <span className="block text-white drop-shadow-[0_2px_10px_rgba(22,42,44,0.08)]">
                LA TAPA
              </span>
              <span className="block text-[#162a2c]">EXACTA PARA</span>
              <span className="block text-[#162a2c]">TU INODORO</span>
            </h1>

            <p className="mt-5 max-w-lg text-base font-medium leading-relaxed text-[#243d40] sm:text-lg">
              Identifica al instante qué asiento de inodoro encaja en tu sanitario Roca, Gala, Kohler, TOTO, American Standard, Duravit o Grohe. Introduce largo, ancho, forma y distancia entre tornillos antes de comprar en Amazon.
            </p>

            {/* Hand-drawn white wavy underline inspired by Juno */}
            <svg
              width="190"
              height="14"
              viewBox="0 0 190 14"
              fill="none"
              className="mt-4 text-white"
              aria-hidden="true"
            >
              <path
                d="M3 8C19 2 35 12 51 7C67 2 83 12 99 7C115 2 131 12 147 7C163 2 177 10 187 6"
                stroke="currentColor"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
            </svg>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => scrollToFinder({ tab: "measures" })}
                className="inline-flex items-center gap-3 rounded-full bg-[#162a2c] px-6 py-3.5 text-sm font-extrabold text-[#f7f9f8] shadow-lg hover:bg-[#234144] transition-transform hover:-translate-y-0.5 cursor-pointer"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#c67d4e] text-xs font-black text-white">
                  →
                </span>
                <span>Buscar por mis medidas</span>
              </button>

              <button
                type="button"
                onClick={() => scrollToFinder({ tab: "models" })}
                className="inline-flex items-center gap-2 rounded-full bg-[#ebf1ef] px-5 py-3.5 text-sm font-extrabold text-[#162a2c] hover:bg-white transition-colors cursor-pointer"
              >
                <span>Buscar por marca y modelo</span>
              </button>
            </div>

            <div className="mt-6 flex flex-wrap gap-2 text-xs font-bold text-[#243d40]">
              <span className="rounded-full bg-white/60 px-3 py-1">
                ✓ {activeCount} guías activas hoy
              </span>
              <span className="rounded-full bg-white/60 px-3 py-1">
                ✓ {imagesCount} comparativas visuales Amazon
              </span>
              <span className="rounded-full bg-white/60 px-3 py-1">
                ✓ España y Latinoamérica
              </span>
            </div>
          </div>
        </div>

        {/* Bottom-pinned Juno-inspired Pill Navigation Strip inside Hero */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-[#162a2c]/12 pt-5">
          <div className="flex flex-wrap items-center gap-2">
            <a
              href="#buscador-tapas"
              className="rounded-full bg-[#92b7ae] px-4 py-2 text-xs font-extrabold text-[#162a2c] hover:bg-[#162a2c] hover:text-[#f7f9f8] transition-colors"
            >
              Buscador
            </a>
            <a
              href="#claves-encaje"
              className="rounded-full bg-[#92b7ae] px-4 py-2 text-xs font-extrabold text-[#162a2c] hover:bg-[#162a2c] hover:text-[#f7f9f8] transition-colors"
            >
              Claves de Encaje
            </a>
            <a
              href="#formatos-tapas"
              className="rounded-full bg-[#92b7ae] px-4 py-2 text-xs font-extrabold text-[#162a2c] hover:bg-[#162a2c] hover:text-[#f7f9f8] transition-colors"
            >
              Formatos
            </a>
            <a
              href="#analisis-visuales"
              className="rounded-full bg-[#92b7ae] px-4 py-2 text-xs font-extrabold text-[#162a2c] hover:bg-[#162a2c] hover:text-[#f7f9f8] transition-colors"
            >
              Top 20 Análisis
            </a>
          </div>

          <Link
            href="/buscador/"
            className="inline-flex items-center gap-2 rounded-full bg-[#ebf1ef] py-1.5 pl-1.5 pr-4 text-xs font-extrabold text-[#162a2c] shadow-xs hover:bg-white transition-colors"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#162a2c] text-xs text-[#f7f9f8]">
              →
            </span>
            <span>Abrir Buscador Completo</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
