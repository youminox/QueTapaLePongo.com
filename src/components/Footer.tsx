import Link from "next/link";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-[#162a2c]/15 bg-[#162a2c] text-[#ebf1ef]">
      <div className="wrap py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#a8c8c0] text-sm font-black text-[#162a2c]">
                🚽
              </span>
              <span className="font-display text-2xl font-black tracking-tight text-white lowercase">
                quetapalepongo<span className="text-[#a8c8c0]">.com</span>
              </span>
            </Link>
            <p className="mt-4 text-xs leading-relaxed text-[#d7e2df]/85">
              Guía independiente en español especializada en identificar tapas y asientos de inodoro compatibles por medidas, forma, distancia entre tornillos y fabricante (Roca, Gala, Kohler, TOTO, American Standard, Duravit y universales) en Amazon España y USA/Latinoamérica.
            </p>
            <p className="mt-3 font-mono text-[11px] text-[#a8c8c0]">
              Amazon ES (charlielingan-21) · Amazon US/Latam (charlielingan-20)
            </p>
          </div>

          <div>
            <p className="font-display text-xs font-extrabold uppercase tracking-wider text-[#a8c8c0]">
              Categorías Principales
            </p>
            <ul className="mt-3 space-y-2 text-xs text-[#ebf1ef]/85">
              {CLUSTERS.slice(0, 4).map((c) => (
                <li key={c.id}>
                  <Link href={`/categoria/${c.id}/`} className="hover:text-[#a8c8c0] transition-colors">
                    {c.icon} {c.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-display text-xs font-extrabold uppercase tracking-wider text-[#a8c8c0]">
              Herramientas y Silos
            </p>
            <ul className="mt-3 space-y-2 text-xs text-[#ebf1ef]/85">
              <li>
                <Link href="/buscador/" className="font-bold text-white hover:text-[#a8c8c0]">
                  📏 Buscador Interactivo de Medidas
                </Link>
              </li>
              {CLUSTERS.slice(4).map((c) => (
                <li key={c.id}>
                  <Link href={`/categoria/${c.id}/`} className="hover:text-[#a8c8c0] transition-colors">
                    {c.icon} {c.shortName}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/guias/" className="hover:text-[#a8c8c0] transition-colors">
                  📚 Índice de Guías Publicadas
                </Link>
              </li>
              <li>
                <Link href="/mapa-del-sitio/" className="hover:text-[#a8c8c0] transition-colors">
                  🗺️ Mapa del Sitio
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-display text-xs font-extrabold uppercase tracking-wider text-[#a8c8c0]">
              Transparencia y Legal
            </p>
            <ul className="mt-3 space-y-2 text-xs text-[#ebf1ef]/85">
              <li>
                <Link href="/sobre-nosotros/" className="hover:text-[#a8c8c0] transition-colors">
                  Sobre Nosotros y Metodología
                </Link>
              </li>
              <li>
                <Link href="/carlos-eden-lingan-borja/" className="hover:text-[#a8c8c0] transition-colors">
                  Propietario Editorial
                </Link>
              </li>
              <li>
                <Link href="/aviso-afiliados-amazon/" className="hover:text-[#a8c8c0] transition-colors">
                  Aviso de Afiliados de Amazon
                </Link>
              </li>
              <li>
                <Link href="/politica-de-privacidad/" className="hover:text-[#a8c8c0] transition-colors">
                  Política de Privacidad
                </Link>
              </li>
              <li>
                <Link href="/terminos-y-condiciones/" className="hover:text-[#a8c8c0] transition-colors">
                  Términos y Condiciones
                </Link>
              </li>
              <li>
                <Link href="/aviso-legal/" className="hover:text-[#a8c8c0] transition-colors">
                  Aviso Legal y Contacto
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-[#d7e2df]/85">
          <p>
            Esta web es Propiedad de{" "}
            <Link
              href="/carlos-eden-lingan-borja/"
              className="font-bold text-[#a8c8c0] underline decoration-[#a8c8c0]/50 underline-offset-4 hover:text-white"
            >
              {LEGAL_OWNER.name}
            </Link>
            .
          </p>
          <p>
            © {new Date().getFullYear()} {SITE_DOMAIN} · {LEGAL_OWNER.address} ·{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="underline hover:text-white">
              {LEGAL_OWNER.email}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
