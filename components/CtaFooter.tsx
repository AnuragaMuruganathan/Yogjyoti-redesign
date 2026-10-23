import Image from "next/image";
import { about, hero, legal, nav, site, social } from "@/lib/content";
import BaliClock from "./BaliClock";
import { ArrowRight, ArrowUpRight, Clock, Instagram, LinkedIn, Lotus, MapPin, WhatsApp, YouTube } from "./icons";

const base = about.journey[about.journey.length - 1];

const connect = [
  { label: "WhatsApp", text: site.phone, href: site.whatsapp, Icon: WhatsApp },
  { label: "Instagram", text: social.instagramHandle, href: social.instagram, Icon: Instagram },
  { label: "LinkedIn", text: site.teacher, href: social.linkedin, Icon: LinkedIn },
  { label: "YouTube", text: "Watch my story", href: `https://www.youtube.com/watch?v=${social.youtubeId}`, Icon: YouTube },
];

const ring = "grid size-10 shrink-0 place-items-center rounded-full border border-sand/30";
const column = "xl:border-l xl:border-sand/15 xl:pl-8";

function Heading({ children, id }: { children: React.ReactNode; id?: string }) {
  return (
    <h2 id={id} className="flex items-center gap-4 font-display text-[1.2rem] whitespace-nowrap">
      {children}
      <span aria-hidden className="h-px w-10 bg-sand/35" />
    </h2>
  );
}

