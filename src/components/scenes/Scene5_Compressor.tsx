"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useCinematicScroll } from "@/hooks/useCinematicScroll";

export function Scene5_Compressor({ active }: { active: boolean }) {
  const { sceneProgress, scrollVelocity } = useCinematicScroll();
  const group = useRef<THREE.Group>(null);

  const frames = useMemo(() => {
    return Array.from({ length: 100 }).map((_, i) => ({
      position: [i - 50, 0, 0],
      height: 2 + Math.random() * 8
    }));
  }, []);

  useFrame((state) => {
    if (!active || !group.current) return;
    
    const v = Math.abs(scrollVelocity.get());
    const jitter = Math.sin(state.clock.elapsedTime * 50) * v;
    
    group.current.position.x = -sceneProgress.get() * 50;
    
    group.current.children.forEach((child, i) => {
      child.scale.x = 0.1 + v * 5;
      child.position.y = jitter;
    });
  });

  return (
    <group ref={group} visible={active}>
      {frames.map((frame, i) => (
        <mesh key={i} position={frame.position as [number, number, number]}>
          <planeGeometry args={[0.8, frame.height]} />
          <meshBasicMaterial color="#ffffff" wireframe />
        </mesh>
      ))}
    </group>
  );
}
