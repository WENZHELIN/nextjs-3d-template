"use client";

import { useRef, useMemo, useCallback } from "react";
import * as THREE from "three";

interface Particle {
  position: THREE.Vector3;
  velocity: THREE.Vector3;
  acceleration: THREE.Vector3;
  life: number;
  maxLife: number;
  size: number;
  color: THREE.Color;
}

interface UseParticlesOptions {
  count?: number;
  emitterPosition?: THREE.Vector3;
  spread?: number;
  speed?: number;
  gravity?: number;
  lifespan?: number;
  size?: number;
  color?: string;
}

export function useParticles(options: UseParticlesOptions = {}) {
  const {
    count = 100,
    emitterPosition = new THREE.Vector3(0, 0, 0),
    spread = 1,
    speed = 2,
    gravity = -9.8,
    lifespan = 2,
    size = 0.1,
    color = "#ffffff",
  } = options;

  const particlesRef = useRef<Particle[]>([]);

  // Initialize particles
  const initParticle = useCallback(
    (index: number): Particle => {
      const direction = new THREE.Vector3(
        (Math.random() - 0.5) * spread,
        Math.random() * spread,
        (Math.random() - 0.5) * spread
      ).normalize();

      return {
        position: emitterPosition.clone(),
        velocity: direction.multiplyScalar(speed * (Math.random() * 0.5 + 0.5)),
        acceleration: new THREE.Vector3(0, gravity, 0),
        life: Math.random() * lifespan,
        maxLife: lifespan,
        size: size * (Math.random() * 0.5 + 0.5),
        color: new THREE.Color(color),
      };
    },
    [emitterPosition, spread, speed, gravity, lifespan, size, color]
  );

  // Initialize all particles
  useMemo(() => {
    particlesRef.current = [];
    for (let i = 0; i < count; i++) {
      particlesRef.current.push(initParticle(i));
    }
  }, [count, initParticle]);

  // Update particles
  const update = useCallback(
    (delta: number) => {
      particlesRef.current.forEach((particle, index) => {
        particle.life -= delta;

        if (particle.life <= 0) {
          // Reset particle
          Object.assign(particle, initParticle(index));
        } else {
          // Update physics
          particle.velocity.add(
            particle.acceleration.clone().multiplyScalar(delta)
          );
          particle.position.add(particle.velocity.clone().multiplyScalar(delta));
        }
      });
    },
    [initParticle]
  );

  // Get positions as Float32Array
  const getPositions = useCallback(() => {
    const positions = new Float32Array(count * 3);
    particlesRef.current.forEach((particle, i) => {
      positions[i * 3] = particle.position.x;
      positions[i * 3 + 1] = particle.position.y;
      positions[i * 3 + 2] = particle.position.z;
    });
    return positions;
  }, [count]);

  // Get sizes based on life
  const getSizes = useCallback(() => {
    const sizes = new Float32Array(count);
    particlesRef.current.forEach((particle, i) => {
      const lifeRatio = particle.life / particle.maxLife;
      sizes[i] = particle.size * lifeRatio;
    });
    return sizes;
  }, [count]);

  // Get colors with fade
  const getColors = useCallback(() => {
    const colors = new Float32Array(count * 3);
    particlesRef.current.forEach((particle, i) => {
      const lifeRatio = particle.life / particle.maxLife;
      colors[i * 3] = particle.color.r * lifeRatio;
      colors[i * 3 + 1] = particle.color.g * lifeRatio;
      colors[i * 3 + 2] = particle.color.b * lifeRatio;
    });
    return colors;
  }, [count]);

  // Emit burst of particles
  const emit = useCallback(
    (burstCount: number, position?: THREE.Vector3) => {
      const pos = position || emitterPosition;
      for (let i = 0; i < Math.min(burstCount, count); i++) {
        const particle = particlesRef.current[i];
        Object.assign(particle, {
          ...initParticle(i),
          position: pos.clone(),
        });
      }
    },
    [count, emitterPosition, initParticle]
  );

  return {
    particles: particlesRef.current,
    update,
    getPositions,
    getSizes,
    getColors,
    emit,
  };
}
