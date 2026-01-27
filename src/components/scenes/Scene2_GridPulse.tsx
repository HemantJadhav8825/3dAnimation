"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useCinematicScroll } from "@/hooks/useCinematicScroll";

export function Scene2_GridPulse({ active }: { active: boolean }) {
  const { sceneProgress, bpm } = useCinematicScroll();
  const group = useRef<THREE.Group>(null);

  const gridItems = useMemo(() => {
    const count = 20;
    const items = [];
    for (let x = -count / 2; x < count / 2; x++) {
      for (let y = -count / 2; y < count / 2; y++) {
        items.push([x * 1.5, y * 1.5, 0]);
      }
    }
    return items;
  }, []);

  useFrame((state) => {
    if (!active || !group.current) return;
    
    const time = state.clock.elapsedTime;
    const currentBpm = bpm.get();
    const beat = (time * (currentBpm / 60)) % 1;
    
    group.current.children.forEach((child, i) => {
      const dist = new THREE.Vector3().copy(child.position as any).length();
      const scale = 1 + Math.sin(dist * 0.5 - beat * Math.PI * 2) * 0.5;
      child.scale.setScalar(scale * (1 - sceneProgress.get()));
    });
    
    group.current.rotation.z = sceneProgress.get() * Math.PI;
  });

  return (
    <group ref={group} visible={active}>
      {gridItems.map((pos, i) => (
        <mesh key={i} position={pos as [number, number, number]}>
          <planeGeometry args={[1, 1]} />
          <meshStandardMaterial color="#333" wireframe />
        </mesh>
      ))}
    </group>
  );
}
