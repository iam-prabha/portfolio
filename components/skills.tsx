import { BlurFade } from "@/components/blur-fade";
import { SectionHeading } from "@/components/section-heading";
import { SkillIcon } from "@/components/skill-icon";
import { skills } from "@/lib/data";

export function Skills() {
  const groups = Object.entries(skills);

  return (
    <section id="skills" className="scroll-mt-8">
      <BlurFade>
        <SectionHeading eyebrow="Toolkit" title="Skills" />
      </BlurFade>

      <BlurFade delay={0.06}>
        <div className="mt-6 grid gap-7 md:grid-cols-3 md:gap-6">
          {groups.map(([group, items]) => (
            <div key={group} className="border-t border-border pt-3">
              <h3 className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground">
                {group}
              </h3>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {items.map((skill) => (
                  <li
                    key={skill}
                    className="inline-flex h-7 items-center gap-1.5 rounded-md border border-border bg-card px-2.5 text-[11px] font-medium text-foreground transition-colors hover:bg-muted"
                  >
                    <SkillIcon name={skill} />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </BlurFade>
    </section>
  );
}
