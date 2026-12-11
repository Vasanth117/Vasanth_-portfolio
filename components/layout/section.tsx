import { cn } from "@/lib/cn";

export function Section({
  id,
  label,
  children,
  className,
}: {
  id: string;
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={cn("relative scroll-mt-28 px-5 py-16 md:px-8 md:py-24", className)}
    >
      <div className="mx-auto max-w-6xl">
        <p className="mb-8 font-display text-sm tracking-[0.22em] text-mute uppercase">
          .../ {label} ...
        </p>
        {children}
      </div>
    </section>
  );
}

export function Heading({
  title,
  align = "left",
}: {
  title: string;
  align?: "left" | "right";
}) {
  return (
    <div className={cn("relative mb-12", align === "right" && "text-right")}>
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute -top-5 size-28 rounded-full bg-blob",
          align === "right" ? "-right-2" : "-left-4",
        )}
      />
      <h2 className="relative font-display text-5xl uppercase tracking-wide text-paper md:text-6xl">
        {title}
      </h2>
    </div>
  );
}
