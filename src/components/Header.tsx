"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  detectUserAmazonRegion,
  setUserAmazonRegion,
  type AmazonStoreRegion,
} from "@/lib/amazon";
import { openChat } from "@/lib/chat-constants";

export default function Header() {
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onChange = (e: Event) => {
      const detail = (e as CustomEvent<AmazonStoreRegion>).detail;
      if (detail === "ES" || detail === "US") setRegion(detail);
    };
    window.addEventListener("qtlp-region-change", onChange);
    return () => window.removeEventListener("qtlp-region-change", onChange);
  }, []);

  const toggleRegion = (next: AmazonStoreRegion) => {
    setRegion(next);
    setUserAmazonRegion(next);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#162a2c]/10 bg-[#f7f9f8]/92 backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 group">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#162a2c] text-xs font-black text-[#a8c8c0] shadow-sm transition-transform group-hover:scale-105">
            🚽
          </span>
          <span className="font-display text-xl font-black tracking-tight text-[#162a2c] lowercase">
            quetapalepongo<span className="text-[#c67d4e]">.com</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navegación principal">
          <Link
            href="/buscador/"
            className="rounded-full px-3.5 py-2 text-xs font-bold text-[#162a2c] hover:bg-[#a8c8c0]/45 transition-colors"
          >
            Buscador por Medidas
          </Link>
          <Link
            href="/categoria/tapas-roca/"
            className="rounded-full px-3.5 py-2 text-xs font-bold text-[#3a5255] hover:bg-[#a8c8c0]/45 hover:text-[#162a2c] transition-colors"
          >
            Roca
          </Link>
          <Link
            href="/categoria/tapas-gala-europeas/"
            className="rounded-full px-3.5 py-2 text-xs font-bold text-[#3a5255] hover:bg-[#a8c8c0]/45 hover:text-[#162a2c] transition-colors"
          >
            Gala y Europeas
          </Link>
          <Link
            href="/categoria/tapas-universales-materiales/"
            className="rounded-full px-3.5 py-2 text-xs font-bold text-[#3a5255] hover:bg-[#a8c8c0]/45 hover:text-[#162a2c] transition-colors"
          >
            Universales
          </Link>
          <Link
            href="/categoria/tapas-bide-inteligentes/"
            className="rounded-full px-3.5 py-2 text-xs font-bold text-[#3a5255] hover:bg-[#a8c8c0]/45 hover:text-[#162a2c] transition-colors"
          >
            Bidé y Smart
          </Link>
          <Link
            href="/guias/"
            className="rounded-full px-3.5 py-2 text-xs font-bold text-[#3a5255] hover:bg-[#a8c8c0]/45 hover:text-[#162a2c] transition-colors"
          >
            Guías
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <div
            className="inline-flex items-center rounded-full border border-[#162a2c]/15 bg-[#ebf1ef] p-0.5 text-[11px] font-bold"
            role="group"
            aria-label="Tienda Amazon preferida"
          >
            <button
              type="button"
              onClick={() => toggleRegion("ES")}
              className={`rounded-full px-2.5 py-1 transition-colors cursor-pointer ${
                region === "ES"
                  ? "bg-[#162a2c] text-[#f7f9f8]"
                  : "text-[#3a5255] hover:text-[#162a2c]"
              }`}
            >
              ES
            </button>
            <button
              type="button"
              onClick={() => toggleRegion("US")}
              className={`rounded-full px-2.5 py-1 transition-colors cursor-pointer ${
                region === "US"
                  ? "bg-[#162a2c] text-[#f7f9f8]"
                  : "text-[#3a5255] hover:text-[#162a2c]"
              }`}
            >
              US/Latam
            </button>
          </div>

          <button
            type="button"
            onClick={() => openChat()}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#162a2c] px-4 py-2 text-xs font-extrabold text-[#f7f9f8] hover:bg-[#234144] transition-colors cursor-pointer"
          >
            <span>💬</span>
            <span>Asesor</span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Abrir menú"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#162a2c]/15 bg-white text-sm font-bold text-[#162a2c] lg:hidden cursor-pointer"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-[#162a2c]/10 bg-[#f7f9f8] px-5 py-4 lg:hidden">
          <div className="flex flex-col gap-2 text-sm font-bold text-[#162a2c]">
            <Link href="/buscador/" onClick={() => setMenuOpen(false)} className="rounded-xl bg-[#a8c8c0]/50 px-3.5 py-2.5">
              📏 Buscador por Medidas, Forma y Marca
            </Link>
            <Link href="/categoria/tapas-roca/" onClick={() => setMenuOpen(false)} className="px-3.5 py-2">
              🏺 Repuestos Inodoros Roca
            </Link>
            <Link href="/categoria/tapas-gala-europeas/" onClick={() => setMenuOpen(false)} className="px-3.5 py-2">
              🏛️ Gala, Jacob Delafon, Duravit y Grohe
            </Link>
            <Link href="/categoria/tapas-americanas-latam/" onClick={() => setMenuOpen(false)} className="px-3.5 py-2">
              🌎 Kohler, TOTO, American Standard y Bemis
            </Link>
            <Link href="/categoria/tapas-universales-materiales/" onClick={() => setMenuOpen(false)} className="px-3.5 py-2">
              📐 Tapas Universales y Duroplast
            </Link>
            <Link href="/categoria/tapas-bide-inteligentes/" onClick={() => setMenuOpen(false)} className="px-3.5 py-2">
              💧 Tapas Bidé y Smart Toilets
            </Link>
            <Link href="/categoria/bisagras-herrajes-repuestos/" onClick={() => setMenuOpen(false)} className="px-3.5 py-2">
              🔩 Bisagras y Agujeros Ciegos
            </Link>
            <Link href="/categoria/tapas-infantiles-elevadores/" onClick={() => setMenuOpen(false)} className="px-3.5 py-2">
              🛡️ Infantil y Elevadores Ortopédicos
            </Link>
            <Link href="/guias/" onClick={() => setMenuOpen(false)} className="px-3.5 py-2">
              📚 Todas las Guías
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
