import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Política de Privacidad | ${SITE_DOMAIN}`,
  description:
    "Política de privacidad, tratamiento de datos, cookies publicitarias de Google AdSense y uso del chat técnico en QueTapaLePongo.com.",
  alternates: { canonical: `${SITE_URL}/politica-de-privacidad/` },
};

export default function PoliticaDePrivacidadPage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="wrap max-w-4xl space-y-6">
        <div className="rounded-[2.25rem] bg-[#a8c8c0] p-7 sm:p-10">
          <h1 className="font-display text-3xl font-black text-[#162a2c] sm:text-4xl">
            Política de Privacidad
          </h1>
          <p className="mt-2 text-sm text-[#243d40]">
            Última actualización: 26 de diciembre de 2026 · Responsable: <strong>{LEGAL_OWNER.name}</strong>
          </p>
        </div>

        <div className="rounded-3xl border border-[#d7e2df] bg-white p-7 sm:p-9 space-y-4 text-sm leading-relaxed text-[#243d40]">
          <h2 className="font-display text-xl font-black text-[#162a2c]">1. Responsable del Tratamiento</h2>
          <p>
            El presente sitio web <strong>{SITE_DOMAIN}</strong> es propiedad de{" "}
            <Link href="/carlos-eden-lingan-borja/" className="font-bold underline">
              {LEGAL_OWNER.name}
            </Link>
            , con domicilio en <strong>{LEGAL_OWNER.address}</strong> y correo electrónico de contacto{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold underline">
              {LEGAL_OWNER.email}
            </a>
            .
          </p>

          <h2 className="font-display text-xl font-black text-[#162a2c]">2. Datos Recopilados y Finalidad</h2>
          <p>
            Navegar por {SITE_DOMAIN} y utilizar el Buscador Interactivo de Tapas no requiere registro ni entrega de datos personales identificativos. Únicamente almacenamos localmente en tu navegador (<code>localStorage</code>) tu preferencia de tienda Amazon (España o USA/Latam) y un identificador anónimo de sesión si decides abrir voluntariamente el chat de asistencia técnica para resolver dudas sobre medidas de sanitarios.
          </p>

          <h2 className="font-display text-xl font-black text-[#162a2c]">3. Publicidad (Google AdSense) y Enlaces de Afiliado</h2>
          <p>
            Este sitio web utiliza <strong>Google AdSense</strong> para mostrar anuncios relevantes. Terceros proveedores, incluido Google, utilizan cookies para mostrar anuncios en función de las visitas anteriores del usuario a este sitio web o a otros sitios web. Puedes inhabilitar la publicidad personalizada accediendo a la Configuración de Anuncios de Google.
          </p>
          <p>
            Al hacer clic en enlaces hacia Amazon (<code>amazon.es</code> o <code>amazon.com</code>), Amazon puede instalar sus propias cookies de atribución de afiliado conforme a su propia política de privacidad.
          </p>

          <h2 className="font-display text-xl font-black text-[#162a2c]">4. Derechos del Usuario</h2>
          <p>
            Puedes solicitar el acceso, rectificación o eliminación de cualquier consulta enviada por correo electrónico o a través del chat de soporte escribiendo a{" "}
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
