"use client";

import { useRef, useEffect, useCallback } from "react";
import { gsap, ScrollTrigger, easings, defaultDuration } from "@/lib/gsap";

interface ScrollAnimationOptions {
  trigger?: string | Element;
  start?: string;
  end?: string;
  scrub?: boolean | number;
  pin?: boolean;
  markers?: boolean;
  onEnter?: () => void;
  onLeave?: () => void;
  onEnterBack?: () => void;
  onLeaveBack?: () => void;
}

export function useScrollAnimation<T extends HTMLElement = HTMLElement>(
  animation: gsap.TweenVars,
  options: ScrollAnimationOptions = {}
) {
  const elementRef = useRef<T>(null);
  const animationRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    if (!elementRef.current) return;

    const {
      trigger,
      start = "top 80%",
      end = "bottom 20%",
      scrub = false,
      pin = false,
      markers = false,
      onEnter,
      onLeave,
      onEnterBack,
      onLeaveBack,
    } = options;

    animationRef.current = gsap.to(elementRef.current, {
      ...animation,
      scrollTrigger: {
        trigger: trigger || elementRef.current,
        start,
        end,
        scrub,
        pin,
        markers,
        onEnter,
        onLeave,
        onEnterBack,
        onLeaveBack,
        toggleActions: scrub ? undefined : "play none none reverse",
      },
    });

    return () => {
      animationRef.current?.kill();
      animationRef.current?.scrollTrigger?.kill();
    };
  }, [animation, options]);

  return elementRef;
}

// Hook for parallax effect
export function useParallax<T extends HTMLElement = HTMLElement>(
  speed: number = 0.5
) {
  const elementRef = useRef<T>(null);

  useEffect(() => {
    if (!elementRef.current) return;

    const tween = gsap.to(elementRef.current, {
      y: () => -ScrollTrigger.maxScroll(window) * speed,
      ease: "none",
      scrollTrigger: {
        trigger: elementRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });

    return () => {
      tween.kill();
      tween.scrollTrigger?.kill();
    };
  }, [speed]);

  return elementRef;
}

// Hook for fade-in on scroll
export function useFadeIn<T extends HTMLElement = HTMLElement>(
  options: { duration?: number; delay?: number; y?: number } = {}
) {
  const { duration = defaultDuration, delay = 0, y = 50 } = options;

  return useScrollAnimation<T>(
    {
      opacity: 1,
      y: 0,
      duration,
      delay,
      ease: easings.smooth,
    },
    {
      start: "top 90%",
    }
  );
}

// Hook for scale animation on scroll
export function useScaleIn<T extends HTMLElement = HTMLElement>(
  options: { duration?: number; delay?: number; from?: number } = {}
) {
  const { duration = defaultDuration, delay = 0, from = 0.8 } = options;

  return useScrollAnimation<T>(
    {
      opacity: 1,
      scale: 1,
      duration,
      delay,
      ease: easings.smooth,
    },
    {
      start: "top 90%",
    }
  );
}

// Batch animation for multiple elements
export function useStaggerAnimation(
  selector: string,
  animation: gsap.TweenVars,
  stagger: number = 0.1,
  scrollTriggerOptions: ScrollAnimationOptions = {}
) {
  useEffect(() => {
    const elements = document.querySelectorAll(selector);
    if (elements.length === 0) return;

    const {
      trigger,
      start = "top 80%",
      end = "bottom 20%",
      scrub = false,
    } = scrollTriggerOptions;

    const tween = gsap.to(elements, {
      ...animation,
      stagger,
      scrollTrigger: {
        trigger: trigger || elements[0],
        start,
        end,
        scrub,
        toggleActions: scrub ? undefined : "play none none reverse",
      },
    });

    return () => {
      tween.kill();
      tween.scrollTrigger?.kill();
    };
  }, [selector, animation, stagger, scrollTriggerOptions]);
}
