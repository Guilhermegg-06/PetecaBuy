import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { footerPromises } from "../data/content";

export function CTASection() {
  return (
    <section className="final-strip page-shell" id="contato">
      <div className="final-strip__brand">
        <span><Image src="/assets/logo/petecabuy-icon.png" width={66} height={66} alt="PetecaBuy" /></span>
        <h2>Tudo que você precisa,<em>em um só lugar.</em></h2>
      </div>
      <div className="final-strip__promises">
        {footerPromises.map((item) => { const Icon = item.icon; return <div key={item.label}><Icon size={18} /><span>{item.label}</span></div>; })}
      </div>
      <a className="final-strip__button" href="mailto:contato@petecabuy.com.br">Fale com a PetecaBuy <ArrowRight size={18} /></a>
    </section>
  );
}
