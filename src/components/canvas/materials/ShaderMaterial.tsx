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
  depthWrite?: boolean;
  depthTest?: boolean;
  blending?: THREE.Blending;
}

export function useShaderMaterial({
  vertexShader,
  fragmentShader,
  uniforms = {},
  transparent = false,
  side = THREE.FrontSide,
  depthWrite = true,
  depthTest = true,
  blending = THREE.NormalBlending,
}: ShaderMaterialProps) {
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  const material = useMemo(() => {
    return new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: {
        uTime: { value: 0 },
        ...uniforms,
      },
      transparent,
      side,
      depthWrite,
      depthTest,
      blending,
    });
  }, [vertexShader, fragmentShader, transparent, side, depthWrite, depthTest, blending]);

  useFrame(({ clock }) => {
    if (material.uniforms.uTime) {
      material.uniforms.uTime.value = clock.getElapsedTime();
    }
  });

  return material;
}

interface CustomShaderMeshProps {
  geometry?: THREE.BufferGeometry;
  vertexShader: string;
  fragmentShader: string;
  uniforms?: Record<string, THREE.IUniform>;
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number | [number, number, number];
  transparent?: boolean;
  children?: React.ReactNode;
}

export function CustomShaderMesh({
  geometry,
  vertexShader,
  fragmentShader,
  uniforms,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  transparent = false,
  children,
}: CustomShaderMeshProps) {
  const material = useShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms,
    transparent,
  });

  const finalScale = Array.isArray(scale) ? scale : [scale, scale, scale];

  return (
    <mesh
      position={position}
      rotation={rotation}
      scale={finalScale as [number, number, number]}
      material={material}
    >
      {geometry ? (
        <primitive object={geometry} attach="geometry" />
      ) : (
        children || <planeGeometry args={[1, 1, 32, 32]} />
      )}
    </mesh>
  );
}
