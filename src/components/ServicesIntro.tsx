'use client';

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { servicesIntroDefaults } from "@/lib/home-sections";


export default function ServicesIntro({
  heading = servicesIntroDefaults.heading,
  text = servicesIntroDefaults.text,
}: { heading?: ReactNode; text?: ReactNode } = {}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative isolate py-20 text-center text-white">
      <div className="absolute inset-0 -z-10 bg-[rgba(8,16,28,.45)] pointer-events-none" />
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 60 }}
        whileInView={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
        transition={
          prefersReducedMotion
            ? undefined
            : { duration: 0.9, ease: "easeOut" }
        }
        viewport={{ once: true, amount: 0.3 }}
      >
        <h2 className="font-serif text-[clamp(32px,4vw,60px)] font-extrabold leading-tight tracking-tight">
          {heading}
        </h2>
        <p className="mt-4 text-[17px] max-w-3xl mx-auto opacity-90">
          {text}
        </p>
      </motion.div>
    </section>
  );
}
