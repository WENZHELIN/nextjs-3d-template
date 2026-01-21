"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface InstancedParticlesProps {
  count?: number;
  size?: number;
  color?: string;
  spread?: number;
  rotationSpeed?: number;
}

export function InstancedParticles({
  count = 1000,
  size = 0.05,
  color = "#4f46e5",
  spread = 8,
  rotationSpeed = 0.2,
}: InstancedParticlesProps) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  // Store particle data
  const particles = useMemo(() => {
    const data = [];
    for (let i = 0; i < count; i++) {
      data.push({
        position: new THREE.Vector3(
          (Math.random() - 0.5) * spread,
          (Math.random() - 0.5) * spread,
          (Math.random() - 0.5) * spread
        ),
        rotation: new THREE.Euler(
          Math.random() * Math.PI,
          Math.random() * Math.PI,
          Math.random() * Math.PI
        ),
        scale: Math.random() * 0.5 + 0.5,
        speed: Math.random() * 0.5 + 0.5,
        rotationAxis: new THREE.Vector3(
          Math.random() - 0.5,
          Math.random() - 0.5,
          Math.random() - 0.5
        ).normalize(),
      });
    }
    return data;
  }, [count, spread]);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;

    const time = clock.getElapsedTime();

    particles.forEach((particle, i) => {
      // Update rotation
      const rotationAngle = time * rotationSpeed * particle.speed;
      dummy.position.copy(particle.position);
      dummy.rotation.set(
        particle.rotation.x + rotationAngle * particle.rotationAxis.x,
        particle.rotation.y + rotationAngle * particle.rotationAxis.y,
        particle.rotation.z + rotationAngle * particle.rotationAxis.z
      );
      dummy.scale.setScalar(particle.scale);
      dummy.updateMatrix();
      meshRef.current!.setMatrixAt(i, dummy.matrix);
    });

    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <boxGeometry args={[size, size, size]} />
      <meshStandardMaterial color={color} />
    </instancedMesh>
  );
}
