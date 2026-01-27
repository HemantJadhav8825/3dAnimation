"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import * as THREE from "three";

import { useScrollVelocity } from "@/hooks/useScrollVelocity";

export const CameraRig = () => {
  const { camera } = useThree();
  const scrollPosition = useRef(0);
  const velocity = useScrollVelocity();
  const targetCameraPos = useRef(new THREE.Vector3(0, 0, 10));
  const targetCameraLookAt = useRef(new THREE.Vector3(0, 0, 0));

  useEffect(() => {
    const handleScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      scrollPosition.current = window.scrollY / maxScroll;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useFrame((state, delta) => {
    const p = scrollPosition.current;
    const v = velocity.current;

    // SCENE 1: Curiosity (0.0 - 0.3)
    // Macro movement, slow dolly in. Velocity adds subtle focal jitter.
    if (p <= 0.3) {
      const t = p / 0.3;
      targetCameraPos.current.set(
        Math.sin(p * 2) * 0.5, 
        Math.cos(p * 2) * 0.5, 
        THREE.MathUtils.lerp(10, 2, t)
      );
      targetCameraLookAt.current.set(0, 0, 0);
    } 
    // DROP 1: Tension (0.3 - 0.6)
    // Extreme zoom-through. Velocity increases FOV for "speed" effect.
    else if (p <= 0.6) {
      const t = (p - 0.3) / 0.3;
      targetCameraPos.current.set(0, 0, THREE.MathUtils.lerp(2, -15, t));
      targetCameraLookAt.current.set(0, 0, -20);
      
      // Dynamic FOV shift based on velocity (90-140 BPM range feel)
      if (camera instanceof THREE.PerspectiveCamera) {
        camera.fov = THREE.MathUtils.lerp(45, 90, Math.min(v * 2, 1));
        camera.updateProjectionMatrix();
      }
    }
    // SCENE 3: Release (0.6 - 1.0)
    else {
      const t = (p - 0.6) / 0.4;
      targetCameraPos.current.set(10 * Math.sin(t), 5 * Math.cos(t), THREE.MathUtils.lerp(-15, 20, t));
      targetCameraLookAt.current.set(0, 0, 0);
      
      // Gradually reset FOV
      if (camera instanceof THREE.PerspectiveCamera) {
        camera.fov = THREE.MathUtils.lerp(camera.fov, 45, 0.1);
        camera.updateProjectionMatrix();
      }
    }

    // Apply interaction physics: Mass and Inertia
    // Using a smaller lerp factor for high "mass" feel
    const lerpFactor = v > 0.5 ? 0.05 : 0.15; 
    camera.position.lerp(targetCameraPos.current, lerpFactor);
    
    const currentLookAt = new THREE.Vector3();
    camera.getWorldDirection(currentLookAt);
    currentLookAt.add(camera.position);

    const nextLookAt = currentLookAt.lerp(targetCameraLookAt.current, 0.1);
    camera.lookAt(nextLookAt);
  });

  return null;
};
