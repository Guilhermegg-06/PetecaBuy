"use client";

import React, { type ReactNode } from "react";
import Image from "next/image";
import {
  ArrowDown,
  ArrowRight,
  Box,
  Camera as InstagramIcon,
  Check,
  Headphones,
  Heart,
  Home as HomeIcon,
  Laptop,
  LockKeyhole,
  PackageCheck,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Truck,
  Volleyball,
} from "lucide-react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";

const categories = [
  { name: "Tecnologia", note: "Para conectar", icon: Laptop, className: "category-card--blue" },
  { name: "Casa", note: "Para viver melhor", icon: HomeIcon, className: "category-card--light" },
  { name: "Beleza", note: "Para cuidar de você", icon: Sparkles, className: "category-card--white" },
  { name: "Esportes", note: "Para ir mais longe", icon: Volleyball, className: "category-card--navy" },
];

const benefits = [
  {
    number: "01",
    title: "Compra segura",
    description: "Uma experiência clara e protegida do primeiro clique à confirmação.",
    icon: ShieldCheck,
  },
  {
    number: "02",
    title: "Envio rápido",
    description: "Agilidade em cada etapa para o seu pedido seguir sempre em movimento.",
    icon: Truck,
  },
  {
    number: "03",
    title: "Produtos originais",
    description: "Uma seleção pensada para você comprar com mais confiança e tranquilidade.",
    icon: PackageCheck,
  },
  {
    number: "04",
    title: "Atendimento próximo",
    description: "Suporte humano para ajudar antes, durante e depois da sua compra.",
    icon: Headphones,
  },
];

const routeSteps = [
  {
    tag: "01 · ENCONTRE",
    title: "O que combina com você",
    text: "Categorias organizadas e escolhas sem complicação.",
    icon: ShoppingBag,
  },
  {
    tag: "02 · COMPRE",
    title: "Com confiança",
    text: "Informação clara e uma jornada de compra segura.",
    icon: LockKeyhole,
  },
  {
    tag: "03 · RECEBA",
    title: "Do nosso hub até você",
    text: "Seu pedido avança e você acompanha o caminho.",
    icon: Truck,
  },
];

function SpeedBars({ compact = false }: { compact?: boolean }) {
  return (
    <span
      className={compact ? "speed-bars speed-bars--compact" : "speed-bars"}
      aria-hidden="true"
    >
      <span />
      <span />
      <span />
    </span>
  );
}

function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <span className={footer ? "brand brand--footer" : "brand"}>
      <span className="brand-mark">
        <SpeedBars compact />
        <Image
          src="/petecabuy-mark.png"
          width="42"
          height="42"
          alt=""
          aria-hidden="true"
        />
      </span>
      <span className="brand-name">
        Peteca<span>Buy</span>
      </span>
    </span>
  );
}

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 34 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function InstagramLink({
  children,
  className,
}: {
  children: ReactNode;
  className: string;
}) {
  return (
    <motion.a
      className={className}
      href="https://www.instagram.com/petecabuy/"
      target="_blank"
      rel="noreferrer"
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
    >
      {children}
    </motion.a>
  );
}

