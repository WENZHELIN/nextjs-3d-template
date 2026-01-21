"use client";

import { useRef, useEffect } from "react";
import { useGLTF, useAnimations, Center } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { Transform3D } from "@/types";

interface ModelProps {
  url: string;
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number | [number, number, number];
  transform?: Transform3D;
  autoRotate?: boolean;
  rotationSpeed?: number;
  playAnimation?: boolean;
  animationIndex?: number;
  center?: boolean;
  onLoad?: (gltf: ReturnType<typeof useGLTF>) => void;
  onClick?: () => void;
  onPointerOver?: () => void;
  onPointerOut?: () => void;
}

export function Model({
  url,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  transform,
  autoRotate = false,
  rotationSpeed = 0.5,
  playAnimation = false,
  animationIndex = 0,
  center = true,
  onLoad,
  onClick,
  onPointerOver,
  onPointerOut,
}: ModelProps) {
  const groupRef = useRef<THREE.Group>(null);
  const gltf = useGLTF(url);
  const { actions, names } = useAnimations(gltf.animations, groupRef);

  // Apply transform from props or transform object
  const finalPosition = transform?.position || position;
  const finalRotation = transform?.rotation || rotation;
  const finalScale = transform?.scale || (Array.isArray(scale) ? scale : [scale, scale, scale]);

  useEffect(() => {
    if (onLoad) {
      onLoad(gltf);
    }
  }, [gltf, onLoad]);

  // Handle animations
  useEffect(() => {
    if (playAnimation && names.length > 0) {
      const animationName = names[animationIndex] || names[0];
      const action = actions[animationName];
      if (action) {
        action.reset().fadeIn(0.5).play();
        return () => {
          action.fadeOut(0.5);
        };
      }
    }
  }, [playAnimation, animationIndex, names, actions]);

  // Auto-rotation
  useFrame((_, delta) => {
    if (autoRotate && groupRef.current) {
      groupRef.current.rotation.y += delta * rotationSpeed;
    }
  });

  const content = (
    <primitive
      object={gltf.scene.clone()}
      onClick={onClick}
      onPointerOver={onPointerOver}
      onPointerOut={onPointerOut}
    />
  );

  return (
    <group
      ref={groupRef}
      position={finalPosition}
      rotation={finalRotation.map((r) => r * (Math.PI / 180)) as [number, number, number]}
      scale={finalScale}
    >
      {center ? <Center>{content}</Center> : content}
    </group>
  );
}

// Preload function for optimized loading
Model.preload = (url: string) => {
  useGLTF.preload(url);
};
