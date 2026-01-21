"use client";

import { type ReactNode } from "react";
import {
  CuboidCollider,
  BallCollider,
  CapsuleCollider,
  CylinderCollider,
  ConeCollider,
  ConvexHullCollider,
  TrimeshCollider,
  HeightfieldCollider,
  type ColliderProps,
} from "@react-three/rapier";

// Re-export colliders for convenience
export {
  CuboidCollider,
  BallCollider,
  CapsuleCollider,
  CylinderCollider,
  ConeCollider,
  ConvexHullCollider,
  TrimeshCollider,
  HeightfieldCollider,
};

// Custom collider components with sensible defaults

interface GroundProps {
  size?: [number, number];
  position?: [number, number, number];
  color?: string;
  visible?: boolean;
}

export function Ground({
  size = [100, 100],
  position = [0, 0, 0],
  color = "#1e293b",
  visible = true,
}: GroundProps) {
  return (
    <group position={position}>
      <CuboidCollider args={[size[0] / 2, 0.1, size[1] / 2]} />
      {visible && (
        <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={size} />
          <meshStandardMaterial color={color} />
        </mesh>
      )}
    </group>
  );
}

interface WallProps {
  size?: [number, number, number];
  position?: [number, number, number];
  rotation?: [number, number, number];
  color?: string;
  visible?: boolean;
}

export function Wall({
  size = [10, 5, 0.5],
  position = [0, 2.5, 0],
  rotation = [0, 0, 0],
  color = "#374151",
  visible = true,
}: WallProps) {
  return (
    <group position={position} rotation={rotation}>
      <CuboidCollider args={[size[0] / 2, size[1] / 2, size[2] / 2]} />
      {visible && (
        <mesh receiveShadow castShadow>
          <boxGeometry args={size} />
          <meshStandardMaterial color={color} />
        </mesh>
      )}
    </group>
  );
}

interface TriggerZoneProps {
  size: [number, number, number];
  position?: [number, number, number];
  onEnter?: () => void;
  onExit?: () => void;
  children?: ReactNode;
}

export function TriggerZone({
  size,
  position = [0, 0, 0],
  onEnter,
  onExit,
  children,
}: TriggerZoneProps) {
  return (
    <group position={position}>
      <CuboidCollider
        args={[size[0] / 2, size[1] / 2, size[2] / 2]}
        sensor
        onIntersectionEnter={onEnter}
        onIntersectionExit={onExit}
      />
      {children}
    </group>
  );
}
