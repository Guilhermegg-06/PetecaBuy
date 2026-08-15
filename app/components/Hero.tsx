"use client";

import { ArrowRight, Play } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { heroProofs } from "../data/content";
import { AnimatedBackground } from "./ui/AnimatedBackground";
import { BenefitsBar } from "./BenefitsBar";
import { ProductOrbit } from "./ProductOrbit";

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.62, ease: [0.22, 1, 0.36, 1] as const } },
};

export function Hero() {
  const reducedMotion = useReducedMotion();

  return (
    <section className="hero" id="inicio">
      <AnimatedBackground />
      <div className="hero__inner page-shell">
        <motion.div className="hero__content" variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.09 } } }} initial={reducedMotion ? false : "hidden"} animate="visible">
          <motion.p className="hero__eyebrow" variants={item}>Tecnologia <i /> Qualidade <i /> Confiança</motion.p>
          <motion.h1 variants={item}>Tecnologia que simplifica. Produtos que fazem a <em>diferença.</em></motion.h1>
          <motion.p className="hero__description" variants={item}>Praticidade, desempenho e inovação em produtos selecionados para o seu dia a dia.</motion.p>

          <motion.div className="hero-proof-grid" variants={item}>
            {heroProofs.map((proof) => {
              const Icon = proof.icon;
              return <div key={proof.title}><Icon size={17} /><span>{proof.title}</span></div>;
            })}
          </motion.div>

          <motion.div className="hero__actions" variants={item}>
            <a className="button button--primary" href="#produtos">Conheça os produtos <ArrowRight size={18} /></a>
            <a className="button button--ghost" href="#sobre">Sobre a PetecaBuy <span><Play size={13} fill="currentColor" /></span></a>
          </motion.div>
        </motion.div>

        <div className="hero__visual"><ProductOrbit /></div>
        <div className="hero__benefits"><BenefitsBar /></div>
      </div>
    </section>
  );
}
