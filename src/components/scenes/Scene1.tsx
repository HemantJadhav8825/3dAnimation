"use client";

import { Text } from "@react-three/drei";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export const Scene1 = () => {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!group.current) return;
    const scroll = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
    // Only visible in the first 35% of the scroll
    group.current.visible = scroll < 0.35;
    group.current.position.z = THREE.MathUtils.lerp(0, -10, scroll * 3);
  });

  return (
    <group ref={group}>
        <Text
          position={[0, 0, 0]}
          fontSize={2}
          color="white"
          anchorX="center"
          anchorY="middle"
        >
        CURIOSITY
      </Text>
      {/* Dense typographic noise around - 100 elements */}
      {[...Array(100)].map((_, i) => (
        <Text
          key={i}
          position={[
            (Math.random() - 0.5) * 40,
            (Math.random() - 0.5) * 40,
            (Math.random() - 0.5) * 30 - 15
          ]}
          fontSize={Math.random() * 0.5 + 0.1}
          color={i % 5 === 0 ? "white" : "gray"}
          fillOpacity={0.2}
        >
          {Math.random().toString(36).substring(7).toUpperCase()}
        </Text>
      ))}
    </group>
  );
};
