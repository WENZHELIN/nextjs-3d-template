"use client";

import { useRef, useState, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useAudioAnalyzer } from "./AudioAnalyzer";

interface AudioVisualizerProps {
  audioUrl: string;
  type?: "bars" | "circle" | "wave";
  color?: string;
  barCount?: number;
  radius?: number;
  autoPlay?: boolean;
}

export function AudioVisualizer({
  audioUrl,
  type = "bars",
  color = "#4dabf7",
  barCount = 64,
  radius = 2,
  autoPlay = false,
}: AudioVisualizerProps) {
  const [audioData, setAudioData] = useState({
    frequency: new Float32Array(256),
    waveform: new Float32Array(256),
    volume: 0,
  });

  const { isPlaying, isLoaded, toggle } = useAudioAnalyzer({
    audioUrl,
    fftSize: 256,
    onAnalysis: setAudioData,
  });

  if (type === "bars") {
    return (
      <BarVisualizer
        data={audioData.frequency}
        color={color}
        barCount={barCount}
        isPlaying={isPlaying}
        onToggle={toggle}
      />
    );
  }

  if (type === "circle") {
    return (
      <CircleVisualizer
        data={audioData.frequency}
        color={color}
        radius={radius}
        isPlaying={isPlaying}
        onToggle={toggle}
      />
    );
  }

  return (
    <WaveVisualizer
      data={audioData.waveform}
      color={color}
      isPlaying={isPlaying}
      onToggle={toggle}
    />
  );
}

interface VisualizerProps {
  data: Float32Array;
  color: string;
  barCount?: number;
  radius?: number;
  isPlaying: boolean;
  onToggle: () => void;
}

function BarVisualizer({ data, color, barCount = 64, isPlaying, onToggle }: VisualizerProps) {
  const barsRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame(() => {
    if (!barsRef.current) return;

    const step = Math.floor(data.length / barCount);
    const width = 0.1;
    const spacing = width * 1.5;
    const startX = -(barCount * spacing) / 2;

    for (let i = 0; i < barCount; i++) {
      const value = (data[i * step] + 140) / 140; // Normalize from dB
      const height = Math.max(0.1, value * 3);

      dummy.position.set(startX + i * spacing, height / 2, 0);
      dummy.scale.set(width, height, width);
      dummy.updateMatrix();

      barsRef.current.setMatrixAt(i, dummy.matrix);
    }

    barsRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <group onClick={onToggle}>
      <instancedMesh ref={barsRef} args={[undefined, undefined, barCount]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color={color} />
      </instancedMesh>
    </group>
  );
}

function CircleVisualizer({ data, color, radius = 2, isPlaying, onToggle }: VisualizerProps) {
  const pointsRef = useRef<THREE.Line>(null);
  const positionsRef = useRef(new Float32Array(data.length * 3));

  useFrame(() => {
    if (!pointsRef.current) return;

    const positions = positionsRef.current;

    for (let i = 0; i < data.length; i++) {
      const angle = (i / data.length) * Math.PI * 2;
      const value = (data[i] + 140) / 140;
      const r = radius + value * 0.5;

      positions[i * 3] = Math.cos(angle) * r;
      positions[i * 3 + 1] = Math.sin(angle) * r;
      positions[i * 3 + 2] = 0;
    }

    const geometry = pointsRef.current.geometry as THREE.BufferGeometry;
    geometry.attributes.position.needsUpdate = true;
  });

  return (
    <group onClick={onToggle}>
      <line ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={data.length}
            array={positionsRef.current}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial color={color} />
      </line>
    </group>
  );
}

function WaveVisualizer({ data, color, isPlaying, onToggle }: VisualizerProps) {
  const lineRef = useRef<THREE.Line>(null);
  const positionsRef = useRef(new Float32Array(data.length * 3));

  useFrame(() => {
    if (!lineRef.current) return;

    const positions = positionsRef.current;
    const width = 6;
    const startX = -width / 2;

    for (let i = 0; i < data.length; i++) {
      const x = startX + (i / data.length) * width;
      const y = data[i] * 2;

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = 0;
    }

    const geometry = lineRef.current.geometry as THREE.BufferGeometry;
    geometry.attributes.position.needsUpdate = true;
  });

  return (
    <group onClick={onToggle}>
      <line ref={lineRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={data.length}
            array={positionsRef.current}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial color={color} />
      </line>
    </group>
  );
}
