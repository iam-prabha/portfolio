import { ArrowUpRight, Plus } from "lucide-react";
import { BlurFade } from "@/components/blur-fade";
import { GitHubIcon } from "@/components/icons";
import { SectionHeading } from "@/components/section-heading";
import { SystemMap } from "@/components/system-map";
import { personalInfo, projects, type Project } from "@/lib/data";
import { cn } from "@/lib/utils";

function TechList({ tech }: { tech: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Technologies used">
      {tech.map((item) => (
        <li
          key={item}
          className="inline-flex h-6 items-center rounded-md border border-border bg-muted/40 px-2 font-mono text-[9px] uppercase tracking-[0.06em] text-foreground"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

function ExternalLink({
  href,
  children,
  primary = false,
  label,
}: {
  href: string;
  children: React.ReactNode;
  primary?: boolean;
  label: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={cn(
        "inline-flex h-8 items-center gap-1.5 rounded-md px-3 text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-card",
        primary
          ? "bg-foreground text-background hover:bg-foreground/90"
          : "border border-border text-muted-foreground hover:bg-muted hover:text-foreground",
      )}
    >
      {children}
    </a>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {project.links.demo ? (
        <ExternalLink
          href={project.links.demo}
          primary
          label={`Open ${project.title} live demo`}
        >
          Live demo
          <ArrowUpRight className="size-3.5" />
        </ExternalLink>
      ) : null}
      <ExternalLink
        href={project.links.github}
        label={`Open ${project.title} source on GitHub`}
      >
        <GitHubIcon className="size-3.5" />
        Source
        <ArrowUpRight className="size-3.5" />
      </ExternalLink>
    </div>
  );
}

function FeaturedProject({ project }: { project: Project }) {
  return (
    <article className="overflow-hidden rounded-xl border border-border bg-card">
      <div className="grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
        <div className="flex flex-col gap-5 p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground">
              <span aria-hidden="true" className="h-px w-4 bg-signal" />
              Featured system
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">
              {project.kind}
            </span>
          </div>

          <div>
            <h3 className="font-display text-3xl leading-[0.98] tracking-[-0.04em] text-foreground sm:text-4xl">
              {project.title}
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              {project.subtitle}
            </p>
          </div>

          <p className="border-l-2 border-signal pl-3 text-sm font-medium leading-relaxed text-foreground sm:text-base">
            {project.impact}
          </p>

          <p className="max-w-prose text-sm leading-relaxed text-muted-foreground">
            {project.description}
          </p>

          <TechList tech={project.tech} />

          <div className="mt-auto border-t border-border pt-4">
            <ProjectLinks project={project} />
          </div>
        </div>

        <div className="flex items-center border-t border-border bg-muted/25 p-4 sm:p-5 lg:border-l lg:border-t-0">
          <SystemMap
            system={project.system}
            variant="featured"
            className="w-full bg-card/70"
          />
        </div>
      </div>
    </article>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-foreground/25">
      <div className="flex flex-col gap-3 p-5">
        <div className="flex items-center justify-between gap-3 font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">
          <span>{project.kind}</span>
          <span className="inline-flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className={cn(
                "size-1.5 rounded-full",
                project.system.status === "live"
                  ? "bg-signal"
                  : "bg-muted-foreground/50",
              )}
            />
            {project.system.status}
          </span>
        </div>

        <div>
          <h3 className="font-display text-2xl leading-none tracking-[-0.03em] text-foreground">
            {project.title}
          </h3>
          <p className="mt-1.5 text-xs text-muted-foreground">
            {project.subtitle}
          </p>
        </div>

        <p className="text-sm leading-relaxed text-foreground/90">
          {project.impact}
        </p>
      </div>

      <div className="px-5">
        <SystemMap system={project.system} />
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5 pt-4">
        <TechList tech={project.tech} />

        <details className="group/details">
          <summary className="flex w-fit cursor-pointer list-none items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-card">
            How it works
            <Plus className="size-3 transition-transform duration-200 group-open/details:rotate-45" />
          </summary>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
            {project.description}
          </p>
        </details>

        <div className="mt-auto border-t border-border pt-3">
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
}

function MoreWorkCard() {
  return (
    <a
      href={personalInfo.github}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative flex h-full min-h-64 flex-col justify-between overflow-hidden rounded-xl border border-dashed border-border p-6 transition-colors hover:border-foreground/30 hover:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <GitHubIcon className="pointer-events-none absolute -bottom-9 -right-8 size-52 text-foreground/5 transition-colors duration-500 group-hover:text-signal/10" />

      <div className="relative">
        <div className="flex items-center justify-between gap-4">
          <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground">
            More on GitHub
          </span>
          <GitHubIcon className="size-4 text-muted-foreground transition-colors group-hover:text-foreground" />
        </div>
        <p className="mt-5 max-w-[22ch] font-display text-2xl leading-tight tracking-[-0.03em] text-foreground">
          The rest of the repos: experiments, tools, and works in progress.
        </p>
      </div>

      <ul
        aria-hidden="true"
        className="relative my-8 divide-y divide-border border-y border-border font-mono text-[9px] uppercase tracking-[0.12em] text-muted-foreground"
      >
        <li className="flex items-center justify-between gap-3 py-2.5">
          <span>Agent experiments</span>
          <span>01</span>
        </li>
        <li className="flex items-center justify-between gap-3 py-2.5">
          <span>CLI tools</span>
          <span>02</span>
        </li>
        <li className="flex items-center justify-between gap-3 py-2.5">
          <span>Web apps</span>
          <span>03</span>
        </li>
        <li className="flex items-center justify-between gap-3 py-2.5">
          <span>Works in progress</span>
          <span>04</span>
        </li>
      </ul>

      <span className="relative inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground transition-colors group-hover:text-foreground">
        github.com/iam-prabha
        <ArrowUpRight className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </span>
    </a>
  );
}

export function Projects() {
  const featured = projects.find((project) => project.featured) ?? projects[0];
  const rest = projects.filter((project) => project !== featured);

  return (
    <section
      id="projects"
      className="flex min-h-0 scroll-mt-8 flex-col gap-8"
    >
      <BlurFade>
        <SectionHeading
          eyebrow="Selected work"
          title="Systems I've shipped"
          description="Agentic pipelines, retrieval systems, and full-stack products built around a clear user problem. Each card maps the actual workflow."
          meta={`${projects.length} projects`}
          size="lg"
        />
      </BlurFade>

      <BlurFade delay={0.06}>
        <FeaturedProject project={featured} />
      </BlurFade>

      <div className="grid gap-5 sm:grid-cols-2">
        {rest.map((project) => (
          <BlurFade key={project.title} className="h-full">
            <ProjectCard project={project} />
          </BlurFade>
        ))}
        <BlurFade className="h-full">
          <MoreWorkCard />
        </BlurFade>
      </div>
    </section>
  );
}
