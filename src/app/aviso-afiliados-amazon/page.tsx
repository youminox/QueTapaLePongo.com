import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Aviso de Afiliados de Amazon | ${SITE_DOMAIN}`,
  description:
    "Declaración oficial de participación en el Programa de Afiliados de Amazon EU y Amazon Services LLC Associates Program en QueTapaLePongo.com.",
  alternates: { canonical: `${SITE_URL}/aviso-afiliados-amazon/` },
};

export default function AvisoAfiliadosAmazonPage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="wrap max-w-4xl space-y-6">
        <div className="rounded-[2.25rem] bg-[#a8c8c0] p-7 sm:p-10">
          <h1 className="font-display text-3xl font-black text-[#162a2c] sm:text-4xl">
            Aviso de Afiliados de Amazon
          </h1>
          <p className="mt-2 text-sm text-[#243d40]">
            Titular del sitio: <strong>{LEGAL_OWNER.name}</strong> ({LEGAL_OWNER.address}) · {LEGAL_OWNER.email}
          </p>
        </div>

        <div className="rounded-3xl border border-[#d7e2df] bg-white p-7 sm:p-9 space-y-4 text-sm leading-relaxed text-[#243d40]">
          <p>
            <strong>En calidad de Afiliado de Amazon, {SITE_DOMAIN} obtiene ingresos por las compras adscritas que cumplen los requisitos aplicables.</strong>
          </p>
          <p>
            <strong>{SITE_DOMAIN}</strong>, propiedad de{" "}
            <Link href="/carlos-eden-lingan-borja/" className="font-bold underline">
              {LEGAL_OWNER.name}
            </Link>
            , participa en el Programa de Afiliados de Amazon EU (identificador <code>charlielingan-21</code> para Amazon España, <code>amazon.es</code>) y en el Programa de Afiliados de Amazon Services LLC (identificador <code>charlielingan-20</code> para Amazon USA y Latinoamérica, <code>amazon.com</code>), programas de publicidad diseñados para ofrecer a los sitios web un modo de obtener comisiones por publicidad al enlazar hacia productos disponibles en Amazon.
          </p>
          <p>
            Hacer clic en nuestros enlaces hacia Amazon (todos marcados con <code>rel=&quot;nofollow sponsored&quot;</code> conforme a las directrices de Google) y comprar cualquier tapa de inodoro, bidé electrónico, bisagra o accesorio <strong>no supone ningún coste adicional para el comprador</strong>; el precio final y las condiciones de envío y devolución son exactamente los mismos que ofrece Amazon en el momento de la compra.
          </p>
          <p>
            Los precios, disponibilidad y características técnicas de los productos en Amazon pueden cambiar sin previo aviso. Recomendamos verificar siempre el precio final, el tipo de envío y las medidas indicadas en la ficha oficial de Amazon antes de confirmar el pedido.
          </p>
          <p>
            Amazon y el logotipo de Amazon son marcas comerciales registradas de Amazon.com, Inc. o de sus filiales. Para cualquier consulta sobre esta divulgación, puedes escribir a{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold underline">
              {LEGAL_OWNER.email}
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
