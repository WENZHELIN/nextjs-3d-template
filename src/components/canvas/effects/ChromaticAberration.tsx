"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import {
  ChromaticAberration as CA,
  type ChromaticAberrationProps,
} from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import * as THREE from "three";

interface AnimatedChromaticAberrationProps
  extends Partial<ChromaticAberrationProps> {
  animate?: boolean;
  animationSpeed?: number;
  animationAmplitude?: number;
}

export function ChromaticAberration({
  animate = false,
  animationSpeed = 1,
  animationAmplitude = 0.005,
  offset = new THREE.Vector2(0.002, 0.002),
  ...props
}: AnimatedChromaticAberrationProps) {
  const offsetRef = useRef(offset);

  useFrame(({ clock }) => {
    if (animate) {
      const time = clock.getElapsedTime() * animationSpeed;
      offsetRef.current.x = Math.sin(time) * animationAmplitude;
      offsetRef.current.y = Math.cos(time * 1.5) * animationAmplitude;
    }
  });

  return (
    <CA
      blendFunction={BlendFunction.NORMAL}
      offset={offsetRef.current}
      {...props}
    />
  );
}

// Re-export original for direct usage
export { CA as ChromaticAberrationBase };
