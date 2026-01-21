// Re-export all hooks
export { useAuth } from "./useAuth";
export { useModels } from "./useModels";

// Feature branch hooks (require additional dependencies)
// feature/scroll: pnpm add gsap @gsap/react
export {
  useScrollAnimation,
  useParallax,
  useFadeIn,
  useScaleIn,
  useStaggerAnimation,
} from "./useScrollAnimation";

// feature/physics: pnpm add @react-three/rapier
export { usePhysicsBody, useCharacterController } from "./usePhysics";
