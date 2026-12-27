import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Aviso Legal y Contacto | ${SITE_DOMAIN}`,
  description:
    "Datos identificativos del titular legal CARLOS EDEN LINGAN BORJA, domicilio y canal de contacto oficial de QueTapaLePongo.com.",
  alternates: { canonical: `${SITE_URL}/aviso-legal/` },
};

export default function AvisoLegalPage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="wrap max-w-4xl space-y-6">
        <div className="rounded-[2.25rem] bg-[#a8c8c0] p-7 sm:p-10">
          <h1 className="font-display text-3xl font-black text-[#162a2c] sm:text-4xl">
            Aviso Legal y Contacto
          </h1>
          <p className="mt-2 text-sm text-[#243d40]">
            Información identificativa y canal de comunicación oficial de {SITE_DOMAIN}.
          </p>
        </div>

        <div className="rounded-3xl border border-[#d7e2df] bg-white p-7 sm:p-9 space-y-4 text-sm leading-relaxed text-[#243d40]">
          <ul className="space-y-2">
            <li>
              <strong>Dominio:</strong> {SITE_DOMAIN} ({SITE_URL})
            </li>
            <li>
              <strong>Propietario Legal y Responsable Editorial:</strong>{" "}
              <Link href="/carlos-eden-lingan-borja/" className="font-bold underline">
                {LEGAL_OWNER.name}
              </Link>
            </li>
            <li>
              <strong>Domicilio:</strong> {LEGAL_OWNER.address}
            </li>
            <li>
              <strong>Correo Electrónico de Contacto:</strong>{" "}
              <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold underline">
                {LEGAL_OWNER.email}
              </a>
            </li>
          </ul>
          <p>
            {SITE_DOMAIN} actúa como portal editorial independiente de consulta técnica y comparativa de productos para el baño, sin vender mercancía directamente ni gestionar pedidos, garantías o devoluciones de terceros vendedores en Amazon.
          </p>
        </div>
      </div>
    </section>
  );
}
