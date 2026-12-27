import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `CARLOS EDEN LINGAN BORJA (Charlie Lingan) — Propietario de ${SITE_DOMAIN}`,
  description:
    "Conoce a CARLOS EDEN LINGAN BORJA (Charlie Lingan), propietario legal, fundador y responsable editorial de QueTapaLePongo.com, nuestra misión técnica y contacto directo.",
  alternates: { canonical: `${SITE_URL}/carlos-eden-lingan-borja/` },
};

export default function CarlosEdenLinganBorjaPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: `${SITE_URL}/carlos-eden-lingan-borja/`,
    inLanguage: "es",
    mainEntity: {
      "@type": "Person",
      name: LEGAL_OWNER.name,
      alternateName: "Charlie Lingan",
      jobTitle: "Fundador, Propietario Legal y Responsable Editorial",
      email: LEGAL_OWNER.email,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Lima",
        addressCountry: "PE",
      },
      sameAs: ["https://charlielingan.com"],
      worksFor: {
        "@type": "Organization",
        name: SITE_NAME,
        url: `${SITE_URL}/`,
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <section className="py-12 sm:py-16">
        <div className="wrap max-w-4xl space-y-8">
          <div className="rounded-[2.25rem] bg-[#a8c8c0] p-7 sm:p-11">
            <span className="inline-flex rounded-full bg-[#162a2c] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#a8c8c0]">
              Transparencia Editorial · Propietario Legal
            </span>
            <h1 className="mt-4 font-display text-3xl font-black tracking-tight text-[#162a2c] sm:text-5xl">
              {LEGAL_OWNER.name}
            </h1>
            <p className="mt-3 text-base font-medium leading-relaxed text-[#243d40]">
              Fundador, propietario legal y responsable editorial de <strong>{SITE_DOMAIN}</strong>, domiciliado en {LEGAL_OWNER.address}. Esta página acredita con total claridad la titularidad del sitio cumpliendo los requisitos de revisión de Google AdSense, el Acuerdo Operativo de Amazon Afiliados y las directrices E-E-A-T de Google.
            </p>
          </div>

          <div className="rounded-[2rem] border border-[#d7e2df] bg-white p-7 sm:p-9 space-y-5">
            <h2 className="font-display text-2xl font-black tracking-tight text-[#162a2c] sm:text-3xl">
              Por qué Charlie Lingan creó {SITE_DOMAIN}
            </h2>
            <p className="text-[15px] leading-relaxed text-[#243d40]">
              Soy <strong>{LEGAL_OWNER.name}</strong> (conocido profesionalmente como <strong>Charlie Lingan</strong>) y creé <strong>{SITE_DOMAIN}</strong> tras comprobar un problema cotidiano que genera miles de devoluciones innecesarias cada semana: comprar una tapa de inodoro por internet y descubrir al intentar instalarla que no coincide con la forma de la taza, que el intereje de los tornillos varía en 15 milímetros o que el sanitario tiene agujeros ciegos sin acceso por debajo.
            </p>
            <p className="text-[15px] leading-relaxed text-[#243d40]">
              Nuestro propósito real en <strong>{SITE_DOMAIN}</strong> es ayudarte a resolver estas dudas en minutos con guías técnicas claras, un buscador interactivo por dimensiones, forma, distancia entre tornillos y fabricante (Roca, Gala, Kohler, TOTO, American Standard, Duravit, Grohe y marcas universales) y comparativas honestas de tapas de cierre amortiguado, bidés electrónicos y herrajes disponibles en Amazon España y Amazon USA/Latinoamérica.
            </p>
            <p className="text-[15px] leading-relaxed text-[#243d40]">
              Si deseas conocer más sobre mi trayectoria, proyectos editoriales y trabajo digital, puedes visitar mi sitio web oficial{" "}
              <a
                href="https://charlielingan.com"
                className="font-extrabold text-[#c67d4e] underline decoration-[#c67d4e]/60 underline-offset-4 hover:text-[#162a2c]"
              >
                charlielingan.com
              </a>
              .
            </p>
          </div>

          <div className="rounded-[2rem] border border-[#d7e2df] bg-white p-7 sm:p-9 space-y-5">
            <h2 className="font-display text-2xl font-black tracking-tight text-[#162a2c]">
              Trayectoria y Respaldo Empresarial
            </h2>
            <p className="text-[15px] leading-relaxed text-[#243d40]">
              Respaldo el trabajo editorial de este portal con experiencia directa en emprendimiento, comercio electrónico, calidad operativa y gestión de proyectos empresariales propios:
            </p>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-3xl border border-[#d7e2df] bg-[#f7f9f8] p-5">
                <p className="font-display text-lg font-black text-[#162a2c]">You Minox</p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#3a5255]">
                  Proyecto especializado en comercio electrónico, posicionamiento de marca y operación directa al consumidor.
                </p>
              </div>
              <div className="rounded-3xl border border-[#d7e2df] bg-[#f7f9f8] p-5">
                <p className="font-display text-lg font-black text-[#162a2c]">Venzzio</p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#3a5255]">
                  Iniciativa comercial orientada a experiencia de compra digital, curaduría de catálogo y crecimiento orgánico.
                </p>
              </div>
              <div className="rounded-3xl border border-[#d7e2df] bg-[#f7f9f8] p-5">
                <p className="font-display text-lg font-black text-[#162a2c]">Proflimsa</p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#3a5255]">
                  Respaldo empresarial enfocado en estándares operativos, abastecimiento técnico y calidad de servicio en Perú.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] bg-[#162a2c] p-7 sm:p-9 text-[#ebf1ef] space-y-4">
            <h2 className="font-display text-2xl font-black text-white">
              Contacto Directo con {LEGAL_OWNER.name}
            </h2>
            <p className="text-sm leading-relaxed text-[#d7e2df]">
              Si tienes dudas sobre qué tapa o bisagra encaja en tu sanitario, quieres sugerir un modelo nuevo para nuestro buscador o deseas comunicarte conmigo por cualquier motivo editorial o legal relacionado con <strong>{SITE_DOMAIN}</strong>, escríbeme directamente a:
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={`mailto:${LEGAL_OWNER.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#a8c8c0] px-6 py-3 text-sm font-black text-[#162a2c] hover:bg-white transition-colors"
              >
                ✉ {LEGAL_OWNER.email}
              </a>
              <Link
                href="/sobre-nosotros/"
                className="rounded-full border border-white/25 px-5 py-3 text-xs font-bold text-white hover:bg-white/10 transition-colors"
              >
                Ver Metodología Editorial
              </Link>
              <Link
                href="/aviso-afiliados-amazon/"
                className="rounded-full border border-white/25 px-5 py-3 text-xs font-bold text-white hover:bg-white/10 transition-colors"
              >
                Aviso de Afiliados Amazon
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
