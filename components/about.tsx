import { BlurFade } from "@/components/blur-fade";
import { SectionHeading } from "@/components/section-heading";
import { aboutDetail, aboutText, personalInfo } from "@/lib/data";

export function About() {
  return (
    <section id="about" className="scroll-mt-8">
      <BlurFade>
        <SectionHeading eyebrow="Profile" title="About" />
      </BlurFade>

      <BlurFade delay={0.06}>
        <div className="mt-6 grid gap-8 md:grid-cols-[minmax(0,1fr)_190px]">
          <div className="max-w-2xl">
            <p className="font-display text-2xl leading-[1.2] tracking-[-0.03em] text-foreground sm:text-3xl">
              {aboutText}
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              {aboutDetail}
            </p>
          </div>

          <dl className="flex flex-col gap-3.5 border-t border-border pt-4 md:border-l md:border-t-0 md:pl-5 md:pt-0">
            <div>
              <dt className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">
                Based
              </dt>
              <dd className="mt-1 text-xs text-foreground">
                {personalInfo.location}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">
                Focus
              </dt>
              <dd className="mt-1 text-xs leading-relaxed text-foreground">
                Agentic RAG · Full-stack product
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">
                Latest build
              </dt>
              <dd className="mt-1 text-xs text-foreground">RFP Orchestrator</dd>
            </div>
          </dl>
        </div>
      </BlurFade>
    </section>
  );
}
