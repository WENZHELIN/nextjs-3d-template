"use client";

import { type ReactNode, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useScroll } from "@react-three/drei";
import * as THREE from "three";

interface ScrollSectionProps {
  children: ReactNode;
  offset?: number;
  length?: number;
  factor?: number;
}

export function ScrollSection({
  children,
  offset = 0,
  length = 1,
  factor = 1,
}: ScrollSectionProps) {
  const groupRef = useRef<THREE.Group>(null);
  const scroll = useScroll();

  useFrame(() => {
    if (!groupRef.current) return;

    const scrollOffset = scroll.offset;
    const start = offset;
    const end = offset + length;

    // Calculate visibility within section
    let progress = 0;
    if (scrollOffset >= start && scrollOffset <= end) {
      progress = (scrollOffset - start) / length;
    } else if (scrollOffset > end) {
      progress = 1;
    }

    // Apply opacity based on section visibility
    groupRef.current.traverse((child) => {
      if (child instanceof THREE.Mesh && child.material) {
        const material = child.material as THREE.MeshStandardMaterial;
        if (material.transparent) {
          material.opacity = Math.min(progress * 2, 1) * factor;
        }
      }
    });
  });

  return <group ref={groupRef}>{children}</group>;
}

interface AnimatedScrollGroupProps {
  children: ReactNode;
  startPosition?: [number, number, number];
  endPosition?: [number, number, number];
  startRotation?: [number, number, number];
  endRotation?: [number, number, number];
  startScale?: number;
  endScale?: number;
  offset?: number;
  length?: number;
}

export function AnimatedScrollGroup({
  children,
  startPosition = [0, 0, 0],
  endPosition = [0, 0, 0],
  startRotation = [0, 0, 0],
  endRotation = [0, 0, 0],
  startScale = 1,
  endScale = 1,
  offset = 0,
  length = 1,
}: AnimatedScrollGroupProps) {
  const groupRef = useRef<THREE.Group>(null);
  const scroll = useScroll();

  useFrame(() => {
    if (!groupRef.current) return;

    const scrollOffset = scroll.offset;
    const start = offset;
    const end = offset + length;

    // Calculate progress within section
    let progress = 0;
    if (scrollOffset >= start && scrollOffset <= end) {
      progress = (scrollOffset - start) / length;
    } else if (scrollOffset > end) {
      progress = 1;
    }

    // Smooth easing
    const eased = 1 - Math.pow(1 - progress, 3);

    // Interpolate position
    groupRef.current.position.x = THREE.MathUtils.lerp(
      startPosition[0],
      endPosition[0],
      eased
    );
    groupRef.current.position.y = THREE.MathUtils.lerp(
      startPosition[1],
      endPosition[1],
      eased
    );
    groupRef.current.position.z = THREE.MathUtils.lerp(
      startPosition[2],
      endPosition[2],
      eased
    );

    // Interpolate rotation
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      startRotation[0],
      endRotation[0],
      eased
    );
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      startRotation[1],
      endRotation[1],
      eased
    );
    groupRef.current.rotation.z = THREE.MathUtils.lerp(
      startRotation[2],
      endRotation[2],
      eased
    );

    // Interpolate scale
    const scale = THREE.MathUtils.lerp(startScale, endScale, eased);
    groupRef.current.scale.setScalar(scale);
  });

  return <group ref={groupRef}>{children}</group>;
}
