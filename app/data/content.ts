import {
  Cable,
  CheckCircle2,
  Headphones,
  Laptop,
  MessageCircleMore,
  PackageCheck,
  PlugZap,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Truck,
  Watch,
} from "lucide-react";

export const categories = [
  { title: "Áudio", description: "Qualidade sonora que te acompanha.", icon: Headphones, sprite: "headphones" },
  { title: "Informática", description: "Desempenho e precisão para o seu dia.", icon: Laptop, sprite: "mouse" },
  { title: "Carregadores", description: "Energia para todos os momentos.", icon: PlugZap, sprite: "charger" },
  { title: "Cabos e Adaptadores", description: "Conexões rápidas e seguras.", icon: Cable, sprite: "cable" },
  { title: "Wearables", description: "Tecnologia que combina com você.", icon: Watch, sprite: "watch" },
  { title: "Acessórios", description: "Tudo o que você precisa em um só lugar.", icon: Smartphone, sprite: "powerbank" },
] as const;

export const heroProofs = [
  { title: "Produtos selecionados", icon: Sparkles },
  { title: "Qualidade comprovada", icon: ShieldCheck },
  { title: "Entrega confiável", icon: Truck },
  { title: "Atendimento especializado", icon: MessageCircleMore },
] as const;

export const heroBenefits = [
  { title: "Produtos originais", icon: PackageCheck },
  { title: "Envio rápido e seguro", icon: Truck },
  { title: "Compra 100% segura", icon: ShieldCheck },
  { title: "Atendimento especializado", icon: MessageCircleMore },
] as const;

export const whyBenefits = [
  { title: "Produtos de qualidade", description: "Selecionamos o melhor para oferecer performance e durabilidade." },
  { title: "Compra segura", description: "Seus dados e sua compra sempre protegidos." },
  { title: "Entrega rápida", description: "Agilidade e rastreio para você receber sem preocupações." },
  { title: "Atendimento de verdade", description: "Estamos aqui para ajudar você no que precisar." },
] as const;

export const instagramTiles = ["headphones", "charger", "watch", "mouse", "powerbank", "cable"] as const;

export const footerPromises = [
  { label: "Tecnologia que facilita", icon: Truck },
  { label: "Qualidade que você confia", icon: CheckCircle2 },
  { label: "Experiência que conecta", icon: MessageCircleMore },
] as const;
