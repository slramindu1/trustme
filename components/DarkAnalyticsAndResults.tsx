"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";

const DASHBOARD_CARDS = [
  {
    src: "/images/graphic-insight-1.webp",
    alt: "Material quality concerns insight",
    posClass: "top-[19.45%] left-[6.41%]",
    delay: "0s",
  },
  {
    src: "/images/graphic-insight-2.webp",
    alt: "Customer sentiment insight",
    posClass: "top-[19.45%] left-[37.76%]",
    delay: "0.8s",
  },
  {
    src: "/images/graphic-insight-3.webp",
    alt: "Product feedback insight",
    posClass: "top-[19.45%] left-[69.11%]",
    delay: "1.6s",
  },
  {
    src: "/images/graphic-metric-1.webp",
    alt: "Sentiment analysis 71% positive",
    posClass: "top-[47.47%] left-[6.41%]",
    delay: "0.4s",
  },
  {
    src: "/images/graphic-metric-2.webp",
    alt: "Review velocity metric",
    posClass: "top-[47.47%] left-[37.76%]",
    delay: "1.2s",
  },
  {
    src: "/images/graphic-metric-3.webp",
    alt: "Topic breakdown metric",
    posClass: "top-[47.47%] left-[69.11%]",
    delay: "2s",
  },
];

const RESULT_TABS = [
  {
    id: "denman",
    title: "30% of Denman's revenue affected by reviews",
    description:
      "In just a year, Denman has collected over 7,000 reviews and noted that authentic feedback is directly contributing to conversions and sales.",
    image: "/images/67ade22ae27b0e7f746bb183_graphic-denman.webp",
    alt: "30% of Denman's revenue affected by reviews",
  },
  {
    id: "boxraw",
    title: "Boxraw achieved 98% positive reviews",
    description:
      "Boxraw identified that displaying verified UGC and fit attributes directly on product pages elevates shopper trust and conversion rates.",
    image: "/images/67ade22a3ccd595e73be1fd5_graphic-boxraw.webp",
    alt: "Boxraw achieved 98% positive reviews",
  },
  {
    id: "hunter",
    title: "Hunter & Gather collected 8,000+ product reviews",
    description:
      "Hunter & Gather swiftly collected verified buyer reviews at scale and earned a 4.9-star rating across their entire catalog.",
    image: "/images/67ade22a09bb0e065636c4d6_graphic-hunter.webp",
    alt: "Hunter & Gather collected 8,000+ product reviews",
  },
];

