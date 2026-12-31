"use client";

import { useEffect, useState } from "react";
import {
  buildAmazonUrl,
  detectUserAmazonRegion,
  type AmazonLinkSpec,
  type AmazonStoreRegion,
} from "@/lib/amazon";

interface AmazonButtonProps extends AmazonLinkSpec {
  label?: string;
  compact?: boolean;
  className?: string;
  directUrlES?: string | null;
  regionOverride?: AmazonStoreRegion;
}

export default function AmazonButton({
  queryES,
  queryUS,
  asinES,
  asinUS,
  label,
  compact = false,
  className = "",
  directUrlES,
  regionOverride,
}: AmazonButtonProps) {
  const [region, setRegion] = useState<AmazonStoreRegion>(regionOverride || "ES");

  useEffect(() => {
    if (regionOverride) {
      setRegion(regionOverride);
      return;
    }
    setRegion(detectUserAmazonRegion());
    const onChange = (e: Event) => {
      const detail = (e as CustomEvent<AmazonStoreRegion>).detail;
      if (detail === "ES" || detail === "US") setRegion(detail);
    };
    window.addEventListener("qtlp-region-change", onChange);
    return () => window.removeEventListener("qtlp-region-change", onChange);
  }, [regionOverride]);

  const effectiveRegion = regionOverride || region;
  const href =
    effectiveRegion === "ES" && directUrlES
      ? directUrlES
      : buildAmazonUrl({ queryES, queryUS, asinES, asinUS }, effectiveRegion);
  const storeName = effectiveRegion === "ES" ? "Amazon España" : "Amazon USA/Latam";

  return (
    <a
      href={href}
      target="_blank"
      rel="nofollow sponsored noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-[#162a2c] font-extrabold text-[#f7f9f8] shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#234144] ${
        compact ? "px-4 py-2 text-xs" : "px-5 py-3 text-xs sm:text-sm"
      } ${className}`}
    >
      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#c67d4e] text-[10px] font-black text-white">
        →
      </span>
      <span>{label || `Ver en ${storeName}`}</span>
    </a>
  );
}
