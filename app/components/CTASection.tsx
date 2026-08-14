import Image from "next/image";
import { Button } from "./ui/Button";
import { FadeIn } from "./ui/FadeIn";

export function CTASection() {
  return (
    <section className="final-cta section" id="contato">
      <span className="final-cta__grid" aria-hidden="true" />
      <span className="final-cta__glow" aria-hidden="true" />
      <FadeIn className="final-cta__inner">
        <div className="final-cta__icon">
          <Image
            src="/assets/logo/petecabuy-icon.png"
            width={104}
            height={104}
            alt="Símbolo oficial da PetecaBuy"
          />
        </div>
        <p>O próximo passo está aqui</p>
        <h2>
          Tudo que você precisa,
          <span>em um só lugar.</span>
        </h2>
        <div className="final-cta__copy">
          <span>Tecnologia que facilita.</span>
          <span>Qualidade em que você confia.</span>
          <span>Experiência que conecta.</span>
        </div>
        <Button href="mailto:contato@petecabuy.com.br">Fale com a PetecaBuy</Button>
      </FadeIn>
    </section>
  );
}
