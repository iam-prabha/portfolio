import { ArrowUpRight } from "lucide-react";
import { personalInfo } from "@/lib/data";

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-8">
      <div className="overflow-hidden rounded-xl border border-border bg-card">
        <div className="grid gap-8 p-6 sm:p-9 lg:grid-cols-[minmax(0,1fr)_240px] lg:items-end">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              Contact
            </p>
            <h2 className="mt-3 max-w-[15ch] font-display text-4xl leading-[0.98] tracking-[-0.045em] text-foreground sm:text-6xl">
              Have a hard workflow?{" "}
              <span className="text-muted-foreground">
                Let&apos;s make it software.
              </span>
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
              Building an AI product or untangling an operational bottleneck?
              Tell me what you&apos;re trying to ship.
            </p>
          </div>

          <div className="flex flex-col gap-2.5">
            <a
              href={`mailto:${personalInfo.email}`}
              className="inline-flex h-10 items-center justify-between gap-3 rounded-md bg-foreground px-4 text-sm font-medium text-background transition-colors hover:bg-foreground/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-card"
            >
              Email me
              <ArrowUpRight className="size-4" />
            </a>
            <a
              href={personalInfo.xFollow}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center justify-between gap-3 rounded-md border border-border px-4 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-card"
            >
              Follow on X
              <ArrowUpRight className="size-4" />
            </a>
            <p className="mt-1 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.12em] text-muted-foreground">
              <span
                aria-hidden="true"
                className="size-1.5 shrink-0 rounded-full bg-signal"
              />
              Open to AI product &amp; builder roles
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-border px-6 py-3 font-mono text-[9px] uppercase tracking-[0.1em] text-muted-foreground sm:px-9">
          <span>Based in {personalInfo.location}</span>
          <nav
            aria-label="Social links"
            className="flex flex-wrap items-center gap-x-4 gap-y-1"
          >
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-card"
            >
              GitHub
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-card"
            >
              LinkedIn
            </a>
            <a
              href={personalInfo.x}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-card"
            >
              X
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="truncate normal-case transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-card"
            >
              {personalInfo.email}
            </a>
          </nav>
        </div>
      </div>
    </section>
  );
}
