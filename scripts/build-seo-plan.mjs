#!/usr/bin/env node
/**
 * Builds data/seo-plan.json (220 unique, 0%-cannibalization SEO articles for QueTapaLePongo.com)
 * - 120 Transactional (48 single-product, 34 product-type, 12 top-ranking, 12 brand, 14 vs-comparison)
 * - 100 Informational (Google Trends & evergreen guides, 0 images)
 * - 44 Day-1 Active ("indexed", 2026-12-26) including all 20 requiresImage=true transactional articles
 * - 176 ISR Vault ("vault") released evenly at 20%/month (44/month over 120 days) in Round-Robin order
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const OUT_PATH = path.join(ROOT, "data", "seo-plan.json");
const LAUNCH_DATE = "2026-12-26";

function addDaysIso(baseIso, offsetDays) {
  const d = new Date(`${baseIso}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + offsetDays);
  return d.toISOString().slice(0, 10);
}

// Helper constructors
const tx = (
  cluster,
  subtype,
  slug,
  primaryKeyword,
  title,
  metaDescription,
  amazonBrandsModels,
  secondaryKeywords,
  opts = {}
) => ({
  type: "transactional",
  transactionalSubtype: subtype,
  cluster,
  slug,
  primaryKeyword,
  secondaryKeywords,
  searchIntentSummary: opts.intent || `Comparativa comercial en español enfocada en ${primaryKeyword} con modelos reales en Amazon.`,
  title,
  metaDescription,
  amazonBrandsModels,
  targetWords: "1200-1800",
  minWords: 1100,
  requiresImage: Boolean(opts.img),
  uniqueVisualBrief: opts.img || null,
  day1: Boolean(opts.day1 || opts.img),
});

const info = (
  cluster,
  slug,
  primaryKeyword,
  title,
  metaDescription,
  amazonBrandsModels,
  secondaryKeywords,
  opts = {}
) => ({
  type: "informational",
  transactionalSubtype: null,
  cluster,
  slug,
  primaryKeyword,
  secondaryKeywords,
  searchIntentSummary: opts.intent || `Guía informativa técnica paso a paso sobre ${primaryKeyword} orientada a resolver dudas reales y evitar devoluciones.`,
  title,
  metaDescription,
  amazonBrandsModels,
  targetWords: "900-1300",
  minWords: 850,
  requiresImage: false,
  uniqueVisualBrief: null,
  day1: Boolean(opts.day1),
});

const ITEMS = [
  // =========================================================================
  // CLUSTER 1: tapas-roca (20 TX + 10 INFO = 30 | Day-1: 3 img + 1 TX + 2 INFO = 6)
  // =========================================================================
  tx(
    "tapas-roca",
    "top-ranking",
    "mejores-tapas-inodoro-roca-originales-compatibles",
    "mejores tapas de inodoro roca",
    "Mejores Tapas de Inodoro Roca Originales y Compatibles",
    "Compara los mejores repuestos Supralit y compatibles Duroplast para Roca Victoria, Dama Senso, The Gap, Meridian y Debba en Amazon.",
    ["Roca Supralit A801E50001 Victoria", "Roca A801D12001 The Gap", "Roca A801512004 Dama Senso", "Wenko Compatible Roca Duroplast"],
    ["tapa wc roca original", "recambio tapa roca amazon", "asiento inodoro roca caida amortiguada"],
    {
      img: "Sleek modern white porcelain bathroom toilet fitted with a glossy Duroplast soft-close toilet seat with brushed stainless steel hinges in a bright minimalist Mediterranean bathroom",
    }
  ),
  tx(
    "tapas-roca",
    "single-product",
    "tapa-inodoro-roca-victoria-analisis-medidas",
    "tapa inodoro roca victoria",
    "Tapa Inodoro Roca Victoria: Medidas, A801E50001 y Compatibles",
    "Análisis completo de la tapa Roca Victoria original Supralit y mejores compatibles en Duroplast con caída amortiguada para intereje 150 mm.",
    ["Roca Victoria A801E50001", "Roca Victoria A801B60004", "Tatay Optima Compatible Victoria", "Wenko Prima Duroplast"],
    ["medidas roca victoria", "asiento roca victoria cierre amortiguado", "roca victoria n tapa"],
    {
      img: "Clean classic white oval toilet seat slightly lifted showing smooth rounded Duroplast rim and stainless hinge pins in a sunlit contemporary Spanish apartment bathroom",
    }
  ),
  tx(
    "tapas-roca",
    "single-product",
    "tapa-inodoro-roca-the-gap-square-round-analisis",
    "tapa inodoro roca the gap",
    "Tapa Inodoro Roca The Gap (Square y Round): Medidas y Repuestos",
    "Comprueba si tu Roca The Gap es Square, Round o Compacto y compara las referencias originales Supralit A801472004 y A801D12001.",
    ["Roca The Gap Square A801472004", "Roca The Gap Round A801D12001", "Roca The Gap Compacto A801732004", "Compatible Duroplast The Gap"],
    ["roca the gap cuadrado tapa", "tapa roca the gap caida amortiguada", "medidas roca the gap"],
    {
      img: "Architectural square-front white ceramic wall-hung toilet with crisp wrap-over slim Duroplast toilet seat and soft natural daylight grazing pale stone tiles",
    }
  ),
  tx(
    "tapas-roca",
    "single-product",
    "tapa-inodoro-roca-dama-senso-medidas-repuestos",
    "tapa inodoro roca dama senso",
    "Tapa Inodoro Roca Dama Senso: Medidas Exactas y Mejores Repuestos",
    "Guía de compra de la tapa Roca Dama Senso (estándar y compacto): cómo evitar confundirla con Dama-N y mejores opciones en Amazon.",
    ["Roca Dama Senso A801512004", "Roca Dama Senso Compacto Compatible", "Tapa Resiwood Dama Senso", "Bisagras Inox Dama Senso"],
    ["asiento roca dama senso cierre amortiguado", "medidas dama senso", "dama senso compacto tapa"],
    { day1: true }
  ),
  tx(
    "tapas-roca",
    "single-product",
    "tapa-inodoro-roca-dama-n-supralit-analisis",
    "tapa inodoro roca dama n",
    "Tapa Inodoro Roca Dama y Dama-N (A801782004): Análisis y Ajuste",
    "Diferencias reales entre Roca Dama clásica (150 mm) y Dama-N moderna (160 mm) con análisis de la tapa Supralit Soft-Close.",
    ["Roca Dama-N A801782004", "Roca Dama-N A801780004", "Compatible Roca Dama Clásica Duroplast"],
    ["roca nueva dama tapa", "tapa roca dama clasica", "a801782004 supralit"]
  ),
  tx(
    "tapas-roca",
    "single-product",
    "tapa-inodoro-roca-dama-retro-repuestos-compatibles",
    "tapa inodoro roca dama retro",
    "Tapa Inodoro Roca Dama Retro: Mejores Repuestos Compatibles",
    "Encuentra la tapa ancha de 37.5 cm exacta para el sanitario clásico Roca Dama Retro en blanco o colores vintage en Amazon.",
    ["Roca Dama Retro A801327004", "Tapa Compatible Resiwood Dama Retro", "Bisagras Inox Dama Retro"],
    ["asiento roca dama retro", "medidas roca dama retro", "tapa wc dama retro pergamon"]
  ),
  tx(
    "tapas-roca",
    "single-product",
    "tapa-inodoro-roca-meridian-estandar-analisis",
    "tapa inodoro roca meridian",
    "Tapa Inodoro Roca Meridian (A8012A200B): Análisis y Compatibilidad",
    "Análisis de la tapa Roca Meridian-N estándar (fondo 64.5 cm, intereje 160 mm) con caída amortiguada Supralit y alternativas compatibles.",
    ["Roca Meridian A8012A200B", "Roca Meridian A8012A000B", "Compatible Duroplast Meridian"],
    ["asiento roca meridian caida amortiguada", "medidas roca meridian", "roca meridian n tapa"]
  ),
  tx(
    "tapas-roca",
    "single-product",
    "tapa-inodoro-roca-meridian-compacto-medidas",
    "tapa inodoro roca meridian compacto",
    "Tapa Inodoro Roca Meridian Compacto: Referencia A8012AC00B y Ajuste",
    "Todo sobre la tapa corta para Roca Meridian Compacto (40.5 cm desde ejes): por qué no vale la estándar y qué modelo comprar.",
    ["Roca Meridian Compacto A8012AC00B", "Roca Meridian Compacto A8012AB00B", "Compatible Meridian Compacto"],
    ["asiento meridian compacto", "medidas meridian compacto", "roca meridian corto tapa"]
  ),
  tx(
    "tapas-roca",
    "single-product",
    "tapa-inodoro-roca-hall-rectangular-repuestos",
    "tapa inodoro roca hall",
    "Tapa Inodoro Roca Hall: Referencia A801622004 y Compatibles",
    "Análisis de la tapa rectangular angulosa Roca Hall (42 × 35.5 cm): original Supralit Soft-Close frente a compatibles en Duroplast.",
    ["Roca Hall A801622004", "Roca Hall A801620004", "Compatible Duroplast Roca Hall"],
    ["asiento roca hall caida amortiguada", "medidas inodoro roca hall", "recambio tapa hall"]
  ),
  tx(
    "tapas-roca",
    "single-product",
    "tapa-inodoro-roca-debba-medidas-compatibles",
    "tapa inodoro roca debba",
    "Tapa Inodoro Roca Debba (A8019D200B): Análisis, Medidas y Herrajes",
    "Review detallada de la tapa Roca Debba Square en Supralit con caída amortiguada, intereje de 150 mm y alternativas calidad-precio.",
    ["Roca Debba A8019D200B", "Roca Debba A8019D000B", "Compatible Duroplast Debba"],
    ["asiento roca debba soft close", "medidas roca debba", "tapa debba cuadrada"]
  ),
  tx(
    "tapas-roca",
    "single-product",
    "tapa-inodoro-roca-giralda-medidas-analisis",
    "tapa inodoro roca giralda",
    "Tapa Inodoro Roca Giralda: Medidas, A801462004 y Alternativas",
    "Cómo elegir la tapa correcta para el inodoro clásico Roca Giralda (contorno ovalado ensanchado atrás) con bisagras de acero inoxidable.",
    ["Roca Giralda A801462004", "Roca Giralda A801460004", "Compatible Resiwood Giralda"],
    ["asiento roca giralda cierre amortiguado", "medidas roca giralda", "tapa wc giralda compatible"]
  ),
  tx(
    "tapas-roca",
    "single-product",
    "tapa-inodoro-roca-inspira-round-soft-square",
    "tapa inodoro roca inspira",
    "Tapa Inodoro Roca Inspira (Round, Soft y Square): Guía de Compra",
    "Diferencias entre las tapas extrafinas Supralit de Roca Inspira Round (A80152200B), Soft y Square (A80153200B) con extracción rápida.",
    ["Roca Inspira Round A80152200B", "Roca Inspira Square A80153200B", "Roca Inspira Soft A80154200B"],
    ["asiento roca inspira slim", "tapa roca inspira caida amortiguada", "inspira round vs square"]
  ),
  tx(
    "tapas-roca",
    "single-product",
    "tapa-inodoro-roca-ona-supralit-analisis",
    "tapa inodoro roca ona",
    "Tapa Inodoro Roca Ona (A801E12001 y Compacto): Análisis Completo",
    "Evaluamos la tapa extrafina Supralit de la colección Roca Ona en versión estándar y compacta (A801E22001) con herraje Quick-Release.",
    ["Roca Ona Estándar A801E12001", "Roca Ona Compacto A801E22001", "Kit Bisagras Roca Ona"],
    ["asiento roca ona", "roca ona compacto tapa", "tapa supralit ona"]
  ),
  tx(
    "tapas-roca",
    "single-product",
    "tapa-inodoro-roca-nexo-medidas-repuestos",
    "tapa inodoro roca nexo",
    "Tapa Inodoro Roca Nexo (A80164A004): Medidas y Mejores Repuestos",
    "Guía práctica para comprar la tapa Roca Nexo (contorno frontal cónico, 160 mm entre ejes) en versión original y compatible.",
    ["Roca Nexo A80164A004", "Roca Nexo A801640004", "Compatible Duroplast Roca Nexo"],
    ["asiento roca nexo caida amortiguada", "medidas roca nexo", "tapa wc nexo"]
  ),
  tx(
    "tapas-roca",
    "single-product",
    "tapa-inodoro-roca-sidney-repuestos-compatibles",
    "tapa inodoro roca sidney",
    "Tapa Inodoro Roca Sidney Descatalogado: Mejores Compatibles",
    "Dónde encontrar y cómo elegir la tapa compatible exacta para el modelo descatalogado Roca Sidney en Resiwood o Duroplast en Amazon.",
    ["Compatible Resiwood Roca Sidney", "Compatible Duroplast Roca Sidney", "Bisagras Inox Sidney"],
    ["recambio roca sidney", "medidas roca sidney", "tapa wc sidney descatalogada"]
  ),
  tx(
    "tapas-roca",
    "single-product",
    "tapa-inodoro-roca-georgia-lucerna-compatibles",
    "tapa inodoro roca georgia lucerna",
    "Tapas Compatibles Roca Georgia y Lucerna: Medidas y Repuestos",
    "Guía de repuestos compatibles para los clásicos descatalogados Roca Georgia (45 cm) y Roca Lucerna (42.5 cm) con herrajes inox.",
    ["Compatible Roca Georgia Resiwood", "Compatible Roca Lucerna Duroplast", "Wenko Universal Ovalada"],
    ["tapa roca georgia", "tapa roca lucerna", "recambio inodoro roca antiguo"]
  ),
  tx(
    "tapas-roca",
    "brand",
    "guia-marca-tapas-roca-supralit-amazon",
    "tapas roca supralit catalogo modelos",
    "Guía Completa de Tapas Roca Supralit: Series, Códigos A801 y Gamas",
    "Mapa oficial del catálogo Roca en Amazon: cómo descifrar códigos A801, diferencias entre gamas Slim y envolventes y qué serie comprar.",
    ["Roca Victoria A801E50001", "Roca The Gap A801D12001", "Roca Ona A801E12001", "Roca Debba A8019D200B"],
    ["catalogo tapas roca", "referencias a801 roca", "supralit roca opiniones"]
  ),
  tx(
    "tapas-roca",
    "vs-comparison",
    "tapa-roca-original-supralit-vs-compatible-duroplast",
    "tapa roca original vs compatible",
    "Tapa Roca Original Supralit vs Compatible Duroplast: ¿Cuál Comprar?",
    "Enfrentamos el asiento original Roca Supralit frente a tapas compatibles Duroplast de Amazon en ajuste, herrajes, amarilleamiento y precio.",
    ["Roca Original Supralit Soft-Close", "Tapa Compatible Duroplast Roca", "Tapa Resiwood Compatible Roca"],
    ["merece la pena tapa roca original", "supralit vs duroplast", "tapa compatible roca opiniones"]
  ),
  tx(
    "tapas-roca",
    "vs-comparison",
    "roca-dama-vs-roca-dama-senso-diferencias-tapa",
    "roca dama vs dama senso diferencias",
    "Roca Dama vs Dama Senso vs Dama-N: Diferencias y Qué Tapa Comprar",
    "Tabla cara a cara con medidas, ángulos frontales e intereje (150 vs 160 mm) para no equivocarte entre Dama, Dama Senso y Dama-N.",
    ["Roca Dama Senso A801512004", "Roca Dama-N A801782004", "Compatible Dama Clásica"],
    ["diferencia dama y dama senso", "como distinguir roca dama", "medidas dama n vs dama senso"]
  ),
  tx(
    "tapas-roca",
    "vs-comparison",
    "roca-the-gap-vs-roca-meridian-comparativa-tapas",
    "roca the gap vs meridian tapa",
    "Roca The Gap vs Roca Meridian: Comparativa de Tapas y Compactos",
    "Comparamos las tapas de Roca The Gap (Square/Round) y Roca Meridian (Estándar/Compacto) en medidas, fijación superior y durabilidad.",
    ["Roca The Gap A801472004", "Roca Meridian A8012A200B", "Roca Meridian Compacto A8012AC00B"],
    ["diferencia the gap y meridian", "tapa compacta roca comparativa", "herrajes the gap vs meridian"]
  ),

  // CLUSTER 1 INFO (10)
  info(
    "tapas-roca",
    "como-saber-que-modelo-inodoro-roca-tengo",
    "como saber que modelo de inodoro roca tengo",
    "Cómo Saber Qué Modelo de Inodoro Roca Tengo sin Papeles",
    "Identifica tu inodoro Roca paso a paso por la silueta de la taza, la cisterna, el pulsador y las cotas A, B y C en 3 minutos.",
    ["Roca Victoria A801E50001", "Roca Dama Senso A801512004", "Roca The Gap A801472004"],
    ["identificar inodoro roca por foto", "catalogo inodoros roca antiguos", "referencia inodoro roca"],
    { day1: true }
  ),
  info(
    "tapas-roca",
    "como-desmontar-tapa-roca-extraccion-rapida",
    "como quitar tapa inodoro roca",
    "Cómo Quitar y Desmontar una Tapa Roca con Extracción Rápida",
    "Tutorial ilustrado para sacar el asiento de Roca The Gap, Dama Senso, Meridian, Inspira u Ona pulsando los botones o soltando clavijas.",
    ["Kit Bisagras Roca AI0001200R", "Roca The Gap A801D12001"],
    ["desmontar asiento roca quick release", "quitar tapa roca sin tornillos", "limpiar bajo bisagra roca"],
    { day1: true }
  ),
  info(
    "tapas-roca",
    "donde-esta-referencia-serie-inodoro-roca",
    "donde esta el codigo de modelo inodoro roca",
    "Dónde Está Grabado el Código de Referencia en un Inodoro Roca",
    "Localiza la etiqueta o sello cerámico dentro de la cisterna, bajo la tapa del tanque o en el interior de la tapa para acertar con tu A801.",
    ["Roca Victoria A801E50001", "Roca Debba A8019D200B"],
    ["codigo a801 roca", "numero serie cisterna roca", "buscar modelo roca"]
  ),
  info(
    "tapas-roca",
    "diferencia-inodoro-roca-compacto-vs-estandar",
    "inodoro roca compacto vs estandar medidas",
    "Inodoro Roca Compacto vs Estándar: Cómo Medirlo Antes de Pedir Tapa",
    "Aprende a distinguir en 30 segundos si tu Roca Meridian, The Gap, Dama Senso u Ona es versión compacta (60 cm) o estándar (65 cm).",
    ["Roca Meridian Compacto A8012AC00B", "Roca Ona Compacto A801E22001"],
    ["medidas roca compacto", "fondo corto inodoro roca", "tapa corta roca"]
  ),
  info(
    "tapas-roca",
    "que-es-material-supralit-roca-ventajas",
    "que es supralit de roca",
    "Qué Es el Material Supralit de Roca y Cómo Cuidarlo para que Dure",
    "Propiedades técnicas de la resina antibacteriana patentada por Roca, diferencia frente al Duroplast estándar y productos que jamás debes usar.",
    ["Roca Victoria Supralit A801E50001", "Roca Ona Supralit A801E12001"],
    ["supralit vs duroplast", "limpiar tapa supralit roca", "resina antibacteriana wc"]
  ),
  info(
    "tapas-roca",
    "colores-historicos-porcelana-roca-tapa-compatible",
    "colores antiguos inodoros roca pergamon vison",
    "Colores Históricos de Roca (Pergamón, Visón, Gris): Qué Tapa Poner",
    "Guía de tonos clásicos de baños Roca de los años 80 y 90 y cómo elegir tapas Resiwood del color exacto o combinar en blanco.",
    ["Tapa Compatible Roca Color Pergamón", "Tapa Resiwood Visón Roca"],
    ["tapa wc color pergamon", "colores roca descatalogados", "tapa inodoro rosa ilusion"]
  ),
  info(
    "tapas-roca",
    "guia-distancias-tornillos-modelos-roca-tabla",
    "distancia entre tornillos inodoros roca",
    "Tabla Completa de Distancia entre Tornillos en Inodoros Roca (mm)",
    "Consulta el intereje exacto (135, 150, 155 y 160 mm) de 25 series Roca para confirmar si una bisagra o tapa compatible encajará.",
    ["Bisagras Universales Inox 135-175mm", "Kit Bisagras Roca Original"],
    ["intereje roca victoria", "distancia agujeros roca the gap", "medida bisagras roca"]
  ),
  info(
    "tapas-roca",
    "como-apretar-bisagras-tapa-roca-dama-the-gap",
    "como apretar tapa inodoro roca que se mueve",
    "Cómo Apretar una Tapa Roca que Se Mueve (Dama Senso, The Gap, Meridian)",
    "Paso a paso para levantar los embellecedores cromados, recalibrar las excéntricas y fijar los tacos de expansión superiores sin dañar la cerámica.",
    ["Tacos Expansión Fijación Superior Roca", "Kit Bisagras Roca AI0001200R"],
    ["tapa roca floja", "apretar tornillos superiores roca", "quitar embellecedor bisagra roca"]
  ),
  info(
    "tapas-roca",
    "modelos-roca-descatalogados-como-encontrar-tapa",
    "tapas para inodoros roca descatalogados",
    "Inodoros Roca Descatalogados (Sidney, Lorentina, Gondola): Cómo Hallar Tapa",
    "Cómo sacar la plantilla en papel y elegir tapas compatibles Resiwood cuando Roca ya no fabrica el repuesto oficial de tu sanitario.",
    ["Tapa Compatible Roca Sidney", "Tapa Compatible Roca Georgia"],
    ["inodoros roca antiguos catalogo", "plantilla tapa inodoro descatalogado", "roca lorentina tapa"]
  ),
  info(
    "tapas-roca",
    "como-cambiar-amortiguadores-tapa-roca-soft-close",
    "cambiar amortiguador tapa roca caida amortiguada",
    "Cómo Cambiar los Amortiguadores Soft-Close en una Tapa Roca",
    "Identifica si el fallo está en el cartucho izquierdo o derecho de tu tapa Roca y sustitúyelos en 10 minutos sin comprar el asiento entero.",
    ["Kit Bisagras Caída Amortiguada Roca AI0001200R", "Amortiguadores Repuesto Soft-Close"],
    ["reparar caida amortiguada roca", "tapa roca cae rapido", "repuesto damper roca"]
  ),

  // =========================================================================
  // CLUSTER 2: tapas-gala-europeas (18 TX + 10 INFO = 28 | Day-1: 3 img + 1 TX + 2 INFO = 6)
  // =========================================================================
  tx(
    "tapas-gala-europeas",
    "top-ranking",
    "mejores-tapas-inodoro-gala-compatibles-originales",
    "mejores tapas de inodoro gala",
    "Mejores Tapas de Inodoro Gala Originales y Compatibles en Amazon",
    "Ranking de asientos Thermodur y compatibles para Gala Marina, Emma, Emma Square, Loa, Street, Elia, Universal y Smart.",
    ["Gala Emma G5164101", "Gala Marina G5142401", "Gala Street Square G5166101", "Compatible Resiwood Gala Loa"],
    ["asiento inodoro gala", "tapa wc gala amazon", "recambios tapas gala"],
    {
      img: "Contemporary European bathroom featuring a white ceramic D-shaped toilet with a soft-close Duroplast lid, soft sage tile wall and natural morning window light",
    }
  ),
  tx(
    "tapas-gala-europeas",
    "single-product",
    "tapa-inodoro-gala-marina-pre-post-2007",
    "tapa inodoro gala marina",
    "Tapa Inodoro Gala Marina (Pre-2007 y Post-2007): Cómo Elegir Bien",
    "Evita el error más común al comprar tapa Gala Marina: diferencia fijación horizontal (pre-2007) de vertical (post-2007) y compara repuestos.",
    ["Gala Marina Vertical G5142401", "Compatible Gala Marina Horizontal Pre-2007", "Bisagras Horizontales Gala Marina"],
    ["gala marina horizontal vs vertical", "asiento gala marina 2007", "medidas gala marina"],
    {
      img: "Close-up editorial photograph of stainless steel top-fix hinges mounted cleanly on a white glossy ceramic toilet seat in a bright minimalist European washroom",
    }
  ),
  tx(
    "tapas-gala-europeas",
    "single-product",
    "tapa-inodoro-duravit-starck-3-softclose-analisis",
    "tapa inodoro duravit starck 3",
    "Tapa Inodoro Duravit Starck 3 SoftClose (0063890000): Análisis Real",
    "Por qué el intereje especial de 270 mm del Duravit Starck 3 rechaza tapas universales y análisis del asiento original SoftClose.",
    ["Duravit Starck 3 0063890000 SoftClose", "Duravit Starck 3 0063810000 Normal", "Compatible Molde Duravit Starck 3"],
    ["asiento duravit starck 3", "duravit 0063890000", "medidas duravit starck 3"],
    {
      img: "Designer European wall-hung porcelain toilet inspired by minimalist architecture with a crisp wide-hinge white Duroplast seat on warm travertine bathroom tiles",
    }
  ),
  tx(
    "tapas-gala-europeas",
    "single-product",
    "tapa-inodoro-gala-emma-square-medidas",
    "tapa inodoro gala emma",
    "Tapa Inodoro Gala Emma y Emma Square: Medidas y Mejores Repuestos",
    "Compara Gala Emma estándar (G5164101) y Gala Emma Square (G5161601) con caída amortiguada, medidas exactas y alternativas compatibles.",
    ["Gala Emma G5164101", "Gala Emma Square G5161601", "Compatible Duroplast Gala Emma"],
    ["asiento gala emma square", "medidas gala emma", "gala emma caida amortiguada"],
    { day1: true }
  ),
  tx(
    "tapas-gala-europeas",
    "single-product",
    "tapa-inodoro-gala-loa-repuestos-compatibles",
    "tapa inodoro gala loa",
    "Tapa Inodoro Gala Loa Descatalogado: Mejores Compatibles Amazon",
    "Análisis de las mejores tapas compatibles en Resiwood y Duroplast para el popular sanitario Gala Loa con medidas verificadas.",
    ["Compatible Resiwood Gala Loa", "Compatible Duroplast Gala Loa Soft-Close", "Bisagras Inox Gala Loa"],
    ["recambio gala loa", "medidas inodoro gala loa", "asiento gala loa compatible"]
  ),
  tx(
    "tapas-gala-europeas",
    "single-product",
    "tapa-inodoro-gala-street-square-analisis",
    "tapa inodoro gala street square",
    "Tapa Inodoro Gala Street y Street Square: Análisis y Compatibilidad",
    "Todo sobre la tapa cuadrada Gala Street Square (G5166101) con caída amortiguada, fijación superior 160 mm y repuestos compatibles.",
    ["Gala Street Square G5166101", "Compatible Cuadrada Gala Street", "Tacos Expansivos Gala"],
    ["asiento gala street", "medidas gala street square", "tapa wc gala cuadrada"]
  ),
  tx(
    "tapas-gala-europeas",
    "single-product",
    "tapa-inodoro-gala-universal-2000-compatibles",
    "tapa inodoro gala universal",
    "Tapa Inodoro Gala Universal y Gala 2000: Original vs Universales",
    "Comprueba qué tapas universales Duroplast encajan al milímetro en Gala Universal y Gala 2000 sin pagar de más por recambios.",
    ["Gala Universal G5120001", "Wenko Prima Duroplast", "Tatay Optima Universal"],
    ["asiento gala 2000", "medidas gala universal", "tapa wc compatible gala"]
  ),
  tx(
    "tapas-gala-europeas",
    "single-product",
    "tapa-inodoro-gala-elia-nila-medidas",
    "tapa inodoro gala elia nila",
    "Tapas Inodoro Gala Elia y Gala Nila: Medidas y Opciones en Amazon",
    "Compara los asientos alargados de 44–44.5 cm de las series Gala Elia y Gala Nila con opciones originales Thermodur y compatibles.",
    ["Gala Elia G5121101", "Gala Nila G5167101", "Compatible Duroplast Gala Elia"],
    ["asiento gala elia", "tapa gala nila", "medidas gala elia"]
  ),
  tx(
    "tapas-gala-europeas",
    "single-product",
    "tapa-inodoro-jacob-delafon-odeon-up-analisis",
    "tapa inodoro jacob delafon odeon up",
    "Tapa Inodoro Jacob Delafon Odeon Up (E70005): Análisis y Medidas",
    "Revisión completa de la tapa Jacob Delafon Odeon Up con caída progresiva, versión estándar vs compacta y compatibles en Amazon.",
    ["Jacob Delafon Odeon Up E70005-00", "Jacob Delafon Odeon Up Compact", "Compatible Forma D Odeon Up"],
    ["asiento jacob delafon odeon up", "e70005 jacob delafon", "medidas odeon up"]
  ),
  tx(
    "tapas-gala-europeas",
    "single-product",
    "tapa-inodoro-jacob-delafon-brive-patio-compatibles",
    "tapa inodoro jacob delafon brive patio",
    "Tapas Jacob Delafon Brive y Patio: Mejores Repuestos en Amazon",
    "Opciones originales y compatibles en Duroplast con cierre amortiguado para los inodoros clásicos Jacob Delafon Brive y Patio.",
    ["Jacob Delafon Brive E70009-00", "Jacob Delafon Patio Compatible", "Wenko Samos Duroplast"],
    ["asiento jacob delafon brive", "tapa jacob delafon patio", "recambio jacob delafon"]
  ),
  tx(
    "tapas-gala-europeas",
    "single-product",
    "tapa-inodoro-bellavista-stylo-nexo-compatibles",
    "tapa inodoro bellavista stylo",
    "Tapas Compatibles Bellavista Stylo, Nexo y Capri: Guía de Compra",
    "Encuentra la tapa exacta para sanitarios Bellavista (grupo Roca) con medidas verificadas para Stylo, Nexo, Capri y Alfa.",
    ["Compatible Resiwood Bellavista Stylo", "Compatible Duroplast Bellavista Nexo", "Wenko Universal Forma O"],
    ["asiento bellavista stylo", "tapa wc bellavista nexo", "recambios bellavista inodoro"]
  ),
  tx(
    "tapas-gala-europeas",
    "single-product",
    "tapa-inodoro-duravit-d-code-me-starck-analisis",
    "tapa inodoro duravit d-code",
    "Tapa Duravit D-Code (006739) y ME by Starck: Análisis y Medidas",
    "Análisis de las tapas Duravit D-Code y ME by Starck en Duroplast SoftClose, intereje estándar 155–160 mm y extracción sin herramientas.",
    ["Duravit D-Code 0067390000", "Duravit ME by Starck 0020090000", "Compatible Forma D Duroplast"],
    ["asiento duravit d code", "duravit me by starck tapa", "0067390000 softclose"]
  ),
  tx(
    "tapas-gala-europeas",
    "single-product",
    "tapa-inodoro-ideal-standard-tesi-connect-analisis",
    "tapa inodoro ideal standard tesi",
    "Tapa Ideal Standard Tesi (T352701) y Connect: Análisis y Ajuste",
    "Evaluamos el asiento Thin SoftClose Ideal Standard Tesi y las versiones Connect/Esedra con botón Quick-Release y medidas reales.",
    ["Ideal Standard Tesi T352701", "Ideal Standard Connect E712701", "Ideal Standard Connect Air E036601"],
    ["asiento ideal standard tesi", "tapa ideal standard connect", "ideal standard esedra tapa"]
  ),
  tx(
    "tapas-gala-europeas",
    "single-product",
    "tapa-inodoro-grohe-bau-euro-ceramic-analisis",
    "tapa inodoro grohe bau ceramic",
    "Tapa Grohe Bau Ceramic (39493000) y Euro Ceramic: Análisis Real",
    "Review en profundidad de las tapas Grohe Bau Ceramic y Euro Ceramic en Duroplast con SoftClose, QuickRelease y herraje superior.",
    ["Grohe Bau Ceramic 39493000", "Grohe Euro Ceramic 39330001", "Grohe Essence 39577000"],
    ["asiento grohe bau ceramic", "39493000 grohe", "grohe euro ceramic tapa"]
  ),
  tx(
    "tapas-gala-europeas",
    "single-product",
    "tapa-inodoro-villeroy-boch-subway-onovo-analisis",
    "tapa inodoro villeroy boch subway 2.0",
    "Tapa Villeroy & Boch Subway 2.0 (9M68S101) y O.novo: Análisis",
    "Comparamos las tapas originales Villeroy & Boch Subway 2.0 (estándar y Slim), O.novo y Architectura con sus medidas y herrajes.",
    ["Villeroy & Boch Subway 2.0 9M68S101", "Villeroy & Boch Subway Slim 9M78S101", "Villeroy & Boch O.novo 9M38S101"],
    ["asiento villeroy boch subway", "villeroy boch o novo tapa", "9m68s101 softclosing"]
  ),
  tx(
    "tapas-gala-europeas",
    "product-type",
    "tapas-compatibles-sensea-leroy-merlin-fossil-natura",
    "tapa inodoro compatible sensea leroy merlin",
    "Tapas Compatibles para Inodoros Sensea (Leroy Merlin) y Fossil Natura",
    "Qué tapas universales Duroplast de Amazon encajan exactamente en inodoros Sensea Remix, Studio, Neo y Fossil Natura sin ir a tienda.",
    ["Wenko Forma D Duroplast", "Hibbent Forma D Fijación Superior", "Tatay Optima Duroplast"],
    ["tapa wc sensea remix", "recambio inodoro leroy merlin", "tapa fossil natura compatible"]
  ),
  tx(
    "tapas-gala-europeas",
    "brand",
    "mejores-tapas-inodoro-duravit-grohe-originales",
    "tapas inodoro duravit y grohe",
    "Mejores Tapas de Inodoro Duravit y Grohe: Comparativa de Series",
    "Guía comparativa de las gamas de ingeniería alemana Duravit (Starck 3, D-Code, DuraStyle) y Grohe (Bau, Euro, Essence) en Amazon.",
    ["Grohe Bau Ceramic 39493000", "Duravit D-Code 0067390000", "Duravit Starck 3 0063890000", "Grohe Euro Ceramic 39330001"],
    ["mejores tapas duravit", "asientos wc grohe", "recambios duravit amazon"]
  ),
  tx(
    "tapas-gala-europeas",
    "vs-comparison",
    "tapas-inodoro-roca-vs-gala-comparativa-herrajes",
    "tapas de inodoro roca vs gala",
    "Tapas de Inodoro Roca vs Gala: Herrajes, Materiales y Recambios",
    "Comparamos Supralit de Roca frente a Thermodur de Gala, disponibilidad de bisagras de repuesto y compatibilidad de medidas.",
    ["Roca The Gap Supralit A801D12001", "Gala Emma Thermodur G5164101", "Roca Victoria A801E50001"],
    ["roca o gala inodoro", "supralit vs thermodur", "recambios roca vs gala"]
  ),

  // CLUSTER 2 INFO (10)
  info(
    "tapas-gala-europeas",
    "como-saber-que-modelo-inodoro-gala-tengo",
    "como saber que modelo de inodoro gala tengo",
    "Cómo Saber Qué Modelo de Inodoro Gala Tengo (Marina, Emma, Loa, Street)",
    "Aprende a identificar tu sanitario Gala mirando la forma frontal, el ángulo de los tornillos (horizontal vs vertical) y la cisterna.",
    ["Gala Marina G5142401", "Gala Emma G5164101", "Compatible Gala Loa"],
    ["identificar inodoro gala", "gala marina antes 2007", "modelos inodoros gala antiguos"],
    { day1: true }
  ),
  info(
    "tapas-gala-europeas",
    "compatibilidad-cruzada-roca-gala-bellavista-jacob-delafon",
    "compatibilidad tapas roca gala bellavista",
    "Compatibilidad Cruzada: ¿Valen las Tapas Roca en Gala o Bellavista?",
    "Tabla real de qué modelos entre Roca, Gala, Bellavista y Jacob Delafon comparten intereje y silueta, y cuáles jamás encajan.",
    ["Wenko Universal Duroplast", "Compatible Bellavista Stylo", "Roca Victoria A801E50001"],
    ["tapa roca sirve para gala", "bellavista compatible roca", "intercambiar tapas inodoro"],
    { day1: true }
  ),
  info(
    "tapas-gala-europeas",
    "diferencia-fijacion-horizontal-vertical-gala-marina",
    "fijacion horizontal vs vertical gala marina",
    "Fijación Horizontal vs Vertical en Gala Marina: Cómo Identificarla",
    "Guía visual rápida para saber si tu Gala Marina es anterior o posterior a 2007 y evitar comprar la tapa con bisagras incompatibles.",
    ["Gala Marina Vertical G5142401", "Compatible Gala Marina Horizontal"],
    ["tornillos horizontales gala marina", "herraje gala marina antiguo", "gala marina 2007"]
  ),
  info(
    "tapas-gala-europeas",
    "como-desmontar-tapa-gala-fijacion-oculta",
    "como quitar tapa inodoro gala",
    "Cómo Desmontar una Tapa Gala con Fijación Oculta sin Rayar el Cromo",
    "Pasos exactos para liberar los botones de extracción rápida y los embellecedores metálicos de Gala Emma, Street, Nila y Klea.",
    ["Gala Emma G5164101", "Tacos Expansivos Acero Inox"],
    ["desmontar asiento gala emma", "quitar bisagras gala", "limpiar tapa gala"]
  ),
  info(
    "tapas-gala-europeas",
    "por-que-duravit-starck-3-no-admite-tapas-universales",
    "medida tornillos duravit starck 3",
    "Por Qué el Duravit Starck 3 No Admite Tapas Universales (270 mm)",
    "Explicación técnica del intereje extragrande de Philippe Starck y cómo evitar errores al medir tu Duravit Starck 3 frente a D-Code.",
    ["Duravit Starck 3 0063890000", "Duravit D-Code 0067390000"],
    ["intereje duravit starck 3", "distancia tornillos duravit", "starck 3 vs d-code"]
  ),
  info(
    "tapas-gala-europeas",
    "como-identificar-inodoro-suspendido-europeo-sin-marca",
    "identificar inodoro suspendido sin marca",
    "Cómo Identificar un Inodoro Suspendido Europeo sin Logo Visible",
    "Claves para reconocer tazas suspendidas Grohe, Geberit, Villeroy & Boch, Duravit e Ideal Standard por el pulsador empotrado y el borde Rimless.",
    ["Grohe Bau Ceramic 39493000", "Villeroy & Boch Subway 2.0 9M68S101"],
    ["que marca es mi inodoro suspendido", "tapa wc suspendido medidas", "pulsador geberit inodoro"]
  ),
  info(
    "tapas-gala-europeas",
    "que-es-tapa-thermodur-urea-gala-villeroy",
    "que es thermodur tapas inodoro",
    "Qué Es el Thermodur (Urea) de Gala y Villeroy & Boch frente al Duroplast",
    "Aclaramos si Thermodur, Duroplast y Supralit son químicamente la misma familia termoendurecible y qué cambia en tacto y brillo.",
    ["Gala Emma G5164101", "Villeroy & Boch Subway 2.0 9M68S101"],
    ["thermodur vs duroplast", "urea formaldehido tapa wc", "material asientos gala"]
  ),
  info(
    "tapas-gala-europeas",
    "como-desmontar-tapa-villeroy-boch-quickrelease",
    "desmontar tapa villeroy boch quickrelease",
    "Cómo Quitar y Ajustar una Tapa Villeroy & Boch QuickRelease",
    "Guía práctica para retirar hacia arriba en 90° las tapas Subway 2.0 y O.novo y corregir pequeñas holguras en sus espigas metálicas.",
    ["Villeroy & Boch Subway 2.0 9M68S101", "Kit Bisagras Villeroy & Boch"],
    ["quitar asiento subway 2.0", "holgura tapa villeroy boch", "quickrelease villeroy"]
  ),
  info(
    "tapas-gala-europeas",
    "que-tapa-poner-inodoro-suspendido-vs-tanque-bajo",
    "tapa inodoro suspendido vs suelo diferencias",
    "Tapa de Inodoro Suspendido vs Tanque Bajo: ¿Cambia el Anclaje?",
    "Diferencias reales de fijación superior, distancia a la pared y proyección de tapa entre un WC colgado y un sanitario de suelo.",
    ["Grohe Bau Ceramic 39493000", "Ideal Standard Tesi T352701"],
    ["tapa wc colgado pared", "fijacion superior inodoro suspendido", "medidas wc suspendido"]
  ),
  info(
    "tapas-gala-europeas",
    "repuestos-sanitarios-sangra-unisan-bellavista-guia",
    "tapa inodoro sangra unisan descatalogado",
    "Sanitarios Antiguos Sangrá, Unisan y Bellavista: Guía de Repuestos",
    "Cómo tomar una plantilla milimétrica exacta para sanitarios ibéricos históricos que cerraron fábrica o fueron absorbidos por otros grupos.",
    ["Compatible Bellavista Stylo", "Wenko Universal Duroplast"],
    ["tapa wc sangra", "inodoro unisan repuestos", "plantilla papel inodoro antiguo"]
  ),

  // =========================================================================
  // CLUSTER 3: tapas-americanas-latam (18 TX + 10 INFO = 28 | Day-1: 2 img + 1 TX + 3 INFO = 6)
  // =========================================================================
  tx(
    "tapas-americanas-latam",
    "top-ranking",
    "mejores-asientos-inodoro-estandar-americano-slow-close",
    "mejores asientos de inodoro cierre suave amazon",
    "Mejores Asientos de Inodoro Slow-Close Estándar Americano (USA/Latam)",
    "Ranking de asientos Round (16.5\") y Elongated (18.5\") con cierre suave y anclaje antideslizante de Kohler, TOTO, Bemis, Mayfair y Bath Royale.",
    ["Kohler Cachet K-4636-0", "TOTO SoftClose SS114#01", "Bemis 1500EC STA-TITE", "Bath Royale BR604 Europlast"],
    ["mejores tapas sanitario mexico usa", "asiento inodoro slow close", "toilet seat elongated round"],
    {
      img: "Modern North American sunlit bathroom with an elongated white porcelain toilet fitted with a sleek contoured slow-close toilet seat and polished chrome accents",
    }
  ),
  tx(
    "tapas-americanas-latam",
    "single-product",
    "kohler-cachet-k4636-analisis-opiniones",
    "kohler cachet asiento inodoro",
    "Kohler Cachet Quiet-Close (K-4636): Análisis, Medidas y Opiniones",
    "Analizamos a fondo el superventas Kohler Cachet K-4636 con topes Grip-Tight, cierre silencioso y desenganche Quick-Release.",
    ["Kohler Cachet K-4636-0 Elongated", "Kohler Cachet K-4639-0 Round", "Kohler Brevia K-4774-0"],
    ["kohler k-4636 opiniones", "asiento kohler quiet close", "kohler cachet round vs elongated"],
    {
      img: "Editorial close-up of a sculpted glossy white closed-front elongated toilet lid with hidden flush hinge caps in a bright contemporary spa bathroom with natural oak vanity",
    }
  ),
  tx(
    "tapas-americanas-latam",
    "single-product",
    "toto-softclose-ss114-analisis-medidas",
    "toto softclose ss114 asiento",
    "TOTO SoftClose SS114 (y SS113 Round): Análisis y Compatibilidad",
    "Review del asiento estándar más duradero de TOTO: polipropileno sólido de alto brillo, cierre suave silencioso y compatibilidad con Drake.",
    ["TOTO SS114#01 Elongated", "TOTO SS113#01 Round", "TOTO SS124#01 Traditional"],
    ["asiento toto ss114", "toto cierre suave medidas", "tapa inodoro toto drake"],
    { day1: true }
  ),
  tx(
    "tapas-americanas-latam",
    "single-product",
    "kohler-brevia-k4774-analisis-medidas",
    "kohler brevia k4774 analisis",
    "Kohler Brevia (K-4774 / K-4775): Análisis del Asiento Calidad-Precio",
    "Comprobamos qué ofrece el Kohler Brevia frente al Cachet: bisagras Quick-Attach, facilidad de limpieza y ajuste en inodoros estándar.",
    ["Kohler Brevia K-4774-0 Elongated", "Kohler Brevia K-4775-0 Round", "Kohler Cachet K-4636-0"],
    ["kohler brevia opiniones", "kohler brevia vs cachet", "asiento kohler barato"]
  ),
  tx(
    "tapas-americanas-latam",
    "single-product",
    "kohler-hyten-asiento-elevado-analisis",
    "kohler hyten asiento elevado",
    "Kohler Hyten Elevated (K-25875): Asiento Elevado +3\" sin Aspecto Médico",
    "Análisis del asiento Kohler Hyten que suma 7.6 cm de altura ergonómica con estética de tapa normal Quiet-Close para adultos mayores.",
    ["Kohler Hyten K-25875-0 Elongated", "Kohler Hyten K-25876-0 Round", "Drive Medical RTL12027RA"],
    ["asiento elevado estetico kohler", "kohler hyten opiniones", "tapa inodoro alta quiet close"]
  ),
  tx(
    "tapas-americanas-latam",
    "single-product",
    "kohler-stonewood-madera-moldeada-analisis",
    "kohler stonewood asiento madera",
    "Kohler Stonewood Quiet-Close: Análisis del Asiento de Madera Moldeada",
    "Evaluamos la calidez al tacto, el peso sólido y la resistencia al astillado del asiento Kohler Stonewood de madera comprimida esmaltada.",
    ["Kohler Stonewood K-20110-0", "Mayfair Linden 1848SLOW", "Bemis 1500EC Wood"],
    ["asiento sanitario madera kohler", "kohler stonewood opiniones", "tapa madera moldeada cierre suave"]
  ),
  tx(
    "tapas-americanas-latam",
    "single-product",
    "american-standard-cadet-3-asiento-analisis",
    "asiento american standard cadet 3",
    "Asiento American Standard Cadet 3 Slow-Close: Análisis y Compatibilidad",
    "Análisis del asiento original American Standard Cadet 3 con superficie antimicrobiana EverClean y mejores alternativas compatibles.",
    ["American Standard Cadet 3 5350A110", "American Standard 5257A65MT", "Bemis 1500EC Elongated"],
    ["tapa inodoro american standard cadet", "asiento everclean", "medidas cadet 3"]
  ),
  tx(
    "tapas-americanas-latam",
    "single-product",
    "american-standard-champion-slow-close-analisis",
    "asiento american standard champion 4",
    "Asiento American Standard Champion 4 Slow-Close: Opiniones y Ajuste",
    "Todo sobre el asiento Lift-Off para American Standard Champion 4: bisagras de montaje rápido, compatibilidad Round/Elongated y rivales.",
    ["American Standard Champion 5325A105S", "Kohler Cachet K-4636-0", "TOTO SS114#01"],
    ["tapa champion 4", "american standard slow close", "asiento sanitario alargado"]
  ),
  tx(
    "tapas-americanas-latam",
    "single-product",
    "bemis-1500ec-sta-tite-analisis-completo",
    "bemis 1500ec sta-tite analisis",
    "Bemis 1500EC / 500EC STA-TITE: Análisis del Superventas en Amazon",
    "Por qué la tuerca de torque controlado STA-TITE de Bemis impide que el asiento se afloje nunca y análisis de su versión madera esmaltada.",
    ["Bemis 1500EC Elongated STA-TITE", "Bemis 500EC Round STA-TITE", "Bemis 7300SLEC Slow-Close"],
    ["asiento bemis sta tite", "bemis lift off madera", "tapa wc no se afloja"]
  ),
  tx(
    "tapas-americanas-latam",
    "single-product",
    "mayfair-linden-cassel-slow-close-analisis",
    "mayfair linden slow close asiento",
    "Mayfair Linden (1848SLOW) y Cassel: Análisis de Madera Cierre Suave",
    "Revisamos los dos modelos estrella de Mayfair (grupo Bemis) con bisagras Easy Clean, cierre Whisper Close y acabado esmaltado duradero.",
    ["Mayfair Linden 1848SLOW Elongated", "Mayfair Linden 848SLOW Round", "Mayfair Cassel 847SLOW"],
    ["asiento mayfair opiniones", "mayfair whisper close", "tapa madera cierre suave amazon"]
  ),
  tx(
    "tapas-americanas-latam",
    "single-product",
    "bath-royale-br604-europlast-analisis",
    "bath royale asiento inodoro europlast",
    "Bath Royale BR604 MasterSuite Europlast: El Duroplast Estándar USA",
    "Análisis del asiento Bath Royale fabricado en Duroplast europeo adaptado a sanitarios americanos Elongated y Round de 140 mm.",
    ["Bath Royale BR604 Elongated", "Bath Royale BR205 Round", "Kohler Cachet K-4636-0"],
    ["bath royale opiniones", "duroplast elongated 18.5", "mejor asiento resistente manchas"]
  ),
  tx(
    "tapas-americanas-latam",
    "brand",
    "mejores-asientos-inodoro-kohler-amazon",
    "mejores asientos de inodoro kohler",
    "Mejores Asientos de Inodoro Kohler en Amazon: Comparativa de Gamas",
    "Comparamos Brevia, Cachet, Stonewood, Hyten Elevated y PureWarmth de Kohler para elegir el mejor modelo según tu presupuesto.",
    ["Kohler Cachet K-4636-0", "Kohler Brevia K-4774-0", "Kohler Hyten K-25875-0", "Kohler PureWarmth K-10349-0"],
    ["catalogo asientos kohler", "kohler quiet close", "tapa sanitario kohler"]
  ),
  tx(
    "tapas-americanas-latam",
    "brand",
    "mejores-tapas-inodoro-bemis-mayfair-sta-tite",
    "mejores asientos bemis y mayfair",
    "Mejores Tapas de Inodoro Bemis y Mayfair con Sistema STA-TITE",
    "Guía completa de la gama Bemis y Mayfair en madera moldeada y plástico sólido con cierre Whisper Close y fijación antiaflojamiento.",
    ["Bemis 1500EC STA-TITE", "Bemis 7300SLEC Slow-Close", "Mayfair Linden 1848SLOW", "Mayfair Cassel 847SLOW"],
    ["bemis vs mayfair", "sistema sta tite", "asientos bemis amazon"]
  ),
  tx(
    "tapas-americanas-latam",
    "brand",
    "mejores-asientos-inodoro-american-standard",
    "mejores asientos american standard",
    "Mejores Asientos de Inodoro American Standard (Cadet, Champion, VorMax)",
    "Comparativa de repuestos originales EverClean y compatibles para los sanitarios American Standard más vendidos en México, Latam y USA.",
    ["American Standard Cadet 3 5350A110", "American Standard Champion 5325A105S", "American Standard VorMax 5503A00B"],
    ["tapa wc american standard", "repuestos american standard mexico", "everclean slow close"]
  ),
  tx(
    "tapas-americanas-latam",
    "product-type",
    "mejores-asientos-inodoro-elongated-alargados-amazon",
    "mejores asientos inodoro alargado elongated",
    "Mejores Asientos de Inodoro Alargados (Elongated 18.5\") en Amazon",
    "Selección verificada de asientos de 47 cm (18.5 pulgadas) con cierre suave y desenganche rápido para sanitarios alargados.",
    ["Kohler Cachet K-4636-0", "TOTO SS114#01", "Bath Royale BR604", "Mayfair Linden 1848SLOW"],
    ["tapa sanitario alargado 47 cm", "asiento elongated cierre suave", "medida elongated"]
  ),
  tx(
    "tapas-americanas-latam",
    "product-type",
    "mejores-asientos-inodoro-round-redondos-usa-latam",
    "mejores asientos inodoro redondo round",
    "Mejores Asientos de Inodoro Redondos (Round 16.5\") para Baños Pequeños",
    "Comparativa de los mejores asientos cortos de 42 cm (16.5 pulgadas) para inodoros estándar americano Round en casas y departamentos.",
    ["Kohler Cachet K-4639-0 Round", "TOTO SS113#01 Round", "Bemis 500EC Round", "Mayfair Linden 848SLOW"],
    ["tapa sanitario redondo 42 cm", "asiento round cierre suave", "tapa taza redonda"]
  ),
  tx(
    "tapas-americanas-latam",
    "vs-comparison",
    "kohler-cachet-vs-toto-ss114-comparativa",
    "kohler cachet vs toto ss114",
    "Kohler Cachet vs TOTO SoftClose SS114: ¿Qué Asiento Dura Más?",
    "Duelo técnico entre los dos reyes del polipropileno cierre suave: estabilidad Grip-Tight, velocidad de caída, rigidez y limpieza.",
    ["Kohler Cachet K-4636-0", "TOTO SoftClose SS114#01"],
    ["toto o kohler asiento", "mejor tapa slow close", "cachet vs ss114"]
  ),
  tx(
    "tapas-americanas-latam",
    "vs-comparison",
    "bemis-sta-tite-vs-mayfair-slow-close-comparativa",
    "bemis vs mayfair asiento inodoro",
    "Bemis STA-TITE vs Mayfair Slow-Close: Madera Moldeada vs Plástico",
    "Aclaramos su relación de fabricante y comparamos sus modelos estrella en durabilidad de esmalte, peso y facilidad de instalación.",
    ["Bemis 1500EC STA-TITE", "Mayfair Linden 1848SLOW", "Bemis 7300SLEC"],
    ["madera moldeada vs plastico wc", "bemis o mayfair cual elegir", "whisper close vs lift off"]
  ),

  // CLUSTER 3 INFO (10)
  info(
    "tapas-americanas-latam",
    "diferencia-inodoro-round-y-elongated-como-medir",
    "diferencia inodoro redondo y alargado round elongated",
    "Diferencia entre Inodoro Round (16.5\") y Elongated (18.5\"): Cómo Medirlo",
    "La guía definitiva para México, USA y Latinoamérica: mide en 15 segundos desde los pernos al frente (42 cm vs 47 cm) y nunca falles.",
    ["Kohler Cachet K-4636-0", "Kohler Cachet K-4639-0"],
    ["como saber si mi taza es redonda o alargada", "medidas round vs elongated cm", "estandar americano sanitario"],
    { day1: true }
  ),
  info(
    "tapas-americanas-latam",
    "como-instalar-asiento-bemis-sta-tite-sin-errores",
    "como instalar asiento bemis sta tite",
    "Cómo Instalar un Asiento con Sistema STA-TITE sin Romper la Tuerca Antes",
    "Guía paso a paso del famoso sistema de tuerca fusible de Bemis y Mayfair que parte al par exacto para que la tapa jamás se afloje.",
    ["Bemis 1500EC STA-TITE", "Mayfair Linden 1848SLOW"],
    ["instalar tuerca sta tite", "como quitar asiento bemis sta tite", "apriete perfecto sanitario"],
    { day1: true }
  ),
  info(
    "tapas-americanas-latam",
    "que-es-inodoro-curva-francesa-incompatibilidad-tapas",
    "inodoro curva francesa tapa compatible",
    "Qué Es un Inodoro de Curva Francesa y Qué Tapas o Bidés Encajan",
    "Por qué modelos de una pieza como Kohler San Souci o Rialto rechazan tapas bidé y asientos traseros gruesos, y cómo medir el hueco libre.",
    ["Kohler San Souci Replacement Seat", "Kohler Cachet K-4636-0"],
    ["french curve toilet seat", "inodoro una pieza tapa bide", "espacio tanque y tornillos"],
    { day1: true }
  ),
  info(
    "tapas-americanas-latam",
    "compatibilidad-sanitarios-corona-helvex-interceramic-latam",
    "que tapa lleva inodoro corona helvex interceramic",
    "Qué Tapa Lleva un Sanitario Corona, Helvex, Castel o Interceramic",
    "Guía práctica para Latinoamérica (Colombia, México, Perú, Chile): casi todos siguen el estándar ANSI Round/Elongated de 140 mm.",
    ["Kohler Cachet K-4636-0", "Bemis 1500EC STA-TITE", "Mayfair Linden 1848SLOW"],
    ["tapa sanitario corona medidas", "asiento inodoro helvex", "estandar 14 cm tornillos latam"]
  ),
  info(
    "tapas-americanas-latam",
    "estandar-europeo-vs-americano-medidas-inodoro",
    "medidas inodoro europeo vs americano",
    "Estándar Europeo (150–160 mm) vs Americano (140 mm): Diferencias Clave",
    "Por qué una tapa comprada en España casi nunca encaja igual en una taza americana de México o Perú, y cómo medir la tolerancia.",
    ["Bath Royale BR604", "Wenko Universal Duroplast"],
    ["distancia tornillos wc usa vs europa", "pulgadas a centimetros sanitario", "comprar tapa wc amazon"]
  ),
  info(
    "tapas-americanas-latam",
    "como-saber-modelo-inodoro-kohler-american-standard-toto",
    "donde esta modelo inodoro kohler toto american standard",
    "Dónde Encontrar el Código de Modelo en Sanitarios Kohler, TOTO y American Standard",
    "Levanta la tapa de la cisterna y aprende a leer el sello estampado en la porcelana interna (K-44xx, ST743S, 4021) para pedir repuestos exactos.",
    ["Kohler Brevia K-4774-0", "TOTO SS114#01", "American Standard Cadet 3 5350A110"],
    ["numero modelo tanque kohler", "codigo inodoro toto", "sello cisterna american standard"]
  ),
  info(
    "tapas-americanas-latam",
    "asiento-frente-abierto-forma-u-cuando-elegirlo",
    "asiento inodoro frente abierto forma u",
    "Asiento de Frente Abierto (Forma U): Por Qué Existe y Cuándo Conviene",
    "Normativa higiénica comercial, beneficios de limpieza en hogares con niños o mayores y qué modelos Heavy-Duty comprar si lo prefieres.",
    ["Bemis 1955CT Commercial Open Front", "Kohler Lustra Open Front"],
    ["tapa inodoro abierta adelante", "normativa sanitaria asiento u", "asiento comercial reforzado"]
  ),
  info(
    "tapas-americanas-latam",
    "diferencia-colores-white-biscuit-bone-almond-sanitarios",
    "diferencia color white biscuit bone almond sanitario",
    "White, Biscuit, Bone y Almond: Cómo Acertar con el Tono en Sanitarios USA/Latam",
    "Evita que tu asiento blanco nuclear desentone sobre una taza crema o hueso: tabla visual de equivalencias entre Kohler, TOTO y Bemis.",
    ["Kohler Cachet Biscuit K-4636-96", "Bemis 1500EC Bone", "TOTO SS114#03 Bone"],
    ["color hueso sanitario", "biscuit vs bone kohler", "tapa inodoro crema"]
  ),
  info(
    "tapas-americanas-latam",
    "instalar-asiento-inodoro-carenado-skirted-sin-acceso",
    "instalar asiento inodoro skirted carenado",
    "Cómo Instalar un Asiento en un Inodoro Carenado (Skirted) de Una Pieza",
    "Tutorial completo para montar anclajes Top-Mount en sanitarios cerrados de Kohler, TOTO y American Standard donde no caben las manos abajo.",
    ["Kit Anclaje Top-Mount Kohler", "TOTO THU651N Mounting Hardware"],
    ["tornillos superiores inodoro una pieza", "skirted toilet seat bolts", "tacos expansion usa"]
  ),
  info(
    "tapas-americanas-latam",
    "madera-moldeada-esmaltada-vs-polipropileno-clima-humedo",
    "asiento madera moldeada vs plastico humedad",
    "Madera Moldeada Esmaltada vs Polipropileno: ¿Cuál Resiste Más la Humedad?",
    "Explicamos por qué la madera comprimida es más cálida en invierno pero puede hincharse si se astilla en baños sin ventana.",
    ["Mayfair Linden 1848SLOW", "Kohler Cachet K-4636-0", "Bath Royale BR604"],
    ["tapa madera se hincha", "ventajas polipropileno wc", "europlast vs madera"]
  ),

  // =========================================================================
  // CLUSTER 4: tapas-universales-materiales (20 TX + 10 INFO = 30 | Day-1: 4 img + 0 TX + 2 INFO = 6)
  // =========================================================================
  tx(
    "tapas-universales-materiales",
    "top-ranking",
    "mejores-tapas-inodoro-universales-cierre-amortiguado",
    "mejores tapas de inodoro universales cierre amortiguado",
    "Mejores Tapas de Inodoro Universales con Cierre Amortiguado Calidad-Precio",
    "Ranking definitivo de asientos universales regulables en Duroplast con caída suave, bisagras inox 304 y botón Quick-Release en Amazon.",
    ["Wenko Samos Duroplast Easy-Close", "Tatay Optima Duroplast", "Croydex Flexi-Fix Universal", "Hibbent Forma D/O Duroplast", "Schütte Duroplast"],
    ["mejor tapa wc universal", "asiento inodoro cierre suave amazon", "tapa vater universal calidad precio"],
    {
      img: "Editorial wide photograph of a crisp white minimalist bathroom featuring a glossy universal soft-close toilet seat on a modern ceramic toilet beside folded cotton towels",
    }
  ),
  tx(
    "tapas-universales-materiales",
    "top-ranking",
    "mejores-tapas-wc-duroplast-antibacteriano",
    "mejores tapas inodoro duroplast",
    "Mejores Tapas de WC de Duroplast Antibacteriano que No Amarillean",
    "Comparamos las tapas de resina termoendurecible Duroplast más resistentes a arañazos, manchas amarillas y bacterias en Amazon.",
    ["Wenko Bergamo Duroplast", "Tatay Optima Duroplast", "Tiger Ramos Duroplast", "Bath Royale BR604"],
    ["tapa vater duroplast", "asiento inodoro antibacteriano", "duroplast alta densidad"],
    {
      img: "Macro studio-natural photograph showing the smooth porcelain-like glossy surface edge of a white Duroplast toilet seat catching soft diffused daylight in a clean modern bath",
    }
  ),
  tx(
    "tapas-universales-materiales",
    "product-type",
    "mejores-tapas-inodoro-forma-d-cierre-amortiguado",
    "mejores tapas inodoro forma d",
    "Mejores Tapas de Inodoro Forma D (Semicuadradas) con Caída Amortiguada",
    "Selección de tapas universales en U / Forma D con fijación superior para agujeros ciegos compatibles con Meridian, Emma, Subway y Sensea.",
    ["Wenko Samos Forma D", "Hibbent Tapa Forma D Duroplast", "Tiger Boston Forma D", "Schütte Forma D"],
    ["tapa wc forma d fijacion superior", "asiento inodoro en u", "tapa semicuadrada duroplast"],
    {
      img: "Overhead three-quarter architectural view of a sleek white D-shaped toilet seat mounted flush on a modern wall-hung toilet with warm limestone floor tiles",
    }
  ),
  tx(
    "tapas-universales-materiales",
    "product-type",
    "mejores-tapas-inodoro-cuadradas-fijacion-superior",
    "mejores tapas inodoro cuadradas universales",
    "Mejores Tapas de Inodoro Cuadradas Universales con Fijación Superior",
    "Las mejores tapas cuadradas regulables (135–175 mm) en Duroplast Soft-Close para inodoros geométricos tipo The Gap, Debba o Street.",
    ["Wenko Kos Cuadrada Duroplast", "Hibbent Tapa Cuadrada Quick-Release", "Schütte Square Duroplast", "Croydex Square Flexi-Fix"],
    ["tapa wc cuadrada universal", "asiento cuadrado cierre amortiguado", "tapa inodoro rectangular"],
    {
      img: "Minimalist geometric square-shaped white toilet seat photographed from a clean 45-degree side angle inside a bright Nordic concrete-and-oak bathroom",
    }
  ),
  tx(
    "tapas-universales-materiales",
    "product-type",
    "mejores-tapas-inodoro-ovaladas-forma-o-desmontables",
    "mejores tapas inodoro ovaladas forma o",
    "Mejores Tapas de Inodoro Ovaladas (Forma O) Desmontables Quick-Release",
    "Compara los mejores asientos ovalados clásicos con botón de extracción rápida para limpiar en segundos y bisagras inox que no se oxidan.",
    ["Wenko Prima Forma O", "Tatay Optima Ovalada", "Schütte Oval Duroplast", "Cornat Ovalada Soft-Close"],
    ["tapa wc ovalada universal", "asiento ovalado desmontable", "tapa forma o"]
  ),
  tx(
    "tapas-universales-materiales",
    "product-type",
    "mejores-tapas-inodoro-compactas-fondo-corto",
    "mejores tapas inodoro compactas cortas",
    "Mejores Tapas de Inodoro Compactas para WC de Fondo Corto (40–42.5 cm)",
    "Soluciones reales para inodoros cortos de baños pequeños donde las tapas universales estándar de 45 cm sobresalen peligrosamente.",
    ["Roca Meridian Compacto A8012AC00B", "Wenko Compact Duroplast", "Compatible Forma D Corta 41 cm"],
    ["tapa wc corta 40 cm", "asiento inodoro fondo reducido", "tapa baño pequeño"]
  ),
  tx(
    "tapas-universales-materiales",
    "product-type",
    "mejores-tapas-inodoro-madera-mdf-bambu-natural",
    "mejores tapas inodoro madera bambu",
    "Mejores Tapas de Inodoro de Madera MDF, Bambú Natural y Roble",
    "Comparativa de tapas cálidas al tacto en bambú antibacteriano, MDF lacado con bisagras de acero inoxidable y efecto madera nórdica.",
    ["Wenko Bahari Bambú Easy-Close", "Schütte Madera MDF Roble", "Tiger Impuls Madera", "Mayfair Linden Wood"],
    ["asiento wc madera natural", "tapa inodoro bambu opiniones", "tapa madera cierre amortiguado"]
  ),
  tx(
    "tapas-universales-materiales",
    "product-type",
    "mejores-tapas-inodoro-negras-mate-colores",
    "mejores tapas inodoro negras mate",
    "Mejores Tapas de Inodoro Negras Mate y de Colores para Baños Modernos",
    "Ranking de tapas en negro mate antihuellas, gris antracita y acabados piedra en Duroplast Soft-Close con bisagras oscuras o inox.",
    ["Wenko Tavola Negro Mate Duroplast", "Schütte Negro Mate Soft-Close", "Hibbent Forma D Negro Mate", "Tatay Negro"],
    ["asiento wc negro mate", "tapa inodoro gris antracita", "decoracion baño tapa negra"]
  ),
  tx(
    "tapas-universales-materiales",
    "product-type",
    "mejores-tapas-inodoro-economicas-menos-25-euros",
    "mejores tapas inodoro baratas buenas",
    "Mejores Tapas de Inodoro Económicas (< 25 € / $25) que No Se Mueven",
    "Las mejores opciones baratas para pisos de alquiler o segundos baños que mantienen buena fijación y resistencia sin gastar 60 €.",
    ["Tatay Standard Polipropileno", "Wenko Basic Termoplástico", "Bemis 500EC Económica", "Hibbent PP Soft-Close"],
    ["tapa vater barata buena", "asiento inodoro economico amazon", "tapa wc piso alquiler"]
  ),
  tx(
    "tapas-universales-materiales",
    "product-type",
    "mejores-tapas-inodoro-ultra-slim-extrafinas",
    "mejores tapas inodoro extrafinas slim",
    "Mejores Tapas de Inodoro Ultra-Slim (Extrafinas) de Diseño Minimalista",
    "Compara los asientos extrafinos tipo sándwich de solo 3–4 cm de perfil cerrado en Duroplast de alta densidad para baños de diseño.",
    ["Wenko Samos Ultra-Slim", "Ideal Standard Tesi Thin", "Grohe Euro Ceramic Slim", "Hibbent Slim Forma D"],
    ["tapa wc extrafina", "asiento slim duroplast", "tapa inodoro diseño plano"]
  ),
  tx(
    "tapas-universales-materiales",
    "product-type",
    "mejores-tapas-inodoro-reforzadas-heavy-duty-200kg",
    "mejores tapas inodoro reforzadas 200 kg",
    "Mejores Tapas de Inodoro Reforzadas Heavy-Duty (Soporte hasta 200 kg)",
    "Asientos extrarresistentes con herrajes pasantes de acero inoxidable macizo y cuatro topes de apoyo para máxima estabilidad y carga.",
    ["Bemis 7300SLEC Heavy-Duty", "Bath Royale BR604 180 kg", "Wenko Duroplast 200 kg", "Croydex Heavy Duty"],
    ["asiento inodoro bariatrico", "tapa wc personas con sobrepeso", "tapa inodoro no se rompe"]
  ),
  tx(
    "tapas-universales-materiales",
    "brand",
    "mejores-asientos-inodoro-wenko-amazon",
    "mejores tapas inodoro wenko",
    "Mejores Asientos de Inodoro Wenko en Amazon: Samos, Bergamo, Prima y Kos",
    "Guía completa de la marca alemana Wenko: cómo funciona su fijación Fix-Clip higiénica, qué serie elegir según forma y precios.",
    ["Wenko Samos Duroplast", "Wenko Bergamo Easy-Close", "Wenko Prima Ovalada", "Wenko Kos Cuadrada"],
    ["wenko easy close opiniones", "fix clip wenko", "catalogo tapas wenko"]
  ),
  tx(
    "tapas-universales-materiales",
    "brand",
    "mejores-tapas-wc-tatay-optima-boreal",
    "mejores tapas inodoro tatay",
    "Mejores Tapas de WC Tatay en Amazon: Optima, Boreal y Standard",
    "Análisis de los asientos fabricados en España por Tatay: diferencias entre Optima (Duroplast Soft-Close), Boreal y Standard (PP).",
    ["Tatay Optima Duroplast", "Tatay Boreal Soft-Close", "Tatay Standard Universal"],
    ["tatay optima opiniones", "asiento tatay cierre amortiguado", "tapa vater tatay medidas"]
  ),
  tx(
    "tapas-universales-materiales",
    "brand",
    "mejores-asientos-inodoro-schutte-tiger-duroplast",
    "tapas inodoro schutte y tiger",
    "Mejores Asientos de Inodoro Schütte y Tiger: Análisis de Calidad Alemana",
    "Comparamos las líneas Duroplast y madera de Schütte frente a Tiger (Boston, Ramos, Colar) en estabilidad de bisagras y acabados.",
    ["Schütte Duroplast Soft-Close", "Tiger Boston Duroplast", "Tiger Ramos Forma D"],
    ["schutte tapa wc opiniones", "asiento tiger boston", "marcas alemanas tapas inodoro"]
  ),
  tx(
    "tapas-universales-materiales",
    "single-product",
    "wenko-samos-bergamo-duroplast-analisis",
    "wenko samos bergamo duroplast",
    "Wenko Samos y Bergamo Duroplast Easy-Close: Análisis y Medidas Reales",
    "Evaluamos los dos superventas de Wenko en Amazon España: precisión del cierre Easy-Close, anclaje Fix-Clip y tolerancia de intereje.",
    ["Wenko Samos Duroplast", "Wenko Bergamo Duroplast", "Tatay Optima Duroplast"],
    ["wenko samos medidas", "wenko bergamo opiniones", "easy close fix clip"]
  ),
  tx(
    "tapas-universales-materiales",
    "single-product",
    "tatay-optima-duroplast-analisis-compatibilidad",
    "tatay optima duroplast analisis",
    "Tatay Optima Duroplast Caída Amortiguada: Opiniones y Compatibilidad",
    "Prueba a fondo de la Tatay Optima: tacto cerámico, rango de tornillos (130–175 mm), fijación superior y cómo rinde frente a Wenko.",
    ["Tatay Optima Duroplast Soft-Close", "Wenko Prima Duroplast", "Roca Victoria Compatible"],
    ["tatay optima medidas", "tapa tatay duroplast opiniones", "tatay caida amortiguada"]
  ),
  tx(
    "tapas-universales-materiales",
    "single-product",
    "croydex-flexi-fix-universal-analisis",
    "croydex flexi-fix tapa inodoro",
    "Croydex Flexi-Fix Universal: ¿Funciona la Bisagra que Nunca Se Afloja?",
    "Analizamos el ingenioso sistema adhesivo + tornillo de Croydex Flexi-Fix diseñado para erradicar definitivamente las tapas que bailan.",
    ["Croydex Flexi-Fix Oval Duroplast", "Croydex Flexi-Fix Forma D", "Wenko Fix-Clip"],
    ["croydex flexi fix opiniones", "tapa inodoro no se mueve nunca", "bisagra adhesiva wc"]
  ),
  tx(
    "tapas-universales-materiales",
    "single-product",
    "hibbent-asiento-forma-d-duroplast-analisis",
    "hibbent tapa inodoro forma d",
    "Hibbent Asiento de Inodoro Forma D Duroplast Quick-Release: Análisis",
    "Review detallada de una de las tapas Forma D con mejor nota calidad-precio en Amazon: tacos de agujero ciego, carga 175 kg y ajuste.",
    ["Hibbent Forma D Duroplast", "Hibbent Forma O Duroplast", "Wenko Samos Forma D"],
    ["hibbent duroplast opiniones", "tapa forma d amazon barata", "hibbent quick release"]
  ),
  tx(
    "tapas-universales-materiales",
    "vs-comparison",
    "duroplast-vs-termoplastico-vs-madera-mdf-tapa-wc",
    "duroplast vs termoplastico vs madera tapa inodoro",
    "Duroplast vs Termoplástico PP vs Madera MDF: Qué Material Elegir",
    "Comparativa técnica de dureza, sensación térmica, amarilleamiento, higiene y peso entre los 3 grandes materiales de tapas de inodoro.",
    ["Wenko Samos Duroplast", "Tatay Standard Polipropileno", "Wenko Bahari Bambú / MDF"],
    ["que material es mejor para tapa wc", "polipropileno vs duroplast", "ventajas duroplast"]
  ),
  tx(
    "tapas-universales-materiales",
    "vs-comparison",
    "wenko-easy-close-vs-tatay-optima-duelo",
    "wenko vs tatay tapa inodoro",
    "Wenko Easy-Close vs Tatay Optima: Duelo de Tapas Universales",
    "Comparamos punto por punto las dos marcas universales más vendidas en España en fijación superior, amortiguadores, peso y precio.",
    ["Wenko Bergamo Easy-Close", "Tatay Optima Duroplast"],
    ["wenko o tatay cual comprar", "comparativa tapas universales", "easy close vs soft close"]
  ),

  // CLUSTER 4 INFO (10)
  info(
    "tapas-universales-materiales",
    "que-formas-inodoro-existen-o-d-cuadrada-punta",
    "formas de inodoro o d cuadrada v",
    "Qué Formas de Inodoro Existen (O, D, Cuadrada, V y Compacta) y Cómo Reconocerla",
    "Guía visual de siluetas de porcelana sanitaria para clasificar tu WC al instante y acertar con la curvatura frontal del aro.",
    ["Wenko Samos Forma D", "Tatay Optima Forma O", "Wenko Kos Cuadrada"],
    ["diferencia forma o y forma d inodoro", "taza wc en u o en v", "como saber forma de mi vater"],
    { day1: true }
  ),
  info(
    "tapas-universales-materiales",
    "diferencia-tapa-envolvente-solapada-ultra-slim",
    "tapa envolvente vs slim inodoro",
    "Tapa Envolvente (Wrap-Over) vs Solapada vs Ultra-Slim: Qué Cambia",
    "Ventajas estéticas, higiénicas y de resistencia mecánica de cada perfil de tapa para baños modernos y clásicos.",
    ["Roca The Gap Envolvente", "Wenko Samos Ultra-Slim"],
    ["que es tapa envolvente wc", "tapa sandwich inodoro", "estetica asiento extrafino"],
    { day1: true }
  ),
  info(
    "tapas-universales-materiales",
    "por-que-tapa-inodoro-pesada-dura-mas",
    "peso ideal tapa inodoro duroplast",
    "Por Qué el Peso en Gramos Revela la Calidad Real de una Tapa de Inodoro",
    "Comparamos tapas ligeras de 900 g frente a asientos de Duroplast macizo de 2.2–2.6 kg en rigidez, aislamiento acústico y vida útil.",
    ["Wenko Bergamo Duroplast", "Bath Royale BR604"],
    ["cuanto pesa una tapa de duroplast", "tapa wc solida vs hueca", "calidad asiento inodoro"]
  ),
  info(
    "tapas-universales-materiales",
    "como-elegir-tapa-bano-estrecho-choca-mampara",
    "tapa inodoro choca mampara o lavabo",
    "Tapa de Inodoro en Baños Estrechos: Cómo Evitar que Choque al Subir",
    "Soluciones reales cuando el asiento golpea contra el mueble, radiador toallero o mampara: tapas compactas, perfiles slim y ajuste excéntrico.",
    ["Wenko Compact Duroplast", "Roca Meridian Compacto A8012AC00B"],
    ["tapa wc golpea cisterna", "baño pequeño medidas inodoro", "tapa no abre completa"]
  ),
  info(
    "tapas-universales-materiales",
    "como-limpiar-tapa-inodoro-negra-mate-sin-cal",
    "como limpiar tapa inodoro negra mate",
    "Cómo Limpiar una Tapa de Inodoro Negra Mate o de Madera sin Cercos de Cal",
    "Rutina química suave pH neutro y trucos de secado para evitar veladuras blancas de cal y brillos desiguales en acabados oscuros mate.",
    ["Wenko Tavola Negro Mate", "Wenko Bahari Bambú"],
    ["manchas blancas tapa negra wc", "cuidar asiento negro mate", "limpiar tapa madera wc"]
  ),
  info(
    "tapas-universales-materiales",
    "como-funciona-aditivo-antibacteriano-iso-22196-tapas",
    "tapas inodoro antibacterianas iso 22196",
    "Tapas de Inodoro Antibacterianas (ISO 22196): Marketing o Ciencia Real",
    "Explicamos cómo actúan los iones de plata integrados en resinas Duroplast/Supralit y qué hábitos de limpieza siguen siendo obligatorios.",
    ["Roca Supralit A801E50001", "Wenko Bergamo Duroplast"],
    ["iones de plata asiento wc", "higiene duroplast", "tapa antibacteriana funciona"]
  ),
  info(
    "tapas-universales-materiales",
    "que-es-resiwood-mdf-lacado-cuando-conviene",
    "que es resiwood tapas de inodoro",
    "Qué Es el Resiwood (MDF Hidrófugo Lacado) y Cuándo Conviene Comprarlo",
    "Ventajas e inconvenientes del tablero de alta densidad lacado frente al Duroplast en repuestos para modelos antiguos y colores especiales.",
    ["Compatible Resiwood Roca Dama Retro", "Compatible Resiwood Gala Loa"],
    ["resiwood vs duroplast", "tapas wc madera lacada", "durabilidad mdf baño"]
  ),
  info(
    "tapas-universales-materiales",
    "por-que-se-parten-asientos-inodoro-por-la-mitad",
    "por que se rompe la tapa del inodoro por la mitad",
    "Por Qué Se Parten los Asientos de Inodoro por la Mitad y Cómo Evitarlo",
    "La causa mecánica oculta (topes desnivelados que flexionan el aro) y qué materiales y apoyos de 4 puntos previenen fracturas súbitas.",
    ["Bath Royale BR604 Heavy-Duty", "Topes Amortiguadores Silicona WC"],
    ["tapa inodoro rajada", "topes asiento wc en el aire", "evitar rotura duroplast"]
  ),
  info(
    "tapas-universales-materiales",
    "que-mirar-antes-comprar-inodoro-nuevo-repuestos-tapa",
    "que inodoro comprar para no tener problemas con la tapa",
    "Qué Mirar Antes de Comprar un Inodoro Nuevo para No Sufrir con su Tapa",
    "Consejo de experto en reformas: cómo evitar quedar atrapado en cerámicas de formas raras cuyos recambios de tapa cuestan 150 €.",
    ["Grohe Bau Ceramic 39493000", "Roca The Gap Round A801D12001"],
    ["elegir inodoro facil repuesto", "intereje estandar reforma baño", "error al comprar sanitario"]
  ),
  info(
    "tapas-universales-materiales",
    "guia-tapas-inodoro-pisos-alquiler-airbnb-hoteles",
    "mejores tapas inodoro uso intensivo alquiler airbnb",
    "Tapas de Inodoro para Pisos de Alquiler y Airbnb: Qué Aguanta Más",
    "Qué combinación de material irrompible, bisagra pasante inox y extracción rápida reduce incidencias y tiempos de limpieza entre huéspedes.",
    ["Tatay Optima Duroplast", "Croydex Flexi-Fix", "Bemis 7300SLEC"],
    ["tapa wc resistente apartamentos turisticos", "desinfeccion asiento alquiler", "herraje antivandalico"]
  ),

  // =========================================================================
  // CLUSTER 5: tapas-bide-inteligentes (20 TX + 16 INFO = 36 | Day-1: 4 img + 0 TX + 3 INFO = 7)
  // =========================================================================
  tx(
    "tapas-bide-inteligentes",
    "top-ranking",
    "mejores-tapas-wc-bide-electronico-smart-seat",
    "mejores tapas wc bide electronico",
    "Mejores Tapas de WC con Bidé Electrónico (Asientos Japoneses Smart)",
    "Comparativa experta de los mejores asientos bidé con agua caliente instantánea, secado por aire y calefacción: TOTO, Bio Bidet, Brondell y VOVO.",
    ["TOTO Washlet C5 SW3084", "Bio Bidet Bliss BB-2000", "Brondell Swash 1400", "Alpha Bidet JX2", "VOVO Stylement VB-4000SE"],
    ["tapa inodoro japonesa amazon", "asiento bide electrico", "smart seat wc opiniones"],
    {
      img: "Luxury modern Japanese-style bathroom featuring a sleek white electronic bidet toilet seat with minimalist side control profile and soft ambient warm glow",
    }
  ),
  tx(
    "tapas-bide-inteligentes",
    "top-ranking",
    "mejores-bides-acoplables-sin-electricidad",
    "mejores bides acoplables sin electricidad",
    "Mejores Bidés Acoplables para Inodoro Sin Electricidad Calidad-Precio",
    "Transforma tu inodoro actual en bidé por menos de 45 €/$ sin obras ni enchufes: comparativa de LUXE Bidet NEO, Samodra Ultra-Slim y Brondell.",
    ["LUXE Bidet NEO 120", "LUXE Bidet NEO 185", "Samodra Bidé Ultra-Slim 5mm", "Brondell Ecoseat S101"],
    ["bide acoplable inodoro amazon", "bide mecanico agua fria", "accesorio bide wc sin obra"],
    {
      img: "Clean realistic close-up of a slim white mechanical non-electric bidet attachment neatly installed beneath a white toilet seat with minimalist chrome dial in a bright bath",
    }
  ),
  tx(
    "tapas-bide-inteligentes",
    "single-product",
    "toto-washlet-c5-analisis-compatibilidad",
    "toto washlet c5 analisis",
    "TOTO Washlet C5 (SW3084): Análisis, Premist, Secado y Compatibilidad",
    "Evaluación completa del TOTO Washlet C5: tecnología Premist antiadherente, varilla autolimpiante Ewater+, mando inalámbrico y medidas.",
    ["TOTO Washlet C5 SW3084#01", "TOTO Washlet C2 SW3074#01", "TOTO Washlet K300 SW3036#01"],
    ["toto washlet c5 opiniones", "medidas toto washlet c5", "toto sw3084 compatibilidad"],
    {
      img: "Sleek white Japanese electronic Washlet bidet seat mounted on a clean porcelain toilet with soft daylight, crisp architectural ceramic textures and minimalist spa styling",
    }
  ),
  tx(
    "tapas-bide-inteligentes",
    "single-product",
    "bio-bidet-bliss-bb2000-analisis-opiniones",
    "bio bidet bliss bb-2000 analisis",
    "Bio Bidet Bliss BB-2000: Análisis de Presión Hydro-Flush y Agua Infinita",
    "Por qué el Bio Bidet BB-2000 lidera en potencia de chorro y calentador híbrido sin fin: análisis técnico, boquilla inox y compatibilidad.",
    ["Bio Bidet Bliss BB-2000 Elongated", "Bio Bidet BB-2000 Round", "Brondell Swash 1400"],
    ["bio bidet bb2000 opiniones", "mejor bide presion fuerte", "asiento bide calentador hibrido"],
    {
      img: "Contemporary sunlit bathroom showing a contoured white luxury electronic bidet seat with gentle warm LED nightlight glow against pale travertine wall tiles",
    }
  ),
  tx(
    "tapas-bide-inteligentes",
    "single-product",
    "toto-washlet-c2-rg-lite-analisis-completo",
    "toto washlet c2 rg lite",
    "TOTO Washlet C2 (y RG Lite 220V Europa): Análisis del Acceso a TOTO",
    "Analizamos el modelo de entrada de TOTO con panel lateral integrado para América (C2 120V) y su equivalente europeo 220V (Washlet RG Lite).",
    ["TOTO Washlet C2 SW3074#01", "TOTO Washlet RG Lite TCF34120GEU", "TOTO Washlet C5 SW3084#01"],
    ["toto washlet 220v españa", "toto washlet c2 vs c5", "washlet rg lite opiniones"]
  ),
  tx(
    "tapas-bide-inteligentes",
    "single-product",
    "toto-washlet-k300-analisis-calentador-instantaneo",
    "toto washlet k300 analisis",
    "TOTO Washlet K300 (SW3036): Análisis del Perfil Slim Agua Instantánea",
    "Todo sobre el TOTO Washlet K300: diseño ultradelgado sin depósito trasero, agua tibia ilimitada al segundo y memoria para 2 usuarios.",
    ["TOTO Washlet K300 SW3036#01", "TOTO Washlet C5 SW3084#01", "Alpha Bidet JX2"],
    ["toto k300 opiniones", "washlet slim calentador instantaneo", "toto k300 vs c5"]
  ),
  tx(
    "tapas-bide-inteligentes",
    "single-product",
    "bio-bidet-bb1000-slimtwo-analisis",
    "bio bidet bb-1000 slimtwo",
    "Bio Bidet Supreme BB-1000 y SlimTwo: Análisis y Diferencias en Amazon",
    "Comparamos el veterano BB-1000 de chorro terapéutico con el moderno SlimTwo de perfil bajo y luz nocturna para elegir bien.",
    ["Bio Bidet Supreme BB-1000", "Bio Bidet SlimTwo", "Bio Bidet Bliss BB-2000"],
    ["bio bidet slimtwo opiniones", "bb1000 vs bb2000", "bide electrico luz nocturna"]
  ),
  tx(
    "tapas-bide-inteligentes",
    "single-product",
    "brondell-swash-1400-analisis-boquillas-inox",
    "brondell swash 1400 analisis",
    "Brondell Swash 1400 Luxury: Análisis de Doble Boquilla Inox y Confort",
    "Evaluamos el tope de gama de Brondell: doble varilla de acero inoxidable, tapa resistente para sentarse encima, secador y desodorizador.",
    ["Brondell Swash 1400 Elongated", "Brondell Swash 1400 Round", "TOTO Washlet K300"],
    ["brondell swash 1400 opiniones", "bide electronico tapa resistente", "brondell vs toto"]
  ),
  tx(
    "tapas-bide-inteligentes",
    "single-product",
    "brondell-swash-se400-ecoseat-s101-analisis",
    "brondell swash se400 ecoseat s101",
    "Brondell Swash SE400 y Ecoseat S101: Eléctrico Económico vs Mecánico",
    "Comparamos la opción eléctrica asequible Swash SE400 con el asiento bidé integrado sin electricidad Ecoseat S101 de Brondell.",
    ["Brondell Swash SE400", "Brondell Ecoseat S101 Non-Electric", "Brondell Swash CL1700"],
    ["brondell ecoseat s101 opiniones", "asiento bide sin electricidad integrado", "swash se400"]
  ),
  tx(
    "tapas-bide-inteligentes",
    "single-product",
    "alpha-bidet-jx2-ux-pearl-analisis",
    "alpha bidet jx2 analisis",
    "Alpha Bidet JX2 y UX Pearl: Análisis del Asiento Ultra-Slim Sin Tanque",
    "Por qué Alpha Bidet JX2 sorprende en relación calidad-precio con luz LED, boquilla de aluminio, agua tibia continua y 3 años de garantía.",
    ["Alpha Bidet JX2 Elongated", "Alpha Bidet UX Pearl", "TOTO Washlet K300"],
    ["alpha bidet jx2 opiniones", "bide electronico garantia larga", "alpha jx2 vs toto k300"]
  ),
  tx(
    "tapas-bide-inteligentes",
    "single-product",
    "smartbidet-sb1000-analisis-calidad-precio",
    "smartbidet sb-1000 analisis",
    "SmartBidet SB-1000WE: Análisis del Asiento Bidé Electrónico Asequible",
    "Review honesta del SmartBidet SB-1000 con mando a distancia, secador de aire caliente y 5 niveles de temperatura a precio contenido.",
    ["SmartBidet SB-1000WE Elongated", "SmartBidet SB-1000WR Round", "Brondell Swash SE400"],
    ["smartbidet sb 1000 opiniones", "tapa bide electrica barata", "smartbidet compatibilidad"]
  ),
  tx(
    "tapas-bide-inteligentes",
    "single-product",
    "vovo-stylement-vb4000se-tcb090sa-analisis",
    "vovo stylement asiento bide",
    "VOVO Stylement VB-4000SE (Corea): Análisis con Esterilización UV LED",
    "Evaluamos el asiento bidé surcoreano VOVO Stylement con desinfección ultravioleta de la taza, agua instantánea y versión 220V/120V.",
    ["VOVO Stylement VB-4000SE", "VOVO Stylement VB-6000SE", "VOVO TCB-090SA Smart Toilet"],
    ["vovo stylement opiniones", "asiento bide luz uv", "vovo 220v españa"]
  ),
  tx(
    "tapas-bide-inteligentes",
    "single-product",
    "kohler-purewarmth-asiento-calefactable-analisis",
    "kohler purewarmth asiento calefactable",
    "Kohler PureWarmth (K-10349): Análisis del Asiento Calefactable sin Bidé",
    "Para quienes solo desean asiento templado en invierno y luz nocturna regulable por app sin modificar la fontanería del agua.",
    ["Kohler PureWarmth K-10349-0", "Kohler Cachet K-4636-0", "Brondell Swash SE400"],
    ["tapa inodoro calefactable", "asiento wc caliente invierno", "kohler purewarmth opiniones"]
  ),
  tx(
    "tapas-bide-inteligentes",
    "single-product",
    "luxe-bidet-neo-120-analisis-instalacion",
    "luxe bidet neo 120 analisis",
    "LUXE Bidet NEO 120: Análisis del Bidé Acoplable Más Vendido de Amazon",
    "Comprobamos por qué el LUXE Bidet NEO 120 acumula decenas de miles de reseñas: válvula metálica, autolimpieza y montaje en 15 minutos.",
    ["LUXE Bidet NEO 120", "LUXE Bidet NEO 120 Plus", "Samodra Ultra-Slim 5mm"],
    ["luxe bidet neo 120 opiniones", "instalar luxe bidet neo 120", "bide agua fria barato"]
  ),
  tx(
    "tapas-bide-inteligentes",
    "single-product",
    "luxe-bidet-neo-185-neo-320-agua-caliente",
    "luxe bidet neo 185 neo 320",
    "LUXE Bidet NEO 185 y NEO 320: Doble Boquilla y Agua Caliente sin Enchufe",
    "Cómo logra el LUXE NEO 320 ofrecer agua templada conectándose al latiguillo caliente del lavabo, frente al NEO 185 de agua fresca.",
    ["LUXE Bidet NEO 320", "LUXE Bidet NEO 185", "LUXE Bidet NEO 320 Plus"],
    ["bide acoplable agua caliente sin electricidad", "luxe bidet neo 320 opiniones", "neo 185 doble boquilla"]
  ),
  tx(
    "tapas-bide-inteligentes",
    "single-product",
    "samodra-bide-acoplable-ultra-slim-analisis",
    "samodra bide acoplable ultra slim",
    "Samodra Bidé Acoplable Ultra-Slim (5 mm): Análisis del Rey en Amazon.es",
    "Por qué el perfil ultrafino de 5 mm de Samodra evita que la tapa de tu inodoro quede levantada atrás, con toma europea 3/8\" incluida.",
    ["Samodra Bidé Ultra-Slim 5mm", "Hibbent Bidé Ultra-Slim", "LUXE Bidet NEO 185"],
    ["samodra bide opiniones", "bide acoplable 3/8 españa", "bide fino no levanta tapa"]
  ),
  tx(
    "tapas-bide-inteligentes",
    "product-type",
    "mejores-inodoros-inteligentes-completos-smart-toilet",
    "mejores inodoros inteligentes completos amazon",
    "Mejores Inodoros Inteligentes Completos (Smart Toilets) en Amazon",
    "Comparativa de sanitarios japoneses todo-en-uno con apertura automática, descarga sin contacto y bidé integrado: Woodbridge, Horow y VOVO.",
    ["Woodbridge T-0008 Smart Toilet", "Horow T05 / T38 Smart Toilet", "VOVO Stylement TCB-090SA", "Roca In-Wash Inspira"],
    ["inodoro inteligente precio", "wc japones completo", "smart toilet amazon"]
  ),
  tx(
    "tapas-bide-inteligentes",
    "brand",
    "mejores-asientos-inodoro-toto-washlet-softclose",
    "mejores asientos toto washlet",
    "Guía de Asientos TOTO: Washlet C2, C5, K300, S7A y SoftClose SS114",
    "Compara toda la escalera de productos TOTO en Amazon para elegir según tu presupuesto, tipo de calentador y voltaje de tu país.",
    ["TOTO Washlet C5 SW3084", "TOTO Washlet K300 SW3036", "TOTO Washlet C2 SW3074", "TOTO SoftClose SS114"],
    ["comparativa modelos toto washlet", "toto s7a vs k300", "precio toto washlet"]
  ),
  tx(
    "tapas-bide-inteligentes",
    "vs-comparison",
    "toto-washlet-c5-vs-bio-bidet-bb2000-vs-brondell-1400",
    "toto washlet c5 vs bio bidet bb-2000 vs brondell 1400",
    "TOTO Washlet C5 vs Bio Bidet BB-2000 vs Brondell Swash 1400",
    "Comparativa definitiva de los 3 grandes asientos electrónicos: calentador, presión real, resistencia de la tapa y mando a distancia.",
    ["TOTO Washlet C5 SW3084", "Bio Bidet Bliss BB-2000", "Brondell Swash 1400"],
    ["mejor bide electronico gama alta", "toto vs bio bidet", "brondell vs bio bidet"]
  ),
  tx(
    "tapas-bide-inteligentes",
    "vs-comparison",
    "bide-electronico-washlet-vs-bide-mecanico-sin-electricidad",
    "bide electronico vs bide sin electricidad",
    "Tapa Bidé Electrónica vs Bidé Mecánico Sin Electricidad: Cuál Comprar",
    "Analizamos coste inicial, consumo eléctrico, confort en invierno, espacio y facilidad de montaje para decidir qué sistema encaja contigo.",
    ["TOTO Washlet C5", "LUXE Bidet NEO 120", "Samodra Ultra-Slim 5mm"],
    ["merece la pena bide electrico", "bide agua fria vs caliente", "diferencia washlet y bide acoplable"]
  ),

  // CLUSTER 5 INFO (16 — Google Trends powerhouse!)
  info(
    "tapas-bide-inteligentes",
    "adios-al-bide-tradicional-espacio-ganado-tapa-bide",
    "quitar bide y poner tapa wc bide",
    "Adiós al Bidé Tradicional: Cuánto Espacio Ganas con una Tapa Bidé",
    "La tendencia #1 en reformas de baños pequeños en España y Latinoamérica: libera hasta 60 cm útiles sin renunciar al lavado con agua.",
    ["Samodra Bidé Ultra-Slim 5mm", "TOTO Washlet RG Lite 220V"],
    ["tendencia quitar bide baño", "sustituir bide por wc japones", "ganar espacio baño pequeño"],
    { day1: true }
  ),
  info(
    "tapas-bide-inteligentes",
    "requisitos-electricos-instalar-tapa-bide-electronica",
    "requisitos electricos enchufe tapa wc japonesa",
    "Requisitos Eléctricos para Instalar una Tapa WC Bidé (Enchufe e IPX4)",
    "Distancia reglamentaria a la ducha, protección diferencial 30 mA, toma de tierra y potencia en vatios que exige un asiento electrónico.",
    ["TOTO Washlet C5", "VOVO Stylement VB-4000SE"],
    ["necesita enchufe inodoro inteligente", "enchufe cerca del wc normativa", "proteccion gfci ipx4 baño"],
    { day1: true }
  ),
  info(
    "tapas-bide-inteligentes",
    "como-conectar-toma-agua-t-bide-3-8-vs-7-8",
    "como conectar toma de agua en t bide inodoro",
    "Cómo Conectar la Toma de Agua en T de un Bidé (3/8\" Europa vs 7/8\" USA)",
    "Paso a paso sin fugas: identifica la rosca de tu llave de escuadra o cisterna y evita el error clásico de diámetro entre Europa y América.",
    ["Samodra Bidé Ultra-Slim 3/8\"", "LUXE Bidet NEO 120", "Adaptador T Latón 3/8 a 7/8"],
    ["rosca 3/8 vs 7/8 bide", "instalar valvula t inodoro", "cinta teflon junta goma bide"],
    { day1: true }
  ),
  info(
    "tapas-bide-inteligentes",
    "como-llevar-enchufe-inodoro-sin-obra-mayor",
    "poner enchufe cerca inodoro sin obra",
    "Cómo Llevar una Toma Eléctrica Segura junto al Inodoro sin Obra Mayor",
    "Opciones limpias y legales (canaleta estanca desde el lavabo, derivación desde caja de registro) para alimentar un Washlet sin picar azulejos.",
    ["TOTO Washlet K300", "Brondell Swash SE400"],
    ["instalar enchufe wc sin picar pared", "alargador para bide es seguro", "preinstalacion smart toilet"]
  ),
  info(
    "tapas-bide-inteligentes",
    "presion-agua-minima-maxima-tapa-bide-bares-psi",
    "presion agua necesaria tapa bide wc",
    "Qué Presión de Agua (Bares / PSI) Necesita una Tapa WC Bidé",
    "Qué ocurre en pisos altos con poca presión (< 1 bar) o viviendas con golpe de ariete (> 6 bar) y qué regulador protege el solenoide.",
    ["TOTO Washlet C5", "LUXE Bidet NEO 185"],
    ["baja presion agua bide", "reductor presion entrada wc", "bares minimos washlet"]
  ),
  info(
    "tapas-bide-inteligentes",
    "inodoro-inteligente-completo-vs-tapa-bide-acoplable",
    "inodoro inteligente completo vs tapa bide acoplable",
    "Inodoro Inteligente Completo vs Tapa Bidé Acoplable: Coste, Obra y Averías",
    "Comparamos presupuesto total, facilidad de reparación a 7 años vista y estética para ayudarte a decidir si cambiar solo la tapa o todo el WC.",
    ["Woodbridge T-0008 Smart Toilet", "TOTO Washlet K300", "Bio Bidet BB-2000"],
    ["smart toilet o asiento bide", "ventajas tapa inteligente acoplable", "precio reforma wc japones"]
  ),
  info(
    "tapas-bide-inteligentes",
    "calentador-instantaneo-vs-deposito-consumo-electrico-bide",
    "consumo electrico tapa inodoro inteligente",
    "Calentador Instantáneo vs Depósito en Tapas Bidé: Consumo Real al Mes",
    "Calculamos los kWh reales en tu factura eléctrica del modo Eco, el asiento calefactado y la diferencia entre agua tibia continua o de tanque.",
    ["TOTO Washlet K300", "Alpha Bidet JX2", "TOTO Washlet C5"],
    ["cuanto gasta luz un wc japones", "calentador ceramico vs tanque bide", "modo eco washlet"]
  ),
  info(
    "tapas-bide-inteligentes",
    "bide-acoplable-levanta-tapa-topes-compensadores",
    "bide acoplable levanta tapa solucion topes",
    "Por Qué un Bidé Acoplable Levanta la Tapa y Cómo Poner Topes Compensadores",
    "Si tu asiento queda inclinado y cruje tras montar un bidé mecánico, instalar 4 topes elevadores de silicona evita que se parta el aro.",
    ["Topes Compensadores Silicona Bidé", "Samodra Ultra-Slim 5mm"],
    ["hueco asiento con bide acoplable", "seat bumpers bidet", "evitar que se rompa tapa con bide"]
  ),
  info(
    "tapas-bide-inteligentes",
    "que-inodoros-no-son-compatibles-con-tapa-bide",
    "inodoros no compatibles con tapa bide",
    "Qué Tazas de Inodoro NO Son Compatibles con una Tapa Bidé Electrónica",
    "Checklist de las 4 incompatibilidades críticas: tazas cuadradas muy cortas, curva francesa trasera, distancia < 3.5 cm al tanque y cisternas ocultas sin llave accesible.",
    ["Samodra Ultra-Slim 5mm", "TOTO Washlet C5"],
    ["medidas minimas instalar washlet", "tapa bide en inodoro cuadrado", "compatibilidad smart seat"]
  ),
  info(
    "tapas-bide-inteligentes",
    "como-conectar-agua-caliente-lavabo-bide-mecanico",
    "conectar agua caliente bide mecanico sin electricidad",
    "Cómo Conectar Agua Caliente del Lavabo a un Bidé Mecánico Sin Enchufe",
    "Guía paso a paso para tender el tubo flexible desde la llave de agua caliente del lavabo hasta un LUXE Bidet NEO 320 de forma discreta.",
    ["LUXE Bidet NEO 320", "Brondell Swash Thinline Agua Caliente"],
    ["instalar luxe bidet neo 320", "agua tibia bide sin luz", "distancia lavabo a wc bide"]
  ),
  info(
    "tapas-bide-inteligentes",
    "como-descalcificar-boquillas-filtro-tapa-bide",
    "como limpiar descalcificar boquilla tapa bide",
    "Cómo Descalcificar las Boquillas y el Filtro de Entrada de tu Tapa Bidé",
    "Mantenimiento semestral indispensable en zonas de agua dura para evitar pérdida de presión en el chorro y obstrucción de válvulas.",
    ["Filtro de Agua en Línea para Bidé", "TOTO Washlet C5"],
    ["limpiar filtro entrada washlet", "cal en bide electronico", "mantenimiento asiento japones"]
  ),
  info(
    "tapas-bide-inteligentes",
    "beneficios-medicos-lavado-agua-frente-papel-higienico",
    "beneficios medicos bide inodoro hemorroides posparto",
    "Beneficios Médicos del Asiento Bidé (Hemorroides, Posparto y Piel Sensible)",
    "Por qué proctólogos y ginecólogos recomiendan lavado suave con agua templada y secado por aire frente a la fricción del papel seco.",
    ["Bio Bidet Bliss BB-2000", "TOTO Washlet C5"],
    ["bide para hemorroides", "higiene posparto tapa bide", "agua templada vs papel"]
  ),
  info(
    "tapas-bide-inteligentes",
    "cuanto-papel-higienico-ahorra-asiento-bide-ano",
    "cuanto papel higienico ahorra un bide",
    "Cuánto Papel Higiénico y Dinero Ahorra una Familia al Año con Bidé",
    "Cálculo realista para hogares de 2 a 4 personas: reducción del 70–80% en rollos, menor riesgo de atascos y plazo de amortización.",
    ["LUXE Bidet NEO 120", "Samodra Ultra-Slim 5mm"],
    ["ahorro bide acoplable", "sostenibilidad agua vs papel higienico", "amortizar tapa bide"]
  ),
  info(
    "tapas-bide-inteligentes",
    "diferencia-voltaje-120v-vs-220v-washlet-importacion",
    "toto washlet 110v en 220v transformador",
    "Voltaje 110V (América) vs 220V (España/Cono Sur): Peligro al Importar Washlets",
    "Por qué un calentador de agua de 1,300 W a 120V exige transformadores gigantes y cómo comprar directamente la versión de voltaje nativa de tu país.",
    ["TOTO Washlet RG Lite 220V", "VOVO Stylement 220V/120V"],
    ["comprar washlet europa 220v", "transformador para bide electrico", "frecuencia 50hz 60hz washlet"]
  ),
  info(
    "tapas-bide-inteligentes",
    "solucion-fallos-comunes-tapa-bide-electronica",
    "fallos tapa bide electronica no sale agua",
    "Fallos Comunes en Tapas Bidé Electrónicas: No Sale Agua, Agua Fría o Pitidos",
    "Diagnóstico rápido de las 6 averías más habituales: sensor de piel capacitivo, filtro obstruido, reinicio del enchufe diferencial y pilas del mando.",
    ["Filtro de Agua Bidé", "TOTO Washlet C5"],
    ["sensor asiento washlet no detecta", "bide electrico no calienta", "resetear toto washlet"]
  ),
  info(
    "tapas-bide-inteligentes",
    "que-es-inodoro-rimless-sin-brida-asiento-inteligente",
    "que es inodoro rimless sin brida ventajas",
    "Qué Es un Inodoro Rimless (Sin Brida) y Por Qué Combina Mejor con Smart Seats",
    "Cómo cambia la geometría del borde superior sin reborde interior al instalar un asiento moderno o una tapa bidé y cómo evitar salpicaduras.",
    ["Roca The Gap Round Rimless", "Ideal Standard Tesi Aquablade", "Grohe Bau Ceramic"],
    ["inodoro sin brida ventajas", "rimless salpica agua", "tapa para wc rimless"]
  ),

  // =========================================================================
  // CLUSTER 6: bisagras-herrajes-repuestos (10 TX + 12 INFO = 22 | Day-1: 2 img + 0 TX + 2 INFO = 4)
  // =========================================================================
  tx(
    "bisagras-herrajes-repuestos",
    "top-ranking",
    "mejores-bisagras-universales-acero-inoxidable-wc",
    "mejores bisagras tapa inodoro acero inoxidable",
    "Mejores Bisagras Universales de Acero Inoxidable para Tapa de Inodoro",
    "Ranking de juegos de bisagras en acero inox 304 regulables 360°, con fijación superior o inferior, para rescatar tu tapa sin cambiarla entera.",
    ["Kit Bisagras Universales Inox 304", "Wenko Kit Fijación Fix-Clip", "Kit Bisagras Excéntricas Quick-Release"],
    ["bisagras wc acero inoxidable", "recambio bisagras tapa vater", "herrajes tapa inodoro"],
    {
      img: "Macro studio tabletop photograph of gleaming brushed 304 stainless steel toilet seat hinges, rubber expansion bungs and mounting washers neatly arranged on pale stone",
    }
  ),
  tx(
    "bisagras-herrajes-repuestos",
    "product-type",
    "mejores-tacos-tornillos-agujeros-ciegos-inodoro",
    "tacos expansion agujeros ciegos inodoro",
    "Mejores Tacos y Tornillos de Expansión para Agujeros Ciegos de Inodoro",
    "Los mejores juegos de tacos de goma EPDM con casquillo de latón y anclajes metálicos basculantes para fijar tapas desde arriba sin acceso inferior.",
    ["Tacos Expansión Goma Latón Inox 14mm", "Anclajes Basculantes Metálicos WC", "Kit Fijación Superior Universal"],
    ["tornillos fijacion superior wc", "tacos goma tapa inodoro", "anclaje inodoro carenado"],
    {
      img: "Clean overhead editorial close-up of black rubber expansion plugs with brass threaded inserts and stainless bolts arranged on a bright alabaster ceramic counter",
    }
  ),
  tx(
    "bisagras-herrajes-repuestos",
    "product-type",
    "mejores-amortiguadores-caida-amortiguada-repuesto",
    "repuesto amortiguador tapa inodoro soft close",
    "Mejores Kits de Amortiguadores Soft-Close (Damper) de Repuesto",
    "Compara kits de bisagras con amortiguador rotativo hidráulico de repuesto para devolver la caída lenta a tapas que golpean la taza.",
    ["Kit Bisagras Soft-Close Universal", "Cartuchos Damper Rotativos L/R", "Kit Roca Caída Amortiguada AI0001200R"],
    ["cambiar amortiguador tapa wc", "bisagra freno caida inodoro", "repuesto soft close amazon"]
  ),
  tx(
    "bisagras-herrajes-repuestos",
    "product-type",
    "mejores-bisagras-compatibles-tapas-roca",
    "bisagras compatibles tapas roca",
    "Mejores Bisagras Originales y Compatibles para Tapas Roca",
    "Guía de compra de herrajes específicos para Roca Dama Senso, Victoria, Meridian, The Gap y Hall (referencias oficiales AI000 y compatibles inox).",
    ["Roca AI0001200R Bisagras Soft-Close", "Roca AI0002500R Bisagras Inox", "Kit Compatible Roca Dama Senso"],
    ["bisagras roca dama senso", "bisagras roca victoria", "repuesto herraje roca"]
  ),
  tx(
    "bisagras-herrajes-repuestos",
    "product-type",
    "mejores-topes-amortiguadores-goma-asiento-wc",
    "topes goma asiento inodoro adhesivos",
    "Mejores Topes Amortiguadores de Silicona y Goma para Asiento de WC",
    "Selección de topes de repuesto (encajables y adhesivos 3M) y elevadores para nivelar asientos que cojean o compensar bidés acoplables.",
    ["Topes Silicona Adhesivos 3M WC", "Kit Topes Compensadores Bidé", "Topes Encajables Universales"],
    ["gomas tapa inodoro repuesto", "patas goma aro wc", "amortiguador adhesivo tapa"]
  ),
  tx(
    "bisagras-herrajes-repuestos",
    "product-type",
    "mejores-llaves-tubulares-tuercas-asiento-wc",
    "llave para apretar tornillos tapa inodoro",
    "Mejores Llaves Tubulares para Tuercas de Tapa de Inodoro y Grifería",
    "Las herramientas de fontanería que llegan a tuercas mariposa escondidas detrás de la taza sin dejarte los nudillos contra la pared.",
    ["Llave Multiusos Fregadero y WC 8 en 1", "Llave Tubular Tuerca Mariposa WC", "Rothenberger Llave Instalación"],
    ["herramienta apretar tuerca wc", "llave mariposa asiento inodoro", "llave fontanero espacios estrechos"]
  ),
  tx(
    "bisagras-herrajes-repuestos",
    "product-type",
    "mejores-duchas-higienicas-mano-grifo-bide-wc",
    "mejores duchas higienicas wc grifo bide",
    "Mejores Duchas Higiénicas de Mano (Grifo Bidé / Shattaf) para WC",
    "Alternativa mural en acero inoxidable 304 con llave de corte antirretorno para limpiar sin ocupar espacio en la taza ni cambiar la tapa.",
    ["Ducha Higiénica Inox 304 con Válvula", "Grohe Tempesta-F Trigger Spray 30", "Tatay Kit Ducha Higiénica WC"],
    ["grifo bide wc amazon", "shattaf acero inoxidable", "ducha mano inodoro sin fugas"]
  ),
  tx(
    "bisagras-herrajes-repuestos",
    "single-product",
    "kit-oficial-roca-bisagras-ai0001200r-analisis",
    "kit bisagras roca ai0001200r",
    "Kit Oficial Roca Bisagras Caída Amortiguada (AI0001200R): Compatibilidad",
    "En qué modelos Roca encaja exactamente el kit oficial AI0001200R frente a AI0002500R y cómo instalarlo sin forzar los amortiguadores.",
    ["Roca AI0001200R", "Roca AI0002500R", "Kit Bisagras Inox Compatible Roca"],
    ["ai0001200r compatibilidad", "repuesto bisagras roca the gap", "bisagras originales roca"]
  ),
  tx(
    "bisagras-herrajes-repuestos",
    "single-product",
    "bemis-mayfair-kit-tornillos-sta-tite-repuesto",
    "kit tornillos repuesto bemis sta-tite",
    "Kit de Tornillos Repuesto Bemis / Mayfair STA-TITE y Top-Mount",
    "Cuándo comprar únicamente el kit de pernos STA-TITE o Top-Mount para fijar de nuevo tu asiento Bemis, Mayfair o Kohler en 5 minutos.",
    ["Bemis STA-TITE Replacement Hardware Kit", "Bemis Top-Tite Bolt Kit", "Kohler Anchor Kit"],
    ["repuesto pernos bemis", "tornillos plastico nylon sanitario", "kit fijacion sta tite"]
  ),
  tx(
    "bisagras-herrajes-repuestos",
    "vs-comparison",
    "bisagras-acero-inoxidable-304-vs-zinc-cromado-vs-nylon",
    "bisagras acero inoxidable vs zinc vs nylon wc",
    "Bisagras Acero Inoxidable 304 vs Zinc Cromado vs Nylon: Cuál No Se Oxida",
    "Probamos la corrosión frente a orina y humedad del baño: por qué el zamak cromado barato se pica en 8 meses frente al AISI 304 y nylon.",
    ["Kit Bisagras Acero Inox 304", "Kit Pernos Nylon Antióxido", "Wenko Fix-Clip Inox"],
    ["bisagras wc que no se oxidan", "zamak vs acero inoxidable baño", "tornillos plastico o metal inodoro"]
  ),

  // CLUSTER 6 INFO (12)
  info(
    "bisagras-herrajes-repuestos",
    "como-instalar-tapa-inodoro-agujeros-ciegos-paso-a-paso",
    "como instalar tapa inodoro agujeros ciegos",
    "Cómo Instalar una Tapa de Inodoro con Agujeros Ciegos Paso a Paso",
    "Aprende el truco del pre-apriete en tacos de expansión de goma para que queden firmes en el primer intento sin hundirse dentro de la porcelana.",
    ["Tacos Expansión Fijación Superior 14mm", "Wenko Samos Forma D"],
    ["poner tapa wc fijacion superior", "tacos goma inodoro se salen", "instalar tapa sin acceso inferior"],
    { day1: true }
  ),
  info(
    "bisagras-herrajes-repuestos",
    "como-quitar-tapa-inodoro-tornillos-oxidados-gripados",
    "como quitar tornillos oxidados tapa inodoro",
    "Cómo Quitar Tornillos Oxidados o Pasados de Rosca de un Inodoro sin Romperlo",
    "4 métodos ordenados de menor a mayor intervención: aceite penetrante, protección con cinta de carrocero, mini-sierra para metal y multiherramienta.",
    ["Llave Multiusos Tuercas WC", "Kit Bisagras Acero Inox 304"],
    ["tuerca oxidada tapa vater", "cortar tornillo inodoro sin rayar", "sacar bisagra atascada wc"],
    { day1: true }
  ),
  info(
    "bisagras-herrajes-repuestos",
    "por-que-tapa-inodoro-se-mueve-como-fijarla",
    "por que se mueve la tapa del inodoro solucion",
    "Por Qué Se Mueve la Tapa del Inodoro y Cómo Fijarla Definitivamente",
    "Solución a las 3 causas reales del baile lateral: falta de arandela de fricción de goma, agujero cerámico sobredimensionado y tuerca sin freno.",
    ["Arandelas Antideslizantes y Tacos Inox", "Croydex Flexi-Fix"],
    ["tapa wc baila", "asiento inodoro flojo", "arandela goma antideslizante bisagra"]
  ),
  info(
    "bisagras-herrajes-repuestos",
    "como-reparar-tapa-caida-amortiguada-cae-golpe",
    "reparar tapa inodoro caida amortiguada cae rapido",
    "Cómo Reparar una Tapa con Caída Amortiguada que Ahora Cae de Golpe",
    "Diagnóstico del cartucho hidráulico vencido: cómo extraer el eje, identificar el tipo de damper y decidir si cambiar bisagras o asiento.",
    ["Kit Bisagras Soft-Close Universal", "Kit Roca AI0001200R"],
    ["tapa soft close rota", "arreglar cierre suave wc", "amortiguador tapa inodoro falla"]
  ),
  info(
    "bisagras-herrajes-repuestos",
    "como-ajustar-bisagras-excentricas-360-tapa-wc",
    "como regular bisagras excentricas tapa inodoro",
    "Cómo Ajustar Bisagras Excéntricas 360° cuando la Tapa Queda Adelantada",
    "Aprende a girar los discos excéntricos para ganar hasta ±20 mm en largo y centrar el contorno de la tapa al ras de la cerámica.",
    ["Kit Bisagras Excéntricas Inox 304", "Wenko Bergamo Duroplast"],
    ["tapa inodoro sobresale delante", "centrar asiento wc", "ajuste excentrico bisagra"]
  ),
  info(
    "bisagras-herrajes-repuestos",
    "por-que-tapa-inodoro-no-se-queda-levantada-sola",
    "por que la tapa del inodoro no se queda levantada",
    "Por Qué la Tapa del Inodoro Cae Hacia Delante y No Se Queda Levantada",
    "El ángulo de inclinación crítico contra la cisterna: cómo retrasar 10 mm las excéntricas o añadir un tope de tanque para que se sostenga.",
    ["Topes de Silicona para Cisterna", "Kit Bisagras Excéntricas"],
    ["tapa wc se baja sola", "asiento inodoro golpea cisterna", "solucion tapa cae adelante"]
  ),
  info(
    "bisagras-herrajes-repuestos",
    "como-sacar-tacos-goma-hundidos-agujero-ciego",
    "sacar taco goma caido dentro inodoro",
    "Cómo Quitar Tacos de Goma Hundidos o Partidos en el Agujero Ciego del WC",
    "Qué pasa si un taco cae al interior hueco de la cerámica (no bloquea el desagüe) y cómo extraerlo o instalar uno nuevo sin desmontar la taza.",
    ["Tacos Expansivos Metálicos Basculantes", "Tacos Goma EPDM 14mm"],
    ["se cayo taco goma dentro wc", "quitar taco expansion atascado", "agujero ciego tapado"]
  ),
  info(
    "bisagras-herrajes-repuestos",
    "nunca-empujes-tapa-soft-close-como-funciona-damper",
    "como funciona cierre amortiguado tapa inodoro",
    "Nunca Empujes una Tapa Soft-Close: Cómo Funciona su Amortiguador Interno",
    "La física del fluido de silicona de alta viscosidad dentro del damper rotativo y por qué empujarla con la mano revienta sus retenes.",
    ["Kit Bisagras Soft-Close Universal", "Tatay Optima Duroplast"],
    ["por que se estropea caida amortiguada", "cuanto dura soft close", "damper rotativo wc"]
  ),
  info(
    "bisagras-herrajes-repuestos",
    "tapa-soft-close-baja-muy-lento-invierno-solucion",
    "tapa inodoro cierre suave baja muy lento frio",
    "Por Qué la Tapa Soft-Close Baja Muy Lento en Invierno y Cómo Revisarla",
    "Efecto de la temperatura en el aceite de silicona del cartucho, limpieza de ejes con cal acumulada y cuándo es señal de agarrotamiento.",
    ["Kit Bisagras Soft-Close", "Lubricante de Silicona Pura"],
    ["tapa wc se queda a medias", "lubricar bisagra soft close", "cierre suave atascado"]
  ),
  info(
    "bisagras-herrajes-repuestos",
    "como-desatascar-boton-extraccion-rapida-quick-release",
    "boton quitar tapa inodoro atascado cal",
    "Cómo Desatascar el Botón Quick-Release de tu Tapa de Inodoro por Cal",
    "Truco seguro con vinagre blanco tibio y cepillo de cerdas suaves para liberar el muelle interior del pulsador sin forzar las pestañas.",
    ["Kit Bisagras Quick-Release Inox", "Wenko Fix-Clip"],
    ["no puedo sacar tapa desmontable", "pulsador bisagra wc bloqueado", "descalcificar bisagras wc"]
  ),
  info(
    "bisagras-herrajes-repuestos",
    "tacos-goma-expansiva-vs-anclajes-basculantes-metalicos",
    "tacos goma vs anclajes metalicos agujeros ciegos",
    "Tacos de Goma Expansiva vs Anclajes Metálicos Basculantes: Cuál Agarra Más",
    "Comparativa práctica de fuerza de extracción, diámetro de agujero requerido (14–16 mm) y resistencia a la corrosión en sanitarios carenados.",
    ["Anclajes Basculantes Acero Inox 304", "Tacos Goma EPDM con Latón"],
    ["mejor taco para agujero ciego wc", "taco paraguas inodoro", "fijacion superior resistente"]
  ),
  info(
    "bisagras-herrajes-repuestos",
    "par-apriete-seguro-porcelana-vitrificada-no-agrietar",
    "cuanto apretar tornillos tapa inodoro porcelana",
    "Par de Apriete Seguro sobre Porcelana: Cómo No Agrietar la Taza al Montar",
    "Por qué apretar a tope con llave metálica sin arandela de goma puede fisurar el esmalte cerámico y cuál es el punto exacto de fijación.",
    ["Arandelas Goma EPDM para WC", "Llave Tubular Plástico WC"],
    ["se puede romper inodoro apretando tapa", "orden arandelas tapa wc", "evitar grietas ceramica"]
  ),

  // =========================================================================
  // CLUSTER 7: tapas-infantiles-elevadores (10 TX + 12 INFO = 22 | Day-1: 2 img + 1 TX + 2 INFO = 5)
  // =========================================================================
  tx(
    "tapas-infantiles-elevadores",
    "top-ranking",
    "mejores-tapas-inodoro-familiares-reductor-infantil",
    "mejores tapas inodoro familiares reductor infantil",
    "Mejores Tapas de Inodoro Familiares 2 en 1 con Reductor Infantil Magnético",
    "Ranking de asientos familiares con aro infantil integrado sujeto por imán a la tapa, cierre amortiguado y desenganche rápido en Amazon.",
    ["Wenko Secura Familiar 2 en 1", "Hibbent Tapa Familiar Magnética Duroplast", "Schütte Family Soft-Close", "Mayfair NextStep2 2-en-1"],
    ["tapa wc adultos y niños", "asiento inodoro doble aro magnetico", "tapa familiar cierre suave"],
    {
      img: "Warm family-friendly modern white bathroom featuring a dual-ring 2-in-1 adult and child magnetic toilet seat neatly mounted on a porcelain toilet with soft daylight",
    }
  ),
  tx(
    "tapas-infantiles-elevadores",
    "top-ranking",
    "mejores-elevadores-inodoro-adultos-mayores",
    "mejores elevadores de inodoro adultos mayores",
    "Mejores Elevadores de Inodoro para Adultos Mayores y Prótesis de Cadera",
    "Comparamos los elevadores ortopédicos más seguros de 10 y 15 cm con tapa y reposabrazos abatibles: Drive Medical, Invacare y Mobiclinic.",
    ["Drive Medical RTL12027RA", "Invacare Aquatec 90", "Mobiclinic Elevador con Brazos", "Kohler Hyten K-25875"],
    ["alza wc ancianos amazon", "elevador inodoro operacion cadera", "asiento elevado wc ortopedico"],
    {
      img: "Bright accessible contemporary bathroom showing a sturdy ergonomic white raised toilet seat with clean padded support armrests mounted securely on a ceramic toilet",
    }
  ),
  tx(
    "tapas-infantiles-elevadores",
    "single-product",
    "drive-medical-rtl12027ra-elevador-analisis",
    "drive medical rtl12027ra elevador inodoro",
    "Drive Medical RTL12027RA Elevador con Brazos Desmontables: Análisis",
    "Análisis técnico del elevador ortopédico más vendido en Amazon: bloqueo frontal sin herramientas, altura +12.7 cm y compatibilidad.",
    ["Drive Medical RTL12027RA", "Drive Medical 12066 Elevador con Tapa", "Invacare Aquatec 90"],
    ["drive medical elevador opiniones", "elevador wc con brazos desmontables", "alza inodoro bloqueo seguro"],
    { day1: true }
  ),
  tx(
    "tapas-infantiles-elevadores",
    "product-type",
    "mejores-reductores-wc-infantiles-con-escalera",
    "mejores reductores wc con escalera niños",
    "Mejores Reductores de WC Infantiles con Escalera Plegable Antideslizante",
    "Comparamos los asientos entrenadores con peldaño regulable, asas ergonómicas y protector antisalpicaduras más seguros en Amazon.",
    ["Jool Baby Folding Potty Ladder", "Munchkin Sturdy Potty Trainer", "KikkaBoo Reductor Escalera Plegable"],
    ["escalera inodoro niños", "reductor vater con escalon", "entrenador baño niños"]
  ),
  tx(
    "tapas-infantiles-elevadores",
    "product-type",
    "mejores-reductores-inodoro-portatiles-viaje-ninos",
    "mejores reductores wc portatiles viaje",
    "Mejores Reductores de Inodoro Portátiles y Plegables de Viaje para Niños",
    "Asientos plegables con ventosas antideslizantes y bolsa lavable que caben en cualquier mochila para baños públicos, hoteles y aeropuertos.",
    ["Jool Baby Folding Travel Potty", "Potette Plus 2 en 1 Viaje", "OXO Tot 2-en-1 Go Potty"],
    ["adaptador wc plegable viaje", "orinal portatil niños", "reductor baño publico"]
  ),
  tx(
    "tapas-infantiles-elevadores",
    "product-type",
    "mejores-elevadores-wc-reposabrazos-abatibles-tapa",
    "elevador inodoro con reposabrazos y tapa",
    "Mejores Elevadores de WC con Reposabrazos Abatibles y Tapa (10 y 15 cm)",
    "Selección de alzas atornilladas directas a la taza con brazos abatibles para transferencias laterales desde silla de ruedas y estética limpia.",
    ["Invacare Aquatec 90000", "Mobiclinic Elevador Abatible 10 cm", "Careboda Elevador 15 cm"],
    ["alza wc atornillada con tapa", "elevador inodoro silla de ruedas", "elevador 10 cm vs 15 cm"]
  ),
  tx(
    "tapas-infantiles-elevadores",
    "product-type",
    "mejores-asientos-inodoro-acolchados-blandos-mayores",
    "mejores asientos inodoro acolchados blandos",
    "Mejores Asientos de Inodoro Acolchados y Blandos para Personas Mayores",
    "Alivio de presión isquiática para pieles frágiles o largas estancias en el baño: espuma viscoelástica termosellada fácil de desinfectar.",
    ["Bemis Soft Padded Toilet Seat", "Wenko Asiento Acolchado Universal", "Drive Medical Cojín Elevador Blando"],
    ["tapa wc acolchada blanda", "asiento inodoro antiescaras", "tapa blanda baño mayores"]
  ),
  tx(
    "tapas-infantiles-elevadores",
    "single-product",
    "invacare-aquatec-90-elevador-analisis",
    "invacare aquatec 90 elevador inodoro",
    "Invacare Aquatec 90 / 90000 Elevador con Tapa: Análisis y Ajuste",
    "Evaluamos la robustez clínica alemana de Invacare Aquatec: montaje directo en los orificios del WC, carga de 120 kg y limpieza.",
    ["Invacare Aquatec 90 (10 cm)", "Invacare Aquatec 90000 con Brazos", "Drive Medical RTL12027RA"],
    ["invacare aquatec opiniones", "elevador wc atornillado", "alza inodoro 10 cm con tapa"]
  ),
  tx(
    "tapas-infantiles-elevadores",
    "single-product",
    "babybjorn-reductor-wc-ajustable-analisis",
    "babybjorn reductor wc analisis",
    "BabyBjörn Reductor de WC Ajustable (058021): Análisis y Compatibilidad",
    "Por qué la rueda inferior de ajuste milimétrico de BabyBjörn evita que el reductor se deslice en casi cualquier tapa adulta.",
    ["BabyBjörn Reductor WC 058021", "BabyBjörn Taburete Antideslizante", "Jool Baby Potty Seat"],
    ["reductor babybjorn opiniones", "mejor adaptador wc bebe", "babybjorn encaja en roca"]
  ),
  tx(
    "tapas-infantiles-elevadores",
    "vs-comparison",
    "tapa-2-en-1-reductor-integrado-vs-reductor-portatil-escalon",
    "tapa 2 en 1 infantil vs reductor con escalera",
    "Tapa 2 en 1 con Reductor Magnético vs Reductor con Escalón: Cuál Conviene",
    "Comparamos espacio en el baño, autonomía del niño de 2 a 5 años, higiene y durabilidad cuando los niños crecen.",
    ["Mayfair NextStep2 2-en-1", "Wenko Secura Familiar", "Jool Baby Escalera WC"],
    ["tapa familiar o reductor suelto", "ventajas asiento doble infantil", "quitar pañal mejor reductor"]
  ),

  // CLUSTER 7 INFO (12)
  info(
    "tapas-infantiles-elevadores",
    "que-altura-elevador-inodoro-elegir-5-10-15-cm-cadera",
    "que altura de elevador de inodoro elegir cadera",
    "Qué Altura de Elevador de Inodoro Elegir (5, 10 o 15 cm) tras Operación de Cadera",
    "Regla ortopédica de los 90° de flexión de cadera según la estatura del paciente y la altura actual de tu sanitario en centímetros.",
    ["Drive Medical RTL12027RA", "Invacare Aquatec 90", "Kohler Hyten K-25875"],
    ["altura alza wc protesis cadera", "elevador 10 o 15 cm", "medir altura inodoro ancianos"],
    { day1: true }
  ),
  info(
    "tapas-infantiles-elevadores",
    "cuando-pasar-orinal-reductor-inodoro-infantil",
    "cuando pasar del orinal al reductor de inodoro",
    "Cuándo Pasar del Orinal al Reductor de Inodoro: Señales y Apoyo Plantar",
    "Guía práctica de control de esfínteres: por qué los pies nunca deben colgar en el aire y cómo elegir la altura del taburete infantil.",
    ["BabyBjörn Reductor WC 058021", "BabyBjörn Taburete Antideslizante"],
    ["edad usar reductor wc", "niño miedo al inodoro grande", "apoyo pies baño niños"],
    { day1: true }
  ),
  info(
    "tapas-infantiles-elevadores",
    "elevador-inodoro-en-taza-cuadrada-compacta-roca",
    "elevador de inodoro para taza cuadrada roca",
    "¿Encaja un Elevador de Inodoro en una Taza Cuadrada (Roca The Gap / Dama)?",
    "Qué modelos de alzas universales fallan en sanitarios cuadrados modernos y qué sistemas atornillados o de pinzas regulables sí fijan sin bailar.",
    ["Invacare Aquatec 90", "Mobiclinic Elevador Universal"],
    ["alza wc inodoro cuadrado", "elevador para roca the gap", "fijacion elevador taza moderna"]
  ),
  info(
    "tapas-infantiles-elevadores",
    "elevador-con-reposabrazos-vs-marco-apoyo-independiente",
    "elevador wc con brazos vs marco seguridad inodoro",
    "Elevador con Reposabrazos vs Marco de Apoyo Independiente: Seguridad Real",
    "Cuándo basta un elevador acoplado a la taza y cuándo la fragilidad o peso del usuario exige un marco con patas apoyadas directamente al suelo.",
    ["Drive Medical RTL12027RA", "Marco de Seguridad Inodoro con Patas"],
    ["barras apoyo inodoro mayores", "riesgo vuelco elevador wc", "seguridad baño dependencia"]
  ),
  info(
    "tapas-infantiles-elevadores",
    "evitar-pellizcos-infantiles-tapa-inodoro-soft-close",
    "evitar pellizcos niños tapa inodoro",
    "Cómo Evitar Pellizcos Infantiles con Tapas Pesadas en el Baño",
    "Por qué las tapas de madera o Duroplast sin amortiguación causan lesiones en dedos pequeños y cómo solucionarlo con cierre suave o 2 en 1.",
    ["Wenko Secura Familiar Soft-Close", "Mayfair NextStep2"],
    ["seguridad niños baño wc", "tapa cae sobre dedos", "cierre lento niños"]
  ),
  info(
    "tapas-infantiles-elevadores",
    "como-limpiar-desinfectar-elevador-ortopedico-wc",
    "como limpiar elevador inodoro ortopedico",
    "Cómo Limpiar y Desinfectar un Elevador de Inodoro sin Degradar las Gomas",
    "Protocolo de higiene diaria para evitar olores en la junta entre el elevador y la porcelana y mantener intactas las mordazas de sujeción.",
    ["Invacare Aquatec 90", "Drive Medical RTL12027RA"],
    ["limpieza alza wc mayores", "quitar olor elevador inodoro", "desinfeccion espuma wc"]
  ),
  info(
    "tapas-infantiles-elevadores",
    "tapas-inodoro-bariatricas-sobrepeso-herrajes-seguros",
    "asiento inodoro personas con sobrepeso bariatrico",
    "Asientos de Inodoro para Personas con Sobrepeso: Qué Herrajes Resisten",
    "Por qué el punto débil no suele ser el aro sino los tornillos plásticos o tacos de goma, y cómo reforzar la fijación para cargas altas.",
    ["Bemis 7300SLEC Heavy-Duty", "Bath Royale BR604"],
    ["tapa wc carga maxima 200 kg", "bisagras reforzadas inodoro", "asiento ancho comodo"]
  ),
  info(
    "tapas-infantiles-elevadores",
    "como-elegir-tapa-familiar-2-en-1-segun-medidas",
    "medidas tapa inodoro familiar 2 en 1",
    "Cómo Elegir una Tapa Familiar 2 en 1 que Encaje en tu Taza Europea o USA",
    "Revisa largo, forma (O, D o Elongated) y potencia del imán para que el aro infantil no caiga al subir la tapa principal.",
    ["Wenko Secura Familiar", "Hibbent Tapa Familiar Forma D", "Mayfair NextStep2"],
    ["tapa familiar forma d", "iman reductor infantil", "desmontar aro infantil cuando crezca"]
  ),
  info(
    "tapas-infantiles-elevadores",
    "adaptar-bano-personas-mayores-sin-obra-inodoro",
    "adaptar inodoro personas mayores sin obra",
    "Cómo Adaptar la Zona del Inodoro para Personas Mayores sin Hacer Obra",
    "Combinación práctica de elevador estético o con brazos, asidero de pared, tapa bidé para autonomía higiénica y luz nocturna automática.",
    ["Kohler Hyten K-25875", "Drive Medical RTL12027RA", "TOTO Washlet C5"],
    ["bano seguro tercera edad", "autonomia baño ancianos", "accesibilidad wc sin reforma"]
  ),
  info(
    "tapas-infantiles-elevadores",
    "como-quitar-aro-infantil-tapa-2-en-1-cuando-crecen",
    "quitar reductor tapa familiar 2 en 1",
    "Cómo Retirar el Aro Infantil de una Tapa 2 en 1 cuando los Niños Crecen",
    "Cómo aprovechar el asiento adulto varios años más extrayendo limpiamente el inserto infantil sin dañar las bisagras ni dejar huecos.",
    ["Mayfair NextStep2", "Hibbent Tapa Familiar"],
    ["duracion tapa inodoro infantil", "desmontar aro pequeño wc", "tapa evolutiva baño"]
  ),
  info(
    "tapas-infantiles-elevadores",
    "reductor-infantil-antideslizante-protector-salpicaduras",
    "reductor wc niño protector salpicaduras",
    "Protector Antisalpicaduras y Topes Antideslizantes en Reductores Infantiles",
    "Detalles ergonómicos que marcan la diferencia en la higiene diaria con niños pequeños y evitan manchas fuera de la taza.",
    ["BabyBjörn Reductor WC 058021", "Jool Baby Potty Seat"],
    ["adaptador wc niños varones", "evitar salpicaduras baño niños", "reductor suave vs rigido"]
  ),
  info(
    "tapas-infantiles-elevadores",
    "asiento-elevado-con-bide-compatibilidad-mayores",
    "se puede poner bide con elevador de inodoro",
    "¿Se Puede Instalar un Bidé Acoplable Junto a un Elevador de Inodoro?",
    "Compatibilidades reales entre elevadores ortopédicos y asientos bidé electrónicos o duchas higiénicas de mano para personas con movilidad reducida.",
    ["Kohler Hyten K-25875", "Grohe Tempesta-F Ducha Higiénica", "TOTO Washlet C5"],
    ["bide para ancianos con elevador", "higiene intima movilidad reducida", "alza wc y bide"]
  ),

  // =========================================================================
  // CLUSTER 8: instalacion-mantenimiento-bano (4 TX + 20 INFO = 24 | Day-1: 0 img + 0 TX + 4 INFO = 4)
  // =========================================================================
  tx(
    "instalacion-mantenimiento-bano",
    "top-ranking",
    "mejores-taburetes-fisiologicos-inodoro-squatty-potty",
    "mejores taburetes fisiologicos inodoro squatty potty",
    "Mejores Taburetes Fisiológicos para Inodoro (Squatty Potty y Bambú)",
    "Comparativa de taburetes ergonómicos de 18 cm (7\") y 23 cm (9\") en polímero y bambú plegable para mejorar la postura a 35° en el WC.",
    ["Squatty Potty Original 7\"", "Squatty Potty Bambú Plegable", "Taburete Fisiológico Plegable Universal"],
    ["banquito fisiologico baño", "squatty potty altura 7 o 9", "taburete wc estreñimiento"]
  ),
  tx(
    "instalacion-mantenimiento-bano",
    "product-type",
    "mejores-luces-nocturnas-led-sensor-inodoro",
    "mejores luces led sensor inodoro",
    "Mejores Luces Nocturnas LED con Sensor de Movimiento para Inodoro",
    "Las mejores luces LED cálidas y RGB recargables o a pilas que se cuelgan del borde de la taza para iluminar el baño de madrugada sin desvelarte.",
    ["Chunace Luz LED Inodoro Sensor", "IllumiBowl Luz Nocturna WC", "Luz LED Recargable USB-C WC"],
    ["luz nocturna vater amazon", "led sensor movimiento taza baño", "iluminacion nocturna wc"]
  ),
  tx(
    "instalacion-mantenimiento-bano",
    "product-type",
    "mejores-escobillas-silicona-desincrustantes-pomez-wc",
    "mejores escobillas silicona y piedra pomez wc",
    "Mejores Escobillas de Silicona Antibacteriana y Piedra Pómez para WC",
    "Selección de herramientas de higiene moderna para dejar la porcelana impecable sin salpicaduras ni rayar el esmalte antes de estrenar tapa.",
    ["Joseph Joseph Flex Escobilla Silicona", "OXO Good Grips Escobilla WC", "Piedra Pómez con Mango Desincrustante"],
    ["escobilla wc silicona buena", "quitar sarro taza piedra pomez", "limpieza higiene inodoro"]
  ),
  tx(
    "instalacion-mantenimiento-bano",
    "product-type",
    "mejores-mecanismos-descarga-doble-cisterna-roca-geberit",
    "mejores mecanismos descarga cisterna roca geberit",
    "Mejores Mecanismos de Descarga Doble (Roca D2D y Geberit 290) para Renovar tu WC",
    "Aprovecha el cambio de tapa para actualizar una cisterna que pierde agua con los kits universales más fiables y silenciosos de Amazon.",
    ["Geberit Serie 290 Descarga Doble", "Roca D2D Mecanismo Universal", "Fominaya Válvula Llenado Silenciosa"],
    ["mecanismo cisterna universal", "cambiar descargador roca", "valvula silenciosa wc"]
  ),

  // CLUSTER 8 INFO (20 — High-volume & Google Trends evergreen guides!)
  info(
    "instalacion-mantenimiento-bano",
    "como-medir-taza-inodoro-comprar-tapa-paso-a-paso",
    "como medir tapa inodoro paso a paso",
    "Cómo Medir una Taza de Inodoro Paso a Paso (Cotas A, B y C Exactas)",
    "Tutorial definitivo para tomar el ancho máximo, el largo desde los ejes de fijación y la distancia entre tornillos sin cometer ni un milímetro de error.",
    ["Wenko Samos Duroplast", "Tatay Optima Duroplast"],
    ["medidas tapa vater como tomar", "largo ancho intereje wc", "guia medir sanitario"],
    { day1: true }
  ),
  info(
    "instalacion-mantenimiento-bano",
    "como-quitar-manchas-amarillas-tapa-inodoro-sin-danarla",
    "como quitar manchas amarillas tapa inodoro",
    "Cómo Quitar Manchas Amarillas de la Tapa del Inodoro sin Dañar el Brillo",
    "Qué funciona realmente según el material (pasta de bicarbonato y peróxido vs luz solar) y por qué la lejía pura empeora el amarilleamiento.",
    ["Wenko Bergamo Duroplast", "Piedra Pómez Desincrustante WC"],
    ["blanquear tapa vater amarilla", "manchas orina debajo asiento wc", "quitar amarillo plastico baño"],
    { day1: true }
  ),
  info(
    "instalacion-mantenimiento-bano",
    "por-que-tapa-inodoro-se-vuelve-amarilla-o-morada",
    "por que la tapa del inodoro se pone morada o amarilla",
    "Por Qué la Tapa del Inodoro Se Pone Amarilla, Rosada o Morada por Debajo",
    "Explicación científica de las manchas amarillas por vapores de cloro, el biofilm rosado Serratia marcescens y las misteriosas manchas moradas.",
    ["Roca Supralit A801E50001", "Wenko Duroplast Antibacteriano"],
    ["tapa wc azul morada embarazo", "bacteria rosa baño", "vapores lejia amarillean tapa"],
    { day1: true }
  ),
  info(
    "instalacion-mantenimiento-bano",
    "efecto-pluma-aerosol-tirar-cadena-tapa-abierta",
    "tirar de la cadena con la tapa abierta bacterias",
    "El Efecto Pluma de Aerosol: Qué Pasa al Tirar de la Cadena con la Tapa Abierta",
    "Estudios con láser de partículas demuestran hasta dónde llegan las microgotas en tu baño y por qué cerrar la tapa Soft-Close protege tus cepillos.",
    ["Tatay Optima Soft-Close", "Wenko Samos Duroplast"],
    ["cerrar tapa wc antes de tirar cadena", "aerosoles inodoro higiene", "higiene cuarto de baño"],
    { day1: true }
  ),
  info(
    "instalacion-mantenimiento-bano",
    "productos-quimicos-nunca-usar-tapa-duroplast-supralit",
    "productos prohibidos limpiar tapa inodoro duroplast",
    "Qué Productos Químicos NUNCA Debes Usar en una Tapa de Duroplast o Supralit",
    "Por qué el salfumán, el ácido clorhídrico, la lejía concentrada con tapa cerrada y los estropajos verdes arruinan la resina y pican las bisagras inox.",
    ["Wenko Samos Duroplast", "Roca Supralit A801E50001"],
    ["lejia estropea tapa wc", "limpiador seguro duroplast", "bisagras oxidadas por vapores"]
  ),
  info(
    "instalacion-mantenimiento-bano",
    "como-hacer-plantilla-papel-inodoro-antiguo",
    "como hacer plantilla tapa inodoro antiguo",
    "Cómo Hacer una Plantilla en Papel o Cartón de tu Inodoro en 5 Minutos",
    "Técnica exacta de calco perimetral y marcado de centros de tornillos para comprar repuestos a medida de sanitarios antiguos sin modelo visible.",
    ["Compatible Resiwood a Medida", "Wenko Universal Duroplast"],
    ["dibujar molde taza wc", "calcar forma inodoro", "medir sanitario descatalogado"]
  ),
  info(
    "instalacion-mantenimiento-bano",
    "como-cambiar-tapa-inodoro-fijacion-inferior-tuerca-mariposa",
    "como cambiar tapa inodoro fijacion inferior",
    "Cómo Cambiar una Tapa de Inodoro Tradicional con Tuerca Mariposa Inferior",
    "Guía paso a paso desde el desmontaje y limpieza de la porcelana hasta el centrado perfecto y apriete manual sin herramientas pesadas.",
    ["Tatay Optima Duroplast", "Llave Tubular Tuerca Mariposa WC"],
    ["montar tapa vater tradicional", "instalar asiento wc paso a paso", "tuerca mariposa inodoro"]
  ),
  info(
    "instalacion-mantenimiento-bano",
    "como-limpiar-zona-oculta-bajo-bisagras-inodoro",
    "como limpiar debajo bisagras tapa inodoro",
    "Cómo Limpiar y Desinfectar a Fondo la Zona Oculta Bajo las Bisagras",
    "El punto que acumula el 80% de los malos olores en un WC: cómo desmontar el asiento Quick-Release, sanear las juntas y secar bien los ejes.",
    ["Wenko Fix-Clip Quick-Release", "Joseph Joseph Escobilla Silicona"],
    ["olor orina tornillos inodoro", "limpieza profunda asiento wc", "desinfectar bisagras vater"]
  ),
  info(
    "instalacion-mantenimiento-bano",
    "eliminar-olor-orina-incrustado-juntas-tornillos-wc",
    "quitar olor a orina persistente inodoro",
    "Cómo Eliminar el Olor Persistente a Orina en Juntas y Tornillos del WC",
    "Cuándo el olor viene de las arandelas porosas o del sellado inferior de silicona y cómo usar limpiadores enzimáticos y silicona antimoho.",
    ["Limpiador Enzimático Baño", "Kit Bisagras Acero Inox 304"],
    ["baño huele a pis aunque este limpio", "cambiar juntas tapa inodoro", "silicona base wc"]
  ),
  info(
    "instalacion-mantenimiento-bano",
    "cada-cuantos-anos-cambiar-tapa-inodoro-higiene",
    "cada cuanto cambiar la tapa del inodoro",
    "Cada Cuántos Años Conviene Cambiar la Tapa del Inodoro por Higiene",
    "Señales claras de fin de vida útil (microfisuras que atrapan bacterias, desgaste de topes, fatiga de bisagras) y frecuencia en hogares nuevos o de alquiler.",
    ["Wenko Bergamo Duroplast", "Tatay Optima Duroplast"],
    ["vida util tapa wc", "cuando renovar asiento baño", "higiene piso nuevo inodoro"]
  ),
  info(
    "instalacion-mantenimiento-bano",
    "como-quitar-tinte-pelo-esmalte-tapa-inodoro-blanca",
    "quitar tinte pelo tapa inodoro blanca",
    "Cómo Quitar Manchas de Tinte Capilar o Autobronceador de un Asiento Blanco",
    "Solventes seguros según tipo de resina (alcohol isopropílico, pasta de bicarbonato o agua oxigenada en crema) sin opacar el acabado.",
    ["Wenko Samos Duroplast", "Kohler Cachet K-4636-0"],
    ["mancha tinte en asiento wc", "limpiar esmalte uñas duroplast", "recuperar blanco tapa vater"]
  ),
  info(
    "instalacion-mantenimiento-bano",
    "como-desincrustar-sarro-anillo-cal-taza-inodoro",
    "quitar sarro y anillo de cal taza inodoro",
    "Cómo Desincrustar el Sarro y el Anillo de Cal del WC sin Rayar el Esmalte",
    "Método seguro con ácido cítrico y piedra pómez húmeda para dejar la cerámica reluciente el mismo día que estrenas tapa nueva.",
    ["Piedra Pómez con Mango WC", "Joseph Joseph Flex Escobilla"],
    ["quitar cal fondo inodoro", "mancha marron agua dura wc", "piedra pomez raya porcelana"]
  ),
  info(
    "instalacion-mantenimiento-bano",
    "evitar-oxido-bisagras-ventilacion-condensacion-bano",
    "evitar que se oxiden las bisagras del inodoro",
    "Por Qué Se Oxidan las Bisagras del Inodoro y Cómo Prevenirlo en Baños Húmedos",
    "El impacto de la condensación sin extractor, el cloro atrapado bajo la tapa cerrada y la elección real de acero inoxidable AISI 304.",
    ["Kit Bisagras Acero Inox 304", "Wenko Fix-Clip Inox"],
    ["quitar oxido bisagras wc", "humedad baño corrosion acero", "ventilar baño sin ventana"]
  ),
  info(
    "instalacion-mantenimiento-bano",
    "ergonomia-postural-inodoro-angulo-35-grados-taburete",
    "postura correcta inodoro angulo 35 grados",
    "Ergonomía en el Inodoro (Ángulo de 35°): Qué Dice la Ciencia del Taburete",
    "Cómo relaja el músculo puborrectal elevar los pies 18–23 cm frente a la postura sentada a 90° y cómo elegir la altura según tu inodoro.",
    ["Squatty Potty Original 7\"", "Squatty Potty Bambú Plegable"],
    ["beneficios taburete fisiologico", "postura cuclillas wc", "altura ideal banquito baño"]
  ),
  info(
    "instalacion-mantenimiento-bano",
    "tendencias-renovacion-banos-2026-2027-asientos-smart",
    "tendencias baños 2026 inodoros tapas slim bide",
    "Tendencias de Baños 2026–2027: Asientos Ultra-Slim, Rimless y Smart WC",
    "Resumen de las innovaciones más buscadas en Google Trends: adiós al bidé tradicional, acabados mate, descarga silenciosa y cisternas ocultas.",
    ["TOTO Washlet K300", "Wenko Tavola Negro Mate", "Roca Ona A801E12001"],
    ["reforma baño moderno tendencias", "estetica spa minimalista baño", "inodoro moderno 2026"]
  ),
  info(
    "instalacion-mantenimiento-bano",
    "renovar-bano-antiguo-menos-60-euros-sin-obra",
    "renovar inodoro y baño antiguo sin obra barato",
    "Cómo Renovar un Baño Antiguo con Menos de 60 €/$ Cambiando Tapa y Accesorios",
    "Guía de micro-reforma en una tarde: asiento Duroplast Soft-Close, pulsador nuevo, junta de silicona antimoho, luz LED y ducha higiénica.",
    ["Tatay Optima Duroplast", "Geberit Serie 290 Descarga Doble", "Chunace Luz LED Inodoro"],
    ["modernizar baño viejo barato", "lavado de cara inodoro", "trucos reforma sin obra"]
  ),
  info(
    "instalacion-mantenimiento-bano",
    "silenciar-cuarto-bano-noche-tapa-soft-close-valvula",
    "como hacer baño silencioso por la noche",
    "Cómo Silenciar un Cuarto de Baño Ruidoso por la Noche en 3 Pasos",
    "Combina tapa de caída amortiguada, válvula de llenado silenciosa (clase acústica I) y luz nocturna cálida para no despertar a nadie.",
    ["Wenko Samos Soft-Close", "Fominaya Válvula Silenciosa", "Chunace Luz LED Inodoro"],
    ["cisterna ruidosa solucion", "tapa wc sin portazos", "luz nocturna no desvela"]
  ),
  info(
    "instalacion-mantenimiento-bano",
    "como-reciclar-desechar-tapa-inodoro-vieja",
    "donde tirar una tapa de inodoro vieja",
    "Dónde Tirar y Cómo Reciclar una Tapa de Inodoro Vieja Correctamente",
    "Nunca al contenedor amarillo de envases: qué hacer con tapas de Duroplast, madera MDF y cómo separar los herrajes metálicos para el punto limpio.",
    ["Tatay Optima Duroplast", "Wenko Bahari Bambú"],
    ["contenedor tapa vater rota", "reciclar duroplast punto limpio", "desechar asiento wc"]
  ),
  info(
    "instalacion-mantenimiento-bano",
    "como-reparar-aranazos-perdida-brillo-tapa-duroplast",
    "quitar rayones tapa inodoro duroplast",
    "Cómo Disimular Arañazos Superficiales y Devolver el Brillo al Duroplast",
    "Técnica de pulido fino con pasta de pulir plásticos no abrasiva y cómo saber cuándo el daño del esmalte ya exige reemplazo.",
    ["Wenko Bergamo Duroplast", "Bath Royale BR604"],
    ["pulir asiento wc rayado", "recuperar brillo tapa inodoro", "reparar desconchon mdf wc"]
  ),
  info(
    "instalacion-mantenimiento-bano",
    "checklist-final-antes-pedir-tapa-inodoro-amazon",
    "que revisar antes de comprar tapa inodoro amazon",
    "Checklist de 7 Puntos Antes de Pedir tu Tapa de Inodoro en Amazon",
    "Comprueba forma, cotas A/B/C, fijación superior o inferior, peso, retorno gratis y material para acertar a la primera y evitar devoluciones.",
    ["Wenko Samos Duroplast", "Roca Victoria A801E50001", "Kohler Cachet K-4636-0"],
    ["evitar devolver tapa wc amazon", "guia compra asiento sanitario", "como acertar tapa inodoro"]
  ),
];

// Verify exact counts before scheduling
const txCount = ITEMS.filter((x) => x.type === "transactional").length;
const infoCount = ITEMS.filter((x) => x.type === "informational").length;
const imgCount = ITEMS.filter((x) => x.requiresImage).length;
const day1Count = ITEMS.filter((x) => x.day1).length;

console.log(`Raw items: ${ITEMS.length} (TX=${txCount}, INFO=${infoCount}, IMG=${imgCount}, DAY1=${day1Count})`);

if (ITEMS.length !== 220 || txCount !== 120 || infoCount !== 100 || imgCount !== 20 || day1Count !== 44) {
  console.error("Count mismatch! Expected 220 (120 TX, 100 INFO, 20 IMG, 44 DAY1).");
  process.exit(1);
}

// Separate Day-1 ("indexed") and Vault ("vault")
const day1Items = ITEMS.filter((x) => x.day1);
const vaultRaw = ITEMS.filter((x) => !x.day1);

// Round-Robin scheduling for the 176 vault articles across 8 clusters & alternating TX/INFO
const CLUSTER_ORDER = [
  "tapas-roca",
  "tapas-gala-europeas",
  "tapas-americanas-latam",
  "tapas-universales-materiales",
  "tapas-bide-inteligentes",
  "bisagras-herrajes-repuestos",
  "tapas-infantiles-elevadores",
  "instalacion-mantenimiento-bano",
];

const vaultBuckets = new Map();
for (const c of CLUSTER_ORDER) {
  vaultBuckets.set(`${c}:tx`, vaultRaw.filter((x) => x.cluster === c && x.type === "transactional"));
  vaultBuckets.set(`${c}:info`, vaultRaw.filter((x) => x.cluster === c && x.type === "informational"));
}

const vaultOrdered = [];
let wantType = "transactional";
let safety = 0;
while (vaultOrdered.length < vaultRaw.length && safety < 2000) {
  safety++;
  let pickedAny = false;
  for (const c of CLUSTER_ORDER) {
    const primaryKey = `${c}:${wantType === "transactional" ? "tx" : "info"}`;
    const fallbackKey = `${c}:${wantType === "transactional" ? "info" : "tx"}`;
    const arr = vaultBuckets.get(primaryKey);
    const fb = vaultBuckets.get(fallbackKey);
    if (arr && arr.length > 0) {
      vaultOrdered.push(arr.shift());
      wantType = wantType === "transactional" ? "informational" : "transactional";
      pickedAny = true;
    } else if (fb && fb.length > 0) {
      vaultOrdered.push(fb.shift());
      wantType = wantType === "transactional" ? "informational" : "transactional";
      pickedAny = true;
    }
  }
  if (!pickedAny) break;
}

// Build final list: Day-1 first (20 with images first, then 4 TX, then 20 INFO), then Vault in releaseAt order
const day1Sorted = [
  ...day1Items.filter((x) => x.requiresImage),
  ...day1Items.filter((x) => !x.requiresImage && x.type === "transactional"),
  ...day1Items.filter((x) => x.type === "informational"),
];

const finalPlan = [];
let idSeq = 1;

for (const item of day1Sorted) {
  const { day1, ...rest } = item;
  finalPlan.push({
    id: idSeq++,
    ...rest,
    seoStatus: "indexed",
    releaseAt: LAUNCH_DATE,
    status: "pending",
    relatedClusterSlugs: [],
  });
}

// Distribute 176 vault articles smoothly over 120 days (44/month, 1–2 per day, zero spikes)
const DRIP_DAYS = 120;
const DRIP_START = "2026-12-27";

for (let i = 0; i < vaultOrdered.length; i++) {
  const item = vaultOrdered[i];
  const { day1, ...rest } = item;
  const dayOffset = Math.floor((i * DRIP_DAYS) / vaultOrdered.length);
  const releaseAt = addDaysIso(DRIP_START, dayOffset);
  finalPlan.push({
    id: idSeq++,
    ...rest,
    seoStatus: "vault",
    releaseAt,
    status: "pending",
    relatedClusterSlugs: [],
  });
}

// Compute safe relatedClusterSlugs (ONLY linking to items with releaseAt <= own releaseAt)
for (const item of finalPlan) {
  const sameClusterEligible = finalPlan.filter(
    (other) => other.slug !== item.slug && other.cluster === item.cluster && other.releaseAt <= item.releaseAt
  );
  const otherClusterDay1 = finalPlan.filter(
    (other) => other.slug !== item.slug && other.cluster !== item.cluster && other.seoStatus === "indexed"
  );

  // Prefer same-cluster pillars/transactional first, then other same-cluster, then cross-cluster Day-1
  const prioritized = [
    ...sameClusterEligible.filter((o) => o.requiresImage),
    ...sameClusterEligible.filter((o) => !o.requiresImage && o.type !== item.type),
    ...sameClusterEligible.filter((o) => !o.requiresImage && o.type === item.type),
    ...otherClusterDay1.filter((o) => o.requiresImage),
  ];

  const seen = new Set();
  const rel = [];
  for (const cand of prioritized) {
    if (seen.has(cand.slug)) continue;
    seen.add(cand.slug);
    rel.push(cand.slug);
    if (rel.length >= 4) break;
  }
  item.relatedClusterSlugs = rel;
}

fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });
const lines = [
  "[",
  ...finalPlan.map((obj, idx) => `  ${JSON.stringify(obj)}${idx < finalPlan.length - 1 ? "," : ""}`),
  "]",
];
fs.writeFileSync(OUT_PATH, lines.join("\n") + "\n", "utf8");
console.log(`Successfully wrote ${finalPlan.length} entries to data/seo-plan.json`);
