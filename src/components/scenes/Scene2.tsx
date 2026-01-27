"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Text, Instances, Instance } from "@react-three/drei";

export const Scene2 = () => {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!group.current) return;
    const scroll = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
    // Visible between 30% and 70%
    group.current.visible = scroll > 0.3 && scroll < 0.7;
    group.current.rotation.y = scroll * 10;
  });

  return (
    <group ref={group}>
      <Instances range={1000}>
        <boxGeometry args={[0.05, 0.05, 0.05]} />
        <meshStandardMaterial color="white" emissive="white" emissiveIntensity={5} />
        {[...Array(1000)].map((_, i) => (
          <Instance
            key={i}
            position={[
              (Math.random() - 0.5) * 50,
              (Math.random() - 0.5) * 50,
              (Math.random() - 0.5) * 100
            ]}
          />
        ))}
      </Instances>
      
      <Text
        position={[0, 0, -10]}
        fontSize={8}
        color="white"
        fontWeight="bold"
        font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hjp-Ek-_eeA.woff"
      >
        TENSION
      </Text>

      {/* Numerical Noise */}
      {[...Array(200)].map((_, i) => (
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
          {(Math.random() * 10000).toFixed(0)}
        </Text>
      ))}
      
      <pointLight position={[0, 0, 5]} intensity={500} color="red" />
      <pointLight position={[5, 5, -5]} intensity={200} color="white" />
    </group>
  );
};
