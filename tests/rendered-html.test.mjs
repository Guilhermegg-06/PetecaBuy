import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("server-renders the PetecaBuy launch landing page", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<html[^>]*lang="pt-BR"/i);
  assert.match(html, /PetecaBuy \| Tudo em um só lugar/);
  assert.match(html, /Tudo em um/);
  assert.match(html, /só lugar/);
  assert.match(html, /Prático/);
  assert.match(html, /Rápido/);
  assert.match(html, /Confiável/);
  assert.match(html, /wa\.me\/558299589051/);
  assert.match(html, /82 9958-9051/);
  assert.match(html, /instagram\.com\/petecabuy/);
  assert.doesNotMatch(
    html,
    /5582999589051|Comprar pode ser simples|entrega para todo o Brasil|entrega rápida|até a entrega|chegada do pedido|identidade-visual|8,9 mil|132 publicações|headphones|wearables|Starter Project|codex-preview/i,
  );
});

test("keeps the brand, motion and accessibility constraints production-ready", async () => {
  const [page, layout, motion, css] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/MotionPrimitives.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
  ]);

  assert.match(css, /--navy:\s*#0a1b3d/i);
  assert.match(css, /--blue:\s*#146ef5/i);
  assert.match(css, /min-height:\s*100dvh/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.match(css, /prefers-reduced-transparency:\s*reduce/);
  assert.match(css, /env\(safe-area-inset-top\)/);
  assert.match(css, /min-width:\s*320px/);
  assert.doesNotMatch(css, /border-radius\s*:/i);
  assert.match(motion, /useReducedMotion/);
  assert.match(motion, /useScroll/);
  assert.match(motion, /useMotionValue/);
  assert.doesNotMatch(motion, /window\.addEventListener\(["']scroll/);
  assert.doesNotMatch(`${page}\n${layout}`, /[—–]/);
  assert.doesNotMatch(page, /setTimeout|requestAnimationFrame/);
  assert.match(layout, /new URL\("\/og\.png", metadataBase\)/);
  assert.match(layout, /PetecaBuy \| Tudo em um só lugar/);
  assert.doesNotMatch(page, /from ["']next\/image["']/);
  assert.doesNotMatch(`${page}\n${layout}`, /identidade-visual|entrega para todo o Brasil|entrega rápida|até a entrega|chegada do pedido/i);
  assert.match(page, /wa\.me\/558299589051/);
  assert.doesNotMatch(page, /5582999589051/);

  await Promise.all([
    access(new URL("../public/assets/logo/petecabuy-icon.png", import.meta.url)),
    access(new URL("../public/assets/logo/petecabuy-wordmark.png", import.meta.url)),
    access(new URL("../public/assets/campaign/petecabuy-hero-v2.png", import.meta.url)),
    access(new URL("../public/og.png", import.meta.url)),
  ]);

  await assert.rejects(
    access(new URL("../public/assets/brand/identidade-visual.png", import.meta.url)),
  );
});
