/**
 * Rotating border, adapted from Magic UI (MIT).
 * https://github.com/magicuidesign/magicui
 */

import { cn } from "@/lib/cn";

export function BorderBeam({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("relative overflow-hidden rounded-3xl p-px", className)}>
      <div
        aria-hidden
        className="beam-spin pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[140%] -translate-x-1/2 -translate-y-1/2 bg-[conic-gradient(from_0deg,transparent_0_72%,#f5f5f5_88%,transparent_100%)]"
      />
      <div className="relative z-10 rounded-[23px] bg-card">{children}</div>
    </div>
  );
}
