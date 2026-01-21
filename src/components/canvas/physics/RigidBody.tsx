"use client";

import { type ReactNode, forwardRef } from "react";
import {
  RigidBody as RapierRigidBody,
  type RigidBodyProps as RapierRigidBodyProps,
  type RapierRigidBody as RapierRigidBodyRef,
} from "@react-three/rapier";

interface RigidBodyProps extends Omit<RapierRigidBodyProps, "ref"> {
  children: ReactNode;
}

export const RigidBody = forwardRef<RapierRigidBodyRef, RigidBodyProps>(
  function RigidBody({ children, ...props }, ref) {
    return (
      <RapierRigidBody ref={ref} {...props}>
        {children}
      </RapierRigidBody>
    );
  }
);

// Preset rigid bodies for common use cases

interface BoxBodyProps extends Omit<RigidBodyProps, "children"> {
  size?: [number, number, number];
  color?: string;
}

export function BoxBody({
  size = [1, 1, 1],
  color = "#4f46e5",
  ...props
}: BoxBodyProps) {
  return (
    <RigidBody colliders="cuboid" {...props}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={size} />
        <meshStandardMaterial color={color} />
      </mesh>
    </RigidBody>
  );
}

interface SphereBodyProps extends Omit<RigidBodyProps, "children"> {
  radius?: number;
  color?: string;
}

export function SphereBody({
  radius = 0.5,
  color = "#06b6d4",
  ...props
}: SphereBodyProps) {
  return (
    <RigidBody colliders="ball" {...props}>
      <mesh castShadow receiveShadow>
        <sphereGeometry args={[radius, 32, 32]} />
        <meshStandardMaterial color={color} />
      </mesh>
    </RigidBody>
  );
}

interface CylinderBodyProps extends Omit<RigidBodyProps, "children"> {
  radiusTop?: number;
  radiusBottom?: number;
  height?: number;
  color?: string;
}

export function CylinderBody({
  radiusTop = 0.5,
  radiusBottom = 0.5,
  height = 1,
  color = "#f59e0b",
  ...props
}: CylinderBodyProps) {
  return (
    <RigidBody colliders="hull" {...props}>
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[radiusTop, radiusBottom, height, 32]} />
        <meshStandardMaterial color={color} />
      </mesh>
    </RigidBody>
  );
}
