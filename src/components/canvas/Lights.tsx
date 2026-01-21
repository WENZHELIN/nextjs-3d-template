"use client";

import { useRef } from "react";
import * as THREE from "three";
import { useHelper } from "@react-three/drei";

interface LightsProps {
  showHelpers?: boolean;
  ambientIntensity?: number;
  directionalIntensity?: number;
  directionalPosition?: [number, number, number];
}

export function Lights({
  showHelpers = false,
  ambientIntensity = 0.5,
  directionalIntensity = 1,
  directionalPosition = [5, 5, 5],
}: LightsProps) {
  const directionalRef = useRef<THREE.DirectionalLight>(null);

  // Show helpers in development
  useHelper(
    showHelpers ? directionalRef : null,
    THREE.DirectionalLightHelper,
    1,
    "red"
  );

  return (
    <>
      {/* Ambient light for base illumination */}
      <ambientLight intensity={ambientIntensity} />

      {/* Main directional light (sun-like) */}
      <directionalLight
        ref={directionalRef}
        position={directionalPosition}
        intensity={directionalIntensity}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-far={50}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
      />

      {/* Fill light from opposite side */}
      <directionalLight
        position={[-directionalPosition[0], directionalPosition[1], -directionalPosition[2]]}
        intensity={directionalIntensity * 0.3}
      />

      {/* Hemisphere light for natural sky/ground lighting */}
      <hemisphereLight
        args={["#ffffff", "#444444", 0.3]}
        position={[0, 10, 0]}
      />
    </>
  );
}
