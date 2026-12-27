import Link from "next/link";
import ReadingProgress from "@/components/ReadingProgress";
import AmazonProductCard from "@/components/AmazonProductCard";
import { getClusterById, LEGAL_OWNER, SITE_NAME, SITE_URL } from "@/lib/site";
import { SUBTYPE_LABELS, type ArticleCardDTO, type ArticleData } from "@/lib/types";

function slugifyId(text: string, idx: number): string {
  const base = text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
  return base || `seccion-${idx + 1}`;
}

export default function ArticleLayout({
  article,
  related,
  isPublished,
}: {
  article: ArticleData;
  related: ArticleCardDTO[];
  isPublished: boolean;
}) {
  const cluster = getClusterById(article.cluster);
  const showImage = Boolean(article.type === "transactional" && article.requiresImage && article.image);

  const tocItems: { id: string; label: string }[] = [];
  if (article.comparisonTable?.rows?.length) {
    tocItems.push({ id: "tabla-comparativa", label: "Tabla comparativa rápida" });
  }
  if (article.products && article.products.length > 0) {
    tocItems.push({
      id: "modelos-analizados",
      label:
        article.type === "transactional"
          ? article.transactionalSubtype === "single-product"
            ? "Análisis del modelo y alternativas"
            : "Modelos recomendados en Amazon"
          : "Tapas y repuestos recomendados",
    });
  }
  article.sections.forEach((sec, idx) => {
    tocItems.push({ id: sec.id || slugifyId(sec.heading, idx), label: sec.heading });
  });
  if (article.buyersGuide?.heading) {
    tocItems.push({ id: "guia-de-compra", label: article.buyersGuide.heading });
  }
  if (article.faqs?.length) {
    tocItems.push({ id: "preguntas-frecuentes", label: "Preguntas frecuentes" });
  }

  const canonicalUrl = `${SITE_URL}/${article.slug}/`;
  const schemaGraph: Record<string, unknown>[] = [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: `${SITE_URL}/` },
        ...(cluster
          ? [
              {
                "@type": "ListItem",
                position: 2,
                name: cluster.shortName,
                item: `${SITE_URL}/categoria/${cluster.id}/`,
              },
              { "@type": "ListItem", position: 3, name: article.title, item: canonicalUrl },
            ]
          : [{ "@type": "ListItem", position: 2, name: article.title, item: canonicalUrl }]),
      ],
    },
    {
      "@type": "Article",
      headline: article.title,
      description: article.metaDescription,
      inLanguage: "es",
      datePublished: article.publishedAt || article.releaseAt,
      dateModified: article.updatedAt || article.releaseAt,
      mainEntityOfPage: canonicalUrl,
      ...(showImage && article.image ? { image: [`${SITE_URL}${article.image}`] } : {}),
      author: {
        "@type": "Person",
        name: LEGAL_OWNER.name,
        alternateName: "Charlie Lingan",
        url: `${SITE_URL}/carlos-eden-lingan-borja/`,
      },
      publisher: {
        "@type": "Organization",
        name: SITE_NAME,
        url: `${SITE_URL}/`,
      },
    },
  ];

  if (
    article.type === "transactional" &&
    article.products &&
    article.products.length > 1 &&
    (article.transactionalSubtype === "top-ranking" ||
      article.transactionalSubtype === "product-type" ||
      article.transactionalSubtype === "brand" ||
      article.transactionalSubtype === "vs-comparison")
  ) {
    schemaGraph.push({
      "@type": "ItemList",
      name: article.title,
      itemListOrder: "https://schema.org/ItemListOrderDescending",
      numberOfItems: article.products.length,
      itemListElement: article.products.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: p.name,
      })),
    });
  }

  return (
    <>
      <ReadingProgress />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({ "@context": "https://schema.org", "@graph": schemaGraph }),
        }}
      />

      <article className="pb-16">
        {/* Dual-Variant Editorial Hero Header (With Photo vs Clean Typographic Without Photo) */}
        <header className="border-b border-[#162a2c]/10 bg-[#a8c8c0]/55 pt-8 pb-10 sm:pt-12 sm:pb-14">
          <div className="wrap">
            <nav aria-label="Migas de pan" className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#3a5255]">
              <Link href="/" className="hover:text-[#162a2c]">
                Inicio
              </Link>
              <span>/</span>
              {cluster && (
                <>
                  <Link href={`/categoria/${cluster.id}/`} className="hover:text-[#162a2c]">
                    {cluster.shortName}
                  </Link>
                  <span>/</span>
                </>
              )}
              <span className="text-[#162a2c] line-clamp-1">{article.title}</span>
            </nav>

            <div className={`mt-6 grid gap-8 ${showImage ? "lg:grid-cols-12 lg:items-center" : "max-w-4xl"}`}>
              <div className={showImage ? "lg:col-span-7" : ""}>
                <div className="flex flex-wrap items-center gap-2">
                  {cluster && (
                    <Link
                      href={`/categoria/${cluster.id}/`}
                      className="rounded-full bg-[#162a2c] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#a8c8c0]"
                    >
                      {cluster.icon} {cluster.shortName}
                    </Link>
                  )}
                  {article.type === "transactional" && article.transactionalSubtype ? (
                    <span className="rounded-full bg-white px-3 py-1 text-[11px] font-extrabold text-[#162a2c]">
                      {SUBTYPE_LABELS[article.transactionalSubtype]}
                    </span>
                  ) : (
                    <span className="rounded-full bg-white px-3 py-1 text-[11px] font-extrabold text-[#162a2c]">
                      Guía Técnica
                    </span>
                  )}
                  <span className="font-mono text-[11px] font-bold text-[#3a5255]">
                    {article.readTime} · {article.releaseAt}
                  </span>
                  {!isPublished && (
                    <span className="rounded-full bg-amber-900 px-2.5 py-0.5 font-mono text-[10px] font-bold text-amber-100">
                      Programado ({article.releaseAt})
                    </span>
                  )}
                </div>

                <h1 className="mt-4 font-display text-3xl font-black leading-[1.08] tracking-tight text-[#162a2c] sm:text-5xl">
                  {article.title}
                </h1>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#243d40]">
                  {article.metaDescription}
                </p>

                {article.seatSpecBadge && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {article.seatSpecBadge.bowlShape && (
                      <span className="rounded-full bg-white/85 px-3 py-1 font-mono text-[11px] font-bold text-[#162a2c]">
                        Forma: {article.seatSpecBadge.bowlShape}
                      </span>
                    )}
                    {article.seatSpecBadge.dimensionsCm && (
                      <span className="rounded-full bg-white/85 px-3 py-1 font-mono text-[11px] font-bold text-[#162a2c]">
                        Medidas: {article.seatSpecBadge.dimensionsCm}
                      </span>
                    )}
                    {article.seatSpecBadge.hingeSpacingMm && (
                      <span className="rounded-full bg-white/85 px-3 py-1 font-mono text-[11px] font-bold text-[#162a2c]">
                        Tornillos: {article.seatSpecBadge.hingeSpacingMm}
                      </span>
                    )}
                    {article.seatSpecBadge.oemReference && (
                      <span className="rounded-full bg-[#162a2c] px-3 py-1 font-mono text-[11px] font-bold text-[#a8c8c0]">
                        Ref: {article.seatSpecBadge.oemReference}
                      </span>
                    )}
                  </div>
                )}

                <p className="mt-5 text-[11px] text-[#3a5255]">
                  Transparencia: en calidad de Afiliado de Amazon, {SITE_NAME} puede obtener ingresos por las compras adscritas que cumplen los requisitos aplicables sin coste extra para ti.{" "}
                  <Link href="/aviso-afiliados-amazon/" className="font-bold underline hover:text-[#162a2c]">
                    Ver aviso completo
                  </Link>
                  .
                </p>
              </div>

              {showImage && article.image && (
                <div className="lg:col-span-5">
                  <div className="overflow-hidden rounded-[2rem] border-4 border-white bg-white shadow-xl">
                    <img
                      src={article.image}
                      alt={article.imageAlt || article.title}
                      width={article.imageWidth || 840}
                      height={article.imageHeight || 560}
                      className="aspect-[3/2] w-full object-cover"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Main Body + Sticky Sidebar TOC */}
        <div className="wrap mt-10 grid gap-10 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-8">
            {/* Direct Answer / Quick Verdict Box (Optimized for Snippets & Retention) */}
            <section className="rounded-3xl border border-[#a8c8c0] bg-[#ebf1ef] p-6 sm:p-7">
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-[#162a2c] px-3 py-0.5 font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#a8c8c0]">
                  {article.type === "transactional" ? "Veredicto Rápido" : "Respuesta Directa"}
                </span>
                <span className="font-mono text-[11px] font-bold text-[#2a7b76]">
                  Verificado por {SITE_NAME}
                </span>
              </div>
              <p className="mt-3 text-sm sm:text-base font-medium leading-relaxed text-[#162a2c]">
                {article.directAnswer}
              </p>
              {article.seatSpecBadge?.keyAlert && (
                <p className="mt-3 rounded-2xl border border-[#c67d4e]/35 bg-white/85 px-4 py-2.5 text-xs font-semibold text-[#162a2c]">
                  ⚠️ <strong>Nota clave de compatibilidad:</strong> {article.seatSpecBadge.keyAlert}
                </p>
              )}
            </section>

            {/* Above-the-fold Comparison Table */}
            {article.comparisonTable && article.comparisonTable.rows.length > 0 && (
              <section id="tabla-comparativa" className="scroll-mt-24 space-y-3">
                <h2 className="font-display text-2xl font-black tracking-tight text-[#162a2c] sm:text-3xl">
                  {article.comparisonTable.caption || "Tabla Comparativa Rápida"}
                </h2>
                <div className="qtlp-table-wrap">
                  <table className="qtlp-table">
                    <thead>
                      <tr>
                        {article.comparisonTable.headers.map((h) => (
                          <th key={h}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {article.comparisonTable.rows.map((row, rIdx) => (
                        <tr key={rIdx}>
                          {row.map((cell, cIdx) => (
                            <td key={cIdx} className={cIdx === 0 ? "font-bold" : ""}>
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {/* Amazon Product Cards */}
            {article.products && article.products.length > 0 && (
              <section id="modelos-analizados" className="scroll-mt-24 space-y-5">
                <div className="flex flex-wrap items-end justify-between gap-2">
                  <h2 className="font-display text-2xl font-black tracking-tight text-[#162a2c] sm:text-3xl">
                    {article.type === "transactional"
                      ? article.transactionalSubtype === "single-product"
                        ? "Análisis Detallado y Alternativas Reales en Amazon"
                        : article.transactionalSubtype === "vs-comparison"
                        ? "Modelos Enfrentados en Amazon"
                        : "Mejores Modelos Seleccionados en Amazon"
                      : "Repuestos y Modelos Recomendados en Amazon"}
                  </h2>
                  <Link
                    href="/buscador/"
                    className="font-mono text-xs font-bold text-[#2a7b76] underline hover:text-[#162a2c]"
                  >
                    Comprobar medidas en el buscador →
                  </Link>
                </div>
                <div className="space-y-5">
                  {article.products.map((prod, idx) => (
                    <AmazonProductCard key={prod.name} product={prod} index={idx} />
                  ))}
                </div>
              </section>
            )}

            {/* Structured Editorial Sections */}
            {article.sections.map((sec, idx) => {
              const secId = sec.id || slugifyId(sec.heading, idx);
              return (
                <section key={secId} id={secId} className="scroll-mt-24 space-y-4">
                  <h2 className="font-display text-2xl font-black tracking-tight text-[#162a2c] sm:text-3xl">
                    {sec.heading}
                  </h2>

                  {sec.paragraphs?.map((para, pIdx) => (
                    <p key={pIdx} className="text-[15px] leading-relaxed text-[#243d40]">
                      {para}
                    </p>
                  ))}

                  {sec.bullets && sec.bullets.length > 0 && (
                    <ul className="space-y-2.5 rounded-2xl border border-[#d7e2df] bg-white p-5">
                      {sec.bullets.map((b, bIdx) => (
                        <li key={bIdx} className="flex gap-2.5 text-sm leading-relaxed text-[#162a2c]">
                          <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#c67d4e]" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {sec.callout && (
                    <div className="rounded-2xl border-l-4 border-[#c67d4e] bg-[#ebf1ef] p-4 sm:p-5">
                      <p className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-[#c67d4e]">
                        {sec.callout.label}
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#162a2c]">
                        {sec.callout.text}
                      </p>
                    </div>
                  )}

                  {sec.table && sec.table.rows.length > 0 && (
                    <div className="qtlp-table-wrap">
                      <table className="qtlp-table">
                        <thead>
                          <tr>
                            {sec.table.headers.map((h) => (
                              <th key={h}>{h}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {sec.table.rows.map((row, rIdx) => (
                            <tr key={rIdx}>
                              {row.map((cell, cIdx) => (
                                <td key={cIdx} className={cIdx === 0 ? "font-bold" : ""}>
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </section>
              );
            })}

            {/* Buyer's Guide Block */}
            {article.buyersGuide && (
              <section
                id="guia-de-compra"
                className="scroll-mt-24 rounded-3xl border border-[#d7e2df] bg-white p-6 sm:p-8 space-y-4"
              >
                <span className="font-script-note text-2xl font-bold text-[#c67d4e]">
                  criterios clave antes de pedir
                </span>
                <h2 className="font-display text-2xl font-black tracking-tight text-[#162a2c] sm:text-3xl">
                  {article.buyersGuide.heading}
                </h2>
                {article.buyersGuide.paragraphs.map((p, idx) => (
                  <p key={idx} className="text-[15px] leading-relaxed text-[#243d40]">
                    {p}
                  </p>
                ))}
              </section>
            )}

            {/* FAQs Accordion */}
            {article.faqs && article.faqs.length > 0 && (
              <section id="preguntas-frecuentes" className="scroll-mt-24 space-y-4">
                <h2 className="font-display text-2xl font-black tracking-tight text-[#162a2c] sm:text-3xl">
                  Preguntas Frecuentes
                </h2>
                <div className="space-y-3">
                  {article.faqs.map((f, idx) => (
                    <details
                      key={idx}
                      open={idx === 0}
                      className="group rounded-2xl border border-[#d7e2df] bg-white p-5"
                    >
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-black text-[#162a2c]">
                        <span>{f.question}</span>
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#ebf1ef] text-xs font-black text-[#162a2c] transition-transform group-open:rotate-45">
                          +
                        </span>
                      </summary>
                      <p className="mt-3 text-sm leading-relaxed text-[#3a5255]">{f.answer}</p>
                    </details>
                  ))}
                </div>
              </section>
            )}

            {/* E-E-A-T Editorial Author Box */}
            <section className="rounded-3xl bg-[#162a2c] p-6 sm:p-7 text-[#ebf1ef]">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#a8c8c0]">
                    Equipo Editorial y Verificación Técnica
                  </span>
                  <h3 className="mt-1 font-display text-xl font-black text-white">
                    Revisado por {LEGAL_OWNER.name}
                  </h3>
                  <p className="mt-2 max-w-xl text-xs leading-relaxed text-[#d7e2df]">
                    Contrastamos cotas de porcelana sanitaria, interejes de bisagras (mm), sistemas de fijación superior/inferior y opiniones verificadas en Amazon España y USA/Latinoamérica para evitar errores de compra.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 shrink-0">
                  <Link
                    href="/carlos-eden-lingan-borja/"
                    className="rounded-full bg-[#a8c8c0] px-4 py-2 text-xs font-black text-[#162a2c] hover:bg-white transition-colors"
                  >
                    Sobre el Propietario
                  </Link>
                  <Link
                    href="/sobre-nosotros/"
                    className="rounded-full border border-white/25 px-4 py-2 text-xs font-bold text-white hover:bg-white/10 transition-colors"
                  >
                    Metodología
                  </Link>
                </div>
              </div>
            </section>
          </div>

          {/* Sticky Right Sidebar: TOC + Finder Shortcut + Related Active Articles */}
          <aside className="space-y-6 lg:col-span-4">
            <div className="sticky top-22 space-y-6">
              {tocItems.length > 0 && (
                <nav
                  aria-label="Tabla de contenidos"
                  className="rounded-3xl border border-[#d7e2df] bg-white p-5"
                >
                  <p className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-[#2a7b76]">
                    En esta guía
                  </p>
                  <ul className="mt-3 space-y-2 text-xs font-semibold text-[#3a5255]">
                    {tocItems.map((t) => (
                      <li key={t.id}>
                        <a
                          href={`#${t.id}`}
                          className="block rounded-lg px-2 py-1 hover:bg-[#ebf1ef] hover:text-[#162a2c] transition-colors"
                        >
                          {t.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              )}

              <div className="rounded-3xl bg-[#a8c8c0] p-5 text-[#162a2c]">
                <p className="font-script-note text-xl font-bold">¿dudas con tus medidas?</p>
                <p className="mt-1 font-display text-lg font-black leading-snug">
                  Comprueba Largo, Ancho e Intereje en el Buscador
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#243d40]">
                  Filtra por forma (O, D, Square, Compacta, Round o Elongated) y descubre en segundos la tapa exacta.
                </p>
                <Link
                  href="/buscador/"
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#162a2c] px-4 py-2.5 text-xs font-extrabold text-[#f7f9f8] hover:bg-[#234144]"
                >
                  Abrir Buscador Interactivo →
                </Link>
              </div>

              {related.length > 0 && (
                <div className="rounded-3xl border border-[#d7e2df] bg-white p-5">
                  <p className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-[#2a7b76]">
                    Guías Relacionadas Activas
                  </p>
                  <ul className="mt-3 space-y-3">
                    {related.map((r) => (
                      <li key={r.slug} className="border-b border-[#e6eeec] pb-3 last:border-0 last:pb-0">
                        <Link
                          href={`/${r.slug}/`}
                          className="group block text-xs font-bold leading-snug text-[#162a2c] hover:text-[#c67d4e]"
                        >
                          {r.title}
                        </Link>
                        <span className="mt-1 block font-mono text-[10px] text-[#5c7477]">
                          {r.type === "transactional" && r.transactionalSubtype
                            ? SUBTYPE_LABELS[r.transactionalSubtype]
                            : "Guía Técnica"}{" "}
                          · {r.readTime}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </aside>
        </div>
      </article>
    </>
  );
}
