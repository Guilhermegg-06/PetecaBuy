import {
  ArrowUpRight,
  CheckCircle2,
  MessageCircle,
  PackageCheck,
  ShieldCheck,
  Truck,
  Zap,
} from "lucide-react";
import Image from "next/image";
import {
  MagneticLink,
  ParallaxVisual,
  Reveal,
} from "./components/MotionPrimitives";

const whatsappUrl =
  "https://wa.me/5582999589051?text=Oi%2C%20PetecaBuy!%20Quero%20saber%20mais.";
const instagramUrl = "https://www.instagram.com/petecabuy/";

const externalLinkProps = {
  target: "_blank" as const,
  rel: "noreferrer",
};

export default function Home() {
  return (
    <>
      <header className="site-header">
        <div className="site-header__inner site-shell">
          <a className="brand-mark" href="#inicio" aria-label="PetecaBuy, início">
            <Image
              src="/assets/logo/petecabuy-icon.png"
              alt=""
              width="500"
              height="500"
            />
            <span className="sr-only">PetecaBuy</span>
          </a>

          <nav className="desktop-nav" aria-label="Navegação principal">
            <a href="#sobre">Sobre</a>
            <a href="#como-funciona">Como funciona</a>
            <a href={instagramUrl} {...externalLinkProps}>
              Instagram
            </a>
          </nav>

          <MagneticLink
            href={whatsappUrl}
            className="button button--primary button--header"
            ariaLabel="Falar no WhatsApp da PetecaBuy"
            {...externalLinkProps}
          >
            <MessageCircle size={17} strokeWidth={1.8} aria-hidden="true" />
            <span>Falar no WhatsApp</span>
          </MagneticLink>
        </div>
      </header>

      <main>
        <section className="hero" id="inicio" aria-labelledby="hero-title">
          <div className="hero__grid site-shell">
            <Reveal className="hero__copy" amount={0.1}>
              <p className="eyebrow">Facilitando suas compras, todos os dias.</p>
              <h1 id="hero-title">
                Comprar ficou <span>mais simples.</span>
              </h1>
              <p className="hero__description">
                Praticidade, rapidez e confiança para facilitar suas compras,
                todos os dias, com entrega para todo o Brasil.
              </p>

              <div className="hero__actions" aria-label="Ações principais">
                <MagneticLink
                  href={whatsappUrl}
                  className="button button--primary"
                  ariaLabel="Falar no WhatsApp da PetecaBuy"
                  {...externalLinkProps}
                >
                  <MessageCircle size={18} strokeWidth={1.8} aria-hidden="true" />
                  <span>Falar no WhatsApp</span>
                </MagneticLink>

                <a
                  className="button button--secondary"
                  href={instagramUrl}
                  aria-label="Ver Instagram da PetecaBuy"
                  {...externalLinkProps}
                >
                  <span>Ver Instagram</span>
                  <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" />
                </a>
              </div>
            </Reveal>

            <ParallaxVisual className="hero__visual">
              <figure className="hero-art">
                <Image
                  src="/assets/campaign/petecabuy-hero.png"
                  alt="Caixa de entrega azul-marinho cercada por aros de vidro e reflexos azuis"
                  width="1690"
                  height="931"
                  fetchPriority="high"
                  decoding="async"
                />
              </figure>
            </ParallaxVisual>
          </div>

          <div className="delivery-band site-shell" role="note">
            <div>
              <Truck size={19} strokeWidth={1.8} aria-hidden="true" />
              <strong>Entrega para todo o Brasil</strong>
            </div>
            <span>Atendimento direto pelo WhatsApp</span>
          </div>
        </section>

        <section className="section manifesto" id="sobre" aria-labelledby="sobre-title">
          <div className="site-shell">
            <Reveal className="section-heading">
              <h2 id="sobre-title">
                A compra certa, <span>sem complicação.</span>
              </h2>
              <p>
                A PetecaBuy encurta caminhos com atendimento próximo, uma jornada
                clara e a tranquilidade de comprar com confiança.
              </p>
            </Reveal>

            <div className="benefit-grid">
              <Reveal className="benefit benefit--lead" delay={0.04}>
                <span className="benefit__icon" aria-hidden="true">
                  <PackageCheck size={28} strokeWidth={1.6} />
                </span>
                <div>
                  <h3>Prático.</h3>
                  <p>
                    Você fala com a gente, explica o que procura e segue com
                    clareza.
                  </p>
                </div>
              </Reveal>

              <Reveal className="benefit benefit--speed" delay={0.1}>
                <span className="benefit__icon" aria-hidden="true">
                  <Zap size={25} strokeWidth={1.6} />
                </span>
                <div>
                  <h3>Rápido.</h3>
                  <p>Respostas diretas para você não perder tempo.</p>
                </div>
              </Reveal>

              <Reveal className="benefit benefit--trust" delay={0.16}>
                <span className="benefit__icon" aria-hidden="true">
                  <ShieldCheck size={25} strokeWidth={1.6} />
                </span>
                <div>
                  <h3>Confiável.</h3>
                  <p>Cuidado em cada etapa, do atendimento à entrega.</p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section
          className="section journey"
          id="como-funciona"
          aria-labelledby="journey-title"
        >
          <div className="site-shell">
            <Reveal className="brand-stage" amount={0.18}>
              <Image
                src="/assets/logo/petecabuy-wordmark.png"
                alt="PetecaBuy"
                width="1672"
                height="941"
                loading="lazy"
                decoding="async"
              />
            </Reveal>

            <div className="journey__grid">
              <Reveal className="journey__intro">
                <h2 id="journey-title">Do primeiro contato até a entrega.</h2>
                <p>
                  Uma experiência direta, pensada para deixar cada decisão mais
                  simples.
                </p>
                <Image
                  className="journey__mark"
                  src="/assets/logo/petecabuy-icon.png"
                  alt=""
                  width="500"
                  height="500"
                  loading="lazy"
                />
              </Reveal>

              <div className="journey__steps" aria-label="Como funciona">
                <Reveal className="journey-step" delay={0.02}>
                  <MessageCircle size={24} strokeWidth={1.6} aria-hidden="true" />
                  <div>
                    <h3>Converse</h3>
                    <p>Conte pelo WhatsApp o que você procura.</p>
                  </div>
                </Reveal>

                <Reveal className="journey-step" delay={0.08}>
                  <CheckCircle2 size={24} strokeWidth={1.6} aria-hidden="true" />
                  <div>
                    <h3>Escolha</h3>
                    <p>Receba um atendimento direto para decidir com clareza.</p>
                  </div>
                </Reveal>

                <Reveal className="journey-step" delay={0.14}>
                  <Truck size={24} strokeWidth={1.6} aria-hidden="true" />
                  <div>
                    <h3>Receba</h3>
                    <p>A PetecaBuy entrega para todo o Brasil.</p>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        <section className="section final-cta" id="contato" aria-labelledby="cta-title">
          <div className="site-shell">
            <Reveal className="final-cta__content" amount={0.2}>
              <Image
                className="final-cta__mark"
                src="/assets/logo/petecabuy-icon.png"
                alt=""
                width="500"
                height="500"
                loading="lazy"
              />
              <h2 id="cta-title">Seu próximo pedido começa com uma mensagem.</h2>
              <p>Fale com a PetecaBuy e conte o que você procura.</p>

              <div className="final-cta__actions">
                <MagneticLink
                  href={whatsappUrl}
                  className="button button--primary"
                  ariaLabel="Falar no WhatsApp da PetecaBuy"
                  {...externalLinkProps}
                >
                  <MessageCircle size={18} strokeWidth={1.8} aria-hidden="true" />
                  <span>Falar no WhatsApp</span>
                </MagneticLink>

                <a
                  className="text-link"
                  href={instagramUrl}
                  aria-label="Ver Instagram da PetecaBuy"
                  {...externalLinkProps}
                >
                  <span>Ver Instagram</span>
                  <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" />
                </a>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="site-shell site-footer__inner">
          <span>© 2026 PetecaBuy</span>
          <span>Prático. Rápido. Confiável.</span>
        </div>
      </footer>
    </>
  );
}
