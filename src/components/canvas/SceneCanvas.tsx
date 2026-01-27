"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";

export const SceneCanvas = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="fixed top-0 left-0 w-full h-full z-[-1] pointer-events-none bg-black">
      <Canvas
        shadows
        gl={{ antialias: true, stencil: false, depth: true }}
        camera={{ position: [0, 0, 10], fov: 45 }}
      >
        <Suspense fallback={null}>
          {children}
        </Suspense>
      </Canvas>
    </div>
  );
};
