"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { philosophy } from "@/lib/content";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Philosophy() {
  const reduce = useReducedMotion();
  const [before, after] = philosophy.lead;

  const words = (text: string, offset: number) =>
    text.split(" ").map((w, i) => (
      <motion.span
        key={`${offset}-${i}`}
        className="inline-block"
        initial={reduce ? false : { opacity: 0, y: "0.4em" }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.6, delay: (offset + i) * 0.05, ease }}
      >
        {w}&nbsp;
      </motion.span>
    ));

  return (
    // Top padding is trimmed: About sits directly above on the same background
    <section aria-label="Philosophy" className="pt-[clamp(8px,2svh,24px)] pb-(--section-pad)">
      <div className="container-x">
        {/* Text column on the left; the photo on the right stretches to match its height so neither side leaves a void */}
        <blockquote className="grid gap-y-6 md:grid-cols-12 md:gap-x-10">
          <div className="md:col-span-7 lg:col-span-8">
            <p className="max-w-[17ch] font-display text-[clamp(2.4rem,1.4rem+4.4vw,5.5rem)] leading-[1.04] tracking-[-0.02em]">
              {words(before, 0)}
              {/* A photo set into the line, sized to the cap height so it reads as part of the sentence */}
              <motion.span
                aria-hidden
                className="relative mr-[0.25em] inline-block h-[0.78em] w-[1.9em] translate-y-[0.06em] overflow-hidden rounded-full bg-beige align-baseline"
                initial={reduce ? false : { opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.7, delay: 0.3, ease }}
              >
                <Image src="/images/waterfall.webp" alt="" fill sizes="180px" className="object-cover object-[50%_58%]" />
              </motion.span>
              {words(after, before.split(" ").length + 1)}
            </p>
            <motion.p
              initial={reduce ? false : { opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-6 max-w-[34ch] font-display text-[clamp(1.2rem,1rem+0.7vw,1.7rem)] leading-snug text-pretty text-forest italic md:mt-8"
            >
              {philosophy.rest}
            </motion.p>
          </div>
          <motion.div
            className="relative hidden min-h-[300px] w-full max-w-[340px] justify-self-end overflow-hidden rounded-[20px] bg-beige md:col-span-5 md:col-start-8 md:block lg:col-span-4 lg:col-start-9"
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, delay: 0.2, ease }}
          >
            <Image
              src="/images/gallery-2.webp"
              alt="Jyoti in a reclined leg stretch on a green mat"
              fill
              sizes="340px"
              className="object-cover object-[0%_60%]"
            />
          </motion.div>
        </blockquote>
      </div>
    </section>
  );
}
