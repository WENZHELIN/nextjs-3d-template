"use client";

import { type ReactNode } from "react";
import { XR, createXRStore } from "@react-three/xr";

// Create XR store for state management
export const xrStore = createXRStore();

interface XRSceneProps {
  children: ReactNode;
  foveation?: number;
  frameRate?: "low" | "medium" | "high";
  referenceSpace?: XRReferenceSpaceType;
}

export function XRScene({
  children,
  foveation = 1,
  frameRate = "high",
  referenceSpace = "local-floor",
}: XRSceneProps) {
  return (
    <XR store={xrStore}>
      {children}
    </XR>
  );
}

// Re-export XR utilities
export { XR };
