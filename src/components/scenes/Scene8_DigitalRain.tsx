"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Text } from "@react-three/drei";
import { useCinematicScroll } from "@/hooks/useCinematicScroll";

export function Scene8_DigitalRain({ active }: { active: boolean }) {
  const { sceneProgress } = useCinematicScroll();
  const group = useRef<THREE.Group>(null);

  const streams = useMemo(() => {
    return Array.from({ length: 100 }).map((_, i) => ({
      position: [(Math.random() - 0.5) * 30, 10, (Math.random() - 0.5) * 10],
      speed: 0.1 + Math.random() * 0.5
    }));
  }, []);

  useFrame((state) => {
    if (!active || !group.current) return;
    
    group.current.children.forEach((child, i) => {
      child.position.y -= streams[i].speed;
      if (child.position.y < -10) child.position.y = 10;
    });
  });

  return (
    <group ref={group} visible={active}>
      {streams.map((stream, i) => (
        <Text
          key={i}
          position={stream.position as [number, number, number]}
          fontSize={0.5}
          color="#ffffff"
        >
          {String.fromCharCode(0x30A0 + Math.random() * 96)}
        </Text>
      ))}
    </group>
  );
}
