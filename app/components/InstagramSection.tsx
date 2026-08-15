"use client";

import Image from "next/image";
import { Camera, ExternalLink } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { instagramTiles } from "../data/content";

export function InstagramSection() {
  const reducedMotion = useReducedMotion();

  return (
    <motion.section className="info-panel instagram-panel" initial={reducedMotion ? false : { opacity: 0, y: 24 }} whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.14 }}>
      <h2>Siga a <span>PetecaBuy</span></h2>
      <p>Acompanhe novidades, dicas e lançamentos.</p>
      <div className="instagram-panel__body">
        <div className="instagram-profile">
          <div className="instagram-profile__brand">
            <span><Image src="/assets/logo/petecabuy-icon.png" width={46} height={46} alt="" /></span>
            <div><strong>@petecabuy</strong><small><b>132</b> publicações · <b>8,9 mil</b> seguidores</small></div>
          </div>
          <a href="https://www.instagram.com/petecabuy/" target="_blank" rel="noreferrer"><Camera size={15} /> Seguir no Instagram</a>
        </div>
        <div className="instagram-mini-grid">
          {instagramTiles.map((tile) => <a key={tile} href="https://www.instagram.com/petecabuy/" target="_blank" rel="noreferrer" aria-label="Ver PetecaBuy no Instagram"><span className={`product-sprite product-sprite--${tile}`} /><ExternalLink size={12} /></a>)}
        </div>
      </div>
    </motion.section>
  );
}
