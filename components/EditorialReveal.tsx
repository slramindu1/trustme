"use client";

import { motion } from "framer-motion";

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export const SPRING_CONFIG = {
  stiffness: 70,
  damping: 24,
  restDelta: 0.001,
} as const;

interface EditorialRevealProps {
  children: React.ReactNode;
  variant?: "heading" | "card" | "fade";
  delay?: number;
  className?: string;
}

export default function EditorialReveal({
  children,
  variant = "fade",
  delay = 0,
  className = "",
}: EditorialRevealProps) {
  if (variant === "heading") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 36, rotateX: -25 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          duration: 0.95,
          delay,
          ease: EDITORIAL_EASE,
        }}
        style={{ transformPerspective: 800 }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  if (variant === "card") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 45 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          duration: 0.95,
          delay,
          ease: EDITORIAL_EASE,
        }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.95,
        delay,
        ease: EDITORIAL_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
