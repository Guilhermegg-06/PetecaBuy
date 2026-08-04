# PetecaBuy — Landing page de lançamento

Landing page mobile-first criada para anunciar a inauguração da PetecaBuy e
apresentar a marca como uma experiência de compra prática, rápida e confiável.

## Stack

- React 19
- TypeScript
- Node.js 22+
- Next.js 16 com vinext
- Motion for React
- Tailwind CSS 4
- Cloudflare Workers / Sites

## Experiência

A direção visual segue a identidade oficial da PetecaBuy:

- azul-marinho #0A1B3D;
- azul elétrico #146EFF;
- branco e tons claros de apoio;
- tipografia Poppins;
- movimento inspirado nas três barras de velocidade do símbolo.

A página usa a ideia de **Rota Peteca**. Produtos avançam até o hub da marca na
abertura, categorias ficam disponíveis em um trilho nativo para toque e um
pacote percorre as etapas “Encontre, Compre, Receba” conforme a rolagem.

Animações respeitam **prefers-reduced-motion**, todos os CTAs têm foco visível e
os alvos de toque foram dimensionados para celular.

## Rodando localmente

~~~bash
npm install
npm run dev
~~~

Abra a URL informada pelo terminal.

## Validação

~~~bash
npm run lint
npx tsc --noEmit
npm test
~~~

O teste executa uma compilação de produção e verifica:

- renderização da landing page;
- metadados e conteúdo da PetecaBuy;
- remoção completa da tela provisória;
- presença dos ativos oficiais;
- suporte a redução de movimento.

## Estrutura principal

~~~text
app/
  globals.css    identidade, responsividade e animações
  layout.tsx     Poppins, SEO, Open Graph e viewport
  page.tsx       conteúdo e interações da landing page
public/
  petecabuy-mark.png
  og-petecabuy.png
tests/
  rendered-html.test.mjs
~~~

## Fluxo Git

O desenvolvimento acontece em branches **agent/**. A branch **main** só deve
receber uma versão depois de revisão e autorização explícita do proprietário.

Branch atual do protótipo:

~~~text
agent/launch-prototype
~~~

## Marca

PetecaBuy — Tudo que você precisa, em um só lugar.
