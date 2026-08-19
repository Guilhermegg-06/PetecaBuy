# PetecaBuy — Abertura institucional

Experiência visual mobile-first da PetecaBuy, desenvolvida com React,
TypeScript, Vite/vinext e Framer Motion.

## Etapa atual

- Tela 01 em azul institucional com símbolo, assinatura PetecaBuy e progresso
- Tela 02 com a mensagem “PRÁTICO, RÁPIDO, CONFIÁVEL” e símbolo em grande escala
- As duas telas ficam empilhadas verticalmente: a segunda aparece ao rolar a página
- A animação da segunda tela começa quando ela entra no campo de visão
- Seção seguinte mantida apenas como um marcador mínimo para a próxima etapa
- Suporte a `prefers-reduced-motion`
- Layout responsivo com prioridade para celulares

A landing anterior continua preservada em `app/components`; apenas sua renderização
foi isolada enquanto esta abertura aguarda aprovação.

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

Abra `http://localhost:3000` no navegador.

## Validação

~~~bash
npm run lint
npx tsc --noEmit
npm test
~~~

## Assets oficiais usados

~~~text
public/assets/logo/petecabuy-icon.png
public/assets/logo/petecabuy-wordmark.png
~~~

Os demais arquivos de logo, produtos, Instagram e vídeos permanecem preservados em
`public/assets/` para as próximas etapas.

## Estrutura da abertura

~~~text
app/
  components/
    intro/
      AppIntro.tsx
      BrandLogo.tsx
      BrandStatement.tsx
      IntroProgress.tsx
      IntroScreen.tsx
  intro.css
  layout.tsx
  page.tsx
~~~

## Git

O desenvolvimento desta versão está isolado em:

~~~text
agent/brand-intro-v1
~~~

A branch principal só deve receber a versão após aprovação.
