"use client";

import { useEffect, useRef, useState } from "react";

interface HeroSlide {
  id: string;
  label: string;
  videoSrc: string;
  posterSrc: string;
  overlaySrc: string;
  overlayAlt: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: "cup",
    label: "Product Reviews",
    videoSrc:
      "https://assets.reviews.io/img/multiplatform/webflow/reviewsio/homepage/videos/bg-slide-4.mp4",
    posterSrc: "/images/67bdd8c0beb4c3588da8b3cf_graphic-hero-cup-overlay.webp",
    overlaySrc: "/images/67bdd8c0beb4c3588da8b3cf_graphic-hero-cup-overlay.webp",
    overlayAlt: "Product Reviews widget showing 4.9 star rating and verified customer review",
  },
  {
    id: "ugc",
    label: "Shoppable UGC",
    videoSrc:
      "https://assets.reviews.io/img/multiplatform/webflow/reviewsio/homepage/videos/bg-slide-2.mp4",
    posterSrc: "/images/67851b9aa9c9961d68d7c0d8_graphic-hero-ugc-overlay.webp",
    overlaySrc: "/images/67851b9aa9c9961d68d7c0d8_graphic-hero-ugc-overlay.webp",
    overlayAlt: "Shoppable UGC gallery widget with tagged sneakers product card",
  },
  {
    id: "juice",
    label: "Google Seller Ratings",
    videoSrc:
      "https://assets.reviews.io/img/multiplatform/webflow/reviewsio/homepage/videos/bg-slide-3.mp4",
    posterSrc: "/images/678e25761bf1a8ea61229247_graphic-hero-juice-overlay.webp",
    overlaySrc: "/images/678e25761bf1a8ea61229247_graphic-hero-juice-overlay.webp",
    overlayAlt: "Google Seller Ratings ad widget for Frooty Fresh healthy drinks",
  },
  {
    id: "makeup",
    label: "AI Assistant",
    videoSrc:
      "https://assets.reviews.io/img/multiplatform/webflow/reviewsio/homepage/videos/bg-slide-5.mp4",
    posterSrc: "/images/67851fcf7c3d4599fad521a1_graphic-hero-makeup-overlay.webp",
    overlaySrc: "/images/67851fcf7c3d4599fad521a1_graphic-hero-makeup-overlay.webp",
    overlayAlt: "AI Assistant comparing Black Friday review ratings",
  },
  {
    id: "perfume",
    label: "Reputation Management",
    videoSrc:
      "https://assets.reviews.io/img/multiplatform/webflow/reviewsio/homepage/videos/bg-slide-6.mp4",
    posterSrc: "/images/678807c606bb1fecae9a0250_graphic-hero-perfume-overlay.webp",
    overlaySrc: "/images/678807c606bb1fecae9a0250_graphic-hero-perfume-overlay.webp",
    overlayAlt: "Reputation Management multi-platform distribution widget",
  },
  {
    id: "vera",
    label: "Customer Surveys",
    videoSrc:
      "https://assets.reviews.io/img/multiplatform/webflow/reviewsio/homepage/videos/bg-slide-1.mp4",
    posterSrc: "/images/67851b9bdc0709cce8be7e91_graphic-hero-vera-overlay.webp",
    overlaySrc: "/images/67851b9bdc0709cce8be7e91_graphic-hero-vera-overlay.webp",
    overlayAlt: "Customer Surveys & Reports post-order feedback widget",
  },
];

const TOP_MARQUEE_LOGOS = [
  { src: "/images/67addb3474d185f9064438c4_logo-gigi-tom.svg", alt: "Gigi & Tom" },
  { src: "/images/67addb34f1952d14d838e473_logo-rookie.svg", alt: "Rookie" },
  { src: "/images/67addb33259e553142278773_logo-thrivewear.svg", alt: "Thrivewear" },
  { src: "/images/67addb3383998f6468509121_logo-ocusfield.svg", alt: "Ocusfield" },
  { src: "/images/67addb33e1be5ec98a42b92d_logo-nudea.svg", alt: "Nudea" },
  { src: "/images/67addb33d539a001cc0ee21a_logo-cultiver.svg", alt: "Cultiver" },
  { src: "/images/67addb3333056926021ddbfd_logo-boxraw.svg", alt: "Boxraw" },
  { src: "/images/67addb3360a20a7aa8ed3226_logo-slumberpod.svg", alt: "SlumberPod" },
  { src: "/images/67addb3374ba1f0de2e20bc7_logo-decjuba.svg", alt: "Decjuba" },
  { src: "/images/67addb3312f0e3793bddc4ec_logo-skate-society.svg", alt: "Skate Society" },
  { src: "/images/67addb33cc546a8840202eb6_logo-aym.svg", alt: "AYM" },
  { src: "/images/67addb3ab6236481e393dd5e_logo-twinings.svg", alt: "Twinings" },
  { src: "/images/67addb33ff1f5c71d6a52dbe_logo-waterdrop.svg", alt: "Waterdrop" },
];

const BOTTOM_MARQUEE_LOGOS = [
  { src: "/images/67addb33a06f379a74f2da01_logo-feey.svg", alt: "Feey" },
  { src: "/images/67addb32b7b7c959dea2055d_logo-istrap.svg", alt: "iStrap" },
  { src: "/images/67addb324bd428e71ea0fcad_logo-wed2b.svg", alt: "WED2B" },
  { src: "/images/67addb338beb88e32df93b4f_logo-obvi.svg", alt: "Obvi" },
  { src: "/images/67addb33b4d4d4dbdc21c5b6_logo-giesswein.svg", alt: "Giesswein" },
  { src: "/images/67addb321d50d9ba6bece8c1_logo-jimmy-joy.svg", alt: "Jimmy Joy" },
  { src: "/images/67addb338beb88e32df93b48_logo-koko.svg", alt: "Koko" },
  { src: "/images/67addb328a13cbe81e0395ff_logo-musclenation.svg", alt: "Muscle Nation" },
  { src: "/images/67addb32af2482c75f1a5060_logo-mr-simple.svg", alt: "Mr Simple" },
  { src: "/images/67addb32f5be8a200eaba120_logo-vuori.svg", alt: "Vuori" },
  { src: "/images/67addb325c0b308501750046_logo-napoleon.svg", alt: "Napoleon" },
];

