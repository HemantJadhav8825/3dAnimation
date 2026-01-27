"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Text } from "@react-three/drei";
import { useCinematicScroll } from "@/hooks/useCinematicScroll";

export function Scene12_TheEnd({ active }: { active: boolean }) {
  const { sceneProgress } = useCinematicScroll();
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!active || !group.current) return;
    const progress = sceneProgress.get();
    group.current.position.z = -progress * 20;
  });

  return (
    <group ref={group} visible={active}>
      <Text
        position={[0, 0, -10]}
        fontSize={2}
        color="#000000"
        anchorX="center"
        anchorY="middle"
      >
        VOID
      </Text>
      <mesh position={[0, 0, -11]}>
        <planeGeometry args={[100, 100]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
    </group>
  );
}
