import type { Metadata } from "next";
import Link from "next/link";
import {
  getFeaturedInformationalArticles,
  getFeaturedTransactionalArticlesWithImages,
  getPublishedArticleIndex,
} from "@/lib/articles";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";
import { SUBTYPE_LABELS } from "@/lib/types";
import HeroJunoStage from "@/components/home/HeroJunoStage";
import CurvedMarqueeDivider from "@/components/home/CurvedMarqueeDivider";
import ToiletSeatCompatibilityFinder from "@/components/ToiletSeatCompatibilityFinder";
import StickySeatScrollSection from "@/components/home/StickySeatScrollSection";
import SeatFormatShowcase from "@/components/home/SeatFormatShowcase";
import AmazonHomeShowcase from "@/components/home/AmazonHomeShowcase";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `${SITE_DOMAIN} — ¿Qué Tapa Le Pongo a mi Inodoro? Buscador por Medidas y Modelos`,
  description:
    "Encuentra la tapa de inodoro exacta para Roca, Gala, Kohler, TOTO, American Standard, Duravit y sanitarios universales. Buscador por dimensiones, forma y distancia entre tornillos + comparativas en Amazon.",
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: `${SITE_URL}/`,
    title: `${SITE_DOMAIN} — Buscador de Tapas de Inodoro, Medidas y Comparativas`,
    description:
      "Guía técnica en español para identificar tapas de WC compatibles, cierre amortiguado, tapas bidé electrónicas, bisagras para agujeros ciegos y repuestos.",
  },
};

const HOME_FAQS = [
  {
    q: "¿Cómo medir correctamente un inodoro antes de comprar una tapa nueva?",
    a: "Mide siempre sobre la taza de cerámica (nunca sobre la tapa rota): 1) Largo (B) desde el centro de los agujeros de los tornillos hasta el borde exterior delantero; 2) Ancho máximo (A) de borde a borde; 3) Intereje (C) de centro a centro entre los dos orificios de fijación (habitualmente 135–160 mm en Europa y 140 mm / 5.5 pulgadas en América).",
  },
  {
    q: "¿Puedo poner una tapa universal en un inodoro Roca Dama Senso, The Gap o Meridian?",
    a: "Solo si la geometría y el largo coinciden. Modelos ovalados como Roca Victoria admiten muy bien tapas universales Forma O en Duroplast, pero series cuadradas o compactas como The Gap Square, Hall, Dama Senso o Meridian Compacto requieren el molde específico de la serie para que la porcelana no quede al descubierto ni el asiento baile.",
  },
  {
    q: "¿Qué necesito si mi inodoro está pegado a la pared y no puedo meter la mano por debajo?",
    a: "Tu sanitario tiene fijación de agujeros ciegos (carenado o suspendido). Necesitas una tapa con herrajes de fijación superior (top-fix) o un kit de tacos expansivos de goma/acero inoxidable 304 que se insertan y aprietan únicamente desde arriba con destornillador.",
  },
  {
    q: "¿Es mejor una tapa de Duroplast, Supralit, termoplástico PP o madera MDF?",
    a: "El Duroplast (resina termoendurecible de urea, equivalente al Supralit de Roca) es la mejor opción para la mayoría de baños: tacto frío y rígido similar a la porcelana, antibacteriano, resistente a arañazos y no amarillea. El termoplástico PP es flexible e irrompible (ideal para pisos de alquiler o bajo presupuesto), mientras que el MDF lacado (Resiwood) se usa sobre todo para moldes descatalogados y colores antiguos.",
  },
];

