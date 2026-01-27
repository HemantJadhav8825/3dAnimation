"use client";

import { useRef, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useCinematicScroll } from "@/hooks/useCinematicScroll";

export function CinemaCamera() {
  const { camera } = useThree();
  const { currentScene, sceneProgress, scrollVelocity } = useCinematicScroll();
  const targetPos = useRef(new THREE.Vector3(0, 0, 5));
  const targetLookAt = useRef(new THREE.Vector3(0, 0, 0));

  useFrame((state, delta) => {
    // Basic cinematic shake based on velocity
    const velocityFactor = Math.abs(scrollVelocity.get()) * 5;
    const shake = new THREE.Vector3(
      (Math.random() - 0.5) * velocityFactor * 0.1,
      (Math.random() - 0.5) * velocityFactor * 0.1,
      0
    );

    // Hard scene-based logic for camera positioning
    switch (currentScene) {
      case 0: // The Descent
        targetPos.current.set(0, 0, 5);
        targetPos.current.z = 5 - sceneProgress.get() * 20;
        break;
      case 1: // Grid Pulse
        targetPos.current.set(Math.sin(sceneProgress.get() * Math.PI) * 4, Math.cos(sceneProgress.get() * Math.PI) * 2, 8);
        targetLookAt.current.set(0, 0, 0);
        break;
      case 2: // Stacked Chaos
        targetPos.current.set(0, sceneProgress.get() * 10, 15);
        targetLookAt.current.set(0, 0, -5);
        break;
      case 3: // Noise Field
        targetPos.current.set((Math.random() - 0.5) * 5, (Math.random() - 0.5) * 5, 10);
        break;
      case 4: // Compressor
        targetPos.current.set(sceneProgress.get() * 20, 0, 10);
        targetLookAt.current.set(0, 0, 0);
        break;
      case 5: // Low Track
        targetPos.current.set(0, -3, 10 - sceneProgress.get() * 20);
        targetLookAt.current.set(0, -5, -20);
        break;
      case 6: // The Drop (Scene 7)
        targetPos.current.set(0, 0, 20 - sceneProgress.get() * 40);
        targetLookAt.current.set(0, 0, 0);
        break;
      case 7: // Digital Rain
        targetPos.current.set(0, 0, 10);
        targetLookAt.current.set(0, Math.sin(state.clock.elapsedTime) * 5, 0);
        break;
      case 8: // Infinite Loop
        targetPos.current.set(0, 0, 5 + sceneProgress.get() * 10);
        break;
      case 9: // Shatter
        targetPos.current.set(0, 0, 15);
        targetLookAt.current.set(Math.sin(sceneProgress.get() * 10), 0, 0);
        break;
      case 10: // White Void
        targetPos.current.set(0, 0, 1 + sceneProgress.get() * 100);
        break;
      case 11: // The End
        targetPos.current.set(0, 0, 5);
        targetLookAt.current.set(0, 0, -10);
        break;
      default:
        targetPos.current.z = 10;
    }

    camera.position.lerp(targetPos.current.clone().add(shake), 0.1);
    camera.lookAt(targetLookAt.current);
  });

  return null;
}
