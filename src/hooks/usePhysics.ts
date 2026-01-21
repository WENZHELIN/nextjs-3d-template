"use client";

import { useRef, useCallback } from "react";
import type { RapierRigidBody } from "@react-three/rapier";
import * as THREE from "three";

interface UsePhysicsOptions {
  maxVelocity?: number;
  damping?: number;
}

export function usePhysicsBody(options: UsePhysicsOptions = {}) {
  const { maxVelocity = 10, damping = 0.98 } = options;
  const bodyRef = useRef<RapierRigidBody>(null);

  const applyImpulse = useCallback(
    (impulse: THREE.Vector3 | [number, number, number], wakeUp = true) => {
      if (!bodyRef.current) return;

      const vec =
        impulse instanceof THREE.Vector3
          ? impulse
          : new THREE.Vector3(...impulse);

      bodyRef.current.applyImpulse(vec, wakeUp);
    },
    []
  );

  const applyForce = useCallback(
    (force: THREE.Vector3 | [number, number, number], wakeUp = true) => {
      if (!bodyRef.current) return;

      const vec =
        force instanceof THREE.Vector3 ? force : new THREE.Vector3(...force);

      bodyRef.current.addForce(vec, wakeUp);
    },
    []
  );

  const setVelocity = useCallback(
    (velocity: THREE.Vector3 | [number, number, number]) => {
      if (!bodyRef.current) return;

      const vec =
        velocity instanceof THREE.Vector3
          ? velocity
          : new THREE.Vector3(...velocity);

      // Clamp velocity
      if (vec.length() > maxVelocity) {
        vec.normalize().multiplyScalar(maxVelocity);
      }

      bodyRef.current.setLinvel(vec, true);
    },
    [maxVelocity]
  );

  const getVelocity = useCallback(() => {
    if (!bodyRef.current) return new THREE.Vector3();

    const vel = bodyRef.current.linvel();
    return new THREE.Vector3(vel.x, vel.y, vel.z);
  }, []);

  const getPosition = useCallback(() => {
    if (!bodyRef.current) return new THREE.Vector3();

    const pos = bodyRef.current.translation();
    return new THREE.Vector3(pos.x, pos.y, pos.z);
  }, []);

  const setPosition = useCallback(
    (position: THREE.Vector3 | [number, number, number]) => {
      if (!bodyRef.current) return;

      const vec =
        position instanceof THREE.Vector3
          ? position
          : new THREE.Vector3(...position);

      bodyRef.current.setTranslation(vec, true);
    },
    []
  );

  const getRotation = useCallback(() => {
    if (!bodyRef.current) return new THREE.Quaternion();

    const rot = bodyRef.current.rotation();
    return new THREE.Quaternion(rot.x, rot.y, rot.z, rot.w);
  }, []);

  const setRotation = useCallback(
    (rotation: THREE.Quaternion | THREE.Euler) => {
      if (!bodyRef.current) return;

      let quat: THREE.Quaternion;
      if (rotation instanceof THREE.Euler) {
        quat = new THREE.Quaternion().setFromEuler(rotation);
      } else {
        quat = rotation;
      }

      bodyRef.current.setRotation(quat, true);
    },
    []
  );

  const resetBody = useCallback(
    (
      position: THREE.Vector3 | [number, number, number] = [0, 0, 0],
      rotation: THREE.Quaternion = new THREE.Quaternion()
    ) => {
      if (!bodyRef.current) return;

      const vec =
        position instanceof THREE.Vector3
          ? position
          : new THREE.Vector3(...position);

      bodyRef.current.setTranslation(vec, true);
      bodyRef.current.setRotation(rotation, true);
      bodyRef.current.setLinvel(new THREE.Vector3(0, 0, 0), true);
      bodyRef.current.setAngvel(new THREE.Vector3(0, 0, 0), true);
    },
    []
  );

  const sleep = useCallback(() => {
    bodyRef.current?.sleep();
  }, []);

  const wakeUp = useCallback(() => {
    bodyRef.current?.wakeUp();
  }, []);

  return {
    bodyRef,
    applyImpulse,
    applyForce,
    setVelocity,
    getVelocity,
    getPosition,
    setPosition,
    getRotation,
    setRotation,
    resetBody,
    sleep,
    wakeUp,
  };
}

// Hook for character controller physics
export function useCharacterController(options: {
  speed?: number;
  jumpForce?: number;
  groundCheck?: () => boolean;
} = {}) {
  const { speed = 5, jumpForce = 10, groundCheck } = options;
  const {
    bodyRef,
    applyImpulse,
    setVelocity,
    getVelocity,
    getPosition,
  } = usePhysicsBody();

  const move = useCallback(
    (direction: THREE.Vector3 | [number, number, number]) => {
      const dir =
        direction instanceof THREE.Vector3
          ? direction.clone()
          : new THREE.Vector3(...direction);

      dir.normalize().multiplyScalar(speed);

      const currentVel = getVelocity();
      setVelocity(new THREE.Vector3(dir.x, currentVel.y, dir.z));
    },
    [speed, getVelocity, setVelocity]
  );

  const jump = useCallback(() => {
    const isGrounded = groundCheck ? groundCheck() : true;
    if (isGrounded) {
      applyImpulse(new THREE.Vector3(0, jumpForce, 0));
    }
  }, [jumpForce, applyImpulse, groundCheck]);

  return {
    bodyRef,
    move,
    jump,
    getPosition,
    getVelocity,
  };
}
