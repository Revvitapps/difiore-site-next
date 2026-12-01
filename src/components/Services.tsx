'use client';

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { homeServices } from "@/lib/content";

/* ---------- DATA: your filenames in /public ---------- */
export type Band = {
  id: string;
  title: string;
  tagline: string[];
  desc: string;
  features: string[];
  bg: { src: string; alt: string }[]; // rotating background images
  ctaPrimary: { href: string; label: string };
  ctaSecondary?: { href: string; label: string };
};


const BANDS: Band[] = homeServices.bands;

/* ---------- ONE BAND (bottom-anchored card + rotating bg) ---------- */
function ServiceBand({
  data,
  index,
  prefersReducedMotion,
}: {
  data: Band;
  index: number;
  prefersReducedMotion: boolean;
}) {
  // rotation state
  const [idx, setIdx] = useState(0);
  const timer = useRef<number | null>(null);

  // start rotation after mount to avoid SSR hydration mismatches
  useEffect(() => {
    if (data.bg.length < 2) return;
    timer.current = window.setInterval(() => {
      setIdx((i) => (i + 1) % data.bg.length);
    }, 12000);
    return () => {
      if (timer.current) window.clearInterval(timer.current);
    };
  }, [data.bg.length]);

  // preload the next image so the swap looks smoother
  const nextSrc = useMemo(
    () => (data.bg.length > 1 ? data.bg[(idx + 1) % data.bg.length].src : null),
    [data.bg, idx]
  );
  useEffect(() => {
    if (!nextSrc) return;
    const img = new window.Image();
    img.src = nextSrc;
  }, [nextSrc]);

  return (
    <motion.section
      id={data.id}
      className="relative isolate min-h-[64svh] overflow-hidden"
      aria-label={data.title}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 60 }}
      whileInView={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
      transition={
        prefersReducedMotion
          ? undefined
          : { duration: 0.9, ease: "easeOut", delay: index * 0.08 }
      }
      viewport={{ once: true, amount: 0.2 }}
    >
      {/* full-bleed background */}
      <div className="absolute inset-0 -z-10" aria-hidden>
        {data.bg.map(({ src, alt }, i) => (
          <Image
            key={`${data.id}-${src}`}
            src={src}
            alt={alt}
            fill
            sizes="100vw"
            quality={62}
            loading={index === 0 && i === 0 ? "eager" : "lazy"}
            priority={index === 0 && i === 0}
            className={`object-cover object-center transition-opacity duration-500 ${
              i === idx ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </div>
      {/* tint */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[rgba(8,16,28,.40)]" />

      {/* track: fill height, push card to bottom */}
      <div className="mx-auto max-w-[1800px] h-full px-0 flex items-end">
        {/* bottom offset (tweak these to move the card up/down) */}
        <div className="w-full mx-auto mb-12 md:mb-16 px-1">
          <div
            className="mx-auto w-full max-w-[1800px] rounded-2xl border border-white/15
                       bg-[rgba(10,20,36,.60)] p-6 md:p-4 shadow-[0_24px_80px_rgba(3,9,20,.55)]"
          >
            {/* Tagline chips */}
            <div className="flex flex-wrap justify-center gap-2">
              {data.tagline.map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-amber-500/95 px-3 py-1 text-[12px] font-semibold text-zinc-900 shadow"
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Title */}
            <h3 className="mt-3 text-center font-serif text-[clamp(28px,3.6vw,44px)] font-extrabold leading-tight tracking-tight text-white">
              {data.title}
            </h3>

            {/* Subtext */}
            <p className="mt-2 text-center text-[15px] text-white/90">{data.desc}</p>

            {/* Feature pills (rounded) */}
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              {data.features.map((f) => (
                <div
                  key={f}
                  className="rounded-full border border-white/30 bg-white/10 px-4 py-2
                             text-center text-[13px] text-zinc-100 backdrop-blur"
                >
                  {f}
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href={data.ctaPrimary.href}
                className="rounded-full bg-amber-500 px-5 py-2.5 text-[15px] font-semibold text-zinc-900 shadow hover:bg-amber-400"
              >
                {data.ctaPrimary.label}
              </Link>
              {data.ctaSecondary && (
                <Link
                  href={data.ctaSecondary.href}
                  className="rounded-full border border-white/50 px-5 py-2.5 text-[15px] font-semibold text-white hover:bg-white/10"
                >
                  {data.ctaSecondary.label}
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}

/* ---------- PUBLIC COMPONENT ---------- */
export default function Services({ bands = BANDS }: { bands?: Band[] } = {}) {
  const prefersReducedMotion = useReducedMotion() ?? false;

  return (
    <section aria-label="Services" className="relative space-y-16 md:space-y-24">
      {bands.map((b, index) => (
        <ServiceBand
          key={b.id || index}
          data={b}
          index={index}
          prefersReducedMotion={prefersReducedMotion}
        />
      ))}
    </section>
  );
}