export default function HeroSection() {
  const [bgIndex, setBgIndex] = useState(0);
  const [overlayIndex, setOverlayIndex] = useState(0);
  const delayTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setBgIndex((prev) => {
        const next = (prev + 1) % HERO_SLIDES.length;
        if (delayTimeoutRef.current) clearTimeout(delayTimeoutRef.current);
        delayTimeoutRef.current = setTimeout(() => {
          setOverlayIndex(next);
        }, 1100);
        return next;
      });
    }, 4400);

    return () => {
      clearInterval(interval);
      if (delayTimeoutRef.current) clearTimeout(delayTimeoutRef.current);
    };
  }, []);

  return (
    <section className="relative z-10 bg-transparent pt-28 pb-12 lg:pt-32 lg:pb-16">
      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.85fr_1fr] xl:grid-cols-[1fr_700px] lg:gap-12">
          {/* Left Column */}
          <div className="min-w-0">
            {/* Top Pill Badge */}
            <div className="inline-flex items-center rounded-full bg-white/85 px-3.5 py-1.5 text-xs font-semibold tracking-wider text-[#0D7A6B] shadow-xs">
              SRI LANKA&apos;S PUBLIC TRUST LEDGER
            </div>

            <h1 className="mt-6 font-display text-[44px] font-bold leading-[1.06] tracking-tight text-[#0F172A] sm:text-[54px] lg:text-[64px]">
              Check Before You Pay.
              <br />
              Expose Bad Services.
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#334155] lg:text-xl">
              Verify Sri Lankan businesses, online stores, and service providers
              before you trust them — or report bad experiences with proof.
            </p>

            {/* CTA Row */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#reports"
                className="rounded-lg bg-[#0D7A6B] px-8 py-4 text-base font-semibold text-white shadow-sm transition-all hover:bg-[#096154]"
              >
                Browse Reports
              </a>
              <a
                href="/report"
                className="rounded-lg border border-slate-300/80 bg-white px-8 py-4 text-base font-semibold text-[#0F172A] transition-all hover:border-[#0D7A6B] hover:text-[#0D7A6B]"
              >
                Report a Service
              </a>
            </div>

            {/* Bottom Small Badges */}
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700">
                <span className="h-2 w-2 rounded-full bg-[#0A7E76]" />
                <span>Verified Proofs</span>
              </div>

              <div className="hidden h-5 w-px bg-slate-200 sm:block" aria-hidden="true" />

              <div className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700">
                <span className="h-2 w-2 rounded-full bg-[#0A7E76]" />
                <span>Fair Right-to-Reply</span>
              </div>
            </div>

            {/* 2-Row Infinite Marquee Logo Carousel */}
            <div className="marquee-pause mt-10 flex w-full flex-col gap-3 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
              {/* Top Row: Scrolls Left */}
              <div className="flex w-max animate-marquee-left items-center gap-10">
                {[...TOP_MARQUEE_LOGOS, ...TOP_MARQUEE_LOGOS].map((logo, idx) => (
                  <img
                    key={`top-${logo.alt}-${idx}`}
                    src={logo.src}
                    alt={logo.alt}
                    className="h-7 sm:h-8 w-auto max-w-[125px] shrink-0 object-contain opacity-95"
                  />
                ))}
              </div>

              {/* Bottom Row: Scrolls Right */}
              <div className="flex w-max animate-marquee-right items-center gap-10">
                {[...BOTTOM_MARQUEE_LOGOS, ...BOTTOM_MARQUEE_LOGOS].map((logo, idx) => (
                  <img
                    key={`bottom-${logo.alt}-${idx}`}
                    src={logo.src}
                    alt={logo.alt}
                    className="h-7 sm:h-8 w-auto max-w-[125px] shrink-0 object-contain opacity-95"
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Dual-Layer Staggered Hero Showcase */}
          <div className="min-w-0">
            <div className="relative aspect-[815/715] w-full overflow-hidden rounded-3xl bg-slate-100 shadow-xl xl:h-[715px]">
              {/* Layer 1: Background Videos (1200ms Opacity Crossfade) */}
              {HERO_SLIDES.map((slide, idx) => (
                <video
                  key={slide.id}
                  autoPlay
                  muted
                  loop
                  playsInline
                  poster={slide.posterSrc}
                  src={slide.videoSrc}
                  className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1200ms] ease-[cubic-bezier(0.645,0.045,0.355,1)] ${
                    bgIndex === idx ? "opacity-100 z-0" : "opacity-0 z-0 pointer-events-none"
                  }`}
                />
              ))}

              {/* Layer 2: Foreground Overlay Strip (1100ms Delayed Slide) */}
              <div
                className="relative z-10 flex h-full w-[600%] transition-transform duration-[1000ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
                style={{
                  transform: `translateX(-${overlayIndex * (100 / 6)}%)`,
                }}
              >
                {HERO_SLIDES.map((slide) => (
                  <div
                    key={`fg-${slide.id}`}
                    className="flex h-full w-1/6 items-center justify-center p-1 sm:p-2"
                  >
                    <img
                      src={slide.overlaySrc}
                      alt={slide.overlayAlt}
                      className="h-full w-full scale-[1.1] object-contain drop-shadow-xl"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
