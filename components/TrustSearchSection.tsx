"use client";

import { useMemo, useRef, useState } from "react";
import {
  Search,
  Layers,
  Shield,
  ShieldCheck,
  AlertTriangle,
  ShieldAlert,
  MapPin,
  ChevronDown,
  X,
} from "lucide-react";

const CATEGORIES = [
  "All Categories",
  "Online Stores",
  "Visa Agencies",
  "Tech Repairs",
  "Freelancers",
];

const STATUSES = ["All Statuses", "Verified Safe", "High-Risk Scam"];

interface SampleEntity {
  id: string;
  name: string;
  identifier: string;
  category: string;
  district: string;
  score: number;
  status: "Verified Safe" | "High-Risk Scam";
  reports: string;
  keywords: string;
}

const SAMPLE_ENTITIES: SampleEntity[] = [
  {
    id: "1",
    name: "Ceylon Gadget & Laptop Repair",
    identifier: "077 452 8912 · @ceylongadget.lk",
    category: "Tech Repairs",
    district: "Colombo 04",
    score: 96,
    status: "Verified Safe",
    reports: "0 complaints · 64 verified checks",
    keywords: "077 8912 laptop repair tech colombo ceylon gadget",
  },
  {
    id: "2",
    name: "EuroPath Visa & Migration",
    identifier: "076 901 3340 · europath-lk.com",
    category: "Visa Agencies",
    district: "Colombo 03",
    score: 18,
    status: "High-Risk Scam",
    reports: "19 verified reports · Advance fee alert",
    keywords: "colombo visa agencies migration europath 076",
  },
  {
    id: "3",
    name: "Velvet Wardrobe IG Store",
    identifier: "@velvet.wardrobe.lk · 071 228 4190",
    category: "Online Stores",
    district: "Kandy",
    score: 91,
    status: "Verified Safe",
    reports: "0 complaints · 42 verified checks",
    keywords: "ig clothing stores instagram velvet wardrobe kandy 071",
  },
  {
    id: "4",
    name: "QuickPixel Digital Freelance",
    identifier: "@quickpixel.sl · 075 304 8912",
    category: "Freelancers",
    district: "Galle",
    score: 24,
    status: "High-Risk Scam",
    reports: "11 verified reports · Non-delivery",
    keywords: "freelancers quickpixel galle 075 8912",
  },
];

