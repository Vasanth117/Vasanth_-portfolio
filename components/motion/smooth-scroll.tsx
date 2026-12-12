"use client";

import "lenis/dist/lenis.css";
import { ReactLenis, useLenis } from "lenis/react";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function ScrollTriggerBridge() {
  const pathname = usePathname();

  useLenis(() => {
    ScrollTrigger.update();
  });

  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    const id = window.requestAnimationFrame(refresh);
    window.addEventListener("load", refresh);
    return () => {
      window.cancelAnimationFrame(id);
      window.removeEventListener("load", refresh);
    };
  }, [pathname]);

  return null;
}

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.085,
        smoothWheel: true,
        autoRaf: true,
        anchors: { offset: -96 },
      }}
    >
      <ScrollTriggerBridge />
      {children}
    </ReactLenis>
  );
}
