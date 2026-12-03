import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  meta?: string;
  size?: "lg" | "md" | "sm";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  meta,
  size = "md",
  className,
}: SectionHeadingProps) {
  if (size === "sm") {
    return (
      <header className={cn("border-b border-border pb-3", className)}>
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span aria-hidden="true" className="h-px w-4 bg-signal" />
            <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-foreground">
              {title}
            </h2>
          </div>
          {meta ? (
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
              {meta}
            </span>
          ) : null}
        </div>
      </header>
    );
  }

  return (
    <header className={cn("border-b border-border pb-5", className)}>
      <div className="flex items-end justify-between gap-4">
        <div>
          {eyebrow ? (
            <p className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              {eyebrow}
            </p>
          ) : null}
          <h2
            className={cn(
              "font-display tracking-[-0.04em] text-foreground",
              size === "lg"
                ? "text-4xl leading-[0.98] sm:text-6xl"
                : "text-3xl leading-none sm:text-4xl",
            )}
          >
            {title}
          </h2>
        </div>
        {meta ? (
          <span className="shrink-0 pb-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
            {meta}
          </span>
        ) : null}
      </div>
      {description ? (
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          {description}
        </p>
      ) : null}
    </header>
  );
}
