import type { Metadata } from "next";
import { getPublishedArticleIndex } from "@/lib/articles";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";
import ToiletSeatCompatibilityFinder from "@/components/ToiletSeatCompatibilityFinder";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Buscador Interactivo de Tapas de Inodoro por Medidas y Marca | ${SITE_DOMAIN}`,
  description:
    "Introduce el largo, ancho, forma, tipo de fijación y distancia entre tornillos de tu inodoro para identificar el modelo exacto y encontrar tapas compatibles en Amazon.",
  alternates: { canonical: `${SITE_URL}/buscador/` },
};

export default function BuscadorPage() {
  const published = getPublishedArticleIndex();
  const publishedSlugs = published.map((a) => a.slug);

  return (
    <>
      <section className="bg-[#a8c8c0] py-10 sm:py-14">
        <div className="wrap max-w-4xl">
          <span className="inline-flex rounded-full bg-[#162a2c] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#a8c8c0]">
            Herramienta Gratuita · 85+ Modelos Verificados
          </span>
          <h1 className="mt-3 font-display text-3xl font-black tracking-tight text-[#162a2c] sm:text-5xl">
            ¿Qué Tapa Le Pongo? Buscador por Medidas, Forma y Marca
          </h1>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#243d40]">
            Toma tres medidas simples directamente sobre la cerámica de tu taza (sin contar la tapa vieja) e introdúcelas abajo para descubrir qué sanitario tienes y qué repuestos encajan sin holguras.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl bg-white/85 p-4">
              <span className="font-mono text-xs font-black text-[#c67d4e]">MEDIDA A · ANCHO</span>
              <p className="mt-1 text-xs text-[#243d40]">
                Parte más ancha exterior de la taza de porcelana (suele estar entre 35 y 37.5 cm).
              </p>
            </div>
            <div className="rounded-2xl bg-white/85 p-4">
              <span className="font-mono text-xs font-black text-[#2a7b76]">MEDIDA B · LARGO</span>
              <p className="mt-1 text-xs text-[#243d40]">
                Del centro de los dos orificios de los tornillos al borde frontal exterior (40–48 cm).
              </p>
            </div>
            <div className="rounded-2xl bg-white/85 p-4">
              <span className="font-mono text-xs font-black text-[#162a2c]">MEDIDA C · TORNILLOS</span>
              <p className="mt-1 text-xs text-[#243d40]">
                Separación de centro a centro entre los dos agujeros (135–160 mm EU; 140 mm USA).
              </p>
            </div>
          </div>
        </div>
      </section>

      <ToiletSeatCompatibilityFinder publishedSlugs={publishedSlugs} initialTab="measures" />
    </>
  );
}
