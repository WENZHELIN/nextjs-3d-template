"use client";

import { useRef, type ReactNode } from "react";
import { useFrame } from "@react-three/fiber";
import { ScrollControls, Scroll, useScroll } from "@react-three/drei";
import * as THREE from "three";

interface ScrollSceneProps {
  children: ReactNode;
  pages?: number;
  damping?: number;
  distance?: number;
  infinite?: boolean;
}

export function ScrollScene({
  children,
  pages = 3,
  damping = 0.2,
  distance = 1,
  infinite = false,
}: ScrollSceneProps) {
  return (
    <ScrollControls
      pages={pages}
      damping={damping}
      distance={distance}
      infinite={infinite}
    >
      <Scroll>{children}</Scroll>
    </ScrollControls>
  );
}

interface ScrollSectionProps {
  children: ReactNode;
  offset?: number;
  factor?: number;
}

export function ScrollSection({ children, offset = 0, factor = 1 }: ScrollSectionProps) {
  const groupRef = useRef<THREE.Group>(null);
  const scroll = useScroll();

  useFrame(() => {
    if (groupRef.current && scroll) {
      const scrollOffset = scroll.offset;
      groupRef.current.position.y = -scrollOffset * factor + offset;
    }
  });

  return <group ref={groupRef}>{children}</group>;
}

// Hook for accessing scroll progress
export function useScrollProgress() {
  const scroll = useScroll();
  return {
    offset: scroll?.offset ?? 0,
    delta: scroll?.delta ?? 0,
    pages: scroll?.pages ?? 1,
    visible: scroll?.visible ?? (0, 0),
    range: (from: number, distance: number, margin?: number) =>
      scroll?.range(from, distance, margin) ?? 0,
    curve: (from: number, distance: number, margin?: number) =>
      scroll?.curve(from, distance, margin) ?? 0,
  };
}
