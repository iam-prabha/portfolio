"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { personalInfo, projects } from "@/lib/data";

const links = [
  { id: "projects", label: "Work" },
  { id: "about", label: "About" },
  { id: "skills", label: "Toolkit" },
  { id: "contributions", label: "Activity" },
  { id: "contact", label: "Contact" },
] as const;

export function SiteIndex() {
  const [active, setActive] = useState<string>("projects");
  const featuredProject =
    projects.find((project) => project.featured) ?? projects[0];

  useEffect(() => {
    const sections = links.flatMap((link) => {
      const element = document.getElementById(link.id);
      return element ? [{ id: link.id, element }] : [];
    });

    let frame = 0;

    const update = () => {
      const scrollTop = window.scrollY;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;

      if (scrollTop >= maxScroll - 2) {
        setActive("contact");
        return;
      }

      const line = scrollTop + window.innerHeight * 0.32;
      let next = "projects";

      for (const section of sections) {
        const top = section.element.getBoundingClientRect().top + scrollTop;
        if (top <= line) next = section.id;
      }

      setActive((current) => (current === next ? current : next));
    };

    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    frame = requestAnimationFrame(update);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <nav
      aria-label="Sections"
      className="sticky top-10 flex flex-col gap-7"
    >
      <a href="#hero" className="group inline-flex items-center gap-3">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-md border border-border bg-card font-mono text-[10px] font-medium text-foreground">
          {personalInfo.initials}
        </span>
        <span className="font-mono text-[9px] uppercase leading-[1.6] tracking-[0.14em] text-muted-foreground transition-colors group-hover:text-foreground">
          Velprabhakaran
          <br />
          Basker
        </span>
      </a>

      <div className="h-px w-full bg-border" />

      <ul className="flex flex-col gap-1">
        {links.map((link) => {
          const isActive = active === link.id;

          return (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "group flex items-center gap-2.5 py-1.5 text-[13px] transition-colors",
                  isActive
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "h-px transition-all duration-300",
                    isActive
                      ? "w-5 bg-signal"
                      : "w-3 bg-border group-hover:w-4 group-hover:bg-muted-foreground",
                  )}
                />
                {link.label}
              </a>
            </li>
          );
        })}
      </ul>

      <div className="border-t border-border pt-4">
        <a
          href="#projects"
          className="group flex items-start gap-2 font-mono text-[9px] uppercase leading-relaxed tracking-[0.1em] text-muted-foreground transition-colors hover:text-foreground"
        >
          <span
            aria-hidden="true"
            className="mt-1 size-1.5 shrink-0 rounded-full bg-signal"
          />
          <span>
            Featured system
            <br />
            <span className="text-foreground">{featuredProject.title}</span>
          </span>
        </a>
      </div>
    </nav>
  );
}
