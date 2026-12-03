"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useLenis } from "lenis/react";
import { ArrowUp } from "lucide-react";
import EditorialReveal, { SPRING_CONFIG } from "./EditorialReveal";

const SL_QUOTES = [
  {
    quote:
      "TrustMe completely changed how we verify services in Sri Lanka. Before transferring a single rupee to an online store or visa agent, checking their verified proof ledger gives us real peace of mind — protecting everyday buyers while rewarding honest businesses.",
    author: "Kasun Perera",
    city: "Colombo, Sri Lanka",
  },
  {
    quote:
      "When a client posted a misunderstanding about our visa timeline, TrustMe's Right-to-Reply let us publish our official receipt and resolve it fairly in 24 hours. Transparency builds lasting trust for every genuine Sri Lankan service provider.",
    author: "Nethmi Jayawardena",
    city: "Kandy, Sri Lanka",
  },
  {
    quote:
      "Having real bank slips and WhatsApp proofs verified before publishing makes TrustMe the only place I check before hiring any freelancer, contractor, or repair shop across the island.",
    author: "Ruwan Silva",
    city: "Gampaha, Sri Lanka",
  },
];

const EDITORIAL_STRIP_PHOTOS = [
  {
    id: "strip-1",
    src: "/images/categories/cat-boarding-rentals.jpg",
    alt: "Bright modern Sri Lankan apartment interior",
    sizeClass: "h-[340px] w-[260px]",
  },
  {
    id: "strip-2",
    src: "/images/categories/cat-freelancers-it.jpg",
    alt: "Modern Sri Lankan creative studio workspace",
    sizeClass: "h-[460px] w-[330px]",
  },
  {
    id: "strip-3",
    src: "/images/categories/cat-health-wellness.jpg",
    alt: "Bright modern wellness clinic interior",
    sizeClass: "h-[250px] w-[190px]",
  },
  {
    id: "strip-4",
    src: "/images/categories/cat-vehicle-parts.jpg",
    alt: "Modern glass automotive showroom in daylight",
    sizeClass: "h-[350px] w-[460px]",
  },
  {
    id: "strip-5",
    src: "/images/categories/cat-visa-migration.jpg",
    alt: "Daylight travel and visa documentation",
    sizeClass: "h-[340px] w-[260px]",
  },
  {
    id: "strip-6",
    src: "/images/categories/cat-online-stores.jpg",
    alt: "Verified e-commerce parcel deliveries in daylight",
    sizeClass: "h-[460px] w-[330px]",
  },
  {
    id: "strip-7",
    src: "/images/guides/guide-fake-ig-stores.jpg",
    alt: "Bright mobile payment verification in daylight",
    sizeClass: "h-[250px] w-[190px]",
  },
  {
    id: "strip-8",
    src: "/images/categories/cat-tech-repairs.jpg",
    alt: "Precision hardware and tech repair workbench",
    sizeClass: "h-[350px] w-[460px]",
  },
];

interface RollingCounterProps {
  target: number;
  decimals?: number;
  suffix: string;
  labelLine1: string;
  labelLine2: string;
}

function RollingCounter({
  target,
  decimals = 0,
  suffix,
  labelLine1,
  labelLine2,
}: RollingCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const duration = 1200;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(target * eased);
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, target]);

  const formatted =
    decimals > 0
      ? displayValue.toFixed(decimals)
      : Math.round(displayValue).toString();

  return (
    <div ref={ref} className="text-left">
      <div className="font-serif text-7xl sm:text-8xl md:text-[112px] lg:text-[124px] font-normal tracking-tight text-[#0F172A] leading-none tabular-nums">
        {formatted}
        {suffix}
      </div>
      <div className="text-xs md:text-sm font-semibold tracking-[0.18em] uppercase text-slate-700 mt-5 leading-relaxed">
        {labelLine1}
        <br />
        {labelLine2}
      </div>
    </div>
  );
}

