"use client";

import { Glitch, type GlitchProps } from "@react-three/postprocessing";
import { GlitchMode } from "postprocessing";
import * as THREE from "three";

interface CustomGlitchProps extends Partial<GlitchProps> {
  preset?: "subtle" | "normal" | "wild" | "extreme";
}

const presets = {
  subtle: {
    delay: new THREE.Vector2(1.5, 3.5),
    duration: new THREE.Vector2(0.05, 0.1),
    strength: new THREE.Vector2(0.1, 0.2),
    mode: GlitchMode.SPORADIC,
  },
  normal: {
    delay: new THREE.Vector2(1, 2.5),
    duration: new THREE.Vector2(0.1, 0.3),
    strength: new THREE.Vector2(0.2, 0.4),
    mode: GlitchMode.SPORADIC,
  },
  wild: {
    delay: new THREE.Vector2(0.5, 1.5),
    duration: new THREE.Vector2(0.2, 0.5),
    strength: new THREE.Vector2(0.4, 0.8),
    mode: GlitchMode.SPORADIC,
  },
  extreme: {
    delay: new THREE.Vector2(0.1, 0.5),
    duration: new THREE.Vector2(0.3, 0.8),
    strength: new THREE.Vector2(0.8, 1.5),
    mode: GlitchMode.CONSTANT_WILD,
  },
};

export function GlitchEffect({ preset = "normal", ...props }: CustomGlitchProps) {
  const presetProps = presets[preset];

  return <Glitch {...presetProps} {...props} />;
}

// Re-export Glitch and modes
export { Glitch, GlitchMode };
