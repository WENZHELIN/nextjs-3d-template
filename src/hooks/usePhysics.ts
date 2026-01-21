"use client";

import { useRef, useCallback } from "react";
import { type RapierRigidBody } from "@react-three/rapier";
import * as THREE from "three";

export function usePhysics() {
  const rigidBodyRefs = useRef<Map<string, RapierRigidBody>>(new Map());

  // Register a rigid body
  const registerBody = useCallback((id: string, body: RapierRigidBody) => {
    rigidBodyRefs.current.set(id, body);
  }, []);

  // Unregister a rigid body
  const unregisterBody = useCallback((id: string) => {
    rigidBodyRefs.current.delete(id);
  }, []);

  // Get a rigid body by id
  const getBody = useCallback((id: string) => {
    return rigidBodyRefs.current.get(id);
  }, []);

  // Apply impulse to a body
  const applyImpulse = useCallback(
    (id: string, impulse: THREE.Vector3, point?: THREE.Vector3) => {
      const body = rigidBodyRefs.current.get(id);
      if (body) {
        if (point) {
          body.applyImpulseAtPoint(
            { x: impulse.x, y: impulse.y, z: impulse.z },
            { x: point.x, y: point.y, z: point.z },
            true
          );
        } else {
          body.applyImpulse({ x: impulse.x, y: impulse.y, z: impulse.z }, true);
        }
      }
    },
    []
  );

  // Apply torque impulse to a body
  const applyTorqueImpulse = useCallback(
    (id: string, torque: THREE.Vector3) => {
      const body = rigidBodyRefs.current.get(id);
      if (body) {
        body.applyTorqueImpulse(
          { x: torque.x, y: torque.y, z: torque.z },
          true
        );
      }
    },
    []
  );

  // Set linear velocity
  const setLinearVelocity = useCallback(
    (id: string, velocity: THREE.Vector3) => {
      const body = rigidBodyRefs.current.get(id);
      if (body) {
        body.setLinvel({ x: velocity.x, y: velocity.y, z: velocity.z }, true);
      }
    },
    []
  );

  // Set angular velocity
  const setAngularVelocity = useCallback(
    (id: string, velocity: THREE.Vector3) => {
      const body = rigidBodyRefs.current.get(id);
      if (body) {
        body.setAngvel({ x: velocity.x, y: velocity.y, z: velocity.z }, true);
      }
    },
    []
  );

  // Reset body position and velocity
  const resetBody = useCallback(
    (
      id: string,
      position: THREE.Vector3,
      rotation?: THREE.Quaternion
    ) => {
      const body = rigidBodyRefs.current.get(id);
      if (body) {
        body.setTranslation(
          { x: position.x, y: position.y, z: position.z },
          true
        );
        if (rotation) {
          body.setRotation(
            { x: rotation.x, y: rotation.y, z: rotation.z, w: rotation.w },
            true
          );
        }
        body.setLinvel({ x: 0, y: 0, z: 0 }, true);
        body.setAngvel({ x: 0, y: 0, z: 0 }, true);
      }
    },
    []
  );

  // Get body position
  const getPosition = useCallback((id: string): THREE.Vector3 | null => {
    const body = rigidBodyRefs.current.get(id);
    if (body) {
      const translation = body.translation();
      return new THREE.Vector3(translation.x, translation.y, translation.z);
    }
    return null;
  }, []);

  // Get body rotation
  const getRotation = useCallback((id: string): THREE.Quaternion | null => {
    const body = rigidBodyRefs.current.get(id);
    if (body) {
      const rotation = body.rotation();
      return new THREE.Quaternion(rotation.x, rotation.y, rotation.z, rotation.w);
    }
    return null;
  }, []);

  return {
    registerBody,
    unregisterBody,
    getBody,
    applyImpulse,
    applyTorqueImpulse,
    setLinearVelocity,
    setAngularVelocity,
    resetBody,
    getPosition,
    getRotation,
  };
}
