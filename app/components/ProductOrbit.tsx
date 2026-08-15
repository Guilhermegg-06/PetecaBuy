"use client";

import Image from "next/image";
import { motion, useReducedMotion, useTransform } from "framer-motion";
import { useMouseParallax } from "../hooks/useMouseParallax";

export function ProductOrbit() {
  const { x, y, reducedMotion: pointerReduced } = useMouseParallax();
  const reducedMotion = useReducedMotion() || pointerReduced;
  const parallaxX = useTransform(x, (value) => value * 13);
  const parallaxY = useTransform(y, (value) => value * 9);

  return (
    <div className="hero-product-scene" aria-label="Tecnologia e produtos PetecaBuy">
      <motion.div className="hero-product-scene__art" style={reducedMotion ? undefined : { x: parallaxX, y: parallaxY }} initial={reducedMotion ? false : { opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
        <Image src="/assets/products/hero-products-v3.png" fill priority sizes="(max-width: 900px) 100vw, 62vw" alt="Headphone, mouse, carregador, power bank, smartwatch e cabo" />
      </motion.div>
      <motion.div className="hero-product-scene__core" initial={reducedMotion ? false : { opacity: 0, scale: 0.72 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.75, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}>
        <span className="core-pulse" aria-hidden="true" />
        <Image src="/assets/logo/petecabuy-icon.png" width={205} height={205} alt="Símbolo oficial da PetecaBuy" />
      </motion.div>
    </div>
  );
}
