"use client";

import { Play } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

export function ProductShowcase() {
  const reducedMotion = useReducedMotion();

  return (
    <motion.section className="info-panel showcase-panel" id="sobre" initial={reducedMotion ? false : { opacity: 0, y: 24 }} whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.07 }}>
      <h2>Nossos produtos em ação</h2>
      <p>Tecnologia que se conecta com o seu estilo de vida.</p>
      <div className="showcase-media">
        <div className="showcase-media__art" aria-hidden="true" />
        <button type="button" aria-label="Reproduzir apresentação dos produtos"><Play size={24} fill="currentColor" /></button>
        <span>0:00 / 0:30</span>
      </div>
    </motion.section>
  );
}
