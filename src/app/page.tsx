import { MotionProvider } from "@/components/motion/MotionProvider";
import { SceneCanvas } from "@/components/canvas/SceneCanvas";
import { CameraRig } from "@/components/canvas/CameraRig";
import { Scene1 } from "@/components/scenes/Scene1";
import { Scene2 } from "@/components/scenes/Scene2";
import { Scene3 } from "@/components/scenes/Scene3";
import { ClientOnly } from "@/components/motion/ClientOnly";

export default function Home() {
  return (
    <ClientOnly>
      <MotionProvider>
        <main className="relative min-h-[500vh] bg-transparent text-white">
          {/* Cinematic 3D Layer */}
          <SceneCanvas>
            <CameraRig />
            <Scene1 />
            <Scene2 />
            <Scene3 />
          </SceneCanvas>

          {/* DOM Content Layer for Scroll Context */}
          <div className="relative z-10">
            <section className="h-screen flex items-center justify-center">
              <h1 className="text-6xl font-bold tracking-tighter opacity-0">CURIOSITY</h1>
            </section>
            <section className="h-screen flex items-center justify-center">
              <h1 className="text-6xl font-bold tracking-tighter opacity-0">TENSION</h1>
            </section>
            <section className="h-screen flex items-center justify-center">
               <h1 className="text-6xl font-bold tracking-tighter opacity-0">RELEASE</h1>
            </section>
            <section className="h-[200vh]" />
          </div>
        </main>
      </MotionProvider>
    </ClientOnly>
  );
}
