"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/cn";
import { useReducedMotion } from "./use-reduced-motion";

gsap.registerPlugin(ScrollTrigger);

export function Reveal({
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

  useEffect(() => {
    const node = ref.current;
    if (!node || reduced) return;

    const context = gsap.context(() => {
      const top = node.getBoundingClientRect().top;
      const inView = top < window.innerHeight * 0.92;
      gsap.from(node, {
        y: 24,
        autoAlpha: 0,
        duration: 0.85,
        delay,
        ease: "power3.out",
        immediateRender: inView,
        scrollTrigger: inView
          ? undefined
          : {
              trigger: node,
              start: "top 92%",
            },
      });
    }, node);

    return () => context.revert();
  }, [delay, reduced]);

  return (
    <div ref={ref} className={cn(className)}>
      {children}
    </div>
  );
}
