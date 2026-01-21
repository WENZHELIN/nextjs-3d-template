"use client";

import { type ReactNode } from "react";
import { ScrollControls, Scroll } from "@react-three/drei";

interface ScrollSceneProps {
  children: ReactNode;
  pages?: number;
  damping?: number;
  horizontal?: boolean;
  distance?: number;
  infinite?: boolean;
}

export function ScrollScene({
  children,
  pages = 3,
  damping = 0.1,
  horizontal = false,
  distance = 1,
  infinite = false,
}: ScrollSceneProps) {
  return (
    <ScrollControls
      pages={pages}
      damping={damping}
      horizontal={horizontal}
      distance={distance}
      infinite={infinite}
    >
      {children}
    </ScrollControls>
  );
}

interface ScrollContentProps {
  children: ReactNode;
  html?: boolean;
}

export function ScrollContent({ children, html = false }: ScrollContentProps) {
  return <Scroll html={html}>{children}</Scroll>;
}

// Export Scroll for custom usage
export { Scroll };
