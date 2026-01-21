"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { CustomShaderMesh } from "./ShaderMaterial";

// Inline shaders (in production, import from .glsl files)
const vertexShader = `
uniform float uTime;
uniform float uFrequency;
uniform float uAmplitude;

varying vec2 vUv;
varying float vElevation;

float random(vec2 st) {
  return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);
}

float noise(vec2 st) {
  vec2 i = floor(st);
  vec2 f = fract(st);

  float a = random(i);
  float b = random(i + vec2(1.0, 0.0));
  float c = random(i + vec2(0.0, 1.0));
  float d = random(i + vec2(1.0, 1.0));

  vec2 u = f * f * (3.0 - 2.0 * f);

  return mix(a, b, u.x) + (c - a) * u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
}

void main() {
  vUv = uv;

  vec4 modelPosition = modelMatrix * vec4(position, 1.0);

  float elevation = sin(modelPosition.x * uFrequency + uTime) * uAmplitude;
  elevation += sin(modelPosition.z * uFrequency + uTime * 0.5) * uAmplitude * 0.5;
  elevation += noise(modelPosition.xz * uFrequency * 0.5 + uTime * 0.2) * uAmplitude * 0.3;

  modelPosition.y += elevation;
  vElevation = elevation;

  vec4 viewPosition = viewMatrix * modelPosition;
  vec4 projectedPosition = projectionMatrix * viewPosition;

  gl_Position = projectedPosition;
}
`;

const fragmentShader = `
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform float uTime;

varying vec2 vUv;
varying float vElevation;

void main() {
  float mixStrength = (vElevation + 0.5) * 0.5;
  vec3 color = mix(uColorA, uColorB, mixStrength);
  color += 0.05 * sin(vUv.x * 10.0 + uTime);

  gl_FragColor = vec4(color, 1.0);
}
`;

interface NoiseMaterialProps {
  colorA?: string;
  colorB?: string;
  frequency?: number;
  amplitude?: number;
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  segments?: number;
}

export function NoisePlane({
  colorA = "#1e88e5",
  colorB = "#7c4dff",
  frequency = 3,
  amplitude = 0.2,
  position = [0, 0, 0],
  rotation = [-Math.PI / 2, 0, 0],
  scale = 5,
  segments = 128,
}: NoiseMaterialProps) {
  const uniforms = {
    uColorA: { value: new THREE.Color(colorA) },
    uColorB: { value: new THREE.Color(colorB) },
    uFrequency: { value: frequency },
    uAmplitude: { value: amplitude },
  };

  return (
    <CustomShaderMesh
      vertexShader={vertexShader}
      fragmentShader={fragmentShader}
      uniforms={uniforms}
      position={position}
      rotation={rotation}
      scale={scale}
    >
      <planeGeometry args={[1, 1, segments, segments]} />
    </CustomShaderMesh>
  );
}

export function NoiseSphere({
  colorA = "#1e88e5",
  colorB = "#7c4dff",
  frequency = 3,
  amplitude = 0.1,
  position = [0, 0, 0],
  scale = 1,
  segments = 64,
}: NoiseMaterialProps) {
  const uniforms = {
    uColorA: { value: new THREE.Color(colorA) },
    uColorB: { value: new THREE.Color(colorB) },
    uFrequency: { value: frequency },
    uAmplitude: { value: amplitude },
  };

  return (
    <CustomShaderMesh
      vertexShader={vertexShader}
      fragmentShader={fragmentShader}
      uniforms={uniforms}
      position={position}
      scale={scale}
    >
      <sphereGeometry args={[1, segments, segments]} />
    </CustomShaderMesh>
  );
}
