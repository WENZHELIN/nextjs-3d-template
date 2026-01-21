"use client";

import { type ReactNode } from "react";
import { Physics, RigidBody, CuboidCollider, BallCollider } from "@react-three/rapier";
import type { RapierRigidBody } from "@react-three/rapier";

interface PhysicsWorldProps {
  children: ReactNode;
  gravity?: [number, number, number];
  debug?: boolean;
}

export function PhysicsWorld({
  children,
  gravity = [0, -9.81, 0],
  debug = false,
}: PhysicsWorldProps) {
  return (
    <Physics gravity={gravity} debug={debug}>
      {children}
    </Physics>
  );
}

// Re-export common physics components
export { RigidBody, CuboidCollider, BallCollider };
export type { RapierRigidBody };

interface PhysicsBoxProps {
  position?: [number, number, number];
  size?: [number, number, number];
  color?: string;
  mass?: number;
  restitution?: number;
  friction?: number;
  type?: "dynamic" | "fixed" | "kinematicPosition" | "kinematicVelocity";
}

export function PhysicsBox({
  position = [0, 5, 0],
  size = [1, 1, 1],
  color = "#ff6b6b",
  mass = 1,
  restitution = 0.3,
  friction = 0.7,
  type = "dynamic",
}: PhysicsBoxProps) {
  return (
    <RigidBody
      position={position}
      type={type}
      mass={mass}
      restitution={restitution}
      friction={friction}
    >
      <mesh castShadow receiveShadow>
        <boxGeometry args={size} />
        <meshStandardMaterial color={color} />
      </mesh>
      <CuboidCollider args={[size[0] / 2, size[1] / 2, size[2] / 2]} />
    </RigidBody>
  );
}

interface PhysicsSphereProps {
  position?: [number, number, number];
  radius?: number;
  color?: string;
  mass?: number;
  restitution?: number;
  friction?: number;
  type?: "dynamic" | "fixed" | "kinematicPosition" | "kinematicVelocity";
}

export function PhysicsSphere({
  position = [0, 5, 0],
  radius = 0.5,
  color = "#4dabf7",
  mass = 1,
  restitution = 0.5,
  friction = 0.5,
  type = "dynamic",
}: PhysicsSphereProps) {
  return (
    <RigidBody
      position={position}
      type={type}
      mass={mass}
      restitution={restitution}
      friction={friction}
    >
      <mesh castShadow receiveShadow>
        <sphereGeometry args={[radius, 32, 32]} />
        <meshStandardMaterial color={color} />
      </mesh>
      <BallCollider args={[radius]} />
    </RigidBody>
  );
}

interface PhysicsGroundProps {
  position?: [number, number, number];
  size?: [number, number];
  color?: string;
}

export function PhysicsGround({
  position = [0, 0, 0],
  size = [20, 20],
  color = "#868e96",
}: PhysicsGroundProps) {
  return (
    <RigidBody type="fixed" position={position}>
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={size} />
        <meshStandardMaterial color={color} />
      </mesh>
      <CuboidCollider args={[size[0] / 2, 0.1, size[1] / 2]} />
    </RigidBody>
  );
}
