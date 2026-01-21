"use client";

import { type ReactNode } from "react";
import { EffectComposer } from "@react-three/postprocessing";

interface EffectsProps {
  children: ReactNode;
  enabled?: boolean;
  multisampling?: number;
  stencilBuffer?: boolean;
  autoClear?: boolean;
}

export function Effects({
  children,
  enabled = true,
  multisampling = 8,
  stencilBuffer = false,
  autoClear = true,
}: EffectsProps) {
  if (!enabled) return null;

  return (
    <EffectComposer
      multisampling={multisampling}
      stencilBuffer={stencilBuffer}
      autoClear={autoClear}
    >
      {children}
    </EffectComposer>
  );
}
