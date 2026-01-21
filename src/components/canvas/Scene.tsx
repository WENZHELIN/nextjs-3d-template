"use client";

import { Suspense, type ReactNode } from "react";
import { Canvas, type CanvasProps } from "@react-three/fiber";
import { Preload } from "@react-three/drei";

interface SceneProps extends Omit<CanvasProps, "children"> {
  children: ReactNode;
  className?: string;
  fallback?: ReactNode;
}

function Loader() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-gray-300 border-t-gray-600" />
    </div>
  );
}

export function Scene({
  children,
  className = "",
  fallback,
  ...props
}: SceneProps) {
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
          {...props}
        >
          {children}
          <Preload all />
        </Canvas>
      </Suspense>
    </div>
  );
}