export default function Home() {
  const reduceMotion = useReducedMotion();
  const routeRef = React.useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    mass: 0.25,
  });
  const { scrollYProgress: routeProgress } = useScroll({
    target: routeRef,
    offset: ["start end", "end start"],
  });
  const packetTop = useTransform(routeProgress, [0.08, 0.9], ["7%", "84%"]);
  const packetRotate = useTransform(routeProgress, [0.08, 0.9], [-7, 8]);
  const firstStepOpacity = useTransform(
    routeProgress,
    [0.08, 0.2, 0.36],
    [0.4, 1, 0.42],
  );
  const secondStepOpacity = useTransform(
    routeProgress,
    [0.3, 0.49, 0.67],
    [0.4, 1, 0.42],
  );
  const thirdStepOpacity = useTransform(
    routeProgress,
    [0.58, 0.76, 0.94],
    [0.4, 1, 0.72],
  );
  const stepOpacities = [
    firstStepOpacity,
    secondStepOpacity,
    thirdStepOpacity,
  ];

  return (
    <main>
      <motion.div
        className="scroll-progress"
        style={{ scaleX: progress }}
        aria-hidden="true"
      />

      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>

      <header className="site-header">
        <a className="header-brand-link" href="#inicio" aria-label="PetecaBuy, início">
          <Brand />
        </a>
        <nav className="desktop-nav" aria-label="Navegação principal">
          <a href="#experiencia">A experiência</a>
          <a href="#rota">Como funciona</a>
          <a href="#vantagens">Vantagens</a>
        </nav>
        <InstagramLink className="header-cta">
          <InstagramIcon size={17} strokeWidth={2.2} aria-hidden="true" />
          <span className="header-cta-long">Acompanhar lançamento</span>
          <span className="header-cta-short">Acompanhar</span>
        </InstagramLink>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-glow hero-glow--one" aria-hidden="true" />
        <div className="hero-glow hero-glow--two" aria-hidden="true" />
        <div className="hero-grid" aria-hidden="true" />

        <div className="hero-content" id="conteudo">
          <Reveal>
            <p className="eyebrow">
              <span className="eyebrow-dot" />
              A nova forma de comprar está a caminho
            </p>
          </Reveal>

          <motion.h1
            initial={reduceMotion ? false : "hidden"}
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.12 } },
            }}
          >
            {["Tudo que você", "precisa.", "Em um só lugar."].map(
              (line, index) => (
                <motion.span
                  className={index === 2 ? "hero-line hero-line--accent" : "hero-line"}
                  key={line}
                  variants={{
                    hidden: { opacity: 0, y: 50 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: {
                        duration: 0.75,
                        ease: [0.22, 1, 0.36, 1],
                      },
                    },
                  }}
                >
                  {line}
                </motion.span>
              ),
            )}
          </motion.h1>

          <Reveal delay={0.24}>
            <p className="hero-copy">
              A PetecaBuy está chegando para tornar suas compras mais simples,
              rápidas e seguras.
            </p>
          </Reveal>

          <Reveal className="hero-actions" delay={0.34}>
            <InstagramLink className="button button--primary">
              Quero saber primeiro
              <span className="button-arrow">
                <ArrowRight size={19} aria-hidden="true" />
              </span>
            </InstagramLink>
            <a className="button button--secondary" href="#experiencia">
              Conhecer a PetecaBuy
              <ArrowDown size={17} aria-hidden="true" />
            </a>
          </Reveal>

          <Reveal className="hero-trust" delay={0.46}>
            <span>
              <Check size={14} aria-hidden="true" />
              Curadoria inteligente
            </span>
            <span>
              <Check size={14} aria-hidden="true" />
              Compra segura
            </span>
            <span>
              <Check size={14} aria-hidden="true" />
              Experiência simples
            </span>
          </Reveal>
        </div>

        <motion.div
          className="hero-scene"
          initial={reduceMotion ? false : { opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
        >
          <div className="scene-label">
            <span>PRÓXIMA PARADA</span>
            <strong>PetecaBuy</strong>
          </div>
          <div className="scene-route">
            <span className="route-line" />
            <div className="moving-products">
              <div className="mini-product mini-product--phone">
                <Smartphone size={27} />
              </div>
              <div className="mini-product mini-product--heart">
                <Heart size={26} />
              </div>
              <div className="mini-product mini-product--box">
                <Box size={27} />
              </div>
            </div>
          </div>
          <div className="scene-hub">
            <span className="hub-ring hub-ring--one" />
            <span className="hub-ring hub-ring--two" />
            <Image
              src="/petecabuy-mark.png"
              width="230"
              height="230"
              alt=""
            />
          </div>
          <div className="scene-status">
            <span className="status-pulse" />
            Preparando algo novo para você
          </div>
        </motion.div>

        <a className="scroll-cue" href="#experiencia" aria-label="Continuar a página">
          <span>Descubra</span>
          <span className="scroll-cue-line" />
        </a>
      </section>

      <div className="moving-banner" aria-label="Prático, rápido e confiável">
        <div className="moving-banner-track">
          {[0, 1].map((group) => (
            <div className="moving-banner-group" key={group} aria-hidden={group === 1}>
              <span>Prático</span>
              <SpeedBars compact />
              <span>Rápido</span>
              <SpeedBars compact />
              <span>Confiável</span>
              <SpeedBars compact />
            </div>
          ))}
        </div>
      </div>

      <section className="experience section-light" id="experiencia">
        <div className="section-shell">
          <Reveal className="section-intro">
            <p className="section-kicker">UMA LOJA. MUITAS POSSIBILIDADES.</p>
            <h2>
              Menos tempo procurando.
              <span>Mais tempo vivendo.</span>
            </h2>
            <p>
              Tecnologia, casa, beleza, esporte e muito mais em uma experiência
              criada para facilitar a sua rotina.
            </p>
          </Reveal>

          <div className="category-track" role="list" aria-label="Categorias em destaque">
            {categories.map((category, index) => {
              const Icon = category.icon;
              return (
                <motion.article
                  className={"category-card " + category.className}
                  key={category.name}
                  role="listitem"
                  initial={reduceMotion ? false : { opacity: 0, y: 38 }}
                  whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.64,
                    delay: index * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <span className="category-index">0{index + 1}</span>
                  <Icon size={38} strokeWidth={1.65} aria-hidden="true" />
                  <div>
                    <p>{category.note}</p>
                    <h3>{category.name}</h3>
                  </div>
                  <span className="category-arrow">
                    <ArrowRight size={19} aria-hidden="true" />
                  </span>
                </motion.article>
              );
            })}
          </div>
          <p className="swipe-hint">
            <ArrowRight size={15} aria-hidden="true" />
            Deslize para explorar
          </p>
        </div>
      </section>

      <section className="route-section" id="rota" ref={routeRef}>
        <div className="route-sticky">
          <div className="route-copy">
            <p className="section-kicker section-kicker--blue">A ROTA PETECA</p>
            <h2>
              Você escolhe.
              <span>A gente movimenta.</span>
            </h2>
            <p>
              Uma jornada pensada para tirar a complicação do caminho e deixar
              tudo mais perto de você.
            </p>
          </div>

          <div className="route-map">
            <div className="route-track" aria-hidden="true">
              <span className="route-track-line" />
              <span className="route-stop route-stop--one" />
              <span className="route-stop route-stop--two" />
              <span className="route-stop route-stop--three" />
              <motion.div
                className="route-packet"
                style={
                  reduceMotion
                    ? { top: "8%", rotate: 0 }
                    : { top: packetTop, rotate: packetRotate }
                }
              >
                <Box size={27} strokeWidth={1.8} />
                <span className="route-packet-bars">
                  <i />
                  <i />
                  <i />
                </span>
              </motion.div>
            </div>

            <div className="route-steps">
              {routeSteps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <motion.article
                    className="route-step"
                    key={step.tag}
                    style={
                      reduceMotion
                        ? { opacity: 1 }
                        : { opacity: stepOpacities[index] }
                    }
                  >
                    <span className="route-step-icon">
                      <Icon size={23} strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <div>
                      <p>{step.tag}</p>
                      <h3>{step.title}</h3>
                      <span>{step.text}</span>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="benefits section-light" id="vantagens">
        <div className="section-shell">
          <Reveal className="benefits-heading">
            <div>
              <p className="section-kicker">FEITA PARA SER FÁCIL</p>
              <h2>
                Confiança em
                <span>cada movimento.</span>
              </h2>
            </div>
            <p>
              Do produto ao atendimento, cada detalhe nasce para entregar uma
              experiência simples, rápida e próxima.
            </p>
          </Reveal>

          <div className="benefits-grid">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <Reveal
                  className="benefit-card"
                  delay={index * 0.06}
                  key={benefit.number}
                >
                  <div className="benefit-card-top">
                    <span>{benefit.number}</span>
                    <Icon size={27} strokeWidth={1.7} aria-hidden="true" />
                  </div>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.description}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="launch-cta">
        <div className="cta-grid" aria-hidden="true" />
        <div className="cta-orbit cta-orbit--one" aria-hidden="true" />
        <div className="cta-orbit cta-orbit--two" aria-hidden="true" />

        <Reveal className="launch-cta-inner">
          <div className="cta-mark" aria-hidden="true">
            <Image
              src="/petecabuy-mark.png"
              width="110"
              height="110"
              alt=""
            />
          </div>
          <p className="section-kicker section-kicker--blue">
            A INAUGURAÇÃO VEM AÍ
          </p>
          <h2>
            Chegue primeiro.
            <span>O próximo movimento é seu.</span>
          </h2>
          <p>
            Acompanhe a PetecaBuy no Instagram e seja o primeiro a saber das
            novidades do lançamento.
          </p>
          <InstagramLink className="button button--primary button--large">
            <InstagramIcon size={20} aria-hidden="true" />
            Acompanhar @petecabuy
            <span className="button-arrow">
              <ArrowRight size={19} aria-hidden="true" />
            </span>
          </InstagramLink>
        </Reveal>
      </section>

      <footer className="site-footer">
        <div className="footer-top">
          <Brand footer />
          <p>Tudo que você precisa, em um só lugar.</p>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} PetecaBuy</span>
          <div>
            <a
              href="https://www.instagram.com/petecabuy/"
              target="_blank"
              rel="noreferrer"
            >
              Instagram
            </a>
            <a href="mailto:contato@petecabuy.com.br">Contato</a>
          </div>
          <span>Feito para colocar sua rotina em movimento.</span>
        </div>
      </footer>
    </main>
  );
}
