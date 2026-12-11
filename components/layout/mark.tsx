import { profile } from "@/content/site";
import { cn } from "@/lib/cn";

export function Mark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "grid size-10 shrink-0 place-items-center rounded-full border border-line bg-ink font-display text-xs tracking-wide text-paper",
        className,
      )}
    >
      {profile.monogram}
    </span>
  );
}
