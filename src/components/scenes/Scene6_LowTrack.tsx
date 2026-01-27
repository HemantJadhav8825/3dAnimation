"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Text } from "@react-three/drei";
import { useCinematicScroll } from "@/hooks/useCinematicScroll";

export function Scene6_LowTrack({ active }: { active: boolean }) {
  const { sceneProgress } = useCinematicScroll();
  const group = useRef<THREE.Group>(null);

  const fields = useMemo(() => {
    return Array.from({ length: 50 }).map((_, i) => ({
      position: [
        (Math.random() - 0.5) * 40,
        -5,
        -i * 5
      ],
      text: "TENSION"
    }));
  }, []);

  useFrame(() => {
    if (!active || !group.current) return;
    group.current.position.z = sceneProgress.get() * 100;
  });

  return (
    <group ref={group} visible={active}>
      {fields.map((field, i) => (
        <Text
          key={i}
          position={field.position as [number, number, number]}
          rotation={[-Math.PI / 2, 0, 0]}
          fontSize={4}
          color="#333"
        >
          {field.text}
        </Text>
      ))}
      <gridHelper args={[100, 100, "#444", "#111"]} position={[0, -5.1, 0]} />
    </group>
  );
}
