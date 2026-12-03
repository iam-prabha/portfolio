import { ArrowUpRight, GraduationCap } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { education } from "@/lib/data";

export function Education() {
  return (
    <section id="education" className="flex flex-col gap-5 scroll-mt-8">
      <SectionHeading size="sm" title="Education" />

      <div className="flex flex-col gap-5">
        {education.map((item) => (
          <div key={item.school} className="flex items-start gap-3">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-md border border-border bg-card">
              <GraduationCap
                aria-hidden="true"
                className="size-4 text-muted-foreground"
              />
            </span>

            <div className="flex flex-col gap-1">
              {item.link ? (
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-start gap-1.5 text-sm font-semibold leading-snug text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  {item.school}
                  <ArrowUpRight className="mt-0.5 size-3.5 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              ) : (
                <h3 className="text-sm font-semibold leading-snug text-foreground">
                  {item.school}
                </h3>
              )}
              <p className="text-xs text-muted-foreground">{item.detail}</p>
              <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted-foreground">
                {item.years}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
