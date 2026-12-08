"use client";

import { Component, type ReactNode, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

class WebGLErrorBoundary extends Component<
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

function AcousticRibbon({
  amplitude,
  running,
}: {
  amplitude: number;
  running: boolean;
}) {
  const pointsRef = useRef<THREE.Points>(null);
  const groupRef = useRef<THREE.Group>(null);
  const cols = 38;
  const rows = 11;
  const count = cols * rows;

  const { initialPositions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const cCyan = new THREE.Color("#00F5D4");
    const cViolet = new THREE.Color("#8B74FF");

    let idx = 0;
    for (let ix = 0; ix < cols; ix++) {
      const u = ix / (cols - 1);
      const mixed = cViolet.clone().lerp(cCyan, u);
      for (let iz = 0; iz < rows; iz++) {
        const x = (ix - (cols - 1) / 2) * 0.21;
        const z = (iz - (rows - 1) / 2) * 0.22;
        pos[idx * 3] = x;
        pos[idx * 3 + 1] = 0;
        pos[idx * 3 + 2] = z;

        col[idx * 3] = mixed.r;
        col[idx * 3 + 1] = mixed.g;
        col[idx * 3 + 2] = mixed.b;
        idx++;
      }
    }
    return { initialPositions: pos, colors: col };
  }, [count]);

  const ampRef = useRef(amplitude);
  ampRef.current = amplitude;

  useFrame(({ clock, pointer }) => {
    const pts = pointsRef.current;
    if (!pts) return;
    const posAttr = pts.geometry.getAttribute("position") as THREE.BufferAttribute;
    const t = clock.getElapsedTime();
    const energy = running ? 0.28 + ampRef.current * 0.92 : 0.19;

    if (groupRef.current) {
      const targetRotX = 0.46 + pointer.y * 0.14;
      const targetRotY = pointer.x * 0.18;
      groupRef.current.rotation.x += (targetRotX - groupRef.current.rotation.x) * 0.08;
      groupRef.current.rotation.y += (targetRotY - groupRef.current.rotation.y) * 0.08;
    }

    let idx = 0;
    for (let ix = 0; ix < cols; ix++) {
      for (let iz = 0; iz < rows; iz++) {
        const x = initialPositions[idx * 3];
        const z = initialPositions[idx * 3 + 2];
        const wave =
          Math.sin(x * 1.45 + t * (running ? 4.2 : 1.55)) *
          Math.cos(z * 1.6 - t * (running ? 2.6 : 1.0)) *
          energy;
        posAttr.setY(idx, wave);
        idx++;
      }
    }
    posAttr.needsUpdate = true;
  });

  return (
    <group ref={groupRef} rotation={[0.46, 0, 0]} position={[0, -0.05, 0]}>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[initialPositions.slice(), 3]}
          />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.088}
          vertexColors
          transparent
          opacity={running ? 0.98 : 0.82}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          sizeAttenuation
        />
      </points>
    </group>
  );
}

export function ThreeAcousticField({
  amplitude,
  running,
}: {
  amplitude: number;
  running: boolean;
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
    <div className="h-full w-full bg-[radial-gradient(circle_at_50%_50%,rgba(0,245,212,0.12),transparent_65%)]" />
  );

  if (!supported) return fallback;

  return (
    <WebGLErrorBoundary fallback={fallback}>
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 1.3, 4.4], fov: 36 }}
        gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      >
        <AcousticRibbon amplitude={amplitude} running={running} />
      </Canvas>
    </WebGLErrorBoundary>
  );
}
