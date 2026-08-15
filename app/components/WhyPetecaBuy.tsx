"use client";

import { LockKeyhole, ShieldCheck } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { whyBenefits } from "../data/content";

export function WhyPetecaBuy() {
  const reducedMotion = useReducedMotion();

  return (
    <motion.section className="info-panel why-panel" id="qualidade" initial={reducedMotion ? false : { opacity: 0, y: 24 }} whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
      <h2>Por que escolher a <span>PetecaBuy?</span></h2>
      <div className="why-panel__body">
        <div className="why-panel__list">
          {whyBenefits.map((benefit, index) => (
            <article key={benefit.title}>
              <span className="why-panel__number">0{index + 1}</span>
              <div><h3>{benefit.title}</h3><p>{benefit.description}</p></div>
            </article>
          ))}
        </div>
        <motion.div className="trust-shield" animate={reducedMotion ? undefined : { y: [0, -6, 0] }} transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}>
          <span className="trust-shield__ring" />
          <ShieldCheck size={112} strokeWidth={1.05} />
          <i><LockKeyhole size={23} /></i>
        </motion.div>
      </div>
    </motion.section>
  );
}
