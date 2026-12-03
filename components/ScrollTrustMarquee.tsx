"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { SPRING_CONFIG } from "./EditorialReveal";

const MARQUEE_TEXT =
  "VERIFY FIRST • EXPOSE SCAMS • PROTECT SRI LANKA • REAL RECEIPTS • FAIR RIGHT-TO-REPLY • ";

export default function ScrollTrustMarquee() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, SPRING_CONFIG);
  const scrollDriftX = useTransform(smoothProgress, [0, 1], [30, -60]);

  return (
    <section
      ref={sectionRef}
      className="py-10 w-full overflow-hidden bg-[#F8FAFC] select-none"
      aria-label="TrustMe Sri Lanka Principles"
    >
      <motion.div style={{ x: scrollDriftX }}>
        <div className="flex w-max animate-marquee-giant whitespace-nowrap">
          <span className="font-serif text-6xl md:text-8xl uppercase tracking-tight whitespace-nowrap text-[#0F172A]/[0.07]">
            {MARQUEE_TEXT}
            {MARQUEE_TEXT}
          </span>
          <span
            aria-hidden="true"
            className="font-serif text-6xl md:text-8xl uppercase tracking-tight whitespace-nowrap text-[#0F172A]/[0.07]"
          >
            {MARQUEE_TEXT}
            {MARQUEE_TEXT}
          </span>
        </div>
      </motion.div>
    </section>
  );
}
