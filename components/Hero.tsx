"use client";

import { getImageProps } from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { hero, site } from "@/lib/content";
import { ArrowRight, WhatsApp } from "./icons";

// Art direction: a portrait crop below 1280px so the pose isn't zoomed to a torso,
// and from 1280px a landscape frame with the pose on the left and the copy on the right.
const alt = "Jyoti Singh in a standing bow pose on a rock by a turquoise river";
const {
  props: { srcSet: desktopSrcSet },
} = getImageProps({ alt, src: "/images/hero.webp", width: 2000, height: 1231, sizes: "100vw" });
const { props: mobileImg } = getImageProps({
  alt,
  src: "/images/hero-mobile.webp",
  width: 1192,
  height: 1400,
  sizes: "160vw",
  fetchPriority: "high",
  loading: "eager",
});

// Entrance runs in CSS (.rise in globals.css) so the headline paints before hydration.
const delay = (s: number) => ({ animationDelay: `${s}s` });

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "6%"]);

  return (
    <section
      id="home"
      ref={ref}
      aria-label="Introduction"
      className="relative isolate flex h-svh max-h-[980px] min-h-[640px] items-end overflow-hidden xl:items-center"
    >
      <motion.div style={{ y }} className="absolute inset-x-0 top-0 -bottom-[7%] -z-10">
        <picture>
          <source media="(min-width: 1280px)" srcSet={desktopSrcSet} sizes="100vw" />
          <img
            {...mobileImg}
            className="absolute inset-0 size-full object-cover object-[75%_0%] xl:object-[0%_0%]"
          />
        </picture>
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgb(30_36_28/0.88)_0%,rgb(30_36_28/0.6)_50%,transparent_78%)] xl:bg-[linear-gradient(270deg,rgb(30_36_28/0.74)_0%,rgb(30_36_28/0.4)_42%,transparent_66%)]" />

      <div className="on-dark container-x pt-(--nav-h) pb-[clamp(40px,7svh,80px)] text-white xl:pb-0">
        <div className="xl:ml-auto xl:w-[580px]">
          <h1
            style={delay(0.1)}
            className="rise font-display text-[clamp(2.75rem,2rem+4.6vw,6rem)] leading-[1.02] tracking-[-0.015em]"
          >
            <span className="sr-only">{site.name}: </span>
            {hero.headline[0]}
            <br />
            <span className="italic">{hero.headline[1]}</span>
          </h1>

          <p
            style={delay(0.28)}
            className="rise mt-4 max-w-[36ch] text-[clamp(1.05rem,0.95rem+0.4vw,1.25rem)] leading-relaxed text-pretty text-white/90"
          >
            {hero.intro}
          </p>

          <div style={delay(0.4)} className="rise mt-6 flex flex-col gap-[5px] sm:flex-row sm:items-center">
            <a href={site.whatsapp} target="_blank" rel="noopener" className="btn btn-primary">
              <WhatsApp className="size-[18px]" />
              {site.cta}
            </a>
            <a href="#offerings" className="btn btn-glass group">
              Explore offerings
              <ArrowRight className="size-4 transition-transform duration-300 ease-(--ease-soft) group-hover:translate-x-1" />
            </a>
          </div>

          {/* Frosted panel keeps the stat legible over bright water at any crop */}
          <div
            style={delay(0.52)}
            className="rise mt-6 inline-flex items-center gap-4 rounded-2xl border border-white/20 bg-[rgb(30_36_28/0.5)] py-3 pr-5 pl-4 backdrop-blur-md"
          >
            <span className="border-r border-gold/60 pr-4 font-display text-[2.5rem] leading-none font-semibold text-white">
              {site.experience.value}
            </span>
            <span className="text-[0.9rem] leading-snug text-white/85">
              {site.experience.label}
              <span className="block text-white/75">{site.practices.join(" · ")}</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
