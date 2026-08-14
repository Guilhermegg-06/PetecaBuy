"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import { Brand } from "./ui/Brand";
import { Button } from "./ui/Button";

const links = [
  { label: "Início", href: "#inicio" },
  { label: "Produtos", href: "#produtos" },
  { label: "Sobre a PetecaBuy", href: "#sobre" },
  { label: "Qualidade", href: "#qualidade" },
  { label: "Contato", href: "#contato" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  const reducedMotion = useReducedMotion();

  useMotionValueEvent(scrollY, "change", (value) => {
    setScrolled(value > 24);
  });

  return (
    <motion.header
      className={"site-header" + (scrolled ? " site-header--scrolled" : "")}
      initial={reducedMotion ? false : { opacity: 0, y: -18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="site-header__inner">
        <a href="#inicio" aria-label="PetecaBuy, início" onClick={() => setOpen(false)}>
          <Brand compact />
        </a>

        <nav className="desktop-nav" aria-label="Navegação principal">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <Button className="header-button" href="#sobre">
          Conheça a PetecaBuy
        </Button>

        <button
          className="menu-button"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      <motion.nav
        id="mobile-menu"
        className="mobile-nav"
        aria-label="Navegação móvel"
        initial={false}
        animate={open ? "open" : "closed"}
        variants={{
          open: { opacity: 1, height: "auto", pointerEvents: "auto" },
          closed: { opacity: 0, height: 0, pointerEvents: "none" },
        }}
        transition={{ duration: reducedMotion ? 0 : 0.25 }}
      >
        {links.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
            {link.label}
          </a>
        ))}
      </motion.nav>
    </motion.header>
  );
}
