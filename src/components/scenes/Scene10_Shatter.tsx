"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useCinematicScroll } from "@/hooks/useCinematicScroll";

export function Scene10_Shatter({ active }: { active: boolean }) {
  const { sceneProgress, scrollVelocity } = useCinematicScroll();
  const group = useRef<THREE.Group>(null);

  const shards = useMemo(() => {
    return Array.from({ length: 200 }).map((_, i) => ({
      position: [(Math.random() - 0.5) * 5, (Math.random() - 0.5) * 5, (Math.random() - 0.5) * 5],
      direction: new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).normalize()
    }));
  }, []);

  useFrame((state) => {
    if (!active || !group.current) return;
    
    const progress = sceneProgress.get();
    const v = Math.abs(scrollVelocity.get());
    
    group.current.children.forEach((child, i) => {
      const shard = shards[i];
      child.position.add(shard.direction.clone().multiplyScalar(progress * 10 * v));
      child.rotation.x += 0.1;
    });
  });

  return (
    <group ref={group} visible={active}>
      {shards.map((shard, i) => (
        <mesh key={i} position={shard.position as [number, number, number]}>
          <boxGeometry args={[0.2, 0.2, 0.2]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
      ))}
    </group>
  );
}
