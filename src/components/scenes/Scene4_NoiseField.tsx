"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Text } from "@react-three/drei";

export function Scene4_NoiseField({ active }: { active: boolean }) {
  const group = useRef<THREE.Group>(null);

  const noiseItems = useMemo(() => {
    return Array.from({ length: 500 }).map((_, i) => ({
      position: [
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 20
      ],
      value: Math.floor(Math.random() * 1000).toString()
    }));
  }, []);

  useFrame((state) => {
    if (!active || !group.current) return;
    
    group.current.children.forEach((child, i) => {
      if (child instanceof THREE.Mesh) {
        child.position.y += Math.sin(state.clock.elapsedTime * 10 + i) * 0.05;
        child.scale.setScalar(Math.random() > 0.9 ? 2 : 1);
      }
    });
  });

  return (
    <group ref={group} visible={active}>
      {noiseItems.map((item, i) => (
        <Text
          key={i}
          position={item.position as [number, number, number]}
          fontSize={0.2}
          color="#ff0000" // Tension color
        >
          {item.value}
        </Text>
      ))}
    </group>
  );
}
