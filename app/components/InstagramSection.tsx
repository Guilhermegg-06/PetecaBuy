"use client";

import { Camera as InstagramIcon } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { instagramPlaceholders } from "../data/content";
import { Button } from "./ui/Button";
import { FadeIn } from "./ui/FadeIn";

export function InstagramSection() {
  const reducedMotion = useReducedMotion();

  return (
    <section className="instagram-section section">
      <div className="instagram-section__grid section-shell">
        <FadeIn className="instagram-section__content">
          <span className="instagram-handle"><InstagramIcon size={18} /> @petecabuy</span>
          <h2>Siga a PetecaBuy</h2>
          <p>Novidades, produtos, ofertas e tecnologia para deixar sua rotina mais prática.</p>
          <ul>
            <li>Novidades</li>
            <li>Produtos</li>
            <li>Ofertas</li>
            <li>Tecnologia</li>
          </ul>
          <Button href="https://www.instagram.com/petecabuy/" target="_blank" rel="noreferrer">
            Seguir no Instagram
          </Button>
        </FadeIn>

        <div className="instagram-grid">
          {instagramPlaceholders.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.a
                href="https://www.instagram.com/petecabuy/"
                target="_blank"
                rel="noreferrer"
                key={item.label}
                className="instagram-card"
                data-placeholder="instagram-image"
                initial={reducedMotion ? false : { opacity: 0, scale: 0.92 }}
                whileInView={reducedMotion ? undefined : { opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: index * 0.06 }}
                aria-label={"Ver " + item.label + " no Instagram"}
              >
                <Icon size={34} strokeWidth={1.25} aria-hidden="true" />
                <span>{item.label}</span>
                <i><InstagramIcon size={20} aria-hidden="true" /></i>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
