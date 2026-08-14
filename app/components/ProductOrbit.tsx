"use client";

import Image from "next/image";
import { motion, useTransform } from "framer-motion";
import { orbitProducts } from "../data/content";
import { useMouseParallax } from "../hooks/useMouseParallax";
import { FloatingProduct } from "./FloatingProduct";

export function ProductOrbit() {
  const { x: mouseX, y: mouseY, reducedMotion } = useMouseParallax();
  const centerX = useTransform(mouseX, (value) => value * 8);
  const centerY = useTransform(mouseY, (value) => value * 8);

  return (
    <div className="product-orbit" aria-label="Produtos em torno da marca PetecaBuy">
      <span className="orbit orbit--one" aria-hidden="true" />
      <span className="orbit orbit--two" aria-hidden="true" />
      <span className="orbit orbit--three" aria-hidden="true" />
      <span className="orbit-dot orbit-dot--one" aria-hidden="true" />
      <span className="orbit-dot orbit-dot--two" aria-hidden="true" />

      {orbitProducts.map((product, index) => (
        <FloatingProduct
          key={product.name}
          product={product}
          index={index}
          mouseX={mouseX}
          mouseY={mouseY}
          reducedMotion={reducedMotion}
        />
      ))}

      <motion.div
        className="orbit-core"
        style={{ x: centerX, y: centerY }}
        initial={reducedMotion ? false : { opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.span
          className="orbit-core__halo"
          animate={reducedMotion ? undefined : { scale: [1, 1.06, 1], opacity: [0.45, 0.75, 0.45] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          aria-hidden="true"
        />
        <Image
          src="/assets/logo/petecabuy-icon.png"
          width={190}
          height={190}
          priority
          alt="Símbolo oficial da PetecaBuy"
        />
        <strong>Peteca<span>Buy</span></strong>
      </motion.div>
    </div>
  );
}
