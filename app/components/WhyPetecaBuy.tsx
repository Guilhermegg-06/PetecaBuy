"use client";

import { Check, LockKeyhole, ShieldCheck } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { whyBenefits } from "../data/content";
import { FadeIn } from "./ui/FadeIn";

export function WhyPetecaBuy() {
  const reducedMotion = useReducedMotion();

  return (
    <section className="why section" id="qualidade">
      <div className="why__grid section-shell">
        <div className="why__content">
          <FadeIn>
            <p className="section-eyebrow">Escolha com confiança</p>
            <h2>Por que escolher a PetecaBuy?</h2>
          </FadeIn>

          <div className="why__list">
            {whyBenefits.map((benefit, index) => (
              <FadeIn key={benefit.title} delay={index * 0.08}>
                <article>
                  <span><Check size={16} aria-hidden="true" /></span>
                  <div>
                    <h3>{benefit.title}</h3>
                    <p>{benefit.description}</p>
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>

        <motion.div
          className="trust-visual"
          initial={reducedMotion ? false : { opacity: 0, scale: 0.92 }}
          whileInView={reducedMotion ? undefined : { opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.28 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Proteção e confiança"
        >
          <span className="trust-visual__grid" aria-hidden="true" />
          <span className="trust-visual__ring trust-visual__ring--one" aria-hidden="true" />
          <span className="trust-visual__ring trust-visual__ring--two" aria-hidden="true" />
          <motion.div
            className="trust-visual__shield"
            animate={reducedMotion ? undefined : { y: [0, -8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            <ShieldCheck size={112} strokeWidth={1.05} aria-hidden="true" />
            <span><LockKeyhole size={24} aria-hidden="true" /></span>
          </motion.div>
          <div className="trust-chip trust-chip--one">
            <span />
            Compra protegida
          </div>
          <div className="trust-chip trust-chip--two">
            <span />
            Qualidade verificada
          </div>
        </motion.div>
      </div>
    </section>
  );
}
