"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface GPUParticlesProps {
  count?: number;
  size?: number;
  color?: string;
  spread?: number;
  speed?: number;
  opacity?: number;
}

export function GPUParticles({
  count = 5000,
  size = 0.02,
  color = "#ffffff",
  spread = 10,
  speed = 0.5,
  opacity = 0.8,
}: GPUParticlesProps) {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, velocities } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const velocities = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;

      // Random positions within a cube
      positions[i3] = (Math.random() - 0.5) * spread;
      positions[i3 + 1] = (Math.random() - 0.5) * spread;
      positions[i3 + 2] = (Math.random() - 0.5) * spread;

      // Random velocities
      velocities[i3] = (Math.random() - 0.5) * 0.02;
      velocities[i3 + 1] = (Math.random() - 0.5) * 0.02;
      velocities[i3 + 2] = (Math.random() - 0.5) * 0.02;
    }

    return { positions, velocities };
  }, [count, spread]);

  useFrame((_, delta) => {
    if (!pointsRef.current) return;

    const positionAttribute = pointsRef.current.geometry.attributes
      .position as THREE.BufferAttribute;
    const posArray = positionAttribute.array as Float32Array;

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;

      // Update positions
      posArray[i3] += velocities[i3] * speed;
      posArray[i3 + 1] += velocities[i3 + 1] * speed;
      posArray[i3 + 2] += velocities[i3 + 2] * speed;

      // Wrap around boundaries
      const halfSpread = spread / 2;
      if (posArray[i3] > halfSpread) posArray[i3] = -halfSpread;
      if (posArray[i3] < -halfSpread) posArray[i3] = halfSpread;
      if (posArray[i3 + 1] > halfSpread) posArray[i3 + 1] = -halfSpread;
      if (posArray[i3 + 1] < -halfSpread) posArray[i3 + 1] = halfSpread;
      if (posArray[i3 + 2] > halfSpread) posArray[i3 + 2] = -halfSpread;
      if (posArray[i3 + 2] < -halfSpread) posArray[i3 + 2] = halfSpread;
    }

    positionAttribute.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={size}
        color={color}
        transparent
        opacity={opacity}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}
