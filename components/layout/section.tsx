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
    <section id={id} className={cn("relative z-10 scroll-mt-24 px-6 py-16 md:px-14 md:py-24", className)}>
      <div className="mx-auto max-w-[1440px]">
        <p className="sr-only">{label}</p>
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
    <h2
      className={cn(
        "text-[clamp(2.6rem,6vw,5.5rem)] leading-[0.95] font-light tracking-[-0.05em]",
        align === "right" && "text-right",
      )}
    >
      {title}
    </h2>
  );
}
