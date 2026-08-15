"use client";

import { useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import { Brand } from "./ui/Brand";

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
  useMotionValueEvent(scrollY, "change", (value) => setScrolled(value > 18));

  return (
    <motion.header className={`site-header${scrolled ? " site-header--scrolled" : ""}`} initial={reducedMotion ? false : { opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
      <div className="site-header__inner page-shell">
        <a className="header-brand" href="#inicio" aria-label="PetecaBuy, início" onClick={() => setOpen(false)}><Brand compact /></a>
        <nav className="desktop-nav" aria-label="Navegação principal">
          {links.map((link, index) => <a className={index === 0 ? "is-active" : ""} key={link.href} href={link.href}>{link.label}</a>)}
        </nav>
        <a className="header-cta" href="#sobre">Descubra a PetecaBuy <ArrowRight size={16} /></a>
        <button className="menu-button" type="button" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Fechar menu" : "Abrir menu"} onClick={() => setOpen((value) => !value)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      <motion.nav id="mobile-menu" className="mobile-nav" aria-label="Navegação móvel" initial={false} animate={open ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }} transition={{ duration: reducedMotion ? 0 : 0.22 }}>
        {links.map((link) => <a key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</a>)}
      </motion.nav>
    </motion.header>
  );
}
