"use client";

import { useSyncExternalStore } from "react";
import { Particles, ParticlesProvider } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import type { ISourceOptions } from "@tsparticles/engine";

const options: ISourceOptions = {
  fullScreen: { enable: false },
  background: { color: "transparent" },
  fpsLimit: 60,
  detectRetina: true,
  particles: {
    number: { value: 70 },
    color: { value: "#f5f5f5" },
    opacity: { value: { min: 0.45, max: 0.9 } },
    size: { value: { min: 1.1, max: 2.8 } },
    move: {
      enable: true,
      speed: 0.55,
      direction: "none",
      outModes: { default: "out" },
    },
    links: {
      enable: true,
      color: "#cfcfcf",
      opacity: 0.28,
      distance: 130,
      width: 1,
    },
  },
};

async function initEngine(engine: Parameters<typeof loadSlim>[0]) {
  await loadSlim(engine);
}

const emptySubscribe = () => () => {};

export default function HeroDust() {
  const ready = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  if (!ready) return null;

  return (
    <ParticlesProvider init={initEngine}>
      <Particles
        id="hero-dust"
        className="absolute inset-0"
        options={options}
      />
    </ParticlesProvider>
  );
}
