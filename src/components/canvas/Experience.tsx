"use client";

import { type ReactNode } from "react";
import { OrbitControls, Environment, ContactShadows } from "@react-three/drei";
import { Lights } from "./Lights";

interface ExperienceProps {
  children?: ReactNode;
  enableOrbitControls?: boolean;
  enableEnvironment?: boolean;
  enableContactShadows?: boolean;
  environmentPreset?: "sunset" | "dawn" | "night" | "warehouse" | "forest" | "apartment" | "studio" | "city" | "park" | "lobby";
}

export function Experience({
  children,
  enableOrbitControls = true,
  enableEnvironment = true,
  enableContactShadows = true,
  environmentPreset = "studio",
}: ExperienceProps) {
  return (
    <>
      <Lights />

      {enableOrbitControls && (
        <OrbitControls
          makeDefault
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
          minDistance={1}
          maxDistance={100}
          minPolarAngle={0}
          maxPolarAngle={Math.PI / 2}
        />
      )}

      {enableEnvironment && (
        <Environment preset={environmentPreset} background={false} />
      )}

      {enableContactShadows && (
        <ContactShadows
          position={[0, -0.01, 0]}
          opacity={0.5}
          scale={10}
          blur={2}
          far={10}
        />
      )}

      {children}
    </>
  );
}
