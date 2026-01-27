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
        font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hjp-Ek-_eeA.woff"
      >
        CURIOSITY
      </Text>
      {/* Dense typographic noise around - 100 elements */}
      {[...Array(100)].map((_, i) => (
          <Text
            key={i}
            position={[
              (Math.random() - 0.5) * 60,
              (Math.random() - 0.5) * 60,
              (Math.random() - 0.5) * 100
            ]}
            fontSize={Math.random() * 0.5}
            color={i % 2 === 0 ? "red" : "white"}
            fillOpacity={0.7}
            font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hjp-Ek-_eeA.woff"
          >
          {Math.random().toString(36).substring(7).toUpperCase()}
        </Text>
      ))}
    </group>
  );
};
