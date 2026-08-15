"use client";

import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import type { categories } from "../data/content";

type Category = (typeof categories)[number];

export function CategoryCard({ category, index }: { category: Category; index: number }) {
  const reducedMotion = useReducedMotion();
  const Icon = category.icon;

  return (
    <motion.article
      className="category-card"
      initial={reducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.045 }}
      whileHover={reducedMotion ? undefined : { y: -4 }}
    >
      <div className="category-card__heading"><span><Icon size={15} /></span><h2>{category.title}</h2></div>
      <p>{category.description}</p>
      <div className={`product-sprite product-sprite--${category.sprite}`} aria-hidden="true" />
      <a href="#contato">Ver produtos <ArrowRight size={13} /></a>
    </motion.article>
  );
}
