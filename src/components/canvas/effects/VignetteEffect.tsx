"use client";

import { Vignette, type VignetteProps } from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";

interface CustomVignetteProps extends Partial<VignetteProps> {
  preset?: "subtle" | "normal" | "dark" | "dramatic";
}

const presets = {
  subtle: {
    offset: 0.2,
    darkness: 0.3,
  },
  normal: {
    offset: 0.3,
    darkness: 0.5,
  },
  dark: {
    offset: 0.4,
    darkness: 0.7,
  },
  dramatic: {
    offset: 0.5,
    darkness: 0.9,
  },
};

export function VignetteEffect({
  preset = "normal",
  ...props
}: CustomVignetteProps) {
  const presetProps = presets[preset];

  return (
    <Vignette
      blendFunction={BlendFunction.NORMAL}
      {...presetProps}
      {...props}
    />
  );
}

// Re-export Vignette
export { Vignette };
