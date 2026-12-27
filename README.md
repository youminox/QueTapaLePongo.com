# QueTapaLePongo.com

Guía técnica en español especializada en identificar tapas y asientos de inodoro compatibles por medidas (ancho A, largo B, distancia entre tornillos C), forma de taza y fabricante (Roca, Gala, Jacob Delafon, Bellavista, Duravit, Ideal Standard, Grohe, Villeroy & Boch, Kohler, TOTO, American Standard y Bemis), con comparativas reales en Amazon España (`charlielingan-21`) y Amazon USA/Latinoamérica (`charlielingan-20`).

## Arquitectura y Contenido
- **Framework:** Next.js 16 (App Router) + React 19 + Tailwind CSS v4 + Lenis + Vercel ISR (`revalidate = 86400`).
- **Buscador Interactivo (`/buscador/` y Home):** Base de datos verificada de 86 modelos reales de inodoros con cálculo milimétrico por largo, ancho, distancia entre tornillos, forma, tipo de fijación y fabricante.
- **Artículos totales:** 220 (120 transaccionales + 100 informativos, 0% canibalización, 0 páginas huérfanas).
- **Imágenes WebP:** 20 fotografías editoriales realistas `< 100 KB` (`gpt-image-2.5-flare`, `quality: "low"`, `output_format: "webp"`) exclusivamente en los 20 artículos transaccionales destacados de la Ola Inicial.
- **Bóveda ISR (`revalidate = 86400`):** 44 artículos activos Día 1 (20%) + 176 artículos en bóveda (80%) liberados automáticamente día a día al ritmo de 20% mensual (44/mes durante 120 días en orden Round-Robin).
- **Asistente IA en Español:** Conectado al Supabase de `charlielingan` (`quetapalepongo-chat`, modelo predeterminado `gpt-4o-mini`) y gestionable desde `charlielingan.com/admin`.

## Comandos Útiles
- `node scripts/manage_vault.mjs status` — Ver estado de artículos activos vs bóveda ISR.
- `node scripts/manage_vault.mjs release --count 10` — Adelantar manualmente un lote de bóveda.
- `node scripts/validate-seo-plan.mjs` — Auditoría anti-canibalización del mapa SEO.
- `node scripts/validate-articles.mjs` — Validación SEO, extensión de palabras y enlaces de los 220 artículos.
- `node scripts/audit-site.mjs` — Auditoría técnica completa (imágenes, AdSense, Amazon, `/mapa-del-sitio/` y `/carlos-eden-lingan-borja/`).

Propiedad de **CARLOS EDEN LINGAN BORJA** (Lima, Perú — `info@charlielingan.com`).
