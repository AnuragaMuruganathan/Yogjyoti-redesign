import Image from "next/image";
import { formatINR, offerings, sessionPack, site, type Offering } from "@/lib/content";
import Reveal from "./Reveal";
import { ArrowRight, ArrowUpRight } from "./icons";

// The 1/3/10 packs are one product at three sizes; consult and coaching stand alone.
const packs = offerings.filter((o) => o.sessions);
const singles = offerings.filter((o) => !o.sessions);

export default function Offerings() {
  return (
    <section id="offerings" aria-labelledby="offerings-title" className="section bg-sage-wash">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-2">
          <Reveal>
            {/* One line at every width: size follows the viewport on small screens, capped at the section-heading size */}
            <h2 id="offerings-title" className="heading-section text-[min(5.6vw,3.25rem)] whitespace-nowrap">

              Practices for a calmer, stronger you
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <a
              href={site.login}
              target="_blank"
              rel="noopener"
              className="group inline-flex min-h-11 items-center gap-2 text-[0.95rem] font-medium text-forest"
            >
              View all offerings
              <ArrowRight className="size-4 transition-transform duration-300 ease-(--ease-soft) group-hover:translate-x-1" />
            </a>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-12">
          {/* Core offering: photo beside a price list, one row per pack */}
          <Reveal y={32} className="grid overflow-hidden rounded-[24px] bg-sand sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:col-span-7">
            <div className="relative aspect-[4/3] bg-beige sm:aspect-auto sm:min-h-[420px]">
              <Image
                src={sessionPack.image}
                alt={sessionPack.alt}
                fill
                sizes="(min-width: 1024px) 26vw, (min-width: 640px) 45vw, 92vw"
                className="object-cover sm:object-[66%_50%]"
              />
            </div>
            <div className="flex flex-col p-6 sm:p-8 lg:px-6 xl:px-8">
              <h3 className="font-display text-[clamp(1.6rem,1.3rem+1vw,2.2rem)] leading-tight">{sessionPack.title}</h3>
              <p className="mt-2 text-[0.95rem] text-muted">{sessionPack.meta}</p>
              <ul className="mt-auto pt-8">
                {packs.map((o) => (
                  <li key={o.href} className="border-t border-line last:border-b">
                    <a
                      href={o.href}
                      target="_blank"
                      rel="noopener"
                      className="group flex min-h-16 items-center gap-3 transition-colors hover:text-forest"
                    >
                      <span className="font-display text-[clamp(1.2rem,1.05rem+0.5vw,1.5rem)] whitespace-nowrap">{o.title}</span>
                      <span className="ml-auto text-[1.05rem] font-semibold tracking-tight tabular-nums">{formatINR(o.price)}</span>
                      <span className="grid size-9 shrink-0 place-items-center rounded-full border border-line text-forest transition-colors duration-200 group-hover:border-forest group-hover:bg-forest group-hover:text-white">
                        <ArrowRight className="size-4" />
                      </span>
                      <span className="sr-only">: book now</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Standalone offerings: smaller, image-led, stacked */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {singles.map((o, i) => (
              <Single key={o.href} offering={o} delay={0.08 * (i + 1)} />
            ))}
          </div>
        </div>
        <p className="sr-only">Bookings open on {site.name}&apos;s Exly page in a new tab.</p>
      </div>
    </section>
  );
}

function Single({ offering: o, delay }: { offering: Offering; delay: number }) {
  return (
    <Reveal y={32} delay={delay} className="h-full">
      <a
        href={o.href}
        target="_blank"
        rel="noopener"
        className="group relative isolate flex h-full min-h-[220px] flex-col justify-end overflow-hidden rounded-[24px] bg-ink p-6 text-white"
      >
        <Image
          src={o.image}
          alt={o.alt}
          fill
          sizes="(min-width: 1024px) 36vw, (min-width: 640px) 46vw, 92vw"
          className={`-z-10 object-cover ${o.focus ?? ""} transition-transform duration-[900ms] ease-(--ease-soft) group-hover:scale-[1.04]`}
        />
        <span className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgb(30_36_28/0.85)_0%,rgb(30_36_28/0.35)_55%,transparent_85%)]" />
        <span className="on-dark flex items-end justify-between gap-4">
          <span>
            <span className="block font-display text-[clamp(1.4rem,1.2rem+0.6vw,1.75rem)] leading-tight">{o.title}</span>
            <span className="mt-1 block text-[0.92rem] text-white/85">{o.meta}</span>
          </span>
          <span className="flex shrink-0 items-center gap-2 text-[1.05rem] font-semibold tabular-nums">
            {formatINR(o.price)}
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </span>
        <span className="sr-only">: book now</span>
      </a>
    </Reveal>
  );
}
