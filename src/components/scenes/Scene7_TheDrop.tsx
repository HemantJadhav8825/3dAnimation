"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useCinematicScroll } from "@/hooks/useCinematicScroll";

export function Scene7_TheDrop({ active }: { active: boolean }) {
  const { sceneProgress } = useCinematicScroll();
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!active || !group.current) return;
    
    const progress = sceneProgress.get();
    // Major spatial flip logic
    group.current.rotation.x = progress * Math.PI;
    group.current.scale.setScalar(1 + progress * 10);
  });

  return (
    <group ref={group} visible={active}>
      <mesh>
        <boxGeometry args={[10, 10, 10]} />
        <meshStandardMaterial color="#ffffff" wireframe />
      </mesh>
      {/* Visual noise for the drop */}
      {Array.from({ length: 50 }).map((_, i) => (
        <mesh 
          key={i} 
          position={[(Math.random() - 0.5) * 100, (Math.random() - 0.5) * 100, (Math.random() - 0.5) * 100]}
        >
          <sphereGeometry args={[0.5, 8, 8]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
      ))}
    </group>
  );
}