export default function TrustSearchSection() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All Categories");
  const [status, setStatus] = useState("All Statuses");
  const [isOpen, setIsOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const filteredResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SAMPLE_ENTITIES.filter((entity) => {
      const matchesCategory =
        category === "All Categories" || entity.category === category;
      const matchesStatus =
        status === "All Statuses" || entity.status === status;
      if (!q) return matchesCategory && matchesStatus;

      const haystack =
        `${entity.name} ${entity.identifier} ${entity.category} ${entity.district} ${entity.keywords}`.toLowerCase();
      const tokens = q.split(/\s+/).filter(Boolean);
      const matchesQuery = tokens.some((tok) => haystack.includes(tok));
      return matchesCategory && matchesStatus && matchesQuery;
    });
  }, [query, category, status]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsOpen(true);
  };

  return (
    <section className="relative z-20 bg-transparent py-6 lg:py-8">
      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        {/* Top Vertical Accent Line */}
        <div className="mx-auto mb-3 h-14 w-[2px] bg-[#0D7A6B]" aria-hidden="true" />

        {/* 2. Centered Pill-Shaped Handshake Image Capsule */}
        <div className="relative mx-auto flex min-h-[16rem] w-full items-center justify-center overflow-hidden rounded-[36px] bg-gradient-to-r from-[#d4e8e4] via-[#e4ecea] to-[#efe7d8] px-4 py-6 shadow-xl shadow-slate-200/70 md:h-80 md:rounded-full md:px-12 md:py-0">
          {/* Editorial High-Resolution Handshake / Glass Atrium Background Image */}
          <img
            src="/images/capsule-bg.jpg"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-slate-900/25"
            aria-hidden="true"
          />

          {/* 3. Floating White Pill Search Bar */}
          <form
            onSubmit={handleSubmit}
            className="relative z-10 flex w-full max-w-5xl mx-auto flex-col items-stretch divide-y divide-slate-200 rounded-3xl bg-white p-2.5 pl-6 shadow-2xl md:flex-row md:items-center md:divide-x md:divide-y-0 md:rounded-full md:pl-7"
          >
            {/* Segment 1: Search Input */}
            <div className="flex flex-1 items-center gap-3 py-2 pr-4 md:py-2">
              <Search className="h-5 w-5 shrink-0 text-slate-400" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onFocus={() => {
                  if (query.trim().length > 0) setIsOpen(true);
                }}
                onChange={(e) => {
                  const val = e.target.value;
                  setQuery(val);
                  setIsOpen(val.trim().length > 0);
                }}
                placeholder="Name, 07X number, or @page..."
                className="w-full bg-transparent text-base text-slate-800 placeholder:text-slate-400 focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setIsOpen(false);
                  }}
                  aria-label="Clear search"
                  className="rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Segment 2: Category Select */}
            <div className="relative flex items-center gap-2.5 py-2 md:px-4 md:py-2">
              <Layers className="h-4.5 w-4.5 shrink-0 text-slate-400" />
              <select
                value={category}
                onChange={(e) => {
                  setCategory(e.target.value);
                  if (query.trim().length > 0) setIsOpen(true);
                }}
                aria-label="Service Category"
                className="w-full appearance-none bg-transparent pr-6 text-base font-medium text-slate-700 focus:outline-none md:w-auto"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-2 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            </div>

            {/* Segment 3: Risk Filter Select */}
            <div className="relative flex items-center gap-2.5 py-2 md:px-4 md:py-2">
              <Shield className="h-4.5 w-4.5 shrink-0 text-slate-400" />
              <select
                value={status}
                onChange={(e) => {
                  setStatus(e.target.value);
                  if (query.trim().length > 0) setIsOpen(true);
                }}
                aria-label="Risk Status"
                className="w-full appearance-none bg-transparent pr-6 text-base font-medium text-slate-700 focus:outline-none md:w-auto"
              >
                {STATUSES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-2 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            </div>

            {/* Right Circular Search Button */}
            <div className="flex justify-end pt-2 md:pl-3 md:pt-0">
              <button
                type="submit"
                aria-label="Verify Now"
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#0D7A6B] text-white transition-transform hover:scale-105 hover:bg-[#095C50]"
              >
                <Search className="h-5 w-5" />
              </button>
            </div>
          </form>
        </div>

        {/* Live Instant Results Dropdown */}
        {isOpen && (
          <div className="mx-auto mt-4 max-w-4xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/80 px-5 py-2.5 text-xs font-medium text-slate-500">
              <span>
                {filteredResults.length} matching{" "}
                {filteredResults.length === 1 ? "entity" : "entities"} found
              </span>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="text-slate-500 hover:text-slate-900"
              >
                Close
              </button>
            </div>

            {filteredResults.length > 0 ? (
              <ul className="divide-y divide-slate-100">
                {filteredResults.map((item) => {
                  const badgeStyle =
                    item.status === "Verified Safe"
                      ? "bg-emerald-50 text-emerald-700 ring-emerald-600/20"
                      : "bg-red-50 text-red-700 ring-red-600/20";

                  const badgeText =
                    item.status === "Verified Safe"
                      ? `${item.score}/100 Safe`
                      : `${item.score}/100 High Risk`;

                  return (
                    <li key={item.id}>
                      <a
                        href={`/entity/${item.id}`}
                        className="flex flex-col justify-between gap-3 px-5 py-3.5 transition-colors hover:bg-slate-50 sm:flex-row sm:items-center"
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-sm font-semibold text-slate-900">
                              {item.name}
                            </span>
                            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
                              {item.category}
                            </span>
                          </div>
                          <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-slate-500">
                            <span>{item.identifier}</span>
                            <span className="inline-flex items-center gap-1">
                              <MapPin className="h-3 w-3 text-slate-400" />
                              {item.district}
                            </span>
                            <span>{item.reports}</span>
                          </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-2">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${badgeStyle}`}
                          >
                            {item.status === "Verified Safe" ? (
                              <ShieldCheck className="h-3.5 w-3.5" />
                            ) : (
                              <ShieldAlert className="h-3.5 w-3.5" />
                            )}
                            {badgeText}
                          </span>
                        </div>
                      </a>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <div className="px-5 py-6 text-center text-sm text-slate-500">
                No matching reports found for &ldquo;{query}&rdquo;.{" "}
                <a
                  href="/report"
                  className="font-semibold text-[#0D7A6B] underline"
                >
                  Submit a new report
                </a>
              </div>
            )}
          </div>
        )}

        {/* 4. Bottom Continuation Line */}
        <div className="mx-auto mt-3 h-14 w-[2px] bg-[#0D7A6B]" aria-hidden="true" />
      </div>
    </section>
  );
}
