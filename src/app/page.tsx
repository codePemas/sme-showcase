"use client";

import React, { useState } from "react";
import Link from "next/link";
import { VERTICALS } from "@/data/verticals";
import {
  ArrowUpRight,
  Compass,
  MapPin,
  SlidersHorizontal,
  ExternalLink,
} from "lucide-react";

export default function ShowcaseHub() {
  const list = Object.values(VERTICALS);
  const [pitchBrand, setPitchBrand] = useState("");
  const [pitchLocation, setPitchLocation] = useState("");

  const buildHref = (key: string) => {
    const params = new URLSearchParams();
    if (pitchBrand.trim()) params.set("name", pitchBrand.trim());
    if (pitchLocation.trim()) params.set("city", pitchLocation.trim());
    const qs = params.toString();
    return qs ? `/${key}?${qs}` : `/${key}`;
  };

  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-[#FAF9F6] text-stone-900 py-8 sm:py-14 px-4 sm:px-8">
      <div className="max-w-5xl mx-auto space-y-8 sm:space-y-10 min-w-0">
        <header className="space-y-4 border-b border-stone-200 pb-6 sm:pb-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-stone-900 text-white text-xs font-semibold tracking-wide">
              <Compass className="w-3.5 h-3.5" />
              Liyema Vanda • SME Systems Studio
            </span>
            <a
              href="https://liyema-portfolio.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-700 hover:text-stone-950 underline underline-offset-4"
            >
              <span>Portfolio</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="space-y-2.5">
            <h1 className="text-2xl sm:text-4xl font-bold tracking-tight leading-tight">
              Ready-to-Deploy Storefronts &amp; Booking Systems
            </h1>
            <p className="text-stone-600 max-w-2xl text-sm sm:text-base leading-relaxed">
              Interactive booking, ordering, WhatsApp dispatch, and owner
              operations prototypes engineered for local businesses—complete with
              address verification and direction maps.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-stone-200 p-4 sm:p-5 shadow-2xs space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-stone-500">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Personalize for a Client Pitch</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                value={pitchBrand}
                onChange={(e) => setPitchBrand(e.target.value)}
                placeholder="Prospect business name (e.g. Khaya Grill)"
                className="w-full min-w-0 px-3.5 py-2.5 rounded-lg border border-stone-300 text-xs sm:text-sm focus:outline-none focus:border-stone-900"
              />
              <div className="relative flex items-center min-w-0">
                <MapPin className="w-4 h-4 text-stone-400 absolute left-3 pointer-events-none" />
                <input
                  type="text"
                  value={pitchLocation}
                  onChange={(e) => setPitchLocation(e.target.value)}
                  placeholder="Address or suburb (e.g. Vincent, East London)"
                  className="w-full min-w-0 pl-9 pr-3.5 py-2.5 rounded-lg border border-stone-300 text-xs sm:text-sm focus:outline-none focus:border-stone-900"
                />
              </div>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          {list.map((v) => (
            <Link
              key={v.key}
              href={buildHref(v.key)}
              className="group min-w-0 bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div className="min-w-0">
                <div className="h-44 sm:h-48 w-full overflow-hidden relative bg-stone-200">
                  <img
                    src={v.heroImage}
                    alt={pitchBrand.trim() || v.brandName}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <span
                    style={{ backgroundColor: v.accentHex }}
                    className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-semibold text-white uppercase tracking-wider"
                  >
                    /{v.key}
                  </span>
                </div>
                <div className="p-4 sm:p-6 min-w-0">
                  <p className="text-xs font-medium text-stone-400 uppercase tracking-wider truncate">
                    {v.tagline}
                  </p>
                  <h2 className="text-lg sm:text-xl font-bold mt-1 flex items-center justify-between gap-2">
                    <span className="truncate">
                      {pitchBrand.trim() || v.brandName}
                    </span>
                    <ArrowUpRight className="w-5 h-5 shrink-0 text-stone-400 group-hover:text-stone-900 transition-colors" />
                  </h2>
                  <p className="text-sm text-stone-600 mt-2 line-clamp-2 leading-relaxed">
                    {v.heroSubtitle}
                  </p>
                  <p className="text-xs text-stone-400 mt-3 truncate flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    <span>{pitchLocation.trim() || v.defaultAddress}</span>
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}