export default function HomePage() {
  const published = getPublishedArticleIndex();
  const featuredWithPhotos = getFeaturedTransactionalArticlesWithImages(20);
  const featuredInfos = getFeaturedInformationalArticles(8);
  const publishedSlugs = published.map((a) => a.slug);

  const countByCluster = new Map<string, number>();
  for (const a of published) {
    countByCluster.set(a.cluster, (countByCluster.get(a.cluster) || 0) + 1);
  }

  const homeSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        alternateName: SITE_DOMAIN,
        inLanguage: "es",
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        founder: {
          "@type": "Person",
          name: LEGAL_OWNER.name,
          alternateName: "Charlie Lingan",
          url: `${SITE_URL}/carlos-eden-lingan-borja/`,
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema) }}
      />

      {/* 1. Hero Juno ("Protein Iced Tea") Adapted to Porcelain Toilet Seats & Precision Fit */}
      <HeroJunoStage
        activeCount={published.length}
        imagesCount={featuredWithPhotos.length}
      />

      {/* 2. Curved Arched Deep-Slate Marquee Divider */}
      <CurvedMarqueeDivider />

      {/* 3. Interactive Toilet Seat Compatibility Finder (Dimensions, Shape, Bolt Spacing & Brand) */}
      <ToiletSeatCompatibilityFinder publishedSlugs={publishedSlugs} />

      {/* 4. Juno Sticky Architectural WC Seat + Flowing White Wave + 4 Alternating Tilted Cards */}
      <StickySeatScrollSection />

      {/* 5. Juno 3-Format Showcase Lineup */}
      <SeatFormatShowcase />

      {/* 5b. Live Amazon ES Showcase (Strict Hybrid Mode, 4 Star Niche Products) */}
      <AmazonHomeShowcase />

      {/* 6. Mandatory Visual Gallery: EXCLUSIVELY the 20 Day-1 Transactional Articles with Real WebP Photos */}
      {featuredWithPhotos.length > 0 && (
        <section
          id="analisis-visuales"
          className="scroll-mt-20 border-y border-[#d7e2df] bg-white py-16 sm:py-24"
        >
          <div className="wrap">
            <div className="reveal flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <span className="font-script-note text-2xl font-bold text-[#c67d4e]">
                  selección editorial con análisis real
                </span>
                <h2 className="mt-1 font-display text-3xl font-black tracking-tight text-[#162a2c] sm:text-5xl">
                  Rankings y Análisis Destacados en Amazon
                </h2>
                <p className="mt-2.5 text-sm sm:text-base text-[#3a5255]">
                  Comparativas técnicas y reseñas a fondo de los modelos mejor valorados en Amazon España y USA/Latinoamérica: tapas universales Duroplast, repuestos Roca y Gala, asientos Kohler/TOTO, bidés electrónicos, bisagras para agujeros ciegos y tapas familiares.
                </p>
              </div>
              <Link
                href="/guias/"
                className="inline-flex items-center gap-2 rounded-full bg-[#162a2c] px-5 py-2.5 text-xs font-extrabold text-[#f7f9f8] hover:bg-[#234144] self-start"
              >
                Ver todas las guías →
              </Link>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featuredWithPhotos.map((item) => (
                <Link
                  key={item.slug}
                  href={`/${item.slug}/`}
                  className="qtlp-card group flex flex-col overflow-hidden rounded-3xl border border-[#d7e2df] bg-[#f7f9f8]/55"
                >
                  <div className="relative overflow-hidden bg-[#a8c8c0]/30">
                    <img
                      src={item.image!}
                      alt={item.imageAlt || item.title}
                      width={item.imageWidth || 840}
                      height={item.imageHeight || 560}
                      loading="lazy"
                      className="aspect-[3/2] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    {item.transactionalSubtype && (
                      <span className="absolute left-3 top-3 rounded-full bg-[#162a2c]/90 px-2.5 py-1 font-mono text-[10px] font-extrabold uppercase text-[#a8c8c0]">
                        {SUBTYPE_LABELS[item.transactionalSubtype]}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <h3 className="font-display text-base font-black leading-snug text-[#162a2c] group-hover:text-[#c67d4e] transition-colors">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#3a5255] line-clamp-2">
                        {item.metaDescription}
                      </p>
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t border-[#d7e2df] pt-3 text-[11px] font-bold text-[#162a2c]">
                      <span>{item.readTime}</span>
                      <span className="group-hover:translate-x-0.5 transition-transform">
                        Ver análisis →
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. 8 Thematic Cluster Hubs Bento Grid (<= 2 clicks from Home) */}
      <section id="categorias" className="scroll-mt-20 py-16 sm:py-24">
        <div className="wrap">
          <div className="reveal max-w-2xl">
            <span className="font-script-note text-2xl font-bold text-[#c67d4e]">
              arquitectura por silos técnicos
            </span>
            <h2 className="mt-1 font-display text-3xl font-black tracking-tight text-[#162a2c] sm:text-5xl">
              Explora las 8 Categorías Especializadas
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CLUSTERS.map((c) => (
              <Link
                key={c.id}
                href={`/categoria/${c.id}/`}
                className="qtlp-card group flex flex-col justify-between rounded-3xl border border-[#d7e2df] bg-white p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#a8c8c0]/45 text-xl">
                      {c.icon}
                    </span>
                    <span className="rounded-full bg-[#ebf1ef] px-3 py-1 font-mono text-[11px] font-bold text-[#3a5255]">
                      {countByCluster.get(c.id) || 0} activas
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-black leading-snug text-[#162a2c] group-hover:text-[#c67d4e] transition-colors">
                    {c.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#3a5255]">
                    {c.description}
                  </p>
                </div>
                <p className="mt-4 border-t border-[#e6eeec] pt-3 font-mono text-[10px] font-bold text-[#2a7b76]">
                  {c.badge}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Featured Trending Informational Guides */}
      {featuredInfos.length > 0 && (
        <section id="guias" className="scroll-mt-20 border-t border-[#d7e2df] bg-[#ebf1ef]/70 py-16 sm:py-24">
          <div className="wrap">
            <div className="reveal flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <span className="font-script-note text-2xl font-bold text-[#c67d4e]">
                  tendencias más buscadas en Google
                </span>
                <h2 className="mt-1 font-display text-3xl font-black tracking-tight text-[#162a2c] sm:text-5xl">
                  Guías de Medición, Instalación, Reparación y Bidés
                </h2>
              </div>
              <Link
                href="/guias/"
                className="rounded-full border border-[#162a2c]/20 bg-white px-5 py-2.5 text-xs font-extrabold text-[#162a2c] hover:border-[#162a2c] self-start"
              >
                Explorar índice completo →
              </Link>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {featuredInfos.map((info) => (
                <Link
                  key={info.slug}
                  href={`/${info.slug}/`}
                  className="qtlp-card group flex flex-col justify-between rounded-3xl border border-[#d7e2df] bg-white p-5"
                >
                  <div>
                    <span className="inline-flex rounded-full bg-[#a8c8c0]/45 px-2.5 py-0.5 font-mono text-[10px] font-extrabold uppercase text-[#162a2c]">
                      Guía Verificada
                    </span>
                    <h3 className="mt-3 font-display text-base font-black leading-snug text-[#162a2c] group-hover:text-[#c67d4e] transition-colors">
                      {info.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#3a5255] line-clamp-3">
                      {info.metaDescription}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between pt-3 border-t border-[#e6eeec] text-[11px] font-bold text-[#162a2c]">
                    <span>{info.readTime}</span>
                    <span>Leer →</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 9. E-E-A-T Editorial Trust + Smooth Home FAQ Accordion */}
      <section className="py-16 sm:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="rounded-[2.25rem] bg-[#162a2c] p-7 sm:p-8 text-[#ebf1ef]">
              <span className="font-script-note text-2xl font-bold text-[#a8c8c0]">
                rigor técnico real
              </span>
              <h2 className="mt-1 font-display text-3xl font-black leading-tight text-white">
                Cómo Verificamos Medidas, Herrajes y Modelos de Inodoro
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#d7e2df]">
                En <strong>QueTapaLePongo.com</strong> contrastamos fichas dimensionales oficiales de Roca, Gala, Jacob Delafon, Duravit, Grohe, Kohler, TOTO y American Standard: largo desde ejes, ancho máximo, intereje en milímetros, tipo de fijación superior/inferior, resistencia del Duroplast y durabilidad real de los amortiguadores Soft-Close.
              </p>
              <div className="mt-6 flex flex-wrap gap-2.5">
                <Link
                  href="/sobre-nosotros/"
                  className="rounded-full bg-[#a8c8c0] px-5 py-2.5 text-xs font-black text-[#162a2c] hover:bg-white transition-colors"
                >
                  Nuestra Metodología
                </Link>
                <Link
                  href="/carlos-eden-lingan-borja/"
                  className="rounded-full border border-white/25 px-5 py-2.5 text-xs font-bold text-white hover:bg-white/10 transition-colors"
                >
                  Propietario Editorial
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-3">
            <span className="font-script-note text-2xl font-bold text-[#c67d4e]">
              dudas frecuentes antes de comprar
            </span>
            <h2 className="font-display text-2xl font-black tracking-tight text-[#162a2c] sm:text-3xl">
              Preguntas Clave sobre Compatibilidad de Tapas WC
            </h2>
            <div className="pt-2 space-y-3">
              {HOME_FAQS.map((item, idx) => (
                <details
                  key={item.q}
                  open={idx === 0}
                  className="group rounded-3xl border border-[#d7e2df] bg-white p-5"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-black text-[#162a2c]">
                    <span>{item.q}</span>
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#ebf1ef] text-xs font-black text-[#162a2c] transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-[#3a5255]">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
