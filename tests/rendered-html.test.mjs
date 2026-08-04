import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set(
    "test",
    String(process.pid) + "-" + String(Date.now()),
  );
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the PetecaBuy launch experience", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<html[^>]*lang="pt-BR"/i);
  assert.match(html, /<title>PetecaBuy \| Tudo que você precisa/);
  assert.match(html, /A nova forma de comprar está a caminho/);
  assert.match(html, /Tudo que você/);
  assert.match(html, /A ROTA PETECA/);
  assert.match(html, /instagram\.com\/petecabuy\//);
  assert.doesNotMatch(html, /codex-preview|Starter Project|SkeletonPreview/i);
});

test("keeps brand, motion and project metadata production-ready", async () => {
  const [page, css, layout, packageJson] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);

  assert.match(page, /className="route-section"/);
  assert.match(page, /useReducedMotion/);
  assert.match(page, /petecabuy-mark\.png/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.match(css, /#0a1b3d/i);
  assert.match(layout, /PetecaBuy \| Tudo que você precisa/);
  assert.match(layout, /og-petecabuy\.png/);
  assert.match(packageJson, /"motion":/);
  assert.match(packageJson, /"lucide-react":/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton|drizzle/);

  await Promise.all([
    access(new URL("../public/petecabuy-mark.png", import.meta.url)),
    access(new URL("../public/og-petecabuy.png", import.meta.url)),
  ]);
});
