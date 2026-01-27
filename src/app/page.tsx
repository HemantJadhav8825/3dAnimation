"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { SceneCanvas } from "@/components/canvas/SceneCanvas";
import { CameraRig } from "@/components/canvas/CameraRig";
import { Scene1 } from "@/components/scenes/Scene1";
import { Scene2 } from "@/components/scenes/Scene2";
import { Scene3 } from "@/components/scenes/Scene3";
import { ClientOnly } from "@/components/motion/ClientOnly";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Entrance Animation
    const ctx = gsap.context(() => {
      gsap.to("h1", {
        opacity: 1,
        duration: 2,
        stagger: 0.5,
        ease: "power2.out",
        scrollTrigger: {
          trigger: "section",
          start: "top center",
          end: "bottom center",
          scrub: true,
        }
      });

      // Initially reveal the first header
      gsap.to("h1", {
        opacity: 0.8,
        duration: 3,
        ease: "power4.inOut"
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <ClientOnly>
      <MotionProvider>
        <main ref={containerRef} className="relative min-h-[500vh] bg-transparent text-white">
          {/* Cinematic 3D Layer */}
          <SceneCanvas>
            <CameraRig />
            <Scene1 />
            <Scene2 />
            <Scene3 />
          </SceneCanvas>

          {/* DOM Content Layer for Scroll Context */}
          <div className="relative z-10 pointer-events-none">
            <section className="h-screen flex items-center justify-center">
              <h1 className="text-8xl font-black tracking-tighter opacity-0 scale-90">CURIOSITY</h1>
            </section>
            <section className="h-screen flex items-center justify-center">
              <h1 className="text-8xl font-black tracking-tighter opacity-0 scale-90">TENSION</h1>
            </section>
            <section className="h-screen flex items-center justify-center">
               <h1 className="text-8xl font-black tracking-tighter opacity-0 scale-90">RELEASE</h1>
            </section>
            <section className="h-[200vh]" />
          </div>
        </main>
      </MotionProvider>
    </ClientOnly>
  );
}
