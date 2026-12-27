import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Términos y Condiciones de Uso | ${SITE_DOMAIN}`,
  description:
    "Condiciones de uso, alcance informativo de las medidas y propiedad intelectual de QueTapaLePongo.com.",
  alternates: { canonical: `${SITE_URL}/terminos-y-condiciones/` },
};

export default function TerminosYCondicionesPage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="wrap max-w-4xl space-y-6">
        <div className="rounded-[2.25rem] bg-[#a8c8c0] p-7 sm:p-10">
          <h1 className="font-display text-3xl font-black text-[#162a2c] sm:text-4xl">
            Términos y Condiciones de Uso
          </h1>
          <p className="mt-2 text-sm text-[#243d40]">
            Titular: <strong>{LEGAL_OWNER.name}</strong> ({LEGAL_OWNER.address})
          </p>
        </div>

        <div className="rounded-3xl border border-[#d7e2df] bg-white p-7 sm:p-9 space-y-4 text-sm leading-relaxed text-[#243d40]">
          <h2 className="font-display text-xl font-black text-[#162a2c]">1. Aceptación y Titularidad</h2>
          <p>
            El acceso y uso de <strong>{SITE_DOMAIN}</strong> implica la aceptación de estos términos. El sitio es propiedad de{" "}
            <Link href="/carlos-eden-lingan-borja/" className="font-bold underline">
              {LEGAL_OWNER.name}
            </Link>
            , domiciliado en {LEGAL_OWNER.address}, con correo electrónico{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold underline">
              {LEGAL_OWNER.email}
            </a>
            .
          </p>

          <h2 className="font-display text-xl font-black text-[#162a2c]">2. Naturaleza Informativa de las Medidas</h2>
          <p>
            Todas las tablas dimensionales, equivalencias de modelos Roca, Gala, Kohler, TOTO, American Standard, Duravit y consejos de instalación o electricidad de tapas bidé se elaboran con rigor técnico con fines informativos. Debido a variaciones de fabricación de porcelana cerámica o cambios de diseño entre años (por ejemplo, fijaciones pre-2007 vs post-2007), el usuario debe medir físicamente su propia taza antes de realizar la compra final en Amazon.
          </p>

          <h2 className="font-display text-xl font-black text-[#162a2c]">3. Propiedad Intelectual y Marcas</h2>
          <p>
            Los textos, comparativas, diseño de interfaz, base de datos y fotografías editoriales de {SITE_DOMAIN} están protegidos por derechos de autor. Las marcas comerciales citadas (Roca, Gala, Kohler, TOTO, American Standard, Bemis, Wenko, Tatay, Duravit, Grohe, Ideal Standard, Villeroy &amp; Boch, etc.) pertenecen exclusivamente a sus respectivos titulares y se mencionan únicamente con fines descriptivos de compatibilidad.
          </p>
        </div>
      </div>
    </section>
  );
}
