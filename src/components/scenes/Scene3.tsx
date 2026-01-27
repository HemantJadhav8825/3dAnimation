"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Text, Float } from "@react-three/drei";

export const Scene3 = () => {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!group.current) return;
    const scroll = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
    // Visible after 65%
    group.current.visible = scroll > 0.65;
  });

  return (
    <group ref={group}>
      <Float speed={5} rotationIntensity={2} floatIntensity={1}>
        <mesh position={[0, 0, -10]}>
          <torusKnotGeometry args={[5, 1.5, 200, 32]} />
          <meshStandardMaterial color="cyan" wireframe />
        </mesh>
      </Float>

      <Text
        position={[0, 6, -5]}
        fontSize={4}
        color="cyan"
        font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hjp-Ek-_eeA.woff"
      >
        RELEASE
      </Text>

      {/* Abstract Gallery Elements */}
      <group position={[0, -5, -20]}>
        {[...Array(40)].map((_, i) => (
          <mesh 
            key={i} 
            position={[(i - 20) * 3, Math.sin(i) * 3, -i]}
            rotation={[Math.random() * Math.PI, Math.random() * Math.PI, 0]}
          >
            <planeGeometry args={[2, 3]} />
            <meshStandardMaterial 
              color={i % 2 === 0 ? "#222" : "#444"} 
              metalness={0.9} 
              roughness={0.1} 
              emissive="cyan"
              emissiveIntensity={1}
            />
          </mesh>
        ))}
      </group>

      <ambientLight intensity={1.5} />
      <pointLight position={[0, 10, 0]} intensity={1000} color="cyan" />
      <directionalLight position={[10, 10, 5]} intensity={5} />
    </group>
  );
};
