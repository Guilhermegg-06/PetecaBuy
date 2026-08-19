"use client";

/* eslint-disable @next/next/no-img-element -- direct static assets avoid the vinext fetchAsset adapter */

import { motion, useReducedMotion } from "framer-motion";
import { BrandStatement } from "./BrandStatement";
import { IntroScreen } from "./IntroScreen";

export function AppIntro() {
  const reducedMotion = Boolean(useReducedMotion());

  return (
    <main className="intro-experience">
      <IntroScreen reducedMotion={reducedMotion} />
      <BrandStatement reducedMotion={reducedMotion} />

      <section className="landing-placeholder" aria-label="Próxima etapa da landing page">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <img
            src="/assets/logo/petecabuy-icon.png"
            width={54}
            height={54}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            draggable={false}
          />
          <p>A landing PetecaBuy começa na próxima etapa.</p>
        </motion.div>
      </section>
    </main>
  );
}
