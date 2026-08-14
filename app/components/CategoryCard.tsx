"use client";

import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import type { categories } from "../data/content";

type Category = (typeof categories)[number];

export function CategoryCard({
  category,
  index,
}: {
  category: Category;
  index: number;
}) {
  const reducedMotion = useReducedMotion();
  const Icon = category.icon;

  return (
    <motion.article
      className="category-card"
      initial={reducedMotion ? false : { opacity: 0, y: 34 }}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      whileHover={reducedMotion ? undefined : { y: -5 }}
    >
      <div className="category-card__top">
        <span>0{index + 1}</span>
        <Icon size={22} strokeWidth={1.7} aria-hidden="true" />
      </div>
      <div className="category-card__visual" data-placeholder="product-image">
        <Icon size={58} strokeWidth={1.1} aria-hidden="true" />
        <span className="category-card__orb" aria-hidden="true" />
      </div>
      <div className="category-card__content">
        <h3>{category.title}</h3>
        <p>{category.description}</p>
        <a href="#contato" aria-label={"Ver produtos de " + category.title}>
          Ver produtos <ArrowRight size={16} aria-hidden="true" />
        </a>
      </div>
    </motion.article>
  );
}
