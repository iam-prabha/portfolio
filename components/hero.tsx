import Image from "next/image";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import { BlurFade } from "@/components/blur-fade";
import { personalInfo } from "@/lib/data";

export function Hero() {
  return (
    <section id="hero" className="relative scroll-mt-8">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_200px] lg:items-start lg:gap-10">
        <div className="flex flex-col gap-6">
          <BlurFade delay={0.04} yOffset={6}>
            <div className="flex items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                <span className="inline-flex items-center gap-2 text-foreground">
                  <span
                    aria-hidden="true"
                    className="size-1.5 rounded-full bg-signal"
                  />
                  AI Product Engineer
                </span>
                <span
                  aria-hidden="true"
                  className="hidden h-3 w-px bg-border sm:block"
                />
                <span className="hidden items-center gap-1.5 sm:inline-flex">
                  <MapPin aria-hidden="true" className="size-3" />
                  {personalInfo.location}
                </span>
              </div>
              <Image
                src={personalInfo.pfp}
                alt={`${personalInfo.name} portrait`}
                width={80}
                height={80}
                className="size-10 shrink-0 rounded-full border border-border object-cover lg:hidden"
              />
            </div>
          </BlurFade>

          <BlurFade delay={0.08} yOffset={8}>
            <h1 className="font-display text-[clamp(2.9rem,7vw,4.75rem)] font-semibold leading-[0.94] tracking-[-0.055em] text-foreground">
              I build AI systems people can{" "}
              <span className="relative inline-block whitespace-nowrap">
                actually use.
                <svg
                  aria-hidden="true"
                  viewBox="0 0 220 12"
                  preserveAspectRatio="none"
                  className="absolute -bottom-[0.17em] left-0 h-[0.16em] w-full text-signal"
                >
                  <path
                    d="M2 8C48 5 120 4.5 218 7"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>
          </BlurFade>

          <BlurFade delay={0.14} yOffset={8}>
            <p className="max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
              I&apos;m {personalInfo.name} — an AI product engineer turning
              complex, high-friction workflows into production software people
              use.
            </p>
          </BlurFade>

          <BlurFade delay={0.2} yOffset={8}>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex h-10 items-center gap-2 rounded-md bg-foreground px-4 text-sm font-medium text-background transition-colors hover:bg-foreground/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                View selected work
                <ArrowDown className="size-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex h-10 items-center gap-2 rounded-md border border-border bg-transparent px-4 text-sm font-medium text-foreground transition-colors hover:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Get in touch
                <ArrowUpRight className="size-4" />
              </a>
            </div>
          </BlurFade>

          <BlurFade delay={0.26} yOffset={6}>
            <p className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
              <span className="inline-flex items-center gap-1.5 text-foreground">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-signal"
                />
                Open to AI product &amp; builder roles
              </span>
              <span>Agentic RAG · Full-stack</span>
            </p>
          </BlurFade>
        </div>

        <BlurFade delay={0.08} className="hidden w-full lg:block lg:justify-self-end">
          <figure className="w-full">
            <div className="rounded-lg border border-border bg-card p-1.5">
              <Image
                src={personalInfo.pfp}
                alt={`${personalInfo.name} portrait`}
                width={440}
                height={440}
                className="aspect-square w-full rounded-md object-cover"
                priority
              />
              <figcaption className="flex items-center justify-between gap-2 px-1 pb-0.5 pt-2 font-mono text-[8px] uppercase tracking-[0.12em] text-muted-foreground">
                <span>VB / 2026</span>
                <span className="inline-flex items-center gap-1">
                  <span
                    aria-hidden="true"
                    className="size-1 rounded-full bg-signal"
                  />
                  Salem, TN
                </span>
              </figcaption>
            </div>
          </figure>
        </BlurFade>
      </div>
    </section>
  );
}
