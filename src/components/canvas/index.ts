// Re-export all canvas/3D components
// Requires: pnpm add @react-three/fiber @react-three/drei three
//           pnpm add -D @types/three

export { Scene } from "./Scene";
export { Experience } from "./Experience";
export { Model } from "./Model";
export { Lights } from "./Lights";
export { Camera, useCameraControls } from "./Camera";

// Scroll animation components (feature/scroll)
// Requires: pnpm add gsap @gsap/react
export {
  ScrollScene,
  ScrollContent,
  Scroll,
  ScrollSection,
  AnimatedScrollGroup,
} from "./scroll";
