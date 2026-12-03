"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowLeft, ArrowRight, ShieldCheck } from "lucide-react";
import EditorialReveal, { SPRING_CONFIG } from "./EditorialReveal";

interface WatchCategory {
  id: string;
  title: string;
  description: string;
  image: string;
}

const WATCH_CATEGORIES: WatchCategory[] = [
  {
    id: "online-stores",
    title: "ONLINE STORES & IG",
    description:
      "Verify Instagram & Facebook shops for non-delivery, fake products, and COD scams.",
    image: "/images/categories/cat-online-stores.jpg",
  },
  {
    id: "visa-migration",
    title: "VISA & MIGRATION",
    description:
      "Check student visa consultants, foreign job agencies, and embassy processing records.",
    image: "/images/categories/cat-visa-migration.jpg",
  },
  {
    id: "tech-repairs",
    title: "TECH & REPAIRS",
    description:
      "Find trusted laptop, phone, and electronics repair centers with genuine warranty logs.",
    image: "/images/categories/cat-tech-repairs.jpg",
  },
  {
    id: "freelancers-it",
    title: "FREELANCERS & IT",
    description:
      "Audit web developers, designers, and digital marketing agencies before paying advances.",
    image: "/images/categories/cat-freelancers-it.jpg",
  },
  {
    id: "vehicle-parts",
    title: "VEHICLE & SPARE PARTS",
    description:
      "Check used car dealers, import agents, and reconditioned spare parts sellers.",
    image: "/images/categories/cat-vehicle-parts.jpg",
  },
  {
    id: "boarding-rentals",
    title: "BOARDING & RENTALS",
    description:
      "Verify landlords, boarding places, and property brokers to avoid advance-fee traps.",
    image: "/images/categories/cat-boarding-rentals.jpg",
  },
  {
    id: "tuition-courses",
    title: "TUITION & COURSES",
    description:
      "Read student reviews on private institutes, IT bootcamps, and diploma programs.",
    image: "/images/categories/cat-tuition-courses.jpg",
  },
  {
    id: "health-wellness",
    title: "HEALTH & WELLNESS",
    description:
      "Check clinics, cosmetic centers, and fitness services backed by verified client feedback.",
    image: "/images/categories/cat-health-wellness.jpg",
  },
];

export default function CategoriesUnderWatch() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, SPRING_CONFIG);
  const trackGlideX = useTransform(smoothProgress, [0, 1], [24, -36]);

  const scrollByCard = (direction: "left" | "right") => {
    const el = trackRef.current;
    if (!el) return;
    const step = 295;
    el.scrollBy({
      left: direction === "left" ? -step : step,
      behavior: "smooth",
    });
  };

  return (
    <section
      ref={sectionRef}
      id="categories"
      aria-label="Categories under watch"
      className="py-20 w-full overflow-hidden bg-[#F8FAFC]"
    >
      <div className="w-full pl-6 sm:pl-12 lg:pl-20 xl:pl-28 flex flex-col lg:flex-row lg:items-stretch gap-10 lg:gap-10">
        {/* Left Column with fixed non-shrinking width */}
        <div className="w-full lg:w-[360px] lg:min-w-[360px] shrink-0 pr-6 relative z-10 flex flex-col justify-center">
          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-[#0D7A6B] underline underline-offset-4 w-fit">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>CATEGORIES UNDER WATCH</span>
          </div>

          <EditorialReveal variant="heading">
            <h2 className="font-serif text-4xl md:text-5xl uppercase text-[#0F172A] leading-[1.08] mt-4">
              WHERE SRI LANKANS CHECK FIRST.
            </h2>
          </EditorialReveal>

          <EditorialReveal variant="fade" delay={0.1}>
            <p className="text-sm text-slate-600 mt-4 leading-relaxed">
              Explore high-risk service sectors in Sri Lanka backed by verified
              payment receipts and fair right-to-reply records.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href="#categories"
                className="bg-[#0F172A] hover:bg-[#0D7A6B] text-white text-xs font-semibold tracking-widest uppercase px-8 py-4 rounded-full transition-colors w-fit"
              >
                EXPLORE ALL
              </a>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollByCard("left")}
                  aria-label="Scroll categories left"
                  className="w-10 h-10 rounded-full border border-slate-300 bg-white hover:border-[#0D7A6B] hover:bg-[#0D7A6B] hover:text-white text-[#0F172A] flex items-center justify-center transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollByCard("right")}
                  aria-label="Scroll categories right"
                  className="w-10 h-10 rounded-full border border-slate-300 bg-white hover:border-[#0D7A6B] hover:bg-[#0D7A6B] hover:text-white text-[#0F172A] flex items-center justify-center transition-colors"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </EditorialReveal>
        </div>

        {/* Right Track bleeding past right screen edge */}
        <div className="flex-1 min-w-0 overflow-hidden">
          <div
            ref={trackRef}
            className="overflow-x-auto snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden pr-8"
          >
            <motion.div
              style={{ x: trackGlideX }}
              className="flex gap-5 w-max"
            >
              {WATCH_CATEGORIES.map((category, index) => (
                <EditorialReveal
                  key={category.id}
                  variant="card"
                  delay={index * 0.08}
                >
                  <a
                    href={`#category-${category.id}`}
                    className="block w-[275px] min-w-[275px] h-[470px] shrink-0 relative group overflow-hidden rounded-none snap-start cursor-pointer bg-slate-900"
                  >
                    <img
                      src={category.image}
                      alt={category.title}
                      className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

                    <div className="relative z-10 p-6 flex flex-col justify-end h-full text-white">
                      <h3 className="text-xl font-bold tracking-wide uppercase leading-snug">
                        {category.title}
                      </h3>
                      <p className="text-xs text-white/80 mt-2 line-clamp-2 leading-relaxed">
                        {category.description}
                      </p>
                      <span className="mt-5 inline-flex items-center gap-2 border border-white/60 group-hover:bg-white group-hover:text-slate-900 text-white text-xs font-medium px-5 py-2 rounded-full w-fit transition-colors">
                        Details
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </a>
                </EditorialReveal>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
