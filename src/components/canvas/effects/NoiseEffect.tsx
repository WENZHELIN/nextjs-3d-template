"use client";

import { Noise, type NoiseProps } from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";

interface CustomNoiseProps extends Partial<NoiseProps> {
  preset?: "subtle" | "film" | "heavy";
}

const presets = {
  subtle: {
    opacity: 0.05,
    blendFunction: BlendFunction.OVERLAY,
  },
  film: {
    opacity: 0.15,
    blendFunction: BlendFunction.MULTIPLY,
  },
  heavy: {
    opacity: 0.3,
    blendFunction: BlendFunction.SCREEN,
  },
};

export function NoiseEffect({ preset = "subtle", ...props }: CustomNoiseProps) {
  const presetProps = presets[preset];

  return <Noise {...presetProps} {...props} />;
}

// Re-export Noise
export { Noise };
