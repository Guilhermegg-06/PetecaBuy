"use client";

import { motion } from "framer-motion";

export function IntroProgress({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <div
      className="intro-progress"
      role="progressbar"
      aria-label="Carregando experiência PetecaBuy"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={100}
    >
      <motion.span
        initial={reducedMotion ? false : { scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{
          duration: reducedMotion ? 0.01 : 1.15,
          delay: reducedMotion ? 0 : 1.02,
          ease: [0.22, 1, 0.36, 1],
        }}
      />
    </div>
  );
}
