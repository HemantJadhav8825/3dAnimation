"use client";

import { useScroll, useVelocity, useTransform, useSpring, MotionValue } from "framer-motion";
import { useEffect, useState } from "react";

export function useCinematicScroll() {
  const { scrollYProgress } = useScroll();
  const scrollVelocity = useVelocity(scrollYProgress);
  
  // Smooth the velocity for BPM mapping
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400
  });

  // Map velocity to BPM (60 - 140)
  const bpm = useTransform(smoothVelocity, [-1, 0, 1], [140, 60, 140]);

  // Scene indexing based on scroll progress (12 scenes)
  const sceneIndex = useTransform(scrollYProgress, [0, 1], [0, 11]);
  
  // Transition trigger (hard cuts)
  const [currentScene, setCurrentScene] = useState(0);
  
  useEffect(() => {
    const unsubscribe = sceneIndex.on("change", (latest) => {
      const index = Math.floor(latest);
      if (index !== currentScene && index >= 0 && index < 12) {
        console.log("Scene transition:", currentScene, "->", index);
        setCurrentScene(index);
      }
    });
    
    return unsubscribe;
  }, [sceneIndex, currentScene]);

  return {
    scrollYProgress,
    scrollVelocity: smoothVelocity,
    bpm,
    currentScene,
    sceneProgress: useTransform(scrollYProgress, (v) => (v * 11) % 1)
  };
}
