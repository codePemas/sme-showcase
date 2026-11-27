"use client";

import React, { useState, Suspense } from "react";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import { VERTICALS, VerticalKey } from "@/data/verticals";
import StorefrontView from "@/components/StorefrontView";
import OwnerDashboard from "@/components/OwnerDashboard";
import { LayoutDashboard, Globe, ArrowLeft } from "lucide-react";

function VerticalDemoContent() {
  const params = useParams();
  const searchParams = useSearchParams();

  const rawSlug = Array.isArray(params?.vertical)
    ? params.vertical[0]
    : params?.vertical;
  const slug: VerticalKey =
    rawSlug && rawSlug in VERTICALS
      ? (rawSlug as VerticalKey)
      : "consulting";

  const config = VERTICALS[slug];

  const customBrandName = searchParams.get("name")?.trim() || undefined;
  const customLocation = searchParams.get("city")?.trim() || undefined;
  const displayBrand = customBrandName || config.brandName;

  const [view, setView] = useState<"storefront" | "dashboard">("storefront");

  return (
    <div className="min-h-screen w-full overflow-x-hidden">
      <div className="fixed top-0 inset-x-0 z-50 h-12 bg-stone-950 text-white px-3 sm:px-6 flex items-center justify-between gap-2 border-b border-stone-800 min-w-0">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs text-stone-300 hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Demos</span>
          </Link>
          <span className="text-stone-700 hidden sm:inline">|</span>
          <span className="text-xs font-medium text-stone-200 truncate hidden sm:inline">
            {displayBrand}
          </span>
        </div>

        <div className="flex items-center gap-1 bg-stone-900 p-1 rounded-lg border border-stone-800 shrink-0">
          <button
            type="button"
            onClick={() => setView("storefront")}
            className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
              view === "storefront"
                ? "bg-white text-stone-950"
                : "text-stone-300 hover:text-white"
            }`}
          >
            <Globe className="w-3.5 h-3.5 shrink-0" />
            <span>Client Site</span>
          </button>

          <button
            type="button"
            onClick={() => setView("dashboard")}
            className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
              view === "dashboard"
                ? "bg-white text-stone-950"
                : "text-stone-300 hover:text-white"
            }`}
          >
            <LayoutDashboard className="w-3.5 h-3.5 shrink-0" />
            <span>Owner Portal</span>
          </button>
        </div>
      </div>

      {view === "storefront" ? (
        <StorefrontView
          config={config}
          customBrandName={customBrandName}
          customLocation={customLocation}
        />
      ) : (
        <OwnerDashboard
          config={config}
          customBrandName={customBrandName}
        />
      )}
    </div>
  );
}

export default function VerticalDemoPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen w-full flex items-center justify-center bg-[#FAF9F6] text-stone-700 text-sm">
          Loading prototype...
        </div>
      }
    >
      <VerticalDemoContent />
    </Suspense>
  );
}