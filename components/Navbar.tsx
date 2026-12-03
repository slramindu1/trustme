"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Categories", href: "#categories" },
  { label: "Scam Alerts", href: "#scam-alerts" },
  { label: "Verified", href: "#verified" },
  { label: "How It Works", href: "#how-it-works" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-6 z-50">
      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        <div
          className={`flex items-center justify-between border border-white/80 bg-white/90 px-7 py-3.5 shadow-sm backdrop-blur-md transition-all duration-200 ${
            mobileOpen ? "rounded-t-3xl" : "rounded-full"
          }`}
        >
        {/* Left: Existing Logo (untouched) + Nav Links */}
        <div className="flex items-center gap-8">
          <Link href="/" className="flex shrink-0 items-center" aria-label="Home">
            <img
              src="/images/66e00d77b400163fc0d831d0_4d3b0b51312903ee62e3ff7df64fc4af_reviewsio-logo.svg"
              alt="REVIEWS.io"
              className="h-7 w-auto object-contain"
            />
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="rounded-full px-3.5 py-2 text-sm font-medium text-slate-800 transition-colors hover:text-[#0A7E76]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Right: Actions */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href="#login"
            className="px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:text-[#0A7E76]"
          >
            Log in
          </a>
          <a
            href="/report"
            className="rounded-full bg-[#0A7E76] px-4 py-2 text-sm font-semibold text-white shadow-xs transition-all hover:bg-[#086962]"
          >
            Report a Service
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden rounded-full p-2 text-slate-900 hover:bg-slate-100"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="mx-auto max-w-[1440px] lg:hidden rounded-b-3xl border-x border-b border-slate-200/60 bg-white/95 px-6 py-4 shadow-lg backdrop-blur-xl space-y-2">
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block rounded-xl px-3 py-2.5 text-sm font-medium text-slate-900 hover:bg-teal-50/70"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-3 border-t border-slate-200/80 flex flex-col gap-2.5">
            <a
              href="#login"
              className="w-full rounded-full border border-slate-300 py-2.5 text-center text-sm font-semibold text-slate-900"
            >
              Log in
            </a>
            <a
              href="/report"
              className="w-full rounded-full bg-[#0A7E76] py-2.5 text-center text-sm font-semibold text-white"
            >
              Report a Service
            </a>
          </div>
        </div>
      )}
      </div>
    </header>
  );
}
