#!/usr/bin/env node
/**
 * Deep SEO & Anti-Cannibalization Audit for data/seo-plan.json (QueTapaLePongo.com)
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
const errors = [];

const VALID_CLUSTERS = new Set([
  "tapas-roca",
  "tapas-gala-europeas",
  "tapas-americanas-latam",
  "tapas-universales-materiales",
  "tapas-bide-inteligentes",
  "bisagras-herrajes-repuestos",
  "tapas-infantiles-elevadores",
  "instalacion-mantenimiento-bano",
]);

const VALID_SUBTYPES = new Set([
  "single-product",
  "brand",
  "product-type",
  "top-ranking",
  "vs-comparison",
]);

if (plan.length !== 220) errors.push(`Expected 220 entries, found ${plan.length}`);

const tx = plan.filter((p) => p.type === "transactional");
const info = plan.filter((p) => p.type === "informational");
const indexed = plan.filter((p) => p.seoStatus === "indexed");
const vault = plan.filter((p) => p.seoStatus === "vault");
const withImg = plan.filter((p) => p.requiresImage);

if (tx.length !== 120) errors.push(`Expected 120 transactional, found ${tx.length}`);
if (info.length !== 100) errors.push(`Expected 100 informational, found ${info.length}`);
if (indexed.length !== 44) errors.push(`Expected 44 indexed (20%), found ${indexed.length}`);
if (vault.length !== 176) errors.push(`Expected 176 vault (80%), found ${vault.length}`);
if (withImg.length !== 20) errors.push(`Expected exactly 20 requiresImage, found ${withImg.length}`);

for (const item of withImg) {
  if (item.type !== "transactional") errors.push(`requiresImage on non-transactional: ${item.slug}`);
  if (item.seoStatus !== "indexed") errors.push(`requiresImage not in Day-1 indexed wave: ${item.slug}`);
  if (!item.uniqueVisualBrief) errors.push(`Missing uniqueVisualBrief on: ${item.slug}`);
}

const seenSlug = new Set();
const seenKw = new Set();
const seenTitle = new Set();
const seenDesc = new Set();
const bySlug = new Map(plan.map((p) => [p.slug, p]));
const indexedByCluster = new Map();
const vaultPerDay = new Map();
const vaultPerMonth = new Map();
const subtypeCounts = new Map();

for (const p of plan) {
  if (!VALID_CLUSTERS.has(p.cluster)) errors.push(`Invalid cluster ${p.cluster} on ${p.slug}`);
  if (seenSlug.has(p.slug)) errors.push(`Duplicate slug: ${p.slug}`);
  seenSlug.add(p.slug);

  const kw = String(p.primaryKeyword || "").trim().toLowerCase();
  if (!kw || seenKw.has(kw)) errors.push(`Duplicate/empty primaryKeyword "${kw}" on ${p.slug}`);
  seenKw.add(kw);

  const tl = String(p.title || "").trim().toLowerCase();
  if (!tl || seenTitle.has(tl)) errors.push(`Duplicate/empty title on ${p.slug}`);
  seenTitle.add(tl);

  const md = String(p.metaDescription || "").trim().toLowerCase();
  if (!md || seenDesc.has(md)) errors.push(`Duplicate/empty metaDescription on ${p.slug}`);
  seenDesc.add(md);

  if (p.type === "transactional") {
    if (!VALID_SUBTYPES.has(p.transactionalSubtype)) {
      errors.push(`Invalid transactionalSubtype on ${p.slug}`);
    }
    subtypeCounts.set(p.transactionalSubtype, (subtypeCounts.get(p.transactionalSubtype) || 0) + 1);
    if (!Array.isArray(p.amazonBrandsModels) || p.amazonBrandsModels.length < 2) {
      errors.push(`Missing real amazonBrandsModels on ${p.slug}`);
    }
    if (p.minWords !== 1100) errors.push(`minWords != 1100 on ${p.slug}`);
  } else {
    if (p.requiresImage) errors.push(`Informational has requiresImage=true: ${p.slug}`);
    if (p.minWords !== 850) errors.push(`minWords != 850 on ${p.slug}`);
  }

  if (p.seoStatus === "indexed") {
    indexedByCluster.set(p.cluster, (indexedByCluster.get(p.cluster) || 0) + 1);
  } else {
    vaultPerDay.set(p.releaseAt, (vaultPerDay.get(p.releaseAt) || 0) + 1);
    const ym = p.releaseAt.slice(0, 7);
    vaultPerMonth.set(ym, (vaultPerMonth.get(ym) || 0) + 1);
  }

  if (!Array.isArray(p.relatedClusterSlugs) || p.relatedClusterSlugs.length < 3) {
    errors.push(`Too few relatedClusterSlugs on ${p.slug}`);
  }
}

for (const p of plan) {
  for (const rel of p.relatedClusterSlugs || []) {
    const target = bySlug.get(rel);
    if (!target) errors.push(`Unknown related slug ${rel} referenced by ${p.slug}`);
    else if (target.releaseAt > p.releaseAt) {
      errors.push(`Future link violation: ${p.slug} (${p.releaseAt}) -> ${rel} (${target.releaseAt})`);
    }
  }
}

for (const c of VALID_CLUSTERS) {
  const cnt = indexedByCluster.get(c) || 0;
  if (cnt < 3) errors.push(`Cluster ${c} has only ${cnt} Day-1 articles (< 3)`);
}

for (const [day, cnt] of vaultPerDay.entries()) {
  if (cnt > 3) errors.push(`Drip spike on ${day}: ${cnt} articles`);
}

console.log("=== SEO PLAN AUDIT (QueTapaLePongo.com) ===");
console.log(`Total: ${plan.length} | TX: ${tx.length} | INFO: ${info.length} | Images: ${withImg.length}/20`);
console.log(`Day-1 Indexed: ${indexed.length} (20%) | Vault: ${vault.length} (80%)`);
console.log("TX Subtypes:", Object.fromEntries(subtypeCounts));
console.log("Day-1 per Cluster:", Object.fromEntries(indexedByCluster));
console.log("Vault per Month:", Object.fromEntries(vaultPerMonth));

if (errors.length > 0) {
  console.error(`\nFAILED (${errors.length} errors):`);
  for (const e of errors) console.error("  -", e);
  process.exit(1);
}
console.log("SEO PLAN AUDIT PASSED (0 errors, 0% cannibalization, 0 future links).");
