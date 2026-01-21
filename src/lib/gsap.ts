// GSAP Configuration
// Requires: feature/scroll branch dependencies
//   pnpm add gsap @gsap/react

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register GSAP plugins
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// Common easing functions
export const easings = {
  smooth: "power2.inOut",
  smoothOut: "power2.out",
  smoothIn: "power2.in",
  bounce: "bounce.out",
  elastic: "elastic.out(1, 0.3)",
  back: "back.out(1.7)",
  expo: "expo.out",
};

// Default animation settings
export const defaultDuration = 0.8;

// Helper to create scroll-triggered animations
export function createScrollAnimation(
  trigger: string | Element,
  animation: gsap.TweenVars,
  scrollTriggerOptions?: ScrollTrigger.Vars
) {
  return gsap.to(trigger, {
    ...animation,
    scrollTrigger: {
      trigger,
      start: "top 80%",
      end: "bottom 20%",
      toggleActions: "play none none reverse",
      ...scrollTriggerOptions,
    },
  });
}

// Helper for staggered animations
export function createStaggerAnimation(
  targets: string | Element | Element[],
  animation: gsap.TweenVars,
  stagger: number | gsap.StaggerVars = 0.1
) {
  return gsap.to(targets, {
    ...animation,
    stagger,
  });
}

// Export gsap instance
export { gsap, ScrollTrigger };
