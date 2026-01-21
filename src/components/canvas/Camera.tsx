"use client";

import { useRef, useEffect } from "react";
import { useThree, useFrame } from "@react-three/fiber";
import { PerspectiveCamera } from "@react-three/drei";
import * as THREE from "three";
import { lerp } from "@/lib/utils";

interface CameraProps {
  position?: [number, number, number];
  fov?: number;
  near?: number;
  far?: number;
  lookAt?: [number, number, number];
  makeDefault?: boolean;
  enableSmoothing?: boolean;
  smoothingFactor?: number;
}

export function Camera({
  position = [0, 2, 5],
  fov = 75,
  near = 0.1,
  far = 1000,
  lookAt = [0, 0, 0],
  makeDefault = true,
  enableSmoothing = false,
  smoothingFactor = 0.1,
}: CameraProps) {
  const cameraRef = useRef<THREE.PerspectiveCamera>(null);
  const targetPosition = useRef(new THREE.Vector3(...position));
  const targetLookAt = useRef(new THREE.Vector3(...lookAt));

  useEffect(() => {
    if (cameraRef.current) {
      cameraRef.current.lookAt(...lookAt);
    }
  }, [lookAt]);

  useFrame(() => {
    if (enableSmoothing && cameraRef.current) {
      // Smooth camera movement
      cameraRef.current.position.x = lerp(
        cameraRef.current.position.x,
        targetPosition.current.x,
        smoothingFactor
      );
      cameraRef.current.position.y = lerp(
        cameraRef.current.position.y,
        targetPosition.current.y,
        smoothingFactor
      );
      cameraRef.current.position.z = lerp(
        cameraRef.current.position.z,
        targetPosition.current.z,
        smoothingFactor
      );
    }
  });

  return (
    <PerspectiveCamera
      ref={cameraRef}
      makeDefault={makeDefault}
      position={position}
      fov={fov}
      near={near}
      far={far}
    />
  );
}

// Hook for programmatic camera control
export function useCameraControls() {
  const { camera } = useThree();
  const targetRef = useRef(new THREE.Vector3());

  const moveTo = (position: [number, number, number], duration = 1) => {
    // Simple animation using frames
    const startPosition = camera.position.clone();
    const endPosition = new THREE.Vector3(...position);
    const startTime = Date.now();
    const endTime = startTime + duration * 1000;

    const animate = () => {
      const now = Date.now();
      const progress = Math.min((now - startTime) / (endTime - startTime), 1);
      const eased = 1 - Math.pow(1 - progress, 3); // Ease out cubic

      camera.position.lerpVectors(startPosition, endPosition, eased);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    animate();
  };

  const lookAt = (target: [number, number, number]) => {
    targetRef.current.set(...target);
    camera.lookAt(targetRef.current);
  };

  return { moveTo, lookAt };
}
