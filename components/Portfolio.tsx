"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { social } from "@/lib/content";
import Reveal from "./Reveal";
import { ArrowLeft, ArrowRight, Close } from "./icons";

// Geometric frames, cycled through the strip: arch, leaf, circle, pill, inverted arch.
const arch = "aspect-[4/5] rounded-[50%_50%_16px_16px/40%_40%_16px_16px]";
const leaf = "aspect-[5/4] rounded-[120px_16px_120px_16px]";
const circle = "aspect-square rounded-full";
const pill = "aspect-[3/5] rounded-full";
const archDown = "aspect-[4/5] rounded-[16px_16px_50%_50%/16px_16px_40%_40%]";

// Jyoti's own photos only; the offering-card images aren't repeated here.
const photos = [
  { src: "/images/portrait.webp", alt: "Jyoti smiling on a rocky river bank", shape: arch, pos: "object-[50%_30%]" },
  { src: "/images/offer-three.webp", alt: "Jyoti stretching on river rocks in the sun", shape: leaf, pos: "object-[60%_50%]" },
  { src: "/images/gallery-1.webp", alt: "Jyoti in crow pose in a white studio beneath a Buddha relief", shape: circle, pos: "object-[50%_70%]" },
  { src: "/images/waterfall.webp", alt: "Jyoti in a backbend beneath a waterfall", shape: pill, pos: "object-[50%_60%]" },
  { src: "/images/hero-mobile.webp", alt: "Jyoti in a standing bow pose by a turquoise river", shape: archDown, pos: "object-[50%_30%]" },
  { src: "/images/offer-ten.webp", alt: "Jyoti in a backbend in the spray of a waterfall", shape: leaf, pos: "object-[55%_50%]" },
];

// Arrows are for pointer users; touch screens swipe the strip.
const arrowBtn =
  "absolute top-1/2 z-10 hidden md:grid size-12 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-sand text-ink shadow-[0_10px_24px_-10px_rgb(43_42_38/0.45)] transition-[opacity,background-color,color] duration-200 hover:bg-forest hover:text-white disabled:pointer-events-none disabled:opacity-0";

export default function Portfolio() {
  const dialog = useRef<HTMLDialogElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);
  const [edge, setEdge] = useState({ start: true, end: false });
  const section = useRef<HTMLElement>(null);
  const [stripH, setStripH] = useState<number | null>(null);

  const show = (i: number) => {
    setIndex(i);
    dialog.current?.showModal();
  };
  const step = useCallback((d: number) => setIndex((i) => (i + d + photos.length) % photos.length), []);
  const scroll = (d: number) => {
    const el = track.current;
    el?.scrollBy({ left: d * el.clientWidth * 0.8 });
  };

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () =>
      setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  // Desktop: size the strip so this section plus the footer fill exactly one screen below the floating header.
  useEffect(() => {
    const sec = section.current;
    const footer = document.querySelector("footer");
    const strip = track.current;
    if (!sec || !footer || !strip) return;
    const update = () => {
      if (window.innerWidth < 1280) return setStripH(null);
      const navH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--nav-h")) || 72;
      const rest = sec.offsetHeight - strip.offsetHeight;
      const room = window.innerHeight - navH - 8 - footer.offsetHeight - rest;
      setStripH(Math.max(120, Math.min(340, Math.floor(room))));
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(footer);
    window.addEventListener("resize", update);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    const onKey = (e: KeyboardEvent) => {
      if (!el.open) return;
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [step]);

  return (
    <section ref={section} id="portfolio" aria-labelledby="portfolio-title" className="pt-[clamp(28px,5svh,72px)] pb-[clamp(20px,3svh,48px)]">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-1">
          <Reveal>
            <h2 id="portfolio-title" className="heading-section">
              Moments from the journey
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <a
              href={social.instagram}
              target="_blank"
              rel="noopener"
              className="group inline-flex items-center gap-2 py-2 text-[0.95rem] font-medium text-forest"
            >
              More on Instagram
              <ArrowRight className="size-4 transition-transform duration-300 ease-(--ease-soft) group-hover:translate-x-1" />
            </a>
          </Reveal>
        </div>

        <Reveal y={32} className="relative mt-5">
          <button type="button" onClick={() => scroll(-1)} disabled={edge.start} aria-label="Scroll photos back" className={`${arrowBtn} left-2 lg:-left-6`}>
            <ArrowLeft className="size-5" />
          </button>
          <ul
            ref={track}
            className="no-scrollbar -mx-(--gutter) flex snap-x snap-mandatory scroll-px-(--gutter) items-center gap-[5px] overflow-x-auto overscroll-x-contain scroll-smooth px-(--gutter) lg:mx-0 lg:scroll-px-0 lg:px-0"
          >
            {photos.map((p, i) => (
              <li key={p.src} className="h-[clamp(190px,18vw,250px)] shrink-0 snap-start" style={stripH ? { height: stripH } : undefined}>
                <button
                  type="button"
                  onClick={() => show(i)}
                  aria-label={`View photo: ${p.alt}`}
                  className={`group relative block h-full cursor-zoom-in overflow-hidden bg-beige ${p.shape}`}
                >
                  <Image
                    src={p.src}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 24vw, 60vw"
                    className={`object-cover ${p.pos} transition-transform duration-[900ms] ease-(--ease-soft) group-hover:scale-[1.05]`}
                  />
                </button>
              </li>
            ))}
          </ul>
          <button type="button" onClick={() => scroll(1)} disabled={edge.end} aria-label="Scroll photos forward" className={`${arrowBtn} right-2 lg:-right-6`}>
            <ArrowRight className="size-5" />
          </button>
        </Reveal>
      </div>

      <dialog
        ref={dialog}
        aria-label="Photo viewer"
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        className="m-auto h-[min(80svh,900px)] w-[min(92vw,1200px)] overflow-visible overscroll-contain bg-transparent p-0 backdrop:bg-ink/90 backdrop:backdrop-blur-sm"
      >
        <div className="relative size-full">
          <Image
            key={photos[index].src}
            src={photos[index].src}
            alt={photos[index].alt}
            fill
            sizes="92vw"
            className="object-contain"
          />
        </div>
        <div className="on-dark absolute -bottom-14 left-1/2 flex -translate-x-1/2 items-center gap-[5px] text-white">
          <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className="grid size-11 cursor-pointer place-items-center rounded-full bg-white/10 hover:bg-white/20">
            <ArrowLeft className="size-4" />
          </button>
          <button type="button" onClick={() => step(1)} aria-label="Next photo" className="grid size-11 cursor-pointer place-items-center rounded-full bg-white/10 hover:bg-white/20">
            <ArrowRight className="size-4" />
          </button>
        </div>
        <button
          type="button"
          onClick={() => dialog.current?.close()}
          aria-label="Close photo viewer"
          className="on-dark absolute -top-14 right-0 grid size-11 cursor-pointer place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"
        >
          <Close />
        </button>
      </dialog>
    </section>
  );
}
