"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const vertexShader = `
varying vec2 vUv;
varying vec3 vPosition;

void main() {
  vUv = uv;
  vPosition = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const fragmentShader = `
varying vec2 vUv;
varying vec3 vPosition;

uniform float uTime;
uniform vec3 uColor1;
uniform vec3 uColor2;
uniform vec3 uColor3;
uniform float uAngle;
uniform float uSpeed;

#define PI 3.14159265359

void main() {
  float angle = uAngle + uTime * uSpeed;
  vec2 dir = vec2(cos(angle), sin(angle));

  float gradientPos = dot(vUv - 0.5, dir) + 0.5;
  gradientPos = clamp(gradientPos, 0.0, 1.0);

  vec3 color;
  if (gradientPos < 0.5) {
    color = mix(uColor1, uColor2, gradientPos * 2.0);
  } else {
    color = mix(uColor2, uColor3, (gradientPos - 0.5) * 2.0);
  }

  gl_FragColor = vec4(color, 1.0);
}
`;

interface GradientMaterialProps {
  color1?: THREE.Color | string;
  color2?: THREE.Color | string;
  color3?: THREE.Color | string;
  angle?: number;
  speed?: number;
  transparent?: boolean;
}

export function GradientMaterial({
  color1 = "#ff6b6b",
  color2 = "#4ecdc4",
  color3 = "#45b7d1",
  angle = 0,
  speed = 0.1,
  transparent = false,
}: GradientMaterialProps) {
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColor1: { value: new THREE.Color(color1) },
      uColor2: { value: new THREE.Color(color2) },
      uColor3: { value: new THREE.Color(color3) },
      uAngle: { value: angle },
      uSpeed: { value: speed },
    }),
    [color1, color2, color3, angle, speed]
  );

  useFrame(({ clock }) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = clock.getElapsedTime();
    }
  });

  return (
    <shaderMaterial
      ref={materialRef}
      vertexShader={vertexShader}
      fragmentShader={fragmentShader}
      uniforms={uniforms}
      transparent={transparent}
    />
  );
}
