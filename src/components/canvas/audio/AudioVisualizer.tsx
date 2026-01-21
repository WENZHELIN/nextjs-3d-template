"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface AudioVisualizerProps {
  frequencyData: Float32Array;
  barCount?: number;
  maxHeight?: number;
  color?: string;
  radius?: number;
  type?: "bars" | "circle" | "wave";
}

export function AudioVisualizer({
  frequencyData,
  barCount = 64,
  maxHeight = 2,
  color = "#4f46e5",
  radius = 3,
  type = "bars",
}: AudioVisualizerProps) {
  const groupRef = useRef<THREE.Group>(null);
  const meshRefs = useRef<THREE.Mesh[]>([]);

  // Create bar meshes
  const bars = useMemo(() => {
    const elements = [];
    const colorObj = new THREE.Color(color);

    for (let i = 0; i < barCount; i++) {
      let position: [number, number, number] = [0, 0, 0];
      let rotation: [number, number, number] = [0, 0, 0];

      if (type === "bars") {
        position = [(i - barCount / 2) * 0.15, 0, 0];
      } else if (type === "circle") {
        const angle = (i / barCount) * Math.PI * 2;
        position = [Math.cos(angle) * radius, 0, Math.sin(angle) * radius];
        rotation = [0, -angle + Math.PI / 2, 0];
      } else if (type === "wave") {
        position = [(i - barCount / 2) * 0.15, 0, 0];
      }

      elements.push(
        <mesh
          key={i}
          ref={(el) => {
            if (el) meshRefs.current[i] = el;
          }}
          position={position}
          rotation={rotation}
        >
          <boxGeometry args={[0.1, 0.1, 0.1]} />
          <meshStandardMaterial color={colorObj} />
        </mesh>
      );
    }

    return elements;
  }, [barCount, color, radius, type]);

  useFrame(() => {
    if (!groupRef.current || !frequencyData.length) return;

    const sampleStep = Math.floor(frequencyData.length / barCount);

    meshRefs.current.forEach((mesh, i) => {
      if (!mesh) return;

      const dataIndex = Math.min(i * sampleStep, frequencyData.length - 1);
      const value = frequencyData[dataIndex] || 0;

      if (type === "bars" || type === "circle") {
        // Scale height based on frequency
        const height = 0.1 + value * maxHeight;
        mesh.scale.y = height;
        mesh.position.y = height / 2;
      } else if (type === "wave") {
        // Move Y position for wave effect
        mesh.position.y = value * maxHeight - maxHeight / 2;
      }

      // Color variation based on intensity
      const material = mesh.material as THREE.MeshStandardMaterial;
      const hue = (value * 0.3 + i / barCount * 0.3) % 1;
      material.color.setHSL(hue, 0.8, 0.5);
    });
  });

  return <group ref={groupRef}>{bars}</group>;
}

// Sphere-based visualizer
interface AudioSphereProps {
  frequencyData: Float32Array;
  baseRadius?: number;
  color?: string;
  segments?: number;
}

export function AudioSphere({
  frequencyData,
  baseRadius = 1,
  color = "#06b6d4",
  segments = 64,
}: AudioSphereProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const originalPositions = useRef<Float32Array | null>(null);

  useFrame(() => {
    if (!meshRef.current || !frequencyData.length) return;

    const geometry = meshRef.current.geometry as THREE.SphereGeometry;
    const positions = geometry.attributes.position;

    // Store original positions on first frame
    if (!originalPositions.current) {
      originalPositions.current = new Float32Array(positions.array);
    }

    const avgFrequency =
      frequencyData.reduce((sum, val) => sum + val, 0) / frequencyData.length;

    for (let i = 0; i < positions.count; i++) {
      const ox = originalPositions.current[i * 3];
      const oy = originalPositions.current[i * 3 + 1];
      const oz = originalPositions.current[i * 3 + 2];

      const dataIndex = i % frequencyData.length;
      const displacement = frequencyData[dataIndex] * 0.5;

      // Normalize and displace
      const length = Math.sqrt(ox * ox + oy * oy + oz * oz);
      const scale = (baseRadius + displacement + avgFrequency * 0.3) / length;

      positions.setXYZ(i, ox * scale, oy * scale, oz * scale);
    }

    positions.needsUpdate = true;
    geometry.computeVertexNormals();
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[baseRadius, segments, segments]} />
      <meshStandardMaterial
        color={color}
        wireframe
        emissive={color}
        emissiveIntensity={0.2}
      />
    </mesh>
  );
}
