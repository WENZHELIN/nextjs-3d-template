"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface GPUParticlesProps {
  count?: number;
  size?: number;
  color?: string;
  spread?: number;
  speed?: number;
  opacity?: number;
}

// Vertex shader for GPU-based particle animation
const vertexShader = `
uniform float uTime;
uniform float uSize;
uniform float uSpeed;

attribute float aScale;
attribute vec3 aRandomness;

varying vec3 vColor;

void main() {
  vec4 modelPosition = modelMatrix * vec4(position, 1.0);

  // Animate particles
  float angle = uTime * uSpeed;
  modelPosition.x += sin(angle + aRandomness.x * 10.0) * aRandomness.x;
  modelPosition.y += cos(angle + aRandomness.y * 10.0) * aRandomness.y;
  modelPosition.z += sin(angle + aRandomness.z * 10.0) * aRandomness.z;

  vec4 viewPosition = viewMatrix * modelPosition;
  vec4 projectedPosition = projectionMatrix * viewPosition;

  gl_Position = projectedPosition;

  // Size attenuation
  gl_PointSize = uSize * aScale;
  gl_PointSize *= (1.0 / -viewPosition.z);

  vColor = color;
}
`;

// Fragment shader for particles
const fragmentShader = `
uniform float uOpacity;

varying vec3 vColor;

void main() {
  // Create circular particle
  float distanceToCenter = distance(gl_PointCoord, vec2(0.5));
  float strength = 0.05 / distanceToCenter - 0.1;

  gl_FragColor = vec4(vColor, strength * uOpacity);
}
`;

export function GPUParticles({
  count = 5000,
  size = 100,
  color = "#ffffff",
  spread = 10,
  speed = 0.5,
  opacity = 1,
}: GPUParticlesProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  const { positions, colors, scales, randomness } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const randomness = new Float32Array(count * 3);

    const colorObj = new THREE.Color(color);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;

      // Position
      positions[i3] = (Math.random() - 0.5) * spread;
      positions[i3 + 1] = (Math.random() - 0.5) * spread;
      positions[i3 + 2] = (Math.random() - 0.5) * spread;

      // Color with slight variation
      colors[i3] = colorObj.r + (Math.random() - 0.5) * 0.1;
      colors[i3 + 1] = colorObj.g + (Math.random() - 0.5) * 0.1;
      colors[i3 + 2] = colorObj.b + (Math.random() - 0.5) * 0.1;

      // Scale
      scales[i] = Math.random();

      // Randomness for animation
      randomness[i3] = (Math.random() - 0.5) * 2;
      randomness[i3 + 1] = (Math.random() - 0.5) * 2;
      randomness[i3 + 2] = (Math.random() - 0.5) * 2;
    }

    return { positions, colors, scales, randomness };
  }, [count, color, spread]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uSize: { value: size },
      uSpeed: { value: speed },
      uOpacity: { value: opacity },
    }),
    [size, speed, opacity]
  );

  useFrame(({ clock }) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = clock.getElapsedTime();
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={colors}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-aScale"
          count={count}
          array={scales}
          itemSize={1}
        />
        <bufferAttribute
          attach="attributes-aRandomness"
          count={count}
          array={randomness}
          itemSize={3}
        />
      </bufferGeometry>
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        vertexColors
      />
    </points>
  );
}
