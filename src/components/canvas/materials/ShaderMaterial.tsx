"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface ShaderMaterialProps {
  vertexShader: string;
  fragmentShader: string;
  uniforms?: Record<string, THREE.IUniform>;
  transparent?: boolean;
  side?: THREE.Side;
  wireframe?: boolean;
  depthWrite?: boolean;
  depthTest?: boolean;
}

export function CustomShaderMaterial({
  vertexShader,
  fragmentShader,
  uniforms = {},
  transparent = false,
  side = THREE.FrontSide,
  wireframe = false,
  depthWrite = true,
  depthTest = true,
}: ShaderMaterialProps) {
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  // Merge default uniforms with custom ones
  const mergedUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      ...uniforms,
    }),
    [uniforms]
  );

  // Update time uniform
  useFrame(({ clock }) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = clock.getElapsedTime();
    }
  });

  return (
    <shaderMaterial
      ref={materialRef}
      vertexShader={vertexShader}
      fragmentShader={fragmentShader}
      uniforms={mergedUniforms}
      transparent={transparent}
      side={side}
      wireframe={wireframe}
      depthWrite={depthWrite}
      depthTest={depthTest}
    />
  );
}
