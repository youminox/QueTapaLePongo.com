"use client";

import { useEffect, useRef, useState } from "react";

const BENEFIT_CARDS = [
  {
    side: "left",
    tilt: "juno-tilt-left",
    icon: "📏",
    title: "MEDIDA AL MILÍMETRO",
    doodle: "squiggle",
    text: "Mide siempre sobre la cerámica (nunca sobre la tapa vieja): ancho máximo (A), largo desde el centro de los agujeros al frente (B) y separación entre tornillos (C: 135–160 mm EU o 140 mm USA).",
  },
  {
    side: "right",
    tilt: "juno-tilt-right",
    icon: "🔇",
    title: "CIERRE SOFT-CLOSE",
    doodle: "zigzag",
    text: "Los amortiguadores hidráulicos rotativos bajan aro y tapa en silencio evitando golpes nocturnos, fisuras en la porcelana y pellizcos infantiles. Regla de oro: nunca fuerces el cierre con la mano.",
  },
  {
    side: "left",
    tilt: "juno-tilt-left",
    icon: "🔩",
    title: "AGUJEROS CIEGOS",
    doodle: "heart",
    text: "Los sanitarios modernos pegados a pared o suspendidos (Roca The Gap, Meridian, Gala Emma) no permiten meter la mano por debajo: exige herrajes de fijación superior con tacos de expansión en acero inox 304.",
  },
  {
    side: "right",
    tilt: "juno-tilt-right",
    icon: "💧",
    title: "HIGIENE & SMART BIDÉ",
    doodle: "cross",
    text: "El Duroplast y Supralit no amarillean ni absorben olores como los plásticos baratos. Y si quieres dar el salto de tendencia sin obra, una tapa bidé electrónica o acoplable ultra-slim transforma tu WC en 20 minutos.",
  },
];

