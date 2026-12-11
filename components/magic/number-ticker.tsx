"use client";

/**
 * Count-up figure, adapted from Magic UI (MIT).
 * https://github.com/magicuidesign/magicui
 */

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/components/motion/use-reduced-motion";

gsap.registerPlugin(ScrollTrigger);

export function NumberTicker({
  value,
  suffix = "",
}: {
  value: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node || reduced) return;

    const state = { n: 0 };
    const tween = gsap.to(state, {
      n: value,
      duration: 1.5,
      ease: "power2.out",
      scrollTrigger: { trigger: node, start: "top 90%" },
      onUpdate: () => {
        node.textContent = `${Math.round(state.n)}${suffix}`;
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [reduced, suffix, value]);

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
}
