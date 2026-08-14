import { Camera, Mail } from "lucide-react";
import { Brand } from "./ui/Brand";

const links = [
  { label: "Início", href: "#inicio" },
  { label: "Produtos", href: "#produtos" },
  { label: "Sobre", href: "#sobre" },
  { label: "Instagram", href: "https://www.instagram.com/petecabuy/" },
  { label: "Contato", href: "mailto:contato@petecabuy.com.br" },
];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__main section-shell">
        <div>
          <Brand />
          <p>Tecnologia, praticidade e confiança para o seu dia.</p>
        </div>
        <nav aria-label="Links do rodapé">
          {links.map((link) => (
            <a key={link.label} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="site-footer__social">
          <a href="https://www.instagram.com/petecabuy/" target="_blank" rel="noreferrer" aria-label="Instagram PetecaBuy">
            <Camera size={19} />
          </a>
          <a href="mailto:contato@petecabuy.com.br" aria-label="E-mail PetecaBuy">
            <Mail size={19} />
          </a>
        </div>
      </div>
      <div className="site-footer__bottom section-shell">
        <span>© {new Date().getFullYear()} PetecaBuy</span>
        <span>Todos os direitos reservados.</span>
      </div>
    </footer>
  );
}
