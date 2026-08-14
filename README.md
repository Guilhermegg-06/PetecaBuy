# PetecaBuy — Landing page institucional

Portfólio institucional premium da PetecaBuy, desenvolvido com React,
TypeScript, Vite/vinext e Framer Motion.

## Experiência

- Header sticky responsivo com navegação suave
- Hero cinematográfico com órbitas, produtos flutuantes e parallax
- Categorias de produtos com microinterações
- Seção de confiança e qualidade
- Showcase preparado para vídeo
- Grid preparado para imagens do Instagram
- Marquees contínuos, CTA institucional e footer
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

Os produtos, posts e vídeo ainda ausentes possuem placeholders identificados
explicitamente no código. O vídeo será ativado ao adicionar
**public/assets/videos/showcase.mp4** e mudar
**SHOWCASE_VIDEO_AVAILABLE** para **true** em **app/data/content.ts**.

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
agent/premium-portfolio-v1
~~~

A branch principal só deve receber a versão após aprovação.
