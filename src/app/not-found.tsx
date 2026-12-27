import Link from "next/link";

export default function NotFound() {
  return (
    <section className="py-20">
      <div className="wrap max-w-2xl text-center">
        <span className="inline-flex rounded-full bg-[#a8c8c0] px-4 py-1 font-mono text-xs font-extrabold uppercase text-[#162a2c]">
          Error 404
        </span>
        <h1 className="mt-4 font-display text-4xl font-black text-[#162a2c] sm:text-5xl">
          Esta guía o repuesto no está disponible aquí
        </h1>
        <p className="mt-4 text-sm sm:text-base text-[#3a5255]">
          Usa nuestro Buscador Interactivo por medidas, forma, distancia entre tornillos y marca para encontrar al instante la tapa exacta de tu inodoro.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            href="/buscador/"
            className="rounded-full bg-[#162a2c] px-6 py-3 text-sm font-extrabold text-[#f7f9f8] hover:bg-[#234144]"
          >
            Abrir Buscador de Tapas →
          </Link>
          <Link
            href="/"
            className="rounded-full border border-[#162a2c]/25 bg-white px-6 py-3 text-sm font-extrabold text-[#162a2c] hover:border-[#162a2c]"
          >
            Volver a la Portada
          </Link>
        </div>
      </div>
    </section>
  );
}
