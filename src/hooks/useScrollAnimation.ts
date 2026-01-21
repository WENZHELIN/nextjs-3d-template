"use client";

import { useRef, useEffect, useCallback } from "react";
import { useScroll } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { gsap, ScrollTrigger } from "@/lib/gsap";

interface UseScrollAnimationOptions {
  offset?: number;
  length?: number;
  easing?: (t: number) => number;
}

// Hook for scroll-based animations in R3F
export function useScrollAnimation(options: UseScrollAnimationOptions = {}) {
  const { offset = 0, length = 1, easing = (t) => t } = options;
  const scroll = useScroll();
  const progressRef = useRef(0);

  useFrame(() => {
    const scrollOffset = scroll.offset;
    const start = offset;
    const end = offset + length;

    let rawProgress = 0;
    if (scrollOffset >= start && scrollOffset <= end) {
      rawProgress = (scrollOffset - start) / length;
    } else if (scrollOffset > end) {
      rawProgress = 1;
    }

    progressRef.current = easing(rawProgress);
  });

  return {
    progress: progressRef,
    scroll,
  };
}

// Hook for GSAP ScrollTrigger integration with DOM elements
export function useGSAPScroll(elementId: string) {
  const elementRef = useRef<HTMLElement | null>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    elementRef.current = document.getElementById(elementId);
    return () => {
      if (timelineRef.current) {
        timelineRef.current.kill();
      }
    };
  }, [elementId]);

  const createTimeline = useCallback(
    (scrollTriggerOptions: ScrollTrigger.Vars = {}) => {
      if (!elementRef.current) return null;

      timelineRef.current = gsap.timeline({
        scrollTrigger: {
          trigger: elementRef.current,
          start: "top 80%",
          end: "bottom 20%",
          scrub: 1,
          ...scrollTriggerOptions,
        },
      });

      return timelineRef.current;
    },
    []
  );

  const animate = useCallback(
    (
      target: gsap.TweenTarget,
      vars: gsap.TweenVars,
      position?: gsap.Position
    ) => {
      if (!timelineRef.current) return;
      timelineRef.current.to(target, vars, position);
    },
    []
  );

  const fromTo = useCallback(
    (
      target: gsap.TweenTarget,
      fromVars: gsap.TweenVars,
      toVars: gsap.TweenVars,
      position?: gsap.Position
    ) => {
      if (!timelineRef.current) return;
      timelineRef.current.fromTo(target, fromVars, toVars, position);
    },
    []
  );

  return {
    element: elementRef,
    timeline: timelineRef,
    createTimeline,
    animate,
    fromTo,
  };
}

// Common easing functions
export const easings = {
  linear: (t: number) => t,
  easeInQuad: (t: number) => t * t,
  easeOutQuad: (t: number) => t * (2 - t),
  easeInOutQuad: (t: number) => (t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t),
  easeInCubic: (t: number) => t * t * t,
  easeOutCubic: (t: number) => --t * t * t + 1,
  easeInOutCubic: (t: number) =>
    t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1,
  easeOutExpo: (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t)),
  easeInExpo: (t: number) => (t === 0 ? 0 : Math.pow(2, 10 * (t - 1))),
};