function Doodle({ type }: { type: string }) {
  if (type === "squiggle") {
    return (
      <svg width="42" height="12" viewBox="0 0 42 12" fill="none" aria-hidden="true">
        <path d="M2 7C8 2 14 10 20 6C26 2 32 10 40 5" stroke="#162A2C" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    );
  }
  if (type === "zigzag") {
    return (
      <svg width="40" height="12" viewBox="0 0 40 12" fill="none" aria-hidden="true">
        <path d="M2 10L9 2L16 10L23 2L30 10L38 2" stroke="#162A2C" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (type === "heart") {
    return (
      <svg width="24" height="20" viewBox="0 0 24 20" fill="none" aria-hidden="true">
        <path d="M12 17.5C12 17.5 3 12 3 6.5C3 3.8 5.2 2 7.6 2C9.4 2 11 3 12 4.6C13 3 14.6 2 16.4 2C18.8 2 21 3.8 21 6.5C21 12 12 17.5 12 17.5Z" stroke="#162A2C" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M4 4L16 16M16 4L4 16" stroke="#162A2C" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export default function StickySeatScrollSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [tiltDeg, setTiltDeg] = useState(-8);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let rafId = 0;
    const update = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = rect.height + window.innerHeight;
      const progress = Math.min(1, Math.max(0, (window.innerHeight - rect.top) / total));
      setTiltDeg(Math.sin(progress * Math.PI * 2) * 10);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section
      id="claves-encaje"
      ref={sectionRef}
      className="relative overflow-x-clip bg-[#f7f9f8] py-16 sm:py-24"
    >
      {/* Flowing Pure White Wave Path behind the sticky centerpiece (Juno signature) */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <path
          d="M-40 120 C 320 40, 480 340, 740 380 C 1020 420, 1180 180, 1480 260"
          stroke="#FFFFFF"
          strokeWidth="72"
          strokeLinecap="round"
          fill="none"
          opacity="0.92"
        />
        <path
          d="M-60 660 C 280 560, 560 820, 860 720 C 1140 620, 1280 780, 1500 710"
          stroke="#FFFFFF"
          strokeWidth="62"
          strokeLinecap="round"
          fill="none"
          opacity="0.9"
        />
      </svg>

      <div className="wrap relative z-10">
        <div className="text-center mb-10">
          <span className="font-script-note text-2xl font-bold text-[#c67d4e]">
            diseñada para acertar a la primera
          </span>
          <h2 className="mt-1 font-display text-3xl font-black tracking-tight text-[#162a2c] sm:text-5xl">
            4 Claves que Garantizan un Ajuste Perfecto
          </h2>
        </div>

        <div className="relative grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Alternating Cards (1 & 3) */}
          <div className="space-y-8 lg:col-span-4 lg:space-y-24 lg:pt-4">
            {[BENEFIT_CARDS[0], BENEFIT_CARDS[2]].map((card) => (
              <div
                key={card.title}
                className={`${card.tilt} rounded-[2rem] bg-[#a8c8c0] p-6 sm:p-7 shadow-[0_18px_40px_-20px_rgba(22,42,44,0.26)]`}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-xl shadow-xs">
                  {card.icon}
                </div>
                <h3 className="mt-4 font-display text-2xl font-black uppercase tracking-tight text-white sm:text-3xl">
                  {card.title}
                </h3>
                <div className="mt-2">
                  <Doodle type={card.doodle} />
                </div>
                <p className="mt-3 text-sm font-medium leading-relaxed text-[#162a2c]">
                  {card.text}
                </p>
              </div>
            ))}
          </div>

          {/* Center Sticky Animated Architectural Seat Silhouette */}
          <div className="hidden lg:col-span-4 lg:flex lg:justify-center">
            <div className="sticky top-28 flex flex-col items-center">
              <div
                className="transition-transform duration-150 ease-out"
                style={{ transform: `rotate(${tiltDeg.toFixed(2)}deg)` }}
              >
                <svg
                  width="200"
                  height="285"
                  viewBox="0 0 200 285"
                  fill="none"
                  aria-hidden="true"
                  className="drop-shadow-[0_28px_32px_rgba(22,42,44,0.22)]"
                >
                  <defs>
                    <linearGradient id="stickyPorcelain" x1="25" y1="20" x2="175" y2="265" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#FFFFFF" />
                      <stop offset="55%" stopColor="#E6EFEC" />
                      <stop offset="100%" stopColor="#B8D0C9" />
                    </linearGradient>
                    <linearGradient id="stickyCore" x1="55" y1="75" x2="145" y2="230" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#162A2C" />
                      <stop offset="100%" stopColor="#26474A" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M28 42C28 28 39 18 53 18H147C161 18 172 28 172 42V156C172 218 140 264 100 264C60 264 28 218 28 156V42Z"
                    fill="url(#stickyPorcelain)"
                    stroke="#FFFFFF"
                    strokeWidth="4"
                  />
                  <path
                    d="M58 92C58 80 68 70 80 70H120C132 70 142 80 142 92V155C142 192 123 220 100 220C77 220 58 192 58 155V92Z"
                    fill="url(#stickyCore)"
                  />
                  <circle cx="72" cy="44" r="11" fill="#C67D4E" stroke="#FFFFFF" strokeWidth="2.5" />
                  <circle cx="128" cy="44" r="11" fill="#C67D4E" stroke="#FFFFFF" strokeWidth="2.5" />
                  <text x="100" y="138" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontSize="14" fontWeight="900">
                    quetapalepongo
                  </text>
                  <text x="100" y="160" textAnchor="middle" fill="#A8C8C0" fontFamily="monospace" fontSize="9.5" fontWeight="700">
                    AJUSTE VERIFICADO
                  </text>
                </svg>
              </div>
              <p className="mt-4 font-script-note text-2xl font-bold text-[#162a2c]">
                cero holguras · cero devoluciones
              </p>
            </div>
          </div>

          {/* Right Alternating Cards (2 & 4) */}
          <div className="space-y-8 lg:col-span-4 lg:space-y-24 lg:pt-20">
            {[BENEFIT_CARDS[1], BENEFIT_CARDS[3]].map((card) => (
              <div
                key={card.title}
                className={`${card.tilt} rounded-[2rem] bg-[#a8c8c0] p-6 sm:p-7 shadow-[0_18px_40px_-20px_rgba(22,42,44,0.26)]`}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-xl shadow-xs">
                  {card.icon}
                </div>
                <h3 className="mt-4 font-display text-2xl font-black uppercase tracking-tight text-white sm:text-3xl">
                  {card.title}
                </h3>
                <div className="mt-2">
                  <Doodle type={card.doodle} />
                </div>
                <p className="mt-3 text-sm font-medium leading-relaxed text-[#162a2c]">
                  {card.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
