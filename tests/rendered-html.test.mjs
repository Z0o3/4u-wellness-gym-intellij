import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

async function render(pathname = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${pathname}`, {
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

test("server-renders the complete 4U Wellness Gym landing page", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<html[^>]*lang="es-MX"/i);
  assert.match(html, /<title>Gimnasio en Celaya \| 4U Wellness Gym<\/title>/i);
  assert.match(html, /<h1[^>]*>[\s\S]*Tu mejor versi.n[\s\S]*comienza aqu.[\s\S]*<\/h1>/i);
  assert.equal((html.match(/<h1\b/gi) ?? []).length, 1);
  const renderedH1 = html.match(/<h1[^>]*>[\s\S]*?<\/h1>/i)?.[0] ?? "";
  assert.doesNotMatch(renderedH1, /La Capilla/i);
  assert.match(html, /id="precios"/i);
  assert.match(html, /\$390/i);
  assert.match(html, /id="clases"/i);
  assert.match(html, /Muay Thai/i);
  assert.match(html, /Cupo limitado/i);
  assert.match(html, /id="servicios"/i);
  assert.match(html, /Entrenadores certificados durante todo el d.a/i);
  assert.match(html, /Servicio de nutri.loga/i);
  assert.match(html, /El mejor ambiente/i);
  assert.match(html, /id="instalaciones"/i);
  assert.match(html, /role="region"[^>]*aria-roledescription="carrusel"/i);
  assert.match(html, />Pausar<\/button>/i);
  assert.match(html, /class="price-card price-card-selected"[^>]*aria-pressed="true"/i);
  assert.match(html, /Selecci.n actual/i);
  assert.match(html, /Abrir el Facebook oficial de 4U Wellness Gym/i);
  assert.match(html, /id="horarios"/i);
  assert.match(html, /id="ubicacion"/i);
  assert.match(html, /id="preguntas"/i);
  assert.match(html, /https:\/\/www\.instagram\.com\/4uwellness_gym\//i);
  assert.match(html, /facebook\.com\/profile\.php\?id=61559026002382(?:&amp;|&)ref=/i);
  assert.match(html, /https:\/\/www\.google\.com\/maps\/search\//i);
  assert.match(html, /"@type":"SportsActivityLocation"/i);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton|Your site is taking shape/i);
});

test("keeps business data centralized and the starter preview removed", async () => {
  const [page, layout, content, packageJson, styles] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../src/data/site-content.ts", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
  ]);

  assert.match(page, /siteContent/);
  assert.match(layout, /siteContent/);
  assert.match(content, /phone:\s*""/);
  assert.match(content, /whatsapp:\s*""/);
  assert.match(content, /services:\s*\[/);
  assert.match(content, /price:\s*"\$390"/);
  assert.match(content, /names:\s*\["Box",\s*"Muay Thai",\s*"MMA",\s*"Kick boxing"\]/);
  assert.match(content, /reviews:\s*\[\]/);
  assert.match(page, /GalleryCarousel/);
  assert.doesNotMatch(page, /ImagePlaceholder/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
  assert.match(styles, /--gold:\s*#87bb0c/i);
  assert.match(styles, /--green-electric:\s*#0dd351/i);
  assert.match(styles, /--navy-950:\s*#050705/i);
  assert.match(styles, /@keyframes\s+hero-neon-drift/i);
  assert.match(styles, /@keyframes\s+hero-energy-scan/i);
  assert.match(styles, /\.floating-socials/i);
  await assert.rejects(access(new URL("../app/_sites-preview", import.meta.url)));
});
