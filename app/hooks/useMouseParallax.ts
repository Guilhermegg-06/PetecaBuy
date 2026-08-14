"use client";

import { useEffect } from "react";
import { useMotionValue, useReducedMotion, useSpring } from "framer-motion";

export function useMouseParallax() {
  const reducedMotion = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 70, damping: 24, mass: 0.35 });
  const y = useSpring(rawY, { stiffness: 70, damping: 24, mass: 0.35 });

  useEffect(() => {
    if (reducedMotion || typeof window === "undefined") return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const handlePointerMove = (event: PointerEvent) => {
      rawX.set(event.clientX / window.innerWidth - 0.5);
      rawY.set(event.clientY / window.innerHeight - 0.5);
    };

    const reset = () => {
      rawX.set(0);
      rawY.set(0);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", reset);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", reset);
    };
  }, [rawX, rawY, reducedMotion]);

  return { x, y, reducedMotion: Boolean(reducedMotion) };
}
