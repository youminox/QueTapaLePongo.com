import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Sobre Nosotros y Metodología Editorial | ${SITE_DOMAIN}`,
  description:
    "Conoce cómo investigamos medidas de inodoros, referencias OEM, materiales Duroplast/Supralit, herrajes de agujero ciego y comparativas independientes de Amazon en QueTapaLePongo.com.",
  alternates: { canonical: `${SITE_URL}/sobre-nosotros/` },
};

export default function SobreNosotrosPage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="wrap max-w-4xl space-y-8">
        <div className="rounded-[2.25rem] bg-[#a8c8c0] p-7 sm:p-10">
          <span className="inline-flex rounded-full bg-[#162a2c] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#a8c8c0]">
            Metodología Editorial Verificada
          </span>
          <h1 className="mt-3 font-display text-3xl font-black tracking-tight text-[#162a2c] sm:text-5xl">
            Cómo Investigamos y Evaluamos Tapas de Inodoro en {SITE_DOMAIN}
          </h1>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#243d40]">
            {SITE_NAME} es una guía especializada e independiente propiedad de{" "}
            <Link href="/carlos-eden-lingan-borja/" className="font-extrabold underline">
              {LEGAL_OWNER.name}
            </Link>{" "}
            ({LEGAL_OWNER.address}), creada para acabar con los errores de talla, forma y herraje al sustituir el asiento del inodoro o actualizar el baño con un bidé moderno.
          </p>
        </div>

        <div className="rounded-3xl border border-[#d7e2df] bg-white p-7 sm:p-9 space-y-5">
          <h2 className="font-display text-2xl font-black text-[#162a2c]">
            Los 5 Criterios de Nuestra Matriz Técnica de Evaluación
          </h2>
          <ol className="space-y-4 text-sm leading-relaxed text-[#243d40] list-decimal pl-5">
            <li>
              <strong>Verificación Dimensional Real (Cotas A, B y C):</strong> Contrastamos planos técnicos oficiales de Roca, Gala, Jacob Delafon, Duravit, Ideal Standard, Grohe, Villeroy &amp; Boch, Kohler, TOTO y American Standard (largo desde ejes al borde frontal, ancho máximo exterior e intereje en milímetros).
            </li>
            <li>
              <strong>Calidad de Herrajes y Anclajes:</strong> Evaluamos si la bisagra es de acero inoxidable AISI 304, aleación de zinc o nylon, si admite ajuste excéntrico 360° y si incluye tacos expansivos reales para inodoros con agujeros ciegos (carenados o suspendidos).
            </li>
            <li>
              <strong>Resistencia del Material y Comportamiento Químico:</strong> Distinguimos entre Duroplast / Supralit termoendurecible (alta dureza superficial y resistencia al amarilleamiento), polipropileno termoplástico (flexibilidad ante impactos) y MDF lacado / Resiwood (moldes antiguos y colores de baño clásicos).
            </li>
            <li>
              <strong>Ciclos de Caída Amortiguada y Desenganche Rápido:</strong> Valoramos la suavidad de los amortiguadores hidráulicos rotativos (*Soft-Close*), la disponibilidad de recambios y la facilidad real del botón *Quick-Release* para desinfectar bajo la bisagra.
            </li>
            <li>
              <strong>Compatibilidad Regional España y Latinoamérica:</strong> Unificamos el estándar europeo (150–160 mm, tomas de agua 3/8", 220–240V) y el estándar americano Round 16.5" / Elongated 18.5" (140 mm, tomas 7/8", 120V) con enlaces geolocalizados hacia Amazon España y Amazon USA/Latam.
            </li>
          </ol>
        </div>

        <div className="rounded-3xl border border-[#d7e2df] bg-[#ebf1ef] p-7 space-y-3">
          <h2 className="font-display text-xl font-black text-[#162a2c]">
            Independencia y Contacto Editorial
          </h2>
          <p className="text-sm leading-relaxed text-[#243d40]">
            Ningún fabricante paga por aparecer en nuestros rankings ni por alterar un veredicto. Financiamos la operación y actualización de nuestra base de datos mediante Google AdSense y el Programa de Afiliados de Amazon. Para consultas o correcciones técnicas, escribe a{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold underline text-[#162a2c]">
              {LEGAL_OWNER.email}
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
