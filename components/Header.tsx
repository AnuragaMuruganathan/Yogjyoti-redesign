"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { nav, site, social } from "@/lib/content";
import { useActiveSection } from "@/lib/useActiveSection";
import { Instagram, LinkedIn, Menu, WhatsApp } from "./icons";

const ids = nav.map((n) => n.id);

export default function Header() {
  const active = useActiveSection(ids);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const sheetRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Mobile sheet: lock scroll, trap focus, close on Esc or when resized to desktop.
  useEffect(() => {
    if (!open) return;
    document.body.setAttribute("data-locked", "");
    sheetRef.current?.querySelector<HTMLElement>("a")?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
      if (e.key !== "Tab" || !sheetRef.current) return;
      const items = [toggleRef.current!, ...sheetRef.current.querySelectorAll<HTMLElement>("a")];
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    const mq = window.matchMedia("(min-width: 1024px)");
    const onMq = () => mq.matches && setOpen(false);

    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      document.body.removeAttribute("data-locked");
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-[clamp(8px,2vw,24px)] pt-3">
      <div
        className={`mx-auto flex h-[60px] max-w-[1368px] items-center justify-between gap-6 rounded-2xl border border-white/50 bg-sand/55 pr-2.5 pl-5 backdrop-blur-xl backdrop-saturate-150 transition-shadow duration-300 lg:pl-7 ${
          scrolled || open
            ? "shadow-[0_12px_32px_-16px_rgb(43_42_38/0.3)]"
            : "shadow-[0_8px_24px_-18px_rgb(43_42_38/0.25)]"
        }`}
      >
        <a
          href="#home"
          onClick={() => setOpen(false)}
          translate="no"
          className="font-display text-[1.45rem] tracking-[-0.01em] lg:text-[1.6rem]"
        >
          {site.name}
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => {
            const isActive = active === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? "true" : undefined}
                // Text stays ink on the translucent bar (green drops below 4.5:1 over the hero photo); the dot marks state
                className="group relative px-4 py-2 text-[0.95rem]"
              >
                {item.label}
                <span
                  className={`absolute bottom-0.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-terracotta transition-transform duration-300 ease-(--ease-soft) ${
                    isActive ? "scale-100" : "scale-0 group-hover:scale-100"
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center gap-[5px] lg:flex">
          <a href={site.login} target="_blank" rel="noopener" className="btn btn-outline min-h-10 px-5 py-2">
            Login
          </a>
          <a href={site.whatsapp} target="_blank" rel="noopener" className="btn btn-primary min-h-10 px-5 py-2">
            <WhatsApp className="size-[18px]" />
            {site.cta}
          </a>
        </div>

        <button
          ref={toggleRef}
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="grid size-11 cursor-pointer place-items-center rounded-full transition-colors hover:bg-beige lg:hidden"
        >
          <Menu open={open} />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={sheetRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 -z-10 flex flex-col overflow-y-auto overscroll-contain bg-sand pt-(--nav-h) lg:hidden"
          >
            <nav aria-label="Mobile" className="container-x flex flex-1 flex-col justify-center gap-1 py-8">
              {nav.map((item, i) => (
                <motion.a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  initial={reduce ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + i * 0.05, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className={`py-2 font-display text-[clamp(2.25rem,10vw,3.25rem)] leading-tight ${
                    active === item.id ? "text-forest italic" : ""
                  }`}
                >
                  {item.label}
                </motion.a>
              ))}
            </nav>
            <div className="container-x flex flex-col gap-[5px] pb-[max(1.5rem,env(safe-area-inset-bottom))]">
              <a href={site.whatsapp} target="_blank" rel="noopener" className="btn btn-primary w-full">
                <WhatsApp className="size-[18px]" />
                {site.cta}
              </a>
              <div className="flex items-center gap-[5px]">
                <a href={site.login} target="_blank" rel="noopener" className="btn btn-outline flex-1">
                  Login
                </a>
                <a
                  href={social.instagram}
                  target="_blank"
                  rel="noopener"
                  aria-label="Instagram"
                  className="btn btn-outline aspect-square px-0"
                >
                  <Instagram />
                </a>
                <a
                  href={social.linkedin}
                  target="_blank"
                  rel="noopener"
                  aria-label="LinkedIn"
                  className="btn btn-outline aspect-square px-0"
                >
                  <LinkedIn className="size-[18px]" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
