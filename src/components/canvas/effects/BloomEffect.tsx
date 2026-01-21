"use client";

import { Bloom, type BloomProps } from "@react-three/postprocessing";
import { BlendFunction, KernelSize } from "postprocessing";

interface CustomBloomProps extends Partial<BloomProps> {
  preset?: "subtle" | "normal" | "strong" | "extreme";
}

const presets = {
  subtle: {
    intensity: 0.5,
    luminanceThreshold: 0.9,
    luminanceSmoothing: 0.3,
    kernelSize: KernelSize.SMALL,
  },
  normal: {
    intensity: 1.0,
    luminanceThreshold: 0.7,
    luminanceSmoothing: 0.5,
    kernelSize: KernelSize.MEDIUM,
  },
  strong: {
    intensity: 2.0,
    luminanceThreshold: 0.5,
    luminanceSmoothing: 0.7,
    kernelSize: KernelSize.LARGE,
  },
  extreme: {
    intensity: 3.0,
    luminanceThreshold: 0.3,
    luminanceSmoothing: 0.9,
    kernelSize: KernelSize.HUGE,
  },
};

export function BloomEffect({ preset = "normal", ...props }: CustomBloomProps) {
  const presetProps = presets[preset];

  return (
    <Bloom
      blendFunction={BlendFunction.ADD}
      {...presetProps}
      {...props}
    />
  );
}

// Re-export Bloom for advanced usage
export { Bloom };
