"use client";

import { type ReactNode } from "react";
import {
  EffectComposer,
  Bloom,
  ChromaticAberration,
  Noise,
  Vignette,
  SMAA,
  ToneMapping,
} from "@react-three/postprocessing";
import { BlendFunction, ToneMappingMode } from "postprocessing";

interface EffectsProps {
  children?: ReactNode;
  bloom?: boolean;
  bloomIntensity?: number;
  bloomThreshold?: number;
  bloomSmoothing?: number;
  chromaticAberration?: boolean;
  chromaticOffset?: [number, number];
  noise?: boolean;
  noiseOpacity?: number;
  vignette?: boolean;
  vignetteOffset?: number;
  vignetteDarkness?: number;
  smaa?: boolean;
  toneMapping?: boolean;
}

export function Effects({
  children,
  bloom = true,
  bloomIntensity = 1,
  bloomThreshold = 0.9,
  bloomSmoothing = 0.025,
  chromaticAberration = false,
  chromaticOffset = [0.002, 0.002],
  noise = false,
  noiseOpacity = 0.1,
  vignette = true,
  vignetteOffset = 0.3,
  vignetteDarkness = 0.9,
  smaa = true,
  toneMapping = true,
}: EffectsProps) {
  return (
    <EffectComposer>
      {smaa && <SMAA />}

      {toneMapping && (
        <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
      )}

      {bloom && (
        <Bloom
          intensity={bloomIntensity}
          luminanceThreshold={bloomThreshold}
          luminanceSmoothing={bloomSmoothing}
        />
      )}

      {chromaticAberration && (
        <ChromaticAberration
          offset={chromaticOffset}
          blendFunction={BlendFunction.NORMAL}
        />
      )}

      {noise && (
        <Noise
          opacity={noiseOpacity}
          blendFunction={BlendFunction.SOFT_LIGHT}
        />
      )}

      {vignette && (
        <Vignette
          offset={vignetteOffset}
          darkness={vignetteDarkness}
          blendFunction={BlendFunction.NORMAL}
        />
      )}

      {children}
    </EffectComposer>
  );
}

// Individual effect components for more control
export function BloomEffect({
  intensity = 1,
  threshold = 0.9,
  smoothing = 0.025,
}) {
  return (
    <Bloom
      intensity={intensity}
      luminanceThreshold={threshold}
      luminanceSmoothing={smoothing}
    />
  );
}

export function ChromaticEffect({
  offset = [0.002, 0.002] as [number, number],
}) {
  return (
    <ChromaticAberration
      offset={offset}
      blendFunction={BlendFunction.NORMAL}
    />
  );
}

export function VignetteEffect({
  offset = 0.3,
  darkness = 0.9,
}) {
  return (
    <Vignette
      offset={offset}
      darkness={darkness}
      blendFunction={BlendFunction.NORMAL}
    />
  );
}