export default function DarkAnalyticsAndResults() {
  const [activeResult, setActiveResult] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveResult((prev) => (prev + 1) % RESULT_TABS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      {/* Section 5: Dark Mode AI Insights & Analytics */}
      <section className="relative overflow-hidden bg-[#021918] pt-20 pb-0 text-white lg:pt-24 lg:pb-0">
        {/* Background Dark Mesh */}
        <img
          src="/images/6a1d9169d7f3639ed5a440a2_graphic-mesh-bg-dark-mode.webp"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-30"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-sm font-medium text-[#2bffff]">
              Customer signals
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold leading-[1.15] tracking-tight sm:text-4xl lg:text-[42px]">
              AI Insights &amp; Analytics that turn customer feedback into growth
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Uncover the signals that drive growth. AI Insights &amp; Analytics
              reveals what customers love, where they&apos;re experiencing
              friction, and which actions are most likely to improve performance
              and experience. Helping you make smarter decisions, faster.
            </p>
          </div>

          {/* Neon Glow Dashboard Frame (Flush Bottom) */}
          <div className="group relative mx-auto mt-12 max-w-5xl">
            {/* Outer Dashboard Visual Layer (scales down + blurs on hover) */}
            <div className="origin-center transition-all duration-[420ms] ease-out group-hover:scale-[0.9] group-hover:blur-[20px]">
              {/* Top Blurred Cyan Glare Streak */}
              <div
                className="pointer-events-none absolute -top-3 left-1/2 h-6 w-2/3 -translate-x-1/2 rounded-full bg-[#27d6d1]/50 blur-xl"
                aria-hidden="true"
              />

              {/* Rotating Conic Gradient + Steady Teal Glow Border */}
              <div className="relative overflow-hidden rounded-t-[22px] border-x border-t border-[#27d6d1]/50 p-[1.5px] shadow-[0_0_55px_-5px_rgba(39,214,209,0.3)]">
                <div
                  className="pointer-events-none absolute -inset-[100%] animate-spin-slow bg-[conic-gradient(from_0deg,transparent_0deg,transparent_280deg,#27d6d1_325deg,transparent_360deg)]"
                  aria-hidden="true"
                />

                {/* Dashboard Canvas */}
                <div className="relative overflow-hidden rounded-t-[20px] bg-[#071111]">
                  <div className="relative aspect-[2338/1285] w-full">
                    <img
                      src="/images/graphic-dashboard-shell.webp"
                      alt="REVIEWS.io AI Analytics Dashboard"
                      className="h-full w-full rounded-t-2xl object-cover"
                    />

                    {/* 6 Floating Cards at Exact Percentage Coordinates */}
                    {DASHBOARD_CARDS.map((card) => (
                      <img
                        key={card.alt}
                        src={card.src}
                        alt={card.alt}
                        style={{ animationDelay: card.delay }}
                        className={`animate-card-pulse absolute w-[29.38%] rounded-xl border border-white/10 object-contain ${card.posClass}`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Hover Centered CTA Overlay */}
            <div className="pointer-events-none absolute inset-0 flex scale-[0.92] items-center justify-center opacity-0 transition-all duration-[260ms] ease-out group-hover:pointer-events-auto group-hover:scale-100 group-hover:opacity-100">
              <a
                href="#features"
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-br from-[#0b554ef0] to-[#063e3af0] px-6 py-4 text-base font-extrabold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.07),0_18px_48px_rgba(0,0,0,0.42),0_0_28px_rgba(39,214,209,0.1)]"
              >
                Discover AI Insights
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6 (Part 1): Vertical Auto-Looping Tabs */}
      <section id="results" className="relative overflow-hidden bg-white py-20 lg:py-28">
        <img
          src="/images/67acafd875efc03c3f54dcf2_graphic-mesh-bg.webp"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-45"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-medium text-[#0A7E76]">
              Proven success
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Authentic reviews. Real results.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Thousands of merchants have grown faster by leveraging customer
              feedback, UGC and AI insights, enabling them to take data-driven
              actions.
            </p>
            <div className="mt-6">
              <a
                href="#demo"
                className="inline-block rounded-lg bg-[#0A7E76] px-6 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#086962]"
              >
                Book demo
              </a>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Column: 3 Clean Left-Border Vertical Tabs */}
            <div className="lg:col-span-5">
              {RESULT_TABS.map((tab, idx) => {
                const isActive = idx === activeResult;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveResult(idx)}
                    className={`w-full border-l-2 py-4 pl-5 text-left transition-all duration-300 ${
                      isActive
                        ? "border-l-[#0A7E76]"
                        : "border-l-slate-200 hover:border-l-slate-300"
                    }`}
                  >
                    <div className="font-display text-base font-semibold text-slate-900">
                      {tab.title}
                    </div>
                    <div
                      className={`grid transition-all duration-300 ${
                        isActive
                          ? "mt-2 grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <p className="overflow-hidden text-sm leading-relaxed text-slate-600">
                        {tab.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Column: Floating Mockup over Blur Graphic (No White Card Frame) */}
            <div className="relative lg:col-span-7">
              <img
                src="/images/67ade2dc396a59bde7842cbb_graphic-vertical-tabs-blur.svg"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute -inset-6 h-[112%] w-[112%] object-contain opacity-90"
              />
              <div className="relative z-10">
                <img
                  src={RESULT_TABS[activeResult].image}
                  alt={RESULT_TABS[activeResult].alt}
                  className="h-auto w-full object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
