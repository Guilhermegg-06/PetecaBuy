"use client";

import { Play } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { AnimatedBackground } from "./ui/AnimatedBackground";
import { BenefitsBar } from "./BenefitsBar";
import { Button } from "./ui/Button";
import { ProductOrbit } from "./ProductOrbit";

const container = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.14,
      staggerChildren: 0.11,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 34 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function Hero() {
  const reducedMotion = useReducedMotion();

  return (
    <section className="hero" id="inicio">
      <AnimatedBackground />
      <div className="hero__inner">
        <motion.div
          className="hero__content"
          variants={container}
          initial={reducedMotion ? false : "hidden"}
          animate="visible"
        >
          <motion.p className="hero__eyebrow" variants={item}>
            <span />
            Tecnologia <i /> Qualidade <i /> Confiança
          </motion.p>

          <motion.h1 variants={item}>
            Tecnologia que simplifica.
            <span>Produtos que fazem a <em>diferença.</em></span>
          </motion.h1>

          <motion.p className="hero__description" variants={item}>
            Praticidade, desempenho e inovação em produtos selecionados para
            transformar o seu dia a dia.
          </motion.p>

          <motion.div className="hero__actions" variants={item}>
            <Button href="#produtos">Conheça os produtos</Button>
            <Button href="#sobre" variant="ghost" showArrow={false}>
              <Play size={15} fill="currentColor" aria-hidden="true" />
              Sobre a PetecaBuy
            </Button>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero__visual"
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.18 }}
        >
          <ProductOrbit />
        </motion.div>

        <motion.div
          className="hero__benefits"
          initial={reducedMotion ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.85 }}
        >
          <BenefitsBar />
        </motion.div>
      </div>
    </section>
  );
}
