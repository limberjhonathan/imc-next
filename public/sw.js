/**
 * Service Worker da calculadora de IMC.
 * - Arquivos estáticos (JS, CSS, fontes, ícones): cache primeiro.
 * - Páginas: rede primeiro, para manter o SSR; sem conexão, usa a última versão salva.
 * - Requisições POST (Server Actions) e /api passam direto: o cálculo sempre acontece no servidor.
 */
const VERSAO = "imc-v1";
const CACHE_ESTATICO = `estatico-${VERSAO}`;
const CACHE_PAGINAS = `paginas-${VERSAO}`;
const PRECACHE = ["/", "/manifest.webmanifest", "/icons/icon-192.png", "/icons/icon-512.png"];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_PAGINAS).then((cache) => cache.addAll(PRECACHE)));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((chaves) =>
        Promise.all(
          chaves.filter((c) => c !== CACHE_ESTATICO && c !== CACHE_PAGINAS).map((c) => caches.delete(c)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);

  if (request.method !== "GET" || url.origin !== self.location.origin) return;
  if (url.pathname.startsWith("/api/")) return;

  if (request.mode === "navigate") {
    event.respondWith(redePrimeiro(request));
    return;
  }

  if (url.pathname.startsWith("/_next/static/") || url.pathname.startsWith("/icons/")) {
    event.respondWith(cachePrimeiro(request));
  }
});

async function redePrimeiro(request) {
  const cache = await caches.open(CACHE_PAGINAS);
  try {
    const resposta = await fetch(request);
    if (resposta.ok) cache.put(request, resposta.clone());
    return resposta;
  } catch {
    return (await cache.match(request)) || (await cache.match("/")) || Response.error();
  }
}

async function cachePrimeiro(request) {
  const cache = await caches.open(CACHE_ESTATICO);
  const salvo = await cache.match(request);
  if (salvo) return salvo;
  const resposta = await fetch(request);
  if (resposta.ok) cache.put(request, resposta.clone());
  return resposta;
}
