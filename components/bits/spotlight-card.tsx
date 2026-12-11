"use client";

/**
 * Pointer spotlight and tilt, adapted from React Bits (MIT).
 * https://github.com/DavidHDev/react-bits
 */

import { useRef } from "react";
import { cn } from "@/lib/cn";
import { useReducedMotion } from "@/components/motion/use-reduced-motion";

export function SpotlightCard({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  function onMove(event: React.MouseEvent<HTMLDivElement>) {
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const rx = (y / rect.height - 0.5) * -8;
    const ry = (x / rect.width - 0.5) * 10;
    node.style.setProperty("--sx", `${x}px`);
    node.style.setProperty("--sy", `${y}px`);
    node.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
    node.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
  }

  function onLeave() {
    const node = ref.current;
    if (!node) return;
    node.style.setProperty("--rx", "0deg");
    node.style.setProperty("--ry", "0deg");
  }

  return (
    <div className="card-float h-full" style={{ animationDelay: `${delay}s` }}>
      <div
        ref={ref}
        onMouseMove={reduced ? undefined : onMove}
        onMouseLeave={reduced ? undefined : onLeave}
        className="group relative h-full overflow-hidden rounded-2xl border border-line bg-card transition-[border-color,box-shadow] duration-300 [transform:perspective(900px)_rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] hover:border-paper/30 hover:shadow-[0_22px_50px_var(--shadow)]"
      >
        <div
          aria-hidden
          className="card-sheen pointer-events-none absolute top-0 left-0 h-full w-1/3 bg-gradient-to-r from-transparent via-paper/15 to-transparent"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(420px circle at var(--sx, 50%) var(--sy, 0%), var(--glow), transparent 42%)",
          }}
        />
        <div className={cn("relative", className)}>{children}</div>
      </div>
    </div>
  );
}
