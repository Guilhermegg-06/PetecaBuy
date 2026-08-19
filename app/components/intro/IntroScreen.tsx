"use client";

import { motion } from "framer-motion";
import { BrandLogo } from "./BrandLogo";
import { IntroProgress } from "./IntroProgress";

export function IntroScreen({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <motion.section
      className="intro-screen intro-screen--brand"
      aria-label="Entrada PetecaBuy"
      initial={reducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{
        duration: reducedMotion ? 0.18 : 0.55,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <div className="intro-screen__brand-content">
        <BrandLogo reducedMotion={reducedMotion} />
        <IntroProgress reducedMotion={reducedMotion} />
      </div>
    </motion.section>
  );
}
