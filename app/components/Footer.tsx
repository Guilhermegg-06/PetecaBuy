import { Camera, Mail } from "lucide-react";
import { Brand } from "./ui/Brand";

export function Footer() {
  return (
    <footer className="site-footer page-shell">
      <Brand compact />
      <p>© {new Date().getFullYear()} PetecaBuy. Tecnologia, qualidade e confiança.</p>
      <div>
        <a href="https://www.instagram.com/petecabuy/" target="_blank" rel="noreferrer" aria-label="Instagram PetecaBuy"><Camera size={17} /></a>
        <a href="mailto:contato@petecabuy.com.br" aria-label="E-mail PetecaBuy"><Mail size={17} /></a>
      </div>
    </footer>
  );
}
