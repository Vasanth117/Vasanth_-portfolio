"use client";

import { useEffect, useRef } from "react";

export function SiteFrame() {
  const dot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = dot.current;
    if (!node) return;
    const fine = window.matchMedia("(pointer: fine)");
    let frame = 0;
    let x = 0;
    let y = 0;
    let tx = 0;
    let ty = 0;

    const draw = () => {
      x += (tx - x) * 0.22;
      y += (ty - y) * 0.22;
      node.style.transform = `translate3d(${x - 5}px, ${y - 5}px, 0)`;
      node.style.opacity = fine.matches ? "1" : "0";
      frame = requestAnimationFrame(draw);
    };

    const onMove = (event: PointerEvent) => {
      tx = event.clientX;
      ty = event.clientY;
    };

    frame = requestAnimationFrame(draw);
    window.addEventListener("pointermove", onMove);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <>
      <div className="site-grid pointer-events-none fixed inset-0 z-0" aria-hidden />
      <div
        ref={dot}
        className="pointer-events-none fixed top-0 left-0 z-50 hidden size-2.5 rounded-full bg-[#151515] opacity-0 [@media(pointer:fine)]:block"
        aria-hidden
      />
    </>
  );
}
