/* eslint-disable @next/next/no-img-element -- Sites serves these campaign assets directly. */
import {
  ArrowRight,
  ArrowUpRight,
  AtSign,
  MessageCircle,
  PackageCheck,
  ShieldCheck,
  Truck,
  Zap,
} from "lucide-react";
import {
  MagneticLink,
  ParallaxVisual,
  Reveal,
  TraceStory,
} from "./components/MotionPrimitives";

const whatsappUrl =
  "https://wa.me/5582999589051?text=Oi%2C%20PetecaBuy!%20Quero%20saber%20mais.";
const instagramUrl = "https://www.instagram.com/petecabuy/";

const externalLinkProps = {
  target: "_blank" as const,
  rel: "noreferrer",
};

const principles = [
  {
    word: "Prático.",
    description: "Você explica o que procura e recebe um atendimento direto.",
    icon: PackageCheck,
  },
  {
    word: "Rápido.",
    description: "Menos etapas entre a sua escolha e a chegada do pedido.",
    icon: Zap,
  },
  {
    word: "Confiável.",
    description: "Cuidado, clareza e suporte em cada parte da compra.",
    icon: ShieldCheck,
  },
];

export default function Home() {
  return (
    <>
      <header className="site-header">
        <div className="site-header__inner site-shell">
          <a className="brand" href="#inicio" aria-label="PetecaBuy, início">
            <img
              className="brand__icon"
              src="/assets/logo/petecabuy-icon.png"
              alt=""
              width="500"
              height="500"
            />
            <span className="brand__name">
              Peteca<strong>Buy</strong>
            </span>
          </a>

          <nav className="desktop-nav" aria-label="Navegação principal">
            <a href="#essencia">Essência</a>
            <a href="#universo">Universo</a>
            <a href="#jornada">Como comprar</a>
          </nav>

          <a
            className="header-contact"
            href={instagramUrl}
            aria-label="Abrir Instagram da PetecaBuy"
            {...externalLinkProps}
          >
            <AtSign size={19} strokeWidth={1.7} aria-hidden="true" />
          </a>
        </div>
      </header>

      <main>
        <section className="hero" id="inicio" aria-labelledby="hero-title">
          <div className="hero__light" aria-hidden="true" />
          <div className="hero__beam hero__beam--one" aria-hidden="true" />
          <div className="hero__beam hero__beam--two" aria-hidden="true" />

          <div className="hero__grid site-shell">
            <Reveal className="hero__copy" amount={0.08}>
              <p className="eyebrow">
                <span aria-hidden="true" />
                Sua próxima compra começa aqui
              </p>
              <h1 id="hero-title">
                <span>Tudo em um</span>
                <strong>só lugar.</strong>
              </h1>
              <p className="hero__description">
                Tudo o que você precisa, com atendimento próximo e entrega para
                todo o Brasil.
              </p>

              <div className="hero__actions">
                <MagneticLink
                  href={whatsappUrl}
                  className="action action--primary"
                  ariaLabel="Comprar pelo WhatsApp da PetecaBuy"
                  {...externalLinkProps}
                >
                  <span>Comprar pelo WhatsApp</span>
                  <ArrowUpRight size={19} strokeWidth={1.8} aria-hidden="true" />
                </MagneticLink>

                <a
                  className="action-link"
                  href={instagramUrl}
                  aria-label="Conhecer a PetecaBuy no Instagram"
                  {...externalLinkProps}
                >
                  <AtSign size={17} strokeWidth={1.7} aria-hidden="true" />
                  <span>Ver no Instagram</span>
                </a>
              </div>
            </Reveal>

            <ParallaxVisual className="hero__visual">
              <figure className="hero-art">
                <img
                  src="/assets/campaign/petecabuy-hero-v2.png"
                  alt="Caixa de entrega PetecaBuy com a logo da marca em um cenário azul de movimento"
                  width="1122"
                  height="1402"
                  fetchPriority="high"
                  decoding="async"
                />
                <figcaption>
                  <span>PetecaBuy</span>
                  <span>Prático / Rápido / Confiável</span>
                </figcaption>
              </figure>
            </ParallaxVisual>
          </div>
        </section>

        <div className="kinetic-band" aria-hidden="true">
          <div className="kinetic-band__track">
            <span>Prático</span><i>•</i><span>Rápido</span><i>•</i><span>Confiável</span><i>•</i>
            <span>Prático</span><i>•</i><span>Rápido</span><i>•</i><span>Confiável</span><i>•</i>
          </div>
        </div>

        <section className="statement" id="essencia" aria-labelledby="essencia-title">
          <div className="site-shell statement__grid">
            <Reveal className="statement__label">
              <span>PetecaBuy</span>
              <span>Feita para facilitar</span>
            </Reveal>
            <Reveal className="statement__copy" delay={0.08}>
              <h2 id="essencia-title">
                Facilitar sua vida com <strong>qualidade</strong>, preço justo e
                entrega rápida.
              </h2>
            </Reveal>
          </div>
        </section>

        <section className="principles" aria-label="A essência PetecaBuy">
          <TraceStory className="site-shell principles__inner">
            {principles.map(({ word, description, icon: Icon }, index) => (
              <Reveal
                className="principle"
                delay={index * 0.06}
                amount={0.24}
                key={word}
              >
                <span className="principle__icon" aria-hidden="true">
                  <Icon size={24} strokeWidth={1.55} />
                </span>
                <h3>{word}</h3>
                <p>{description}</p>
              </Reveal>
            ))}
          </TraceStory>
        </section>

        <section className="brand-world" id="universo" aria-labelledby="universo-title">
          <div className="site-shell brand-world__heading">
            <Reveal>
              <p className="section-kicker">Uma marca. Muitos pontos de contato.</p>
              <h2 id="universo-title">O universo PetecaBuy.</h2>
            </Reveal>
            <Reveal className="brand-world__hint" delay={0.08}>
              <ArrowRight size={19} strokeWidth={1.7} aria-hidden="true" />
              <span>Deslize para explorar</span>
            </Reveal>
          </div>

          <Reveal className="brand-panorama-wrap" amount={0.1}>
            <div
              className="brand-panorama"
              role="region"
              aria-label="Aplicações da identidade visual PetecaBuy"
              tabIndex={0}
            >
              <img
                src="/assets/brand/identidade-visual.png"
                alt="Identidade visual PetecaBuy aplicada no Instagram, embalagens, uniforme, veículo de entrega e aplicativo"
                width="1536"
                height="1024"
                loading="lazy"
                decoding="async"
              />
            </div>
          </Reveal>
        </section>

        <section className="journey" id="jornada" aria-labelledby="jornada-title">
          <div className="site-shell journey__grid">
            <Reveal className="journey__heading">
              <p className="section-kicker">Da conversa até a entrega</p>
              <h2 id="jornada-title">Comprar pode ser simples.</h2>
              <p>
                Um contato direto deixa cada decisão mais leve e cada etapa mais
                clara.
              </p>
            </Reveal>

            <div className="journey__steps">
              <Reveal className="journey-step" delay={0.02}>
                <MessageCircle size={23} strokeWidth={1.6} aria-hidden="true" />
                <div>
                  <span>Chame</span>
                  <p>Conte pelo WhatsApp o que você está procurando.</p>
                </div>
              </Reveal>
              <Reveal className="journey-step" delay={0.08}>
                <PackageCheck size={23} strokeWidth={1.6} aria-hidden="true" />
                <div>
                  <span>Escolha</span>
                  <p>Receba orientação e siga com segurança.</p>
                </div>
              </Reveal>
              <Reveal className="journey-step" delay={0.14}>
                <Truck size={23} strokeWidth={1.6} aria-hidden="true" />
                <div>
                  <span>Receba</span>
                  <p>Acompanhe seu pedido até a entrega.</p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="final-cta" id="contato" aria-labelledby="cta-title">
          <div className="final-cta__beam" aria-hidden="true" />
          <div className="site-shell final-cta__inner">
            <Reveal className="final-cta__brand">
              <img
                src="/assets/logo/petecabuy-icon.png"
                alt=""
                width="500"
                height="500"
                loading="lazy"
              />
              <span>Peteca<strong>Buy</strong></span>
            </Reveal>
            <Reveal className="final-cta__copy" delay={0.08}>
              <h2 id="cta-title">O que você procura pode estar a uma mensagem.</h2>
              <MagneticLink
                href={whatsappUrl}
                className="action action--light"
                ariaLabel="Começar uma conversa com a PetecaBuy no WhatsApp"
                {...externalLinkProps}
              >
                <span>Começar agora</span>
                <ArrowUpRight size={20} strokeWidth={1.8} aria-hidden="true" />
              </MagneticLink>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="site-shell site-footer__inner">
          <span>© 2026 PetecaBuy</span>
          <a href={instagramUrl} {...externalLinkProps}>
            @petecabuy <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </footer>

      <div className="mobile-action" aria-label="Atalho para contato">
        <a
          href={instagramUrl}
          aria-label="Abrir Instagram da PetecaBuy"
          {...externalLinkProps}
        >
          <AtSign size={20} strokeWidth={1.7} aria-hidden="true" />
        </a>
        <a href={whatsappUrl} {...externalLinkProps}>
          <MessageCircle size={19} strokeWidth={1.8} aria-hidden="true" />
          <span>Comprar pelo WhatsApp</span>
        </a>
      </div>
    </>
  );
}
