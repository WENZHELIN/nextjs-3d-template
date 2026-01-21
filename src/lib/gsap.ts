"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register GSAP plugins
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// Re-export GSAP and ScrollTrigger
export { gsap, ScrollTrigger };

// Common ease presets
export const easePresets = {
  smooth: "power2.out",
  bounce: "bounce.out",
  elastic: "elastic.out(1, 0.3)",
  expo: "expo.out",
  back: "back.out(1.7)",
} as const;

// Helper function to create scroll-triggered animation
export function createScrollAnimation(
  element: gsap.TweenTarget,
  animation: gsap.TweenVars,
  scrollTriggerOptions: ScrollTrigger.Vars = {}
) {
  return gsap.to(element, {
    ...animation,
    scrollTrigger: {
      trigger: element as Element,
      start: "top 80%",
      end: "top 20%",
      scrub: 1,
      ...scrollTriggerOptions,
    },
  });
}

// Helper function to batch scroll animations
export function batchScrollAnimations(
  elements: NodeListOf<Element> | Element[],
  animation: gsap.TweenVars,
  scrollTriggerOptions: ScrollTrigger.BatchVars = {}
) {
  return ScrollTrigger.batch(elements, {
    onEnter: (batch) => {
      gsap.to(batch, {
        ...animation,
        stagger: 0.15,
      });
    },
    ...scrollTriggerOptions,
  });
}

// Pin an element during scroll
export function pinElement(
  element: Element,
  options: {
    start?: string;
    end?: string;
    pinSpacing?: boolean;
    anticipatePin?: number;
  } = {}
) {
  return ScrollTrigger.create({
    trigger: element,
    pin: true,
    start: options.start || "top top",
    end: options.end || "+=100%",
    pinSpacing: options.pinSpacing ?? true,
    anticipatePin: options.anticipatePin || 1,
  });
}