export default function AtmosphericFinale() {
  const stripSectionRef = useRef<HTMLElement>(null);
  const lowerSectionsRef = useRef<HTMLDivElement>(null);
  const horizonRef = useRef<HTMLDivElement>(null);
  const [quoteIndex, setQuoteIndex] = useState(0);
  const lenis = useLenis();

  const { scrollYProgress: stripScrollProgress } = useScroll({
    target: stripSectionRef,
    offset: ["start end", "end start"],
  });

  const { scrollYProgress: flagScrollProgress } = useScroll({
    target: lowerSectionsRef,
    offset: ["start end", "end end"],
  });

  const { scrollYProgress: horizonScrollProgress } = useScroll({
    target: horizonRef,
    offset: ["start end", "end start"],
  });

  const smoothStripProgress = useSpring(stripScrollProgress, SPRING_CONFIG);
  const smoothFlagProgress = useSpring(flagScrollProgress, {
    stiffness: 60,
    damping: 24,
    restDelta: 0.001,
  });
  const smoothHorizonProgress = useSpring(horizonScrollProgress, SPRING_CONFIG);

  const stripX = useTransform(smoothStripProgress, [0, 1], [40, -60]);
  const flagY = useTransform(smoothFlagProgress, [0, 1], [-30, 240]);
  const skylineY = useTransform(smoothHorizonProgress, [0, 1], [-60, 110]);
  const cloudsY = useTransform(smoothHorizonProgress, [0, 1], [60, -160]);

  const nextQuote = () =>
    setQuoteIndex((prev) => (prev + 1) % SL_QUOTES.length);
  const prevQuote = () =>
    setQuoteIndex((prev) => (prev - 1 + SL_QUOTES.length) % SL_QUOTES.length);

  const scrollToTop = () => {
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.6 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const currentQuote = SL_QUOTES[quoteIndex];

  return (
    <>
      {/* 4. Continuous Auto-Gliding Varied-Height Editorial Strip with Spring Scroll Drift */}
      <section
        ref={stripSectionRef}
        aria-label="Sri Lankan community editorial gallery"
        className="py-12 w-screen relative left-1/2 -translate-x-1/2 overflow-hidden bg-[#F8FAFC]"
      >
        <motion.div style={{ x: stripX }}>
          <div className="flex items-center gap-10 w-max animate-marquee-slow hover:[animation-play-state:paused]">
            {[...EDITORIAL_STRIP_PHOTOS, ...EDITORIAL_STRIP_PHOTOS].map(
              (photo, idx) => (
                <div
                  key={`${photo.id}-${idx}`}
                  className={`${photo.sizeClass} shrink-0 rounded-none overflow-hidden group`}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className="w-full h-full object-cover object-center brightness-[1.03] contrast-[1.04] saturate-[1.08] group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                </div>
              )
            )}
          </div>
        </motion.div>
      </section>

      {/* Shared Lower-Page Wrapper so Flagpole travels smoothly down to the Footer */}
      <div ref={lowerSectionsRef} className="relative w-full overflow-visible">
        {/* 5. Monumental Flagpole + Quote Block + Giant Serif Counters */}
        <section
          aria-label="Community testimonials and trust metrics"
          className="relative z-20 w-full min-h-[88vh] flex flex-col justify-center py-28 md:py-36 bg-[#F8FAFC] overflow-visible"
        >
          {/* Full-Height Diagonal Flagpole with calibrated downward lag parallax */}
          <motion.div
            style={{ y: flagY }}
            className="absolute -left-2 md:left-0 top-2 md:top-4 w-[310px] sm:w-[410px] md:w-[500px] lg:w-[560px] pointer-events-none select-none z-30 will-change-transform"
          >
            <img
              src="/images/sl-flag.png"
              alt="Angled Sri Lankan National Flag"
              className="w-full h-auto"
            />
          </motion.div>

        {/* Full-Scale Monumental Quote Block */}
        <div className="w-full max-w-[1280px] mx-auto px-6 md:px-16 relative z-20 flex items-center justify-center lg:pl-44">
          <div className="flex items-center justify-between gap-12 md:gap-24 w-full max-w-4xl">
            {/* Left: Slanted // Icon + Quote Copy */}
            <div className="flex items-start gap-5 flex-1">
              <svg
                viewBox="0 0 44 44"
                fill="none"
                className="w-11 h-11 shrink-0 self-start mt-1 text-[#0D7A6B]"
                aria-hidden="true"
              >
                <path
                  d="M16 8L8 36M32 8L24 36"
                  stroke="currentColor"
                  strokeWidth="4.2"
                  strokeLinecap="round"
                />
              </svg>

              <AnimatePresence mode="wait">
                <motion.div
                  key={quoteIndex}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="text-2xl sm:text-3xl md:text-[34px] italic font-normal text-[#0F172A] leading-[1.38]">
                    {currentQuote.quote}
                  </p>
                  <div className="mt-8">
                    <p className="text-base font-bold text-[#0F172A]">
                      {currentQuote.author}
                    </p>
                    <p className="text-sm text-slate-500 mt-0.5 italic">
                      {currentQuote.city}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right: Oversized Thin Curved Arrows */}
            <div className="shrink-0 flex flex-col items-center justify-between h-56 pl-10 border-l border-slate-300/70">
              <button
                type="button"
                onClick={prevQuote}
                aria-label="Previous testimonial"
                className="cursor-pointer p-1 text-slate-400 hover:text-[#0D7A6B] transition-colors"
              >
                <svg
                  viewBox="0 0 48 32"
                  fill="none"
                  className="w-12 h-8 stroke-current stroke-[1.25]"
                  aria-hidden="true"
                >
                  <path
                    d="M4 26 C14 22, 20 13, 24 5 C28 13, 34 22, 44 26"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <button
                type="button"
                onClick={nextQuote}
                aria-label="Next testimonial"
                className="cursor-pointer p-1 text-slate-400 hover:text-[#0D7A6B] transition-colors"
              >
                <svg
                  viewBox="0 0 48 32"
                  fill="none"
                  className="w-12 h-8 stroke-current stroke-[1.25]"
                  aria-hidden="true"
                >
                  <path
                    d="M4 6 C14 10, 20 19, 24 27 C28 19, 34 10, 44 6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Full-Width Giant Editorial Serif Counters */}
        <div className="w-full max-w-[1280px] mx-auto px-6 md:px-16 mt-28 md:mt-36 relative z-20 lg:pl-44">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-14 md:gap-24 max-w-4xl">
            <RollingCounter
              target={2.3}
              decimals={1}
              suffix="K+"
              labelLine1="VERIFIED"
              labelLine2="REPORTS"
            />
            <RollingCounter
              target={15}
              suffix="+"
              labelLine1="SERVICE"
              labelLine2="CATEGORIES"
            />
            <RollingCounter
              target={95}
              suffix="%"
              labelLine1="DISPUTE"
              labelLine2="CLARITY"
            />
          </div>
        </div>
      </section>

      {/* 6. Full-Screen Dual-Layer Cloud Parallax Horizon with 3D Sri Lanka Map + CTA + 3-Column Footer */}
      <section
        aria-label="Report a service in Sri Lanka"
        className="relative z-10 w-screen left-1/2 -translate-x-1/2 min-h-[120vh] md:min-h-[135vh] overflow-hidden bg-gradient-to-b from-[#F8FAFC] via-[#DFEEF8] to-[#D4E7F5]"
      >
        {/* Parallax Stage */}
        <div
          ref={horizonRef}
          className="relative w-full min-h-[120vh] md:min-h-[135vh] overflow-hidden"
        >
          {/* Layer 1 — Monumental Oversized 3D Sri Lanka Island (Scroll Parallax + Ambient Levitation) */}
          <motion.div
            style={{ y: skylineY }}
            className="w-full flex justify-center pointer-events-none"
          >
            <motion.img
              src="/images/sri-lanka-map.png"
              alt="3D topographic island of Sri Lanka"
              animate={{ y: [-10, 10, -10], scale: [1, 1.018, 1] }}
              transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
              className="w-[94vw] max-w-[1160px] mx-auto h-[85vh] md:h-[102vh] object-contain object-top pt-4 will-change-transform"
            />
          </motion.div>

          {/* Layer 1.5 — Mid-Ground Semi-Transparent Mist Across Highlands */}
          <motion.div
            style={{ y: cloudsY }}
            className="absolute inset-x-0 bottom-10 w-screen h-[64vh] md:h-[78vh] z-[5] pointer-events-none"
          >
            <motion.img
              src="/images/clouds-overlay.png"
              alt=""
              aria-hidden="true"
              animate={{ x: ["3%", "-3%", "3%"] }}
              transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
              className="relative -left-[5vw] w-[110vw] max-w-none h-full object-cover object-bottom opacity-45 mix-blend-screen [mask-image:linear-gradient(to_bottom,transparent_0%,black_25%)] will-change-transform"
            />
          </motion.div>

          {/* Layer 2 — Full-Viewport Rising Fluffy White Clouds (Scroll Parallax + Continuous Drift) */}
          <motion.div
            style={{ y: cloudsY }}
            className="absolute inset-x-0 bottom-0 w-screen h-[74vh] md:h-[88vh] z-10 pointer-events-none"
          >
            <motion.img
              src="/images/clouds-overlay.png"
              alt=""
              aria-hidden="true"
              animate={{ x: ["-3%", "3%", "-3%"] }}
              transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
              className="relative -left-[5vw] w-[110vw] max-w-none h-full object-cover object-bottom [mask-image:linear-gradient(to_bottom,transparent_0%,black_25%)] will-change-transform"
            />
          </motion.div>
        </div>

        {/* Bottom-Anchored Closing CTA & Single-Line Footer */}
        <div className="absolute inset-x-0 bottom-0 z-30 pt-16 bg-gradient-to-t from-white via-white/95 to-transparent">
          {/* CTA Block */}
          <div className="max-w-2xl mx-auto px-6 text-center pb-12">
            <EditorialReveal variant="heading">
              <h2 className="font-serif text-4xl sm:text-5xl md:text-[64px] font-normal uppercase text-[#0F172A] leading-[1.03] tracking-[-0.02em]">
                CHECK BEFORE
                <br />
                YOU PAY IN
                <br />
                SRI LANKA
              </h2>
            </EditorialReveal>

            <EditorialReveal variant="fade" delay={0.12}>
              <a
                href="/report"
                className="mt-7 inline-flex items-center justify-center px-10 py-4 rounded-full bg-[#0D7A6B] hover:bg-[#094D43] text-white text-xs font-medium tracking-[0.18em] uppercase transition-colors"
              >
                REPORT A SERVICE
              </a>
            </EditorialReveal>
          </div>

          {/* Single-Line Minimalist Footer */}
          <footer className="border-t border-slate-200/80 py-6">
            <div className="max-w-[1320px] mx-auto px-6 md:px-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-normal tracking-[0.12em] uppercase text-slate-600">
              <p>
                &copy;COPYRIGHT BY{" "}
                <a
                  href="#top"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToTop();
                  }}
                  className="underline underline-offset-4 text-[#0F172A] hover:text-[#0D7A6B] transition-colors"
                >
                  TRUSTME.LK
                </a>
              </p>

              <div className="flex items-center gap-5">
                <a
                  href="#instagram"
                  className="hover:text-[#0D7A6B] transition-colors"
                >
                  INSTAGRAM
                </a>
                <span className="text-slate-300">|</span>
                <a
                  href="#twitter"
                  className="hover:text-[#0D7A6B] transition-colors"
                >
                  TWITTER
                </a>
                <span className="text-slate-300">|</span>
                <a
                  href="#facebook"
                  className="hover:text-[#0D7A6B] transition-colors"
                >
                  FACEBOOK
                </a>
              </div>

              <button
                type="button"
                onClick={scrollToTop}
                className="normal-case text-xs tracking-normal text-[#0F172A] hover:text-[#0D7A6B] transition-colors cursor-pointer"
              >
                Go Top ^
              </button>
            </div>
          </footer>
        </div>

        {/* Fixed Bottom-Right Square Emerald Scroll-to-Top Button */}
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className="fixed bottom-4 right-4 w-9 h-9 rounded-[4px] bg-[#0D7A6B] hover:bg-[#094D43] text-white flex items-center justify-center z-50 transition-colors cursor-pointer"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      </section>
      </div>
    </>
  );
}
