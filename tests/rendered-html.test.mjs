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

test("server-renders the premium PetecaBuy portfolio", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<html[^>]*lang="pt-BR"/i);
  assert.match(html, /PetecaBuy \| Tecnologia que simplifica/);
  assert.match(html, /Tecnologia que simplifica/);
  assert.match(html, /Explore nossos produtos/);
  assert.match(html, /Por que escolher a PetecaBuy/);
  assert.match(html, /Produtos em ação/);
  assert.match(html, /Siga a PetecaBuy/);
  assert.doesNotMatch(html, /codex-preview|Starter Project|SkeletonPreview/i);
});

test("keeps motion, assets and placeholders production-ready", async () => {
  const [hero, orbit, data, css, layout, packageJson] = await Promise.all([
    readFile(new URL("../app/components/Hero.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/ProductOrbit.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/data/content.ts", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);

  assert.match(hero, /framer-motion/);
  assert.match(orbit, /useMouseParallax/);
  assert.match(data, /TEMPORARY ASSET MAP/);
  assert.match(data, /SHOWCASE_VIDEO_AVAILABLE = false/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.match(css, /#0a1b3d/i);
  assert.match(layout, /\/og\.png/);
  assert.match(packageJson, /"framer-motion":/);
  assert.match(packageJson, /"lucide-react":/);
  assert.doesNotMatch(packageJson, /"motion":/);

  await Promise.all([
    access(new URL("../public/assets/logo/petecabuy-icon.png", import.meta.url)),
    access(new URL("../public/assets/logo/petecabuy-wordmark.png", import.meta.url)),
    access(new URL("../public/og.png", import.meta.url)),
  ]);
});
