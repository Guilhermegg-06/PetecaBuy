# PetecaBuy — Landing page institucional

Portfólio institucional premium da PetecaBuy, desenvolvido com React,
TypeScript, Vite/vinext e Framer Motion.

## Experiência

- Header sticky responsivo com navegação suave
- Hero compacto com núcleo PetecaBuy, produtos reais e parallax
- Faixa horizontal com seis categorias e recortes dos produtos
- Painéis de confiança, showcase e Instagram inspirados na referência
- CTA institucional compacto e footer
- Suporte a **prefers-reduced-motion**

## Stack

- React 19
- TypeScript
- Next.js 16 sobre vinext/Vite
- Framer Motion
- Lucide React
- Tailwind CSS 4
- Cloudflare Workers / Sites

## Desenvolvimento

~~~bash
npm install
npm run dev
~~~

Abra a URL exibida no terminal.

## Validação

~~~bash
npm run lint
npx tsc --noEmit
npm test
~~~

## Assets

Os arquivos finais devem ser inseridos nestas pastas:

~~~text
public/assets/
  logo/
  products/
  instagram/
  videos/
~~~

O conjunto visual principal está em
**public/assets/products/hero-products-v3.png**. A imagem é reutilizada em
recortes para manter coerência entre hero, categorias, showcase e Instagram.

## Estrutura

~~~text
app/
  components/
    ui/
    Header.tsx
    Hero.tsx
    ProductOrbit.tsx
    Categories.tsx
    WhyPetecaBuy.tsx
    ProductShowcase.tsx
    InstagramSection.tsx
    CTASection.tsx
    Footer.tsx
  data/
  hooks/
  globals.css
  layout.tsx
  page.tsx
~~~

## Git

O desenvolvimento desta versão está isolado em:

~~~text
agent/reference-alignment-v2
~~~

A branch principal só deve receber a versão após aprovação.
