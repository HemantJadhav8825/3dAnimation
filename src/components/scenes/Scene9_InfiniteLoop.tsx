"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useCinematicScroll } from "@/hooks/useCinematicScroll";

export function Scene9_InfiniteLoop({ active }: { active: boolean }) {
  const { sceneProgress } = useCinematicScroll();
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!active || !group.current) return;
    const progress = sceneProgress.get();
    group.current.rotation.y = state.clock.elapsedTime * 0.5;
    group.current.scale.setScalar(1 + Math.sin(progress * Math.PI) * 2);
  });

  return (
    <group ref={group} visible={active}>
      {Array.from({ length: 10 }).map((_, i) => (
        <mesh key={i} rotation={[0, (i / 10) * Math.PI * 2, 0]} position={[0, 0, -5]}>
          <torusGeometry args={[10, 0.1, 16, 100]} />
          <meshBasicMaterial color="#ffffff" wireframe />
        </mesh>
      ))}
    </group>
  );
}
