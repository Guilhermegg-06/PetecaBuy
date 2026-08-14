import {
  Cable,
  Gamepad2,
  Headphones,
  Keyboard,
  Mouse,
  PlugZap,
  Smartphone,
  Watch,
  Zap,
} from "lucide-react";

// TEMPORARY ASSET MAP:
// Change placeholder to false as soon as the matching WebP is added to
// public/assets/products. Until then the UI renders a branded icon placeholder.
export const orbitProducts = [
  { name: "Headphone", icon: Headphones, asset: "/assets/products/headphone.webp", placeholder: true },
  { name: "Mouse", icon: Mouse, asset: "/assets/products/mouse.webp", placeholder: true },
  { name: "Carregador", icon: PlugZap, asset: "/assets/products/charger.webp", placeholder: true },
  { name: "Smartwatch", icon: Watch, asset: "/assets/products/smartwatch.webp", placeholder: true },
  { name: "Powerbank", icon: Zap, asset: "/assets/products/powerbank.webp", placeholder: true },
  { name: "Cabo USB", icon: Cable, asset: "/assets/products/cable.webp", placeholder: true },
] as const;

export const categories = [
  {
    title: "Áudio",
    description: "Headphones, caixas de som e acessórios.",
    icon: Headphones,
    product: "headphone.webp",
  },
  {
    title: "Informática",
    description: "Mouse, teclado e acessórios para seu setup.",
    icon: Keyboard,
    product: "keyboard.webp",
  },
  {
    title: "Carregadores",
    description: "Energia para todos os momentos.",
    icon: PlugZap,
    product: "charger.webp",
  },
  {
    title: "Cabos e adaptadores",
    description: "Conexões rápidas, práticas e seguras.",
    icon: Cable,
    product: "cable.webp",
  },
  {
    title: "Wearables",
    description: "Tecnologia que acompanha você.",
    icon: Watch,
    product: "smartwatch.webp",
  },
  {
    title: "Acessórios",
    description: "Produtos que facilitam o seu dia.",
    icon: Smartphone,
    product: "stand.webp",
  },
] as const;

export const heroBenefits = [
  { title: "Produtos selecionados", icon: Gamepad2 },
  { title: "Qualidade comprovada", icon: Zap },
  { title: "Entrega confiável", icon: PlugZap },
  { title: "Atendimento especializado", icon: Headphones },
] as const;

export const whyBenefits = [
  {
    title: "Produtos de qualidade",
    description: "Selecionamos produtos pensando em desempenho e durabilidade.",
  },
  {
    title: "Compra segura",
    description: "Mais tranquilidade durante todo o processo.",
  },
  {
    title: "Entrega confiável",
    description: "Agilidade para você receber seus produtos.",
  },
  {
    title: "Atendimento de verdade",
    description: "Estamos aqui para ajudar quando você precisar.",
  },
] as const;

export const instagramPlaceholders = [
  { label: "Setup inteligente", icon: Keyboard },
  { label: "Áudio premium", icon: Headphones },
  { label: "Energia portátil", icon: Zap },
  { label: "Conexões rápidas", icon: Cable },
  { label: "Tecnologia no pulso", icon: Watch },
  { label: "Gadgets para o dia", icon: Gamepad2 },
] as const;

export const SHOWCASE_VIDEO_AVAILABLE = false;
