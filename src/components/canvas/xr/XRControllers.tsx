"use client";

import { type ReactNode } from "react";
import {
  useXRInputSourceState,
  XROrigin,
  useXRInputSourceStateContext,
} from "@react-three/xr";
import * as THREE from "three";

interface XRControllersProps {
  children?: ReactNode;
}

export function XRControllers({ children }: XRControllersProps) {
  return <XROrigin>{children}</XROrigin>;
}

// Hook to get controller state
export function useController(handedness: "left" | "right") {
  const state = useXRInputSourceState("controller", handedness);
  return state;
}

// Hook to get hand tracking state
export function useHand(handedness: "left" | "right") {
  const state = useXRInputSourceState("hand", handedness);
  return state;
}

// Teleportation marker component
interface TeleportMarkerProps {
  position?: THREE.Vector3;
  visible?: boolean;
  color?: string;
}

export function TeleportMarker({
  position = new THREE.Vector3(),
  visible = false,
  color = "#4f46e5",
}: TeleportMarkerProps) {
  if (!visible) return null;

  return (
    <group position={position}>
      {/* Ring indicator */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.3, 0.4, 32]} />
        <meshBasicMaterial color={color} transparent opacity={0.5} />
      </mesh>
      {/* Center dot */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
        <circleGeometry args={[0.1, 32]} />
        <meshBasicMaterial color={color} />
      </mesh>
    </group>
  );
}

// Re-export XR utilities
export { XROrigin };
