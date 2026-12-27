"use client";

import type { ArticleProduct } from "@/lib/types";
import AmazonButton from "@/components/AmazonButton";

export default function AmazonProductCard({
  product,
  index,
}: {
  product: ArticleProduct;
  index?: number;
}) {
  return (
    <article className="qtlp-card rounded-3xl border border-[#d7e2df] bg-white p-5 sm:p-6 shadow-xs">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            {typeof index === "number" && (
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#162a2c] font-mono text-xs font-extrabold text-[#a8c8c0]">
                #{index + 1}
              </span>
            )}
            {product.badge && (
              <span className="inline-flex rounded-full bg-[#a8c8c0]/55 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wide text-[#162a2c]">
                {product.badge}
              </span>
            )}
            {product.priceRange && (
              <span className="inline-flex rounded-full border border-[#d7e2df] bg-[#f7f9f8] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#3a5255]">
                {product.priceRange}
              </span>
            )}
          </div>
          <h3 className="mt-2.5 font-display text-xl font-black tracking-tight text-[#162a2c]">
            {product.name}
          </h3>
          <p className="mt-1 text-xs font-semibold text-[#c67d4e]">
            Ideal para: <span className="text-[#162a2c]">{product.bestFor}</span>
          </p>
        </div>

        <AmazonButton
          queryES={product.queryES}
          queryUS={product.queryUS}
          asinES={product.asinES}
          asinUS={product.asinUS}
        />
      </div>

      {(product.material || product.shapeCompatibility || product.hingeSpec) && (
        <div className="mt-4 grid gap-2 rounded-2xl bg-[#f7f9f8] p-3.5 sm:grid-cols-3">
          {product.material && (
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-wider text-[#5c7477]">
                Material / Acabado
              </span>
              <span className="text-xs font-bold text-[#162a2c]">{product.material}</span>
            </div>
          )}
          {product.shapeCompatibility && (
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-wider text-[#5c7477]">
                Forma / Compatibilidad
              </span>
              <span className="text-xs font-bold text-[#162a2c]">{product.shapeCompatibility}</span>
            </div>
          )}
          {product.hingeSpec && (
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-wider text-[#5c7477]">
                Herraje / Fijación
              </span>
              <span className="text-xs font-bold text-[#162a2c]">{product.hingeSpec}</span>
            </div>
          )}
        </div>
      )}

      <p className="mt-4 text-sm leading-relaxed text-[#243d40]">{product.analysis}</p>

      {product.keySpecs && product.keySpecs.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {product.keySpecs.map((spec) => (
            <span
              key={spec}
              className="rounded-full border border-[#d7e2df] bg-[#f7f9f8] px-3 py-1 font-mono text-[11px] font-semibold text-[#3a5255]"
            >
              {spec}
            </span>
          ))}
        </div>
      )}

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-emerald-900/10 bg-emerald-50/70 p-3.5">
          <p className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-emerald-900">
            ✓ Puntos Fuertes
          </p>
          <ul className="mt-2 space-y-1.5 text-xs text-emerald-950">
            {product.pros.map((pro) => (
              <li key={pro} className="flex gap-2">
                <span className="font-bold text-emerald-700">+</span>
                <span>{pro}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-amber-900/10 bg-amber-50/70 p-3.5">
          <p className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-amber-900">
            ✕ A Tener en Cuenta
          </p>
          <ul className="mt-2 space-y-1.5 text-xs text-amber-950">
            {product.cons.map((con) => (
              <li key={con} className="flex gap-2">
                <span className="font-bold text-amber-700">−</span>
                <span>{con}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#e6eeec] pt-4">
        <span className="text-[11px] text-[#5c7477]">
          Enlace de afiliado Amazon con detección automática España / USA-Latam
        </span>
        <AmazonButton
          queryES={product.queryES}
          queryUS={product.queryUS}
          asinES={product.asinES}
          asinUS={product.asinUS}
          compact
        />
      </div>
    </article>
  );
}
