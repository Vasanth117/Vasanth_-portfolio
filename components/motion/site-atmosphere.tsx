"use client";

import { useSyncExternalStore } from "react";
import { Particles, ParticlesProvider } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import type { ISourceOptions } from "@tsparticles/engine";
import { usePathname } from "next/navigation";
import { useReducedMotion } from "@/components/motion/use-reduced-motion";
import { useTheme } from "@/components/theme/use-theme";

function dustOptions(light: boolean): ISourceOptions {
  return {
    fullScreen: { enable: false },
    background: { color: "transparent" },
    fpsLimit: 60,
    detectRetina: true,
    particles: {
      number: { value: 72 },
      color: { value: light ? "#3A0F34" : "#DDE3E8" },
      opacity: { value: { min: 0.35, max: 0.8 } },
      size: { value: { min: 1.1, max: 2.6 } },
      move: {
        enable: true,
        speed: 0.7,
        direction: "none",
        outModes: { default: "out" },
      },
      links: {
        enable: true,
        color: "#EAAA00",
        opacity: light ? 0.28 : 0.32,
        distance: 140,
        width: 1,
      },
    },
  };
}

async function initEngine(engine: Parameters<typeof loadSlim>[0]) {
  await loadSlim(engine);
}

const emptySubscribe = () => () => {};

export function SiteAtmosphere() {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const theme = useTheme();
  const ready = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  if (pathname === "/") return null;

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden>
      <div className="theme-glow field-drift absolute top-[8%] left-[6%] size-[280px] rounded-full" />
      <div className="theme-glow field-drift-slow absolute top-[38%] right-[8%] size-[360px] rounded-full" />
      <div className="theme-glow field-drift absolute bottom-[6%] left-[28%] size-[240px] rounded-full" />

      <div className="theme-ring ring-spin absolute top-[12%] left-[8%] size-[340px] rounded-full border border-dashed" />
      <div className="theme-ring ring-spin-reverse absolute top-[46%] right-[4%] size-[420px] rounded-full border border-dashed" />
      <div className="theme-ring ring-spin absolute bottom-[8%] left-[18%] size-[300px] rounded-full border border-dashed" />
      <div className="theme-ring ring-spin-reverse absolute top-[18%] left-[42%] size-[180px] rounded-full border border-dashed" />

      {!reduced && ready ? (
        <ParticlesProvider init={initEngine}>
          <Particles
            id="site-dust"
            key={theme}
            className="absolute inset-0 h-full w-full"
            options={dustOptions(theme === "light")}
          />
        </ParticlesProvider>
      ) : null}
    </div>
  );
}
