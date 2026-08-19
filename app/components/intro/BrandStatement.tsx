"use client";

/* eslint-disable @next/next/no-img-element -- direct static assets avoid the vinext fetchAsset adapter */

import { motion } from "framer-motion";

const words = [
  { text: "PRÁTICO", accent: false },
  { text: "RÁPIDO", accent: true },
  { text: "CONFIÁVEL", accent: false },
];

export function BrandStatement({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <motion.section
      className="intro-screen intro-screen--statement"
      aria-label="Manifesto PetecaBuy: prático, rápido e confiável"
      initial={reducedMotion ? false : { opacity: 0, x: 28 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{
        duration: reducedMotion ? 0.18 : 0.5,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <motion.h1
        className="brand-statement__words"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.45 }}
        variants={{
          hidden: {},
          visible: {
            transition: {
              delayChildren: reducedMotion ? 0 : 0.12,
              staggerChildren: reducedMotion ? 0 : 0.2,
            },
          },
        }}
      >
        {words.map((word) => (
          <motion.span
            className={word.accent ? "is-accent" : undefined}
            key={word.text}
            variants={{
              hidden: reducedMotion
                ? { opacity: 1 }
                : { opacity: 0, x: -140 },
              visible: {
                opacity: 1,
                x: 0,
                transition: {
                  duration: reducedMotion ? 0.01 : 0.72,
                  ease: [0.22, 1, 0.36, 1],
                },
              },
            }}
          >
            {word.text}
          </motion.span>
        ))}
      </motion.h1>

      <motion.div
        className="brand-statement__symbol-entry"
        initial={
          reducedMotion
            ? false
            : { x: 140, opacity: 0, scale: 0.94 }
        }
        whileInView={{ x: 0, opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{
          duration: reducedMotion ? 0.01 : 0.95,
          delay: reducedMotion ? 0 : 0.3,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <motion.div
          className="brand-statement__symbol"
          animate={reducedMotion ? undefined : { y: [0, -6, 0] }}
          transition={{
            duration: 5,
            delay: 1.1,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <img
            src="/assets/logo/petecabuy-icon.png"
            alt="Símbolo oficial da PetecaBuy"
            fetchPriority="high"
            decoding="async"
            draggable={false}
          />
        </motion.div>
      </motion.div>
    </motion.section>
  );
}
