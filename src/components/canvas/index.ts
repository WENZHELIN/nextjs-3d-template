// Re-export all canvas/3D components
// Requires: pnpm add @react-three/fiber @react-three/drei three
//           pnpm add -D @types/three

export { Scene } from "./Scene";
export { Experience } from "./Experience";
export { Model } from "./Model";
export { Lights } from "./Lights";
export { Camera, useCameraControls } from "./Camera";

// Audio visualization components (feature/audio)
// Requires: pnpm add tone
export {
  AudioAnalyzer,
  useAudioContext,
  AudioVisualizer,
  AudioSphere,
} from "./audio";
