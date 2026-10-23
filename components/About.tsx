"use client";

import Image from "next/image";
import { about, social } from "@/lib/content";
import Reveal from "./Reveal";
import { ArrowUpRight, Play } from "./icons";
import { useVideo } from "./VideoModal";

const current = about.journey.length - 1;

export default function About() {
  const openVideo = useVideo();

  return (
    <section id="about" aria-labelledby="about-title" className="section">
      <div className="container-x grid gap-x-16 gap-y-10 md:grid-cols-12">
        {/* The story leads: one statement, set large, is the section's focal point */}
        <Reveal className="md:col-span-7 md:col-start-6 md:row-start-1 lg:col-span-6 lg:col-start-7">
          <h2
            id="about-title"
            className="font-display text-[clamp(2.5rem,1.6rem+3.6vw,4.75rem)] leading-[0.98] tracking-[-0.02em] text-balance"
          >
            {about.headline[0]} <em className="text-forest">{about.headline[1]}</em>
          </h2>
          <p className="mt-6 max-w-[40ch] text-[clamp(1.05rem,1rem+0.3vw,1.2rem)] leading-relaxed text-pretty text-muted">
            {about.lead}
          </p>
        </Reveal>

        {/* Portrait doubles as the video trigger */}
        <Reveal y={32} className="md:col-span-5 md:row-span-2 md:row-start-1 md:self-start lg:col-span-5">
          <button
            type="button"
            onClick={openVideo}
            className="group relative block aspect-[4/5] w-full cursor-pointer overflow-hidden rounded-[20px] bg-beige text-left"
          >
            <Image
              src="/images/portrait.webp"
              alt="Jyoti Singh smiling on a rocky river bank"
              fill
              sizes="(min-width: 768px) 40vw, 92vw"
              className="object-cover object-[50%_28%] transition-transform duration-[900ms] ease-(--ease-soft) group-hover:scale-[1.03]"
            />
            <span className="absolute inset-x-0 bottom-0 h-1/3 bg-[linear-gradient(0deg,rgb(30_36_28/0.55),transparent)]" />
            <span className="on-dark absolute bottom-4 left-4 flex items-center gap-3 text-white">
              <span className="grid size-12 place-items-center rounded-full bg-sand text-forest transition-transform duration-300 ease-(--ease-soft) group-hover:scale-110">
                <Play className="ml-0.5 size-4" />
              </span>
              <span className="text-[0.98rem] font-medium">Watch my story</span>
            </span>
          </button>
          <p className="mt-4 font-script text-[1.9rem] leading-none text-clay">{about.signoff}</p>
        </Reveal>

        {/* Journey told as one paragraph: places carry the colour, the current home base the only warm accent */}
        <div className="md:col-span-7 md:col-start-6 md:row-start-2 lg:col-span-6 lg:col-start-7">
          <Reveal delay={0.1}>
            <p className="max-w-[30ch] font-display text-[clamp(1.35rem,1.1rem+0.9vw,1.9rem)] leading-[1.45] text-pretty text-ink/85">
              {about.journey.map((stop, i) => (
                <span key={stop.place}>
                  {stop.story[0]}{" "}
                  <em className={i === current ? "text-clay" : "text-forest"}>{stop.place}</em>
                  {stop.story[1]}{" "}
                </span>
              ))}
            </p>
          </Reveal>

          <Reveal delay={0.2} className="mt-8 flex flex-wrap gap-x-6">
            <a href={social.instagram} target="_blank" rel="noopener" className="group inline-flex min-h-11 items-center gap-1.5 text-[0.95rem] font-medium text-forest">
              Instagram
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a href={social.linkedin} target="_blank" rel="noopener" className="group inline-flex min-h-11 items-center gap-1.5 text-[0.95rem] font-medium text-forest">
              LinkedIn
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
