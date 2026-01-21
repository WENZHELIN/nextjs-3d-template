// Re-export all canvas/3D components
// Requires: pnpm add @react-three/fiber @react-three/drei three
//           pnpm add -D @types/three

export { Scene } from "./Scene";
export { Experience } from "./Experience";
export { Model } from "./Model";
export { Lights } from "./Lights";
export { Camera, useCameraControls } from "./Camera";

// Physics components (feature/physics)
// Requires: pnpm add @react-three/rapier
export {
  PhysicsWorld,
  RigidBody,
  BoxBody,
  SphereBody,
  CylinderBody,
  CuboidCollider,
  BallCollider,
  Ground,
  Wall,
  TriggerZone,
} from "./physics";
