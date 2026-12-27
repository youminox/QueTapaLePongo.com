const TICKER_ITEMS = [
  "ROCA VICTORIA · DAMA SENSO · THE GAP · MERIDIAN",
  "GALA MARINA PRE/POST-2007 · EMMA · LOA · STREET",
  "DUROPLAST & SUPRALIT ANTIBACTERIANO",
  "CAÍDA AMORTIGUADA SOFT-CLOSE SILENCIOSA",
  "FIJACIÓN SUPERIOR PARA AGUJEROS CIEGOS",
  "TOTO WASHLET C5 / K300 · BIO BIDET BB-2000",
  "KOHLER CACHET & BREVIA · BEMIS STA-TITE",
  "FORMA O · FORMA D · CUADRADA · COMPACTA",
  "INTEREJE 135–160 mm EU · 140 mm (5.5\") USA",
  "DESENGANCHE RÁPIDO QUICK-RELEASE INOX 304",
];

export default function CurvedMarqueeDivider() {
  const repeated = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div className="relative overflow-hidden bg-[#f7f9f8]">
      {/* Top mineral celadon extension smoothly arched by the deep-slate ribbon */}
      <div className="h-8 bg-[#a8c8c0]" aria-hidden="true" />

      {/* Arched Deep-Slate Ribbon inspired by Juno's curved marquee divider */}
      <div className="relative -mt-6">
        <div
          className="relative -mx-8 -rotate-1 bg-[#162a2c] py-4 shadow-md sm:py-5"
          style={{ borderRadius: "100% 100% 0 0 / 28px 28px 0 0" }}
        >
          <div className="juno-marquee-track flex items-center gap-8 whitespace-nowrap font-display text-sm font-black uppercase tracking-wider text-[#f7f9f8] sm:text-base">
            {repeated.map((item, idx) => (
              <span key={idx} className="inline-flex items-center gap-8">
                <span>{item}</span>
                <span className="text-[#a8c8c0]">•</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Handwritten annotation + curved arrow pointing downward */}
      <div className="wrap pt-5 text-center">
        <p className="font-script-note text-2xl font-bold text-[#162a2c] sm:text-3xl">
          por qué medir el largo, el ancho y los tornillos ahorra devoluciones
        </p>
        <svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          fill="none"
          className="mx-auto mt-1 text-[#162a2c]"
          aria-hidden="true"
        >
          <path
            d="M16 4C16 12 16 20 16 27M16 27L9 20M16 27L23 20"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}
