"use client";

import type { MotionValue } from "framer-motion";
import { motion, useTransform } from "framer-motion";
import type { orbitProducts } from "../data/content";

type OrbitProduct = (typeof orbitProducts)[number];

export function FloatingProduct({
  product,
  index,
  mouseX,
  mouseY,
  reducedMotion,
}: {
  product: OrbitProduct;
  index: number;
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
  reducedMotion: boolean;
}) {
  const depth = 18 + index * 5;
  const x = useTransform(mouseX, (value) => value * depth);
  const y = useTransform(mouseY, (value) => value * depth);
  const Icon = product.icon;

  return (
    <motion.div
      className={"floating-product floating-product--" + (index + 1)}
      style={{ x, y }}
      initial={reducedMotion ? false : { opacity: 0, scale: 0.7 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7, delay: 0.35 + index * 0.1 }}
    >
      <motion.div
        className="floating-product__surface"
        animate={
          reducedMotion
            ? undefined
            : {
                y: [0, -(9 + (index % 3) * 4), 0],
                rotate: [-1.5, 1.5 + (index % 2), -1.5],
              }
        }
        transition={{
          duration: 4.8 + index * 0.55,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        data-placeholder={product.placeholder}
      >
        <Icon size={index % 2 === 0 ? 34 : 29} strokeWidth={1.45} aria-hidden="true" />
        <span>{product.name}</span>
      </motion.div>
    </motion.div>
  );
}
