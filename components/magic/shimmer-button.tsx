/**
 * Shimmer control, adapted from Magic UI (MIT).
 * https://github.com/magicuidesign/magicui
 */

import Link from "next/link";
import { cn } from "@/lib/cn";

export function ShimmerButton({
  href,
  children,
  className,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group relative inline-flex items-center justify-center overflow-hidden rounded-full border border-accent bg-accent px-5 py-2.5 text-sm font-medium text-on-accent",
        className,
      )}
    >
      <span className="pointer-events-none absolute inset-0 -translate-x-full bg-[linear-gradient(110deg,transparent,rgba(245,245,245,0.28),transparent)] transition duration-700 group-hover:translate-x-full" />
      <span className="relative">{children}</span>
    </Link>
  );
}
