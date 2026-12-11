"use client";

import { Float } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Mesh } from "three";
import { useTheme } from "@/components/theme/use-theme";

function Knot({ color }: { color: string }) {
  const ref = useRef<Mesh>(null);

  useFrame((_, delta) => {
    const mesh = ref.current;
    if (!mesh) return;
    mesh.rotation.y += delta * 0.35;
  });

  return (
    <Float speed={1.6} rotationIntensity={0.25} floatIntensity={0.7}>
      <mesh ref={ref}>
        <torusKnotGeometry args={[1.05, 0.28, 180, 18]} />
        <meshBasicMaterial color={color} wireframe transparent opacity={0.92} />
      </mesh>
    </Float>
  );
}

function Shard({ color }: { color: string }) {
  const ref = useRef<Mesh>(null);

  useFrame((_, delta) => {
    const mesh = ref.current;
    if (!mesh) return;
    mesh.rotation.y -= delta * 0.5;
  });

  return (
    <Float speed={2.2} rotationIntensity={0.45} floatIntensity={1.1}>
      <mesh ref={ref} position={[1.45, 0.72, -0.25]}>
        <icosahedronGeometry args={[0.36, 0]} />
        <meshBasicMaterial color={color} wireframe />
      </mesh>
    </Float>
  );
}

export default function HeroScene() {
  const theme = useTheme();
  const color = theme === "light" ? "#1a1a1a" : "#f2f2f2";

  return (
    <Canvas
      className="h-full w-full"
      camera={{ position: [0.05, 0.08, 9.4], fov: 32 }}
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: true }}
      style={{ background: "transparent" }}
    >
      <Knot color={color} />
      <Shard color={color} />
    </Canvas>
  );
}
