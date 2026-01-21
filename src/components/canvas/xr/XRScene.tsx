"use client";

import { type ReactNode, Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { XR, createXRStore, XROrigin } from "@react-three/xr";
import { Preload } from "@react-three/drei";

// Create XR store
const xrStore = createXRStore();

interface XRSceneProps {
  children: ReactNode;
  className?: string;
  fallback?: ReactNode;
  mode?: "immersive-vr" | "immersive-ar" | "inline";
}

function Loader() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-gray-300 border-t-gray-600" />
    </div>
  );
}

export function XRScene({
  children,
  className = "",
  fallback,
  mode = "immersive-vr",
}: XRSceneProps) {
  return (
    <div className={`h-full w-full ${className}`}>
      <Suspense fallback={fallback || <Loader />}>
        <Canvas
          shadows
          dpr={[1, 2]}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          }}
        >
          <XR store={xrStore}>
            <XROrigin />
            {children}
          </XR>
          <Preload all />
        </Canvas>
      </Suspense>
    </div>
  );
}

// VR Entry Button
interface VRButtonProps {
  className?: string;
  children?: ReactNode;
}

export function VRButton({ className = "", children }: VRButtonProps) {
  const enterVR = async () => {
    try {
      await xrStore.enterVR();
    } catch (error) {
      console.error("Failed to enter VR:", error);
    }
  };

  return (
    <button
      onClick={enterVR}
      className={`rounded-lg bg-blue-600 px-6 py-3 text-white transition-colors hover:bg-blue-700 ${className}`}
    >
      {children || "Enter VR"}
    </button>
  );
}

// AR Entry Button
interface ARButtonProps {
  className?: string;
  children?: ReactNode;
}

export function ARButton({ className = "", children }: ARButtonProps) {
  const enterAR = async () => {
    try {
      await xrStore.enterAR();
    } catch (error) {
      console.error("Failed to enter AR:", error);
    }
  };

  return (
    <button
      onClick={enterAR}
      className={`rounded-lg bg-green-600 px-6 py-3 text-white transition-colors hover:bg-green-700 ${className}`}
    >
      {children || "Enter AR"}
    </button>
  );
}

// Check XR Support
export function useXRSupport() {
  const checkVR = async () => {
    if (typeof navigator !== "undefined" && "xr" in navigator) {
      return navigator.xr?.isSessionSupported("immersive-vr");
    }
    return false;
  };

  const checkAR = async () => {
    if (typeof navigator !== "undefined" && "xr" in navigator) {
      return navigator.xr?.isSessionSupported("immersive-ar");
    }
    return false;
  };

  return { checkVR, checkAR };
}

// Export store for external access
export { xrStore };
