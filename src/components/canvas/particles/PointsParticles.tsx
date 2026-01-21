"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface PointsParticlesProps {
  count?: number;
  size?: number;
  color?: string;
  spread?: number;
  speed?: number;
  sizeAttenuation?: boolean;
}

export function PointsParticles({
  count = 5000,
  size = 0.02,
  color = "#ffffff",
  spread = 10,
  speed = 0.3,
  sizeAttenuation = true,
}: PointsParticlesProps) {
  const pointsRef = useRef<THREE.Points>(null);

  // Create geometry with positions
  const { positions, speeds } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;

      // Spherical distribution
      const radius = Math.random() * spread;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i3 + 2] = radius * Math.cos(phi);

      speeds[i] = Math.random() * 0.5 + 0.5;
    }

    return { positions, speeds };
  }, [count, spread]);

  useFrame(({ clock }) => {
    if (!pointsRef.current) return;

    const time = clock.getElapsedTime() * speed;
    const positionAttribute = pointsRef.current.geometry.attributes.position;
    const posArray = positionAttribute.array as Float32Array;

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;

      // Gentle floating animation
      posArray[i3 + 1] += Math.sin(time + i * 0.1) * 0.001 * speeds[i];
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
        sizeAttenuation={sizeAttenuation}
        transparent
        opacity={0.8}
        depthWrite={false}
      />
    </points>
  );
}
