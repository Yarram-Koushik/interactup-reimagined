"use client";

import { Component, type ReactNode, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

class CrestErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { failed: boolean }
> {
  constructor(props: { children: ReactNode; fallback: ReactNode }) {
    super(props);
    this.state = { failed: false };
  }
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

export type CrestTier = "bronze" | "silver" | "gold";

const TIER_MATERIALS: Record<
  CrestTier,
  { color: string; emissive: string; ring: string }
> = {
  bronze: { color: "#d97706", emissive: "#78350f", ring: "#b45309" },
  silver: { color: "#cbd5e1", emissive: "#334155", ring: "#94a3b8" },
  gold: { color: "#f59e0b", emissive: "#92400e", ring: "#fcd34d" },
};

function MachinedCrest({
  tier,
  paused,
}: {
  tier: CrestTier;
  paused: boolean;
}) {
  const coreRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);
  const palette = TIER_MATERIALS[tier];

  useFrame(({ pointer }, delta) => {
    const speed = paused ? 0.14 : 0.52;
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * speed;
      coreRef.current.rotation.x += delta * speed * 0.35;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z -= delta * speed * 0.72;
    }
    if (groupRef.current) {
      groupRef.current.rotation.y += (pointer.x * 0.35 - groupRef.current.rotation.y) * 0.08;
      groupRef.current.rotation.x += (-pointer.y * 0.25 - groupRef.current.rotation.x) * 0.08;
    }
  });

  return (
    <group ref={groupRef}>
      <ambientLight intensity={0.85} />
      <directionalLight position={[3, 4, 4]} intensity={2.1} color="#ffffff" />
      <pointLight position={[-3, -2, 2]} intensity={1.3} color={palette.ring} />

      <mesh ref={coreRef}>
        <icosahedronGeometry args={[0.96, 0]} />
        <meshStandardMaterial
          color={palette.color}
          emissive={palette.emissive}
          emissiveIntensity={0.55}
          metalness={0.88}
          roughness={0.2}
          flatShading
        />
      </mesh>

      <mesh ref={ringRef} rotation={[Math.PI / 3, 0.2, 0]}>
        <torusGeometry args={[1.42, 0.036, 16, 64]} />
        <meshStandardMaterial
          color={palette.ring}
          metalness={0.92}
          roughness={0.16}
        />
      </mesh>
    </group>
  );
}

export function ThreeStreakCrest({
  tier,
  paused,
}: {
  tier: CrestTier;
  paused: boolean;
}) {
  const [supported, setSupported] = useState(false);

  useEffect(() => {
    try {
      const c = document.createElement("canvas");
      setSupported(
        Boolean(c.getContext("webgl2") || c.getContext("webgl"))
      );
    } catch {
      setSupported(false);
    }
  }, []);

  const fallback = (
    <div
      className="flex h-full w-full items-center justify-center rounded-xl border border-white/10 font-mono text-xs uppercase"
      style={{ color: TIER_MATERIALS[tier].color }}
    >
      {tier}
    </div>
  );

  if (!supported) return fallback;

  return (
    <CrestErrorBoundary fallback={fallback}>
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 3.6], fov: 38 }}
        gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      >
        <MachinedCrest tier={tier} paused={paused} />
      </Canvas>
    </CrestErrorBoundary>
  );
}
