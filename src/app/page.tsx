"use client";

import { MotionProvider } from "@/components/motion/MotionProvider";
import { SceneCanvas } from "@/components/canvas/SceneCanvas";
import { CinemaCamera } from "@/components/canvas/CinemaCamera";
import { ClientOnly } from "@/components/motion/ClientOnly";
import { useCinematicScroll } from "@/hooks/useCinematicScroll";

// Scene Imports
import { Scene1_Typogunnel } from "@/components/scenes/Scene1_Typogunnel";
import { Scene2_GridPulse } from "@/components/scenes/Scene2_GridPulse";
import { Scene3_StackedChaos } from "@/components/scenes/Scene3_StackedChaos";
import { Scene4_NoiseField } from "@/components/scenes/Scene4_NoiseField";
import { Scene5_Compressor } from "@/components/scenes/Scene5_Compressor";
import { Scene6_LowTrack } from "@/components/scenes/Scene6_LowTrack";
import { Scene7_TheDrop } from "@/components/scenes/Scene7_TheDrop";
import { Scene8_DigitalRain } from "@/components/scenes/Scene8_DigitalRain";
import { Scene9_InfiniteLoop } from "@/components/scenes/Scene9_InfiniteLoop";
import { Scene10_Shatter } from "@/components/scenes/Scene10_Shatter";
import { Scene11_WhiteVoid } from "@/components/scenes/Scene11_WhiteVoid";
import { Scene12_TheEnd } from "@/components/scenes/Scene12_TheEnd";

function CinematicExperience() {
  const { currentScene } = useCinematicScroll();

  console.log("Current scene:", currentScene);

  return (
    <main className="relative min-h-[1200vh] bg-black text-white selection:bg-white selection:text-black">
      {/* Cinematic 3D Layer */}
      <div className="fixed inset-0 z-0">
        <SceneCanvas>
          <CinemaCamera />
          
          {/* Test mesh to verify 3D rendering */}
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[2, 2, 2]} />
            <meshStandardMaterial color="white" wireframe />
          </mesh>
          
          <Scene1_Typogunnel active={currentScene === 0} />
          <Scene2_GridPulse active={currentScene === 1} />
          <Scene3_StackedChaos active={currentScene === 2} />
          <Scene4_NoiseField active={currentScene === 3} />
          <Scene5_Compressor active={currentScene === 4} />
          <Scene6_LowTrack active={currentScene === 5} />
          <Scene7_TheDrop active={currentScene === 6} />
          <Scene8_DigitalRain active={currentScene === 7} />
          <Scene9_InfiniteLoop active={currentScene === 8} />
          <Scene10_Shatter active={currentScene === 9} />
          <Scene11_WhiteVoid active={currentScene === 10} />
          <Scene12_TheEnd active={currentScene === 11} />
          
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} />
        </SceneCanvas>
      </div>

      {/* DOM Scroll Context (Silent Sound Design) */}
      <div className="relative z-10 pointer-events-none">
        {Array.from({ length: 12 }).map((_, i) => (
          <section key={i} className="h-screen flex items-center justify-center">
            {/* Optional typographic hints for transitions */}
            <div className="text-[20vw] font-black opacity-[0.03] tracking-tight">
              {i + 1 < 10 ? `0${i + 1}` : i + 1}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}

export default function Home() {
  return (
    <ClientOnly>
      <MotionProvider>
        <CinematicExperience />
      </MotionProvider>
    </ClientOnly>
  );
}

