"use client";

import { type ReactNode } from "react";
import { Physics } from "@react-three/rapier";

interface PhysicsWorldProps {
  children: ReactNode;
  gravity?: [number, number, number];
  debug?: boolean;
  timeStep?: number | "vary";
  paused?: boolean;
}

export function PhysicsWorld({
  children,
  gravity = [0, -9.81, 0],
  debug = false,
  timeStep = 1 / 60,
  paused = false,
}: PhysicsWorldProps) {
  return (
    <Physics
      gravity={gravity}
      debug={debug}
      timeStep={timeStep}
      paused={paused}
    >
      {children}
    </Physics>
  );
}
