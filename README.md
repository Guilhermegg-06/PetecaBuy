# PetecaBuy

Landing page institucional de lançamento da PetecaBuy. A página apresenta a
marca, sua proposta de valor e os canais oficiais de atendimento sem funcionar
como catálogo ou loja virtual.

## Direção

- Paleta oficial com azul-marinho `#0A1B3D` e azul elétrico `#146EF5`
- Hero assimétrico com composição de campanha própria
- Conteúdo focado na marca e no atendimento, sem promessas de entrega
- Movimento por hierarquia, parallax leve e feedback tátil
- Suporte a movimento e transparência reduzidos
- Layout responsivo a partir de 320px
- Metadados sociais com cartão exclusivo

## Stack

- React 19
- TypeScript
- Next.js 16
- vinext e Vite para Cloudflare Sites
- Framer Motion
- Lucide React
- Tailwind CSS 4

## Desenvolvimento

```bash
npm install
npm run dev
```

## Builds

Cloudflare Sites:

```bash
npm run build
```

Vercel:

```bash
npm run build:vercel
```

O arquivo `vercel.json` configura automaticamente o build nativo do Next.js na
Vercel. Não é necessário definir um diretório de saída.

## Validação

```bash
npm run lint
npx tsc --noEmit
node --test tests/rendered-html.test.mjs
```

## Assets principais

```text
public/assets/logo/petecabuy-icon.png
public/assets/logo/petecabuy-wordmark.png
public/assets/campaign/petecabuy-hero-v2.png
public/og.png
```
