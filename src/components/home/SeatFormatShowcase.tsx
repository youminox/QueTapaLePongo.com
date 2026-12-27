import Link from "next/link";

const LINEUP = [
  {
    id: "marcas",
    scriptLabel: "Encaje exacto OEM",
    badge: "Roca A801 · Gala · Duravit · Kohler",
    title: "Repuestos por Marca y Modelo",
    desc: "Moldes exactos para Roca Victoria, Dama Senso, The Gap, Meridian, Gala Marina/Emma, Jacob Delafon Odeon Up, Duravit Starck 3 y Kohler.",
    href: "/categoria/tapas-roca/",
    bg: "bg-[#d9e7e3]",
    scale: "lg:scale-95",
    code: "OEM FIT",
  },
  {
    id: "universales",
    scriptLabel: "El estándar más vendido",
    badge: "Forma O · Forma D · Cuadrada · Compacta",
    title: "Universales Duroplast & Soft-Close",
    desc: "Comparativas reales de Wenko Easy-Close, Tatay Optima, Croydex Flexi-Fix y Schütte con bisagra excéntrica inox 304 y fijación superior.",
    href: "/categoria/tapas-universales-materiales/",
    bg: "bg-[#a8c8c0]",
    scale: "lg:scale-105 lg:-translate-y-3",
    code: "DUROPLAST",
  },
  {
    id: "bides",
    scriptLabel: "Tendencia reformas 2026",
    badge: "Washlet · Secado · Ultra-Slim 5 mm",
    title: "Tapas Bidé & Smart Toilets",
    desc: "TOTO Washlet C5/K300, Bio Bidet BB-2000, Brondell Swash 1400, LUXE Bidet NEO 120/320 y bidés mecánicos sin electricidad.",
    href: "/categoria/tapas-bide-inteligentes/",
    bg: "bg-[#e7d4c4]",
    scale: "lg:scale-95",
    code: "SMART WC",
  },
];

export default function SeatFormatShowcase() {
  return (
    <section
      id="formatos-tapas"
      className="relative overflow-hidden bg-[#f7f9f8] py-16 sm:py-24"
    >
      {/* Subtle corner floating badges inspired by Juno depth-of-field parallax */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-6 top-12 hidden h-16 w-16 items-center justify-center rounded-full bg-[#a8c8c0]/50 font-mono text-[11px] font-black text-[#162a2c]/45 blur-[1px] lg:flex"
      >
        155mm
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-8 top-20 hidden h-20 w-20 items-center justify-center rounded-full bg-[#e7d4c4]/60 font-mono text-[11px] font-black text-[#162a2c]/45 blur-[1px] lg:flex"
      >
        FORMA D
      </div>

      <div className="wrap relative z-10">
        <div className="text-center max-w-2xl mx-auto">
          <span className="font-script-note text-2xl font-bold text-[#c67d4e]">
            tres caminos hacia el recambio perfecto
          </span>
          <h2 className="mt-1 font-display text-3xl font-black uppercase tracking-tight text-[#162a2c] sm:text-5xl">
            ELIGE TU <span className="text-[#2a7b76]">TIPO DE TAPA</span>
          </h2>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3 lg:items-center">
          {LINEUP.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className={`qtlp-card group flex flex-col justify-between rounded-[2.25rem] ${item.bg} ${item.scale} p-7 sm:p-8 shadow-sm`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-script-note text-2xl font-bold text-[#162a2c]">
                    {item.scriptLabel}
                  </span>
                  <span className="rounded-full bg-[#162a2c] px-3 py-1 font-mono text-[10px] font-extrabold text-[#a8c8c0]">
                    {item.code}
                  </span>
                </div>
                <p className="mt-3 font-mono text-[11px] font-bold text-[#3a5255]">
                  {item.badge}
                </p>
                <h3 className="mt-2 font-display text-2xl font-black leading-tight text-[#162a2c] group-hover:text-[#c67d4e] transition-colors">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#243d40]">
                  {item.desc}
                </p>
              </div>
              <div className="mt-6 inline-flex items-center gap-2 font-display text-xs font-black uppercase tracking-wider text-[#162a2c]">
                <span>Explorar comparativas</span>
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
