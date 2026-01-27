"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useCinematicScroll } from "@/hooks/useCinematicScroll";

export function Scene3_StackedChaos({ active }: { active: boolean }) {
  const { sceneProgress, scrollVelocity } = useCinematicScroll();
  const group = useRef<THREE.Group>(null);

  const cards = useMemo(() => {
    return Array.from({ length: 300 }).map((_, i) => ({
      position: [
        (Math.random() - 0.5) * 15,
        (Math.random() - 0.5) * 15,
        -i * 0.2
      ],
      rotation: [0, 0, Math.random() * Math.PI],
      color: i % 2 === 0 ? "#ffffff" : "#111111"
    }));
  }, []);

  useFrame((state) => {
    if (!active || !group.current) return;
    
    const v = scrollVelocity.get();
    const progress = sceneProgress.get();
    
    group.current.position.z = progress * 60;
    
    group.current.children.forEach((child, i) => {
      child.rotation.z += (v * 2) + Math.sin(state.clock.elapsedTime + i) * 0.01;
    });
  });

  return (
    <group ref={group} visible={active}>
      {cards.map((card, i) => (
        <mesh 
          key={i} 
          position={card.position as [number, number, number]}
          rotation={card.rotation as [number, number, number]}
        >
          <planeGeometry args={[2, 3]} />
          <meshBasicMaterial color={card.color} transparent opacity={0.8} />
        </mesh>
      ))}
    </group>
  );
}
