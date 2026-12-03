"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import type { SystemSpec } from "@/lib/data";

type SystemMapProps = {
  system: SystemSpec;
  variant?: "featured" | "compact";
  className?: string;
};

export function SystemMap({
  system,
  variant = "compact",
  className,
}: SystemMapProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-visible={visible}
      className={cn(
        "group/map overflow-hidden rounded-lg border border-border bg-background/60",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3 border-b border-border bg-card/60 px-3 py-2 font-mono text-[9px] uppercase tracking-[0.12em] sm:text-[10px]">
        <span className="flex min-w-0 items-center gap-1.5 text-foreground">
          <span
            aria-hidden="true"
            className={cn(
              "size-1.5 shrink-0 rounded-full",
              system.status === "live" ? "bg-signal" : "bg-muted-foreground/60",
            )}
          />
          <span className="truncate">{system.file}</span>
        </span>
        <span className="shrink-0 text-muted-foreground">
          {String(system.stages.length).padStart(2, "0")} stages
        </span>
      </div>

      <div
        className={cn(
          "grid gap-4 p-3 sm:p-4",
          variant === "featured" && "sm:grid-cols-[minmax(0,1fr)_150px]",
        )}
      >
        <ol
          aria-label={`${system.file} pipeline`}
          className="relative flex flex-col gap-2.5"
        >
          <span
            aria-hidden="true"
            className="absolute bottom-1.5 left-[7px] top-1.5 w-px origin-top scale-y-0 bg-border transition-transform delay-100 duration-700 ease-out group-data-[visible=true]/map:scale-y-100"
          />
          {system.stages.map((stage, index) => (
            <li key={stage.label} className="relative flex items-start gap-2.5">
              <span
                className={cn(
                  "relative z-10 mt-px flex size-[15px] shrink-0 items-center justify-center rounded-full border bg-background font-mono text-[8px] leading-none",
                  stage.flag
                    ? "border-signal text-foreground"
                    : "border-border text-muted-foreground",
                )}
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase leading-tight tracking-[0.08em] text-foreground">
                  {stage.label}
                </p>
                {stage.detail ? (
                  <p className="mt-0.5 text-[10px] leading-snug text-muted-foreground">
                    {stage.detail}
                  </p>
                ) : null}
              </div>
              {stage.flag ? (
                <span className="ml-auto shrink-0 rounded-sm border border-signal/40 bg-signal/10 px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-wide text-foreground">
                  {stage.flag}
                </span>
              ) : null}
            </li>
          ))}
        </ol>

        {variant === "featured" ? (
          <dl className="flex flex-col gap-3 border-t border-border pt-3 sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0">
            {system.notes.map((note) => (
              <div key={note.label}>
                <dt className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">
                  {note.label}
                </dt>
                <dd className="mt-0.5 text-[10px] leading-snug text-foreground">
                  {note.value}
                </dd>
              </div>
            ))}
          </dl>
        ) : (
          <dl className="flex flex-wrap gap-x-4 gap-y-1 border-t border-border pt-2.5">
            {system.notes.map((note) => (
              <div
                key={note.label}
                className="flex items-center gap-1 font-mono text-[9px] uppercase tracking-[0.08em]"
              >
                <dt className="text-muted-foreground">{note.label}</dt>
                <dd className="text-foreground">{note.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </div>
  );
}
