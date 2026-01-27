"use client";

import { Canvas } from "@react-three/fiber";

export default function TestPage() {
  return (
    <div className="w-full h-screen bg-black">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} />
        <mesh>
          <boxGeometry args={[2, 2, 2]} />
          <meshStandardMaterial color="white" wireframe />
        </mesh>
      </Canvas>
      <div className="fixed top-4 left-4 text-white text-2xl z-50">
        Test: If you see this text and a white cube, 3D is working!
      </div>
    </div>
  );
}