export default function CtaFooter() {
  return (
    <footer className="on-dark relative isolate overflow-hidden bg-forest-deep text-sand">
      {/* River backdrop: the box is twice the footer's width and right-aligned, so only the photo's water-and-rock half shows (never the pose); washed in deep green so it reads as texture */}
      <div aria-hidden className="absolute inset-y-0 right-0 -z-20 w-[200%]">
        <Image src="/images/hero.webp" alt="" fill sizes="200vw" className="object-cover object-[100%_100%]" />
      </div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(30_36_28/0.94)_0%,rgb(30_36_28/0.88)_55%,rgb(30_36_28/0.8)_82%,rgb(30_36_28/0.5)_100%)]" />

      {/* Curved top edge rising out of the page background */}
      <svg aria-hidden viewBox="0 0 1440 64" preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-[clamp(16px,2.2vw,32px)] w-full text-sand">
        <path fill="currentColor" d="M0 0h1440v20C1180 64 900 6 620 30 380 50 160 46 0 22Z" />
      </svg>

      <div className="container-x grid gap-x-8 gap-y-8 pt-[clamp(40px,3.6vw,60px)] pb-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-[1.35fr_0.8fr_0.95fr_1.1fr] xl:gap-y-0">
        {/* Brand */}
        <div className="sm:col-span-2 lg:col-span-3 xl:col-span-1 xl:pr-4">
          <a href="#home" translate="no" className="flex items-center gap-3">
            <Lotus className="w-12 shrink-0 text-sand" />
            <span>
              <span className="block font-display text-[1.8rem] leading-none tracking-[-0.01em]">{site.name}</span>
              <span className="mt-1.5 block text-[0.85rem] text-sand/75">{site.tagline}</span>
            </span>
          </a>
          <p className="mt-3 max-w-[40ch] text-[0.95rem] leading-relaxed text-pretty text-sand/85">{hero.intro}</p>
          <ul aria-label="Practices" className="mt-3 flex flex-wrap gap-1.5">
            {site.practices.map((p) => (
              <li key={p} className="rounded-full bg-sand/10 px-3 py-1 text-[0.82rem] ring-1 ring-sand/15 backdrop-blur-sm">
                {p}
              </li>
            ))}
          </ul>
          <p className="mt-3 flex items-center gap-3 short:hidden">
            <span className="font-display text-[2rem] leading-none">{site.experience.value}</span>
            <span className="text-[0.85rem] leading-snug text-sand/80">
              {site.experience.label}
            </span>
          </p>
        </div>

        {/* Quick links */}
        <nav aria-labelledby="footer-links" className={column}>
          <Heading id="footer-links">Quick Links</Heading>
          <ul className="mt-2">
            {nav.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} className="group flex min-h-9 items-center justify-between gap-6 text-[0.95rem] text-sand/90 transition-colors hover:text-white">
                  {n.label}
                  <ArrowRight className="size-4 transition-transform duration-300 ease-(--ease-soft) group-hover:translate-x-1" />
                </a>
              </li>
            ))}
            <li>
              <a href={site.login} target="_blank" rel="noopener" className="group flex min-h-9 items-center justify-between gap-6 text-[0.95rem] text-sand/90 transition-colors hover:text-white">
                Student login
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </li>
          </ul>
        </nav>

        {/* Connect */}
        <div className={column}>
          <Heading>Connect</Heading>
          <ul className="mt-2 flex flex-col gap-1">
            {connect.map(({ label, text, href, Icon }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noopener" className="group flex items-center gap-3.5 text-[0.95rem] text-sand/90 transition-colors hover:text-white">
                  <span className={`${ring} transition-colors duration-200 group-hover:border-sand group-hover:bg-sand group-hover:text-forest-deep`}>
                    <Icon className="size-[18px]" />
                  </span>
                  <span>
                    <span className="sr-only">{label}: </span>
                    {text}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Home base */}
        <div className={`sm:col-span-2 lg:col-span-1 ${column}`}>
          <Heading>Based in</Heading>
          <div className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
            <p className="flex items-center gap-4">
              <span className={ring}>
                <MapPin className="size-[18px]" />
              </span>
              <span>
                <span className="block text-[0.98rem]">{base.place}</span>
                <span className="block text-[0.82rem] text-sand/75">{base.note}</span>
              </span>
            </p>
            <p className="flex items-center gap-4 text-[0.98rem]">
              <span className={ring}>
                <Clock className="size-[18px]" />
              </span>
              <BaliClock />
            </p>
          </div>

          <a
            href={social.instagram}
            target="_blank"
            rel="noopener"
            className="group relative isolate mt-3 flex min-h-[112px] short:hidden items-end justify-between gap-4 overflow-hidden rounded-[18px] px-5 py-4 ring-1 ring-sand/30"
          >
            <Image
              src="/images/waterfall.webp"
              alt=""
              fill
              sizes="(min-width: 1024px) 24vw, 92vw"
              className="-z-10 object-cover object-[50%_45%] sm:object-[50%_72%] xl:object-[50%_45%] transition-transform duration-700 ease-(--ease-soft) group-hover:scale-105"
            />
            <span className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(30_36_28/0.75),rgb(30_36_28/0.2))]" />
            <span>
              <span className="block font-display text-[1.5rem] leading-none italic">{base.place}</span>
              <span className="mt-1 block max-w-[22ch] font-display text-[0.98rem] leading-snug italic text-sand/90">
                A place to breathe and be present.
              </span>
              <span className="sr-only">, follow on Instagram</span>
            </span>
            <span className="grid size-10 shrink-0 place-items-center rounded-full border border-sand/60 transition-colors group-hover:bg-sand group-hover:text-forest-deep">
              <ArrowRight className="size-4" />
            </span>
          </a>
        </div>
      </div>

      <div className="container-x">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-1 border-t border-sand/20 py-1 text-[0.88rem] text-sand/85">
          <p className="w-full sm:w-auto">
            © {new Date().getFullYear()} {site.name} · {site.teacher}
          </p>
          <a href={legal.privacy} target="_blank" rel="noopener" className="inline-flex min-h-9 items-center hover:text-white sm:ml-auto">
            Privacy Policy
          </a>
          <span aria-hidden className="h-4 w-px bg-sand/30" />
          <a href={legal.terms} target="_blank" rel="noopener" className="inline-flex min-h-9 items-center hover:text-white">
            Terms of Use
          </a>
          <span aria-hidden className="hidden h-4 w-px bg-sand/30 sm:block" />
          <p className="ml-auto font-script text-[1.5rem] leading-none sm:ml-0">{about.signoff}</p>
        </div>
      </div>
    </footer>
  );
}
