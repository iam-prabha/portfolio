import { ArrowUpRight, Award } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { certifications } from "@/lib/data";

export function Certifications() {
  return (
    <section id="certifications" className="flex flex-col gap-5 scroll-mt-8">
      <SectionHeading size="sm" title="Certifications" />

      <div className="flex flex-col gap-5">
        {certifications.map((cert) => (
          <a
            key={cert.title}
            href={cert.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-start gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <span className="flex size-8 shrink-0 items-center justify-center rounded-md border border-border bg-card">
              <Award
                aria-hidden="true"
                className="size-4 text-muted-foreground"
              />
            </span>

            <span className="flex min-w-0 flex-col gap-1">
              <span className="flex items-start gap-1.5 text-sm font-semibold leading-snug text-foreground">
                {cert.title}
                <ArrowUpRight className="mt-0.5 size-3.5 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
              <span className="text-xs text-muted-foreground">
                {cert.issuer}
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted-foreground">
                {cert.instructor} · {cert.year}
              </span>
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
