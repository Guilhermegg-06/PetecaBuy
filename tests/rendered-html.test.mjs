import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", String(process.pid) + "-" + String(Date.now()));
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("server-renders the PetecaBuy brand entrance", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<html[^>]*lang="pt-BR"/i);
  assert.match(html, /PetecaBuy \| Tecnologia que simplifica/);
  assert.match(html, /Entrada PetecaBuy/);
  assert.match(html, /Carregando experiência PetecaBuy/);
  assert.match(html, /A landing PetecaBuy começa na próxima etapa/);
  assert.doesNotMatch(html, /codex-preview|Starter Project|SkeletonPreview/i);
});

test("keeps scroll-driven intro motion and official assets production-ready", async () => {
  const [appIntro, brandLogo, statement, css, layout, packageJson] = await Promise.all([
    readFile(new URL("../app/components/intro/AppIntro.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/intro/BrandLogo.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/intro/BrandStatement.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/intro.css", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);

  assert.match(appIntro, /<IntroScreen[^]*<BrandStatement/);
  assert.doesNotMatch(appIntro, /AnimatePresence|setTimeout|2850/);
  assert.match(brandLogo, /petecabuy-wordmark\.png/);
  assert.match(brandLogo, /petecabuy-icon\.png/);
  assert.match(statement, /PRÁTICO/);
  assert.match(statement, /RÁPIDO/);
  assert.match(statement, /CONFIÁVEL/);
  assert.match(statement, /x: -140/);
  assert.match(statement, /duration: 5/);
  assert.match(statement, /whileInView/);
  assert.match(statement, /viewport={{ once: true/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.match(css, /#0a1b3d/i);
  assert.match(css, /#146ef5/i);
  assert.match(css, /100svh/);
  assert.match(css, /100dvh/);
  assert.match(css, /min-height:.*100dvh/);
  assert.match(css, /overflow-x:.*clip/);
  assert.match(css, /env\(safe-area-inset-top\)/);
  assert.match(css, /max-width:\s*340px/);
  assert.match(css, /max-height:\s*600px/);
  assert.match(css, /mix-blend-mode:\s*lighten/);
  assert.doesNotMatch(appIntro, /from "next\/image"/);
  assert.doesNotMatch(brandLogo, /from "next\/image"/);
  assert.doesNotMatch(statement, /from "next\/image"/);
  assert.match(layout, /\/og\.png/);
  assert.match(layout, /intro\.css/);
  assert.match(packageJson, /"framer-motion":/);
  assert.match(packageJson, /"lucide-react":/);
  assert.doesNotMatch(packageJson, /"motion":/);

  await Promise.all([
    access(new URL("../public/assets/logo/petecabuy-icon.png", import.meta.url)),
    access(new URL("../public/assets/logo/petecabuy-wordmark.png", import.meta.url)),
    access(new URL("../public/og.png", import.meta.url)),
  ]);
});
