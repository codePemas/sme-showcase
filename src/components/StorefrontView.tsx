"use client";

import React, { useState } from "react";
import { VerticalConfig, CatalogItem } from "@/data/verticals";
import {
  Calendar,
  Clock,
  ShoppingBag,
  ArrowRight,
  Check,
  PhoneCall,
  MapPin,
  X,
  Plus,
  Minus,
  Navigation,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

interface StorefrontViewProps {
  config: VerticalConfig;
  customBrandName?: string;
  customLocation?: string;
}

export default function StorefrontView({
  config,
  customBrandName,
  customLocation,
}: StorefrontViewProps) {
  const brandName = customBrandName || config.brandName;
  const initialAddress =
    customLocation ||
    config.defaultAddress ||
    "Vincent / Berea Business District, East London";

  const [selectedItem, setSelectedItem] = useState<CatalogItem | null>(null);
  const [cart, setCart] = useState<{ item: CatalogItem; qty: number }[]>([
    { item: config.catalog[0], qty: 1 },
  ]);
  const [cartOpen, setCartOpen] = useState(false);
  const [bookingDate, setBookingDate] = useState("2026-11-28");
  const [bookingTime, setBookingTime] = useState("10:30");
  const [clientName, setClientName] = useState("");
  const [confirmedToast, setConfirmedToast] = useState<string | null>(null);

  const [addressInput, setAddressInput] = useState(initialAddress);
  const [validatedAddress, setValidatedAddress] = useState(initialAddress);
  const [coords, setCoords] = useState(config.coordinates);
  const [validating, setValidating] = useState(false);
  const [validationStatus, setValidationStatus] = useState<
    "idle" | "valid" | "fallback"
  >("valid");

  const isDark = config.theme === "dark-luxury";
  const isSerif =
    config.theme === "editorial-gold" || config.theme === "studio-crimson";

  const pageBg =
    config.theme === "dark-luxury"
      ? "bg-[#121110] text-stone-100"
      : config.theme === "editorial-gold"
      ? "bg-[#FAF8F5] text-stone-900"
      : config.theme === "studio-crimson"
      ? "bg-[#F3F1ED] text-stone-900"
      : "bg-white text-slate-900";

  const handleImageFallback = (
    e: React.SyntheticEvent<HTMLImageElement>,
    fallbackSrc: string
  ) => {
    const img = e.currentTarget;
    if (img.dataset.fallbackApplied) return;
    img.dataset.fallbackApplied = "true";
    img.src = fallbackSrc;
  };

  const handleValidateAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    const query = addressInput.trim();
    if (!query) return;

    setValidating(true);
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(
          query
        )}`,
        {
          headers: {
            Accept: "application/json",
          },
        }
      );
      if (!res.ok) throw new Error("Lookup failed");
      const results = await res.json();

      if (Array.isArray(results) && results.length > 0) {
        const match = results[0];
        const lat = parseFloat(match.lat);
        const lng = parseFloat(match.lon);
        if (!Number.isNaN(lat) && !Number.isNaN(lng)) {
          setCoords({ lat, lng });
          setValidatedAddress(match.display_name || query);
          setValidationStatus("valid");
          setValidating(false);
          return;
        }
      }

      setValidatedAddress(query);
      setValidationStatus("fallback");
    } catch {
      setValidatedAddress(query);
      setValidationStatus("fallback");
    } finally {
      setValidating(false);
    }
  };

  const delta = 0.008;
  const bbox = `${coords.lng - delta},${coords.lat - delta},${
    coords.lng + delta
  },${coords.lat + delta}`;
  const osmEmbedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${encodeURIComponent(
    bbox
  )}&layer=mapnik&marker=${encodeURIComponent(
    `${coords.lat},${coords.lng}`
  )}`;
  const googleMapsDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    `${coords.lat},${coords.lng} (${validatedAddress})`
  )}`;

  const addToCart = (item: CatalogItem) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.item.id === item.id);
      if (existing) {
        return prev.map((c) =>
          c.item.id === item.id ? { ...c, qty: c.qty + 1 } : c
        );
      }
      return [...prev, { item, qty: 1 }];
    });
    setCartOpen(true);
  };

  const updateQty = (id: string, deltaQty: number) => {
    setCart((prev) =>
      prev
        .map((c) =>
          c.item.id === id ? { ...c, qty: Math.max(0, c.qty + deltaQty) } : c
        )
        .filter((c) => c.qty > 0)
    );
  };

  const cartTotal = cart.reduce((sum, c) => sum + c.item.price * c.qty, 0);

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedItem) return;
    setConfirmedToast(
      `Confirmed: ${selectedItem.name} on ${bookingDate} at ${bookingTime} for ${
        clientName || "Guest"
      }`
    );
    setSelectedItem(null);
    setClientName("");
    setTimeout(() => setConfirmedToast(null), 5000);
  };

  const handleWhatsAppCheckout = () => {
    const lines = cart
      .map((c) => `• ${c.qty}x ${c.item.name} (R${c.item.price * c.qty})`)
      .join("%0A");
    const text = `Hi ${brandName}, I'd like to place an order:%0A${lines}%0A%0ATotal: R${cartTotal}`;
    window.open(`https://wa.me/${config.whatsappNumber}?text=${text}`, "_blank");
  };

  return (
    <div
      className={`min-h-screen w-full overflow-x-hidden ${pageBg} pt-14 transition-colors`}
    >
      {confirmedToast && (
        <div className="fixed bottom-4 inset-x-4 sm:inset-x-auto sm:bottom-6 sm:right-6 z-50 bg-emerald-900 text-white px-4 py-3 sm:px-5 sm:py-3.5 rounded-xl shadow-xl flex items-center gap-3 text-xs sm:text-sm">
          <Check className="w-4 h-4 text-emerald-300 shrink-0" />
          <span className="break-words">{confirmedToast}</span>
        </div>
      )}

      <header
        className={`border-b ${
          isDark
            ? "border-stone-800 bg-[#121110]/95"
            : "border-stone-200/80 bg-white/95"
        } backdrop-blur-md sticky top-12 z-30 w-full`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-8 h-14 sm:h-16 flex items-center justify-between gap-2 min-w-0">
          <div className="flex items-center gap-2 min-w-0">
            <span
              className={`text-base sm:text-xl font-bold tracking-tight truncate ${
                isSerif ? "font-serif" : "font-sans"
              }`}
            >
              {brandName}
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm opacity-80">
            <a href="#services" className="hover:opacity-100 whitespace-nowrap">
              {config.mode === "booking" ? "Services" : "Menu"}
            </a>
            <a href="#pillars" className="hover:opacity-100 whitespace-nowrap">
              Why Us
            </a>
            <a href="#contact" className="hover:opacity-100 whitespace-nowrap">
              Location &amp; Map
            </a>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {config.mode === "ordering" && (
              <button
                type="button"
                onClick={() => setCartOpen(true)}
                className="relative p-2 sm:p-2.5 rounded-full border border-stone-300 bg-white text-stone-900 hover:bg-stone-50"
                aria-label="Open basket"
              >
                <ShoppingBag className="w-4 h-4" />
                {cart.length > 0 && (
                  <span
                    style={{ backgroundColor: config.accentHex }}
                    className="absolute -top-1 -right-1 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center"
                  >
                    {cart.reduce((s, c) => s + c.qty, 0)}
                  </span>
                )}
              </button>
            )}

            <button
              type="button"
              onClick={() =>
                config.mode === "booking"
                  ? setSelectedItem(config.catalog[0])
                  : setCartOpen(true)
              }
              style={{ backgroundColor: config.accentHex }}
              className="px-3 py-2 sm:px-4 sm:py-2.5 text-xs sm:text-sm font-medium text-white rounded-md hover:opacity-95 transition-opacity whitespace-nowrap"
            >
              {config.primaryCta}
            </button>
          </div>
        </div>
      </header>

      {config.theme === "studio-crimson" ? (
        <section className="max-w-6xl mx-auto px-4 sm:px-8 py-8 sm:py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 items-center min-w-0">
          <div className="lg:col-span-6 space-y-4 sm:space-y-6 min-w-0">
            <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#B8292F]">
              {config.tagline}
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight text-stone-900 break-words">
              {config.heroTitle}
            </h1>
            <p className="text-stone-600 text-sm sm:text-lg leading-relaxed max-w-lg">
              {config.heroSubtitle}
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-1 sm:pt-2">
              <button
                type="button"
                onClick={() => setCartOpen(true)}
                style={{ backgroundColor: config.accentHex }}
                className="px-5 py-3 sm:px-6 sm:py-3.5 rounded-full text-white text-sm font-semibold shadow-sm hover:opacity-95 text-center"
              >
                {config.primaryCta}
              </button>
              <a
                href="#services"
                className="px-5 py-3 sm:px-6 sm:py-3.5 rounded-full bg-white border border-stone-200 text-stone-800 text-sm font-semibold hover:bg-stone-50 text-center"
              >
                {config.secondaryCta}
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 flex justify-center min-w-0">
            <div className="relative w-52 h-52 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden shadow-xl border-4 sm:border-8 border-white shrink-0">
              <img
                src={config.heroImage}
                alt={brandName}
                onError={(e) => handleImageFallback(e, config.catalog[0].image)}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>
      ) : (
        <section className="relative w-full min-w-0">
          <div className="relative h-[320px] sm:h-[440px] lg:h-[520px] w-full overflow-hidden">
            <img
              src={config.heroImage}
              alt={brandName}
              onError={(e) => handleImageFallback(e, config.catalog[0].image)}
              className="w-full h-full object-cover"
            />
            <div
              className={`absolute inset-0 ${
                isDark
                  ? "bg-gradient-to-r from-black/85 via-black/65 to-black/35"
                  : "bg-gradient-to-r from-stone-950/80 via-stone-900/55 to-stone-900/20"
              }`}
            />
            <div className="absolute inset-0 max-w-6xl mx-auto px-4 sm:px-8 flex flex-col justify-center">
              <div className="max-w-xl space-y-3 sm:space-y-5 text-white min-w-0">
                <p
                  style={{
                    color:
                      config.theme === "dark-luxury"
                        ? config.accentHex
                        : "#E7E5E4",
                  }}
                  className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] sm:tracking-[0.22em]"
                >
                  {config.tagline}
                </p>
                <h1
                  className={`text-2xl sm:text-4xl lg:text-5xl font-bold leading-tight break-words ${
                    isSerif ? "font-serif" : "font-sans"
                  }`}
                >
                  {config.heroTitle}
                </h1>
                <p className="text-xs sm:text-base text-stone-200 leading-relaxed line-clamp-3 sm:line-clamp-none">
                  {config.heroSubtitle}
                </p>
                <div className="flex flex-col sm:flex-row flex-wrap gap-2.5 sm:gap-3 pt-1 sm:pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedItem(config.catalog[0])}
                    style={{ backgroundColor: config.accentHex }}
                    className="px-5 py-2.5 sm:px-6 sm:py-3 text-xs sm:text-sm font-semibold text-white rounded-sm hover:opacity-95 text-center"
                  >
                    {config.primaryCta}
                  </button>
                  <a
                    href="#services"
                    className="px-5 py-2.5 sm:px-6 sm:py-3 text-xs sm:text-sm font-semibold bg-white text-stone-900 rounded-sm hover:bg-stone-100 text-center"
                  >
                    {config.secondaryCta}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      <section
        style={{
          backgroundColor:
            config.theme === "corporate-teal" ? config.accentHex : undefined,
        }}
        className={`w-full min-w-0 ${
          config.theme === "corporate-teal"
            ? "text-white"
            : isDark
            ? "bg-[#1A1816] border-y border-stone-800"
            : "bg-white border-y border-stone-200/80"
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-6 sm:py-8 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {config.trustStats.map((stat) => (
            <div key={stat.label} className="min-w-0">
              <p className="text-xl sm:text-3xl font-bold tracking-tight truncate">
                {stat.value}
              </p>
              <p className="text-[11px] sm:text-xs uppercase tracking-wider opacity-75 mt-1 break-words">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section
        id="pillars"
        className="max-w-6xl mx-auto px-4 sm:px-8 py-8 sm:py-16 min-w-0"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {config.pillars.map((pillar, idx) => (
            <div
              key={pillar.title}
              className={`p-4 sm:p-7 rounded-lg border min-w-0 ${
                isDark
                  ? "bg-[#191715] border-stone-800"
                  : "bg-white border-stone-200/90 shadow-sm"
              }`}
            >
              <span
                style={{ color: config.accentHex }}
                className="text-xs font-bold uppercase tracking-widest"
              >
                0{idx + 1}
              </span>
              <h3
                className={`text-base sm:text-lg font-bold mt-2 break-words ${
                  isSerif ? "font-serif" : "font-sans"
                }`}
              >
                {pillar.title}
              </h3>
              <p className="text-xs sm:text-sm opacity-75 mt-2 leading-relaxed">
                {pillar.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section
        id="services"
        className="max-w-6xl mx-auto px-4 sm:px-8 pb-12 sm:pb-16 min-w-0"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 sm:mb-10 gap-2 sm:gap-4 min-w-0">
          <div className="min-w-0">
            <span
              style={{ color: config.accentHex }}
              className="text-xs font-semibold uppercase tracking-widest"
            >
              {config.mode === "booking"
                ? "Transparent Pricing & Slots"
                : "Freshly Prepared"}
            </span>
            <h2
              className={`text-xl sm:text-3xl font-bold mt-1 break-words ${
                isSerif ? "font-serif" : "font-sans"
              }`}
            >
              {config.mode === "booking"
                ? "Signature Services & Packages"
                : "Featured Menu"}
            </h2>
          </div>
          <p className="text-xs sm:text-sm opacity-75">
            {config.mode === "booking"
              ? "Select any service to reserve a time slot instantly."
              : "Add dishes to your basket for direct WhatsApp kitchen dispatch."}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-7">
          {config.catalog.map((item) => (
            <div
              key={item.id}
              className={`rounded-xl overflow-hidden border flex flex-col justify-between min-w-0 ${
                isDark
                  ? "bg-[#191715] border-stone-800"
                  : "bg-white border-stone-200 shadow-sm"
              }`}
            >
              <div className="min-w-0">
                <div className="h-44 sm:h-52 w-full overflow-hidden bg-stone-200">
                  <img
                    src={item.image}
                    alt={item.name}
                    onError={(e) => handleImageFallback(e, config.heroImage)}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4 sm:p-6 min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-1 text-xs opacity-70 mb-2">
                    <span>{item.category}</span>
                    <span>{item.durationOrMeta}</span>
                  </div>
                  <h3
                    className={`text-base sm:text-lg font-bold break-words ${
                      isSerif ? "font-serif" : "font-sans"
                    }`}
                  >
                    {item.name}
                  </h3>
                  <p className="text-xs sm:text-sm opacity-75 mt-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>

              <div
                className={`px-4 py-3.5 sm:px-6 sm:py-4 border-t flex items-center justify-between gap-2 ${
                  isDark ? "border-stone-800" : "border-stone-100"
                }`}
              >
                <span className="text-base sm:text-lg font-bold whitespace-nowrap">
                  R {item.price}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    config.mode === "booking"
                      ? setSelectedItem(item)
                      : addToCart(item)
                  }
                  style={{ backgroundColor: config.accentHex }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 sm:px-4 rounded-md text-xs font-semibold text-white hover:opacity-95 whitespace-nowrap"
                >
                  {config.mode === "booking" ? "Reserve Slot" : "Add to Order"}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section
        id="contact"
        className="max-w-6xl mx-auto px-4 sm:px-8 pb-14 sm:pb-20 min-w-0"
      >
        <div
          className={`rounded-2xl border p-4 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch min-w-0 ${
            isDark
              ? "bg-[#191715] border-stone-800"
              : "bg-white border-stone-200 shadow-sm"
          }`}
        >
          <div className="lg:col-span-5 flex flex-col justify-between space-y-5 min-w-0">
            <div className="space-y-2 min-w-0">
              <span
                style={{ color: config.accentHex }}
                className="text-xs font-semibold uppercase tracking-widest"
              >
                Location &amp; Address Verification
              </span>
              <h2
                className={`text-xl sm:text-2xl font-bold break-words ${
                  isSerif ? "font-serif" : "font-sans"
                }`}
              >
                Find {brandName}
              </h2>
              <p className="text-xs sm:text-sm opacity-75 leading-relaxed">
                Validate any business street address below to pin the location on
                the map and launch turn-by-turn directions.
              </p>
            </div>

            <form onSubmit={handleValidateAddress} className="space-y-3 min-w-0">
              <label
                htmlFor="business-address-input"
                className="block text-xs font-semibold uppercase tracking-wider opacity-75"
              >
                Business Street Address
              </label>
              <div className="flex flex-col sm:flex-row gap-2 min-w-0">
                <input
                  id="business-address-input"
                  type="text"
                  value={addressInput}
                  onChange={(e) => setAddressInput(e.target.value)}
                  placeholder="Enter street, suburb & city..."
                  className={`flex-1 min-w-0 px-3.5 py-2.5 rounded-lg border text-xs sm:text-sm focus:outline-none ${
                    isDark
                      ? "bg-[#121110] border-stone-700 text-stone-100"
                      : "bg-stone-50 border-stone-300 text-stone-900"
                  }`}
                />
                <button
                  type="submit"
                  disabled={validating}
                  style={{ backgroundColor: config.accentHex }}
                  className="px-4 py-2.5 rounded-lg text-white text-xs sm:text-sm font-semibold hover:opacity-95 disabled:opacity-60 whitespace-nowrap shrink-0"
                >
                  {validating ? "Checking..." : "Validate Address"}
                </button>
              </div>
            </form>

            <div
              className={`rounded-xl border p-3.5 space-y-2 text-xs min-w-0 ${
                isDark
                  ? "bg-[#121110] border-stone-800"
                  : "bg-stone-50 border-stone-200"
              }`}
            >
              <div className="flex items-center gap-2 font-semibold">
                {validationStatus === "valid" ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span className="text-emerald-600 dark:text-emerald-400">
                      Address Verified on Map
                    </span>
                  </>
                ) : (
                  <>
                    <AlertCircle className="w-4 h-4 text-amber-500 shrink-0" />
                    <span className="text-amber-600 dark:text-amber-400">
                      Using Nearest Mapped Pin
                    </span>
                  </>
                )}
              </div>
              <p className="break-words opacity-85 leading-relaxed">
                {validatedAddress}
              </p>
              <p className="font-mono text-[11px] opacity-65">
                PIN: {coords.lat.toFixed(4)}, {coords.lng.toFixed(4)}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-1">
              <a
                href={googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ backgroundColor: config.accentHex }}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-white text-xs sm:text-sm font-semibold hover:opacity-95 text-center"
              >
                <Navigation className="w-4 h-4 shrink-0" />
                <span>Get Directions</span>
              </a>
              <div className="flex items-center gap-4 text-xs opacity-80 px-1">
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 shrink-0" /> Mon–Sat: 08:00–20:00
                </span>
                <span className="flex items-center gap-1.5">
                  <PhoneCall className="w-4 h-4 shrink-0" /> WhatsApp Ready
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 min-h-[260px] sm:min-h-[340px] rounded-xl overflow-hidden border border-stone-200/80 dark:border-stone-800 relative min-w-0">
            <iframe
              key={`${coords.lat}-${coords.lng}`}
              title={`Map showing ${validatedAddress}`}
              src={osmEmbedUrl}
              className="w-full h-full min-h-[260px] sm:min-h-[340px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      <footer
        className={`border-t py-6 sm:py-8 w-full min-w-0 ${
          isDark
            ? "border-stone-800 bg-[#0D0C0B]"
            : "border-stone-200 bg-white text-stone-700"
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs sm:text-sm min-w-0">
          <div className="flex items-center gap-2 min-w-0">
            <MapPin className="w-4 h-4 shrink-0 opacity-70" />
            <span className="font-semibold truncate">{brandName}</span>
          </div>
          <p className="opacity-70 text-xs">
            Tailored &amp; deployed by{" "}
            <span className="font-semibold">Liyema Vanda</span> • IS &amp;
            Full-Stack Solutions
          </p>
        </div>
      </footer>

      {selectedItem && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-white text-stone-900 max-w-md w-full rounded-t-2xl sm:rounded-2xl p-4 sm:p-6 shadow-2xl space-y-4 sm:space-y-5 max-h-[88vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <span className="text-xs font-semibold uppercase tracking-wider text-stone-400">
                  Instant Reservation
                </span>
                <h3 className="text-lg sm:text-xl font-bold mt-0.5 break-words">
                  {selectedItem.name}
                </h3>
                <p className="text-xs sm:text-sm text-stone-500">
                  R {selectedItem.price} • {selectedItem.durationOrMeta}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="p-1.5 rounded-lg hover:bg-stone-100 shrink-0"
                aria-label="Close reservation modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleBookingSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase text-stone-600 mb-1">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="Client name"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="w-full min-w-0 px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm focus:outline-none focus:border-stone-900"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="min-w-0">
                  <label className="block text-xs font-semibold uppercase text-stone-600 mb-1">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    className="w-full min-w-0 px-3 py-2.5 rounded-lg border border-stone-300 text-sm"
                  />
                </div>
                <div className="min-w-0">
                  <label className="block text-xs font-semibold uppercase text-stone-600 mb-1">
                    Time Slot
                  </label>
                  <select
                    value={bookingTime}
                    onChange={(e) => setBookingTime(e.target.value)}
                    className="w-full min-w-0 px-3 py-2.5 rounded-lg border border-stone-300 text-sm bg-white"
                  >
                    <option>09:00</option>
                    <option>10:30</option>
                    <option>13:00</option>
                    <option>15:30</option>
                    <option>18:30</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                style={{ backgroundColor: config.accentHex }}
                className="w-full py-3 rounded-lg text-white font-semibold text-sm hover:opacity-95 flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4" /> Confirm Booking
              </button>
            </form>
          </div>
        </div>
      )}

      {cartOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-stretch justify-end">
          <div className="bg-white text-stone-900 w-full sm:max-w-md max-h-[88vh] sm:max-h-none sm:h-full rounded-t-2xl sm:rounded-none p-4 sm:p-6 flex flex-col justify-between shadow-2xl">
            <div className="min-w-0">
              <div className="flex items-center justify-between border-b border-stone-200 pb-3 sm:pb-4">
                <h3 className="text-base sm:text-lg font-bold">
                  Your Order Basket
                </h3>
                <button
                  type="button"
                  onClick={() => setCartOpen(false)}
                  className="p-1.5 rounded-lg hover:bg-stone-100 shrink-0"
                  aria-label="Close basket"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="divide-y divide-stone-100 mt-3 sm:mt-4 max-h-[55vh] sm:max-h-[65vh] overflow-y-auto">
                {cart.length === 0 ? (
                  <p className="text-sm text-stone-500 py-8 text-center">
                    Your basket is empty. Add items from the menu.
                  </p>
                ) : (
                  cart.map(({ item, qty }) => (
                    <div
                      key={item.id}
                      className="py-3.5 sm:py-4 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="font-semibold text-sm truncate">
                          {item.name}
                        </p>
                        <p className="text-xs text-stone-500">
                          R {item.price} each
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, -1)}
                          className="p-1.5 rounded border border-stone-200 hover:bg-stone-50"
                          aria-label={`Decrease quantity for ${item.name}`}
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-sm font-semibold w-5 text-center">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, 1)}
                          className="p-1.5 rounded border border-stone-200 hover:bg-stone-50"
                          aria-label={`Increase quantity for ${item.name}`}
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {cart.length > 0 && (
              <div className="border-t border-stone-200 pt-4 space-y-3 sm:space-y-4">
                <div className="flex items-center justify-between font-bold text-base">
                  <span>Total</span>
                  <span>R {cartTotal}</span>
                </div>
                <button
                  type="button"
                  onClick={handleWhatsAppCheckout}
                  style={{ backgroundColor: config.accentHex }}
                  className="w-full py-3.5 rounded-xl text-white font-semibold text-sm hover:opacity-95"
                >
                  Send Order to WhatsApp Kitchen
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}