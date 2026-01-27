"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Text } from "@react-three/drei";
import { useCinematicScroll } from "@/hooks/useCinematicScroll";

export function Scene1_Typogunnel({ active }: { active: boolean }) {
  const { sceneProgress, scrollVelocity } = useCinematicScroll();
  const group = useRef<THREE.Group>(null);

  const characters = useMemo(() => {
    return Array.from({ length: 150 }).map((_, i) => ({
      position: [
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 10,
        -i * 2
      ],
      text: Math.random() > 0.5 ? "CURIOSITY" : "SEARCH",
      color: "#ffffff"
    }));
  }, []);

  useFrame((state) => {
    if (!active || !group.current) return;
    
    const v = scrollVelocity.get();
    group.current.position.z = sceneProgress.get() * 200;
    
    group.current.children.forEach((child, i) => {
      if (child instanceof THREE.Mesh) {
        child.rotation.z += 0.01 + Math.abs(v) * 0.1;
      }
    });
  });

  return (
    <group ref={group} visible={active}>
      {characters.map((char, i) => (
        <Text
          key={i}
          position={char.position as [number, number, number]}
          fontSize={0.5}
          color={char.color}
          anchorX="center"
          anchorY="middle"
        >
          {char.text}
        </Text>
      ))}
    </group>
  );
}
