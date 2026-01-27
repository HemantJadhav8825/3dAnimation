"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useCinematicScroll } from "@/hooks/useCinematicScroll";

export function Scene11_WhiteVoid({ active }: { active: boolean }) {
  const { sceneProgress } = useCinematicScroll();
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!active || !group.current) return;
    const progress = sceneProgress.get();
    group.current.scale.setScalar(1 + progress * 50);
  });

  return (
    <group ref={group} visible={active}>
      <mesh>
        <sphereGeometry args={[1, 32, 32]} />
        <meshBasicMaterial color="#ffffff" side={THREE.BackSide} />
      </mesh>
    </group>
  );
}
