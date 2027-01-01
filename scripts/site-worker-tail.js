// Generic tail of a live site Worker module. A deploy builds the module as
//   const PACK = "<base64 gzip of {"/path": text}>";
//   const BIN = {"/path": "<base64>"};
// followed by this file. See the site-deploy notes in project memory.
//
// It serves the packed dist, adds the security headers from public/_headers,
// and talks to agents: every HTML page sends Link headers to its Markdown copy,
// llms.txt and the sitemap, and a request with Accept: text/markdown gets the
// page's .md copy instead of the HTML. Moved pages are listed in the site's
// public/_redirects ("/old /new 301" per line); the .md copy of a moved page
// follows the same redirect.
/* global PACK, BIN -- defined by the deploy above this tail */
let FILES, MOVES;
async function load() {
  if (FILES) return FILES;
  const bytes = Uint8Array.from(atob(PACK), (c) => c.charCodeAt(0));
  const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"));
  FILES = JSON.parse(await new Response(stream).text());
  return FILES;
}
const COMMON = {"X-Content-Type-Options":"nosniff","Referrer-Policy":"strict-origin-when-cross-origin","Permissions-Policy":"camera=(), microphone=(), geolocation=()","X-Frame-Options":"DENY","Strict-Transport-Security":"max-age=31536000; includeSubDomains"};
const TYPES = { html: "text/html; charset=utf-8", md: "text/markdown; charset=utf-8", txt: "text/plain; charset=utf-8", xml: "application/xml", svg: "image/svg+xml", avif: "image/avif", webp: "image/webp" };
function moves(F) {
  if (MOVES) return MOVES;
  MOVES = new Map();
  for (const line of (F["/_redirects"] || "").split("\n")) {
    const [from, to, code] = line.trim().split(/\s+/);
    if (from && to && !from.startsWith("#")) MOVES.set(from, [to, Number(code) || 301]);
  }
  return MOVES;
}
function lookup(F, p) {
  if (p === "/") return "/index.html";
  if (p === "/_redirects") return null;
  if (F[p]) return p;
  if (F[p + ".html"]) return p + ".html";
  return null;
}
function wantsMarkdown(request) {
  return /\btext\/markdown\b/i.test(request.headers.get("Accept") || "");
}
function respond(F, key, status, method, page) {
  const ext = key.split(".").pop();
  const h = new Headers(COMMON);
  h.set("Content-Type", TYPES[ext] || "application/octet-stream");
  h.set("Cache-Control", ext === "html" || page ? "public, max-age=0, must-revalidate" : "public, max-age=3600");
  if (page) {
    // HTML and Markdown share a URL, so caches must key on Accept.
    h.set("Vary", "Accept");
    const links = ['</llms.txt>; rel="describedby"; type="text/plain"', '</sitemap-index.xml>; rel="sitemap"; type="application/xml"'];
    if (F[page]) links.unshift(`<${page}>; rel="alternate"; type="text/markdown"`);
    h.set("Link", links.join(", "));
  }
  return new Response(method === "HEAD" ? null : F[key], { status, headers: h });
}
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname.startsWith("/api/")) return env.LEADS.fetch(request);
    if (request.method !== "GET" && request.method !== "HEAD") return new Response("Method not allowed", { status: 405 });
    if (url.pathname.length > 1 && url.pathname.endsWith("/")) return Response.redirect(url.origin + url.pathname.replace(/\/+$/, "") + url.search, 308);
    if (url.pathname.endsWith(".html") && url.pathname !== "/index.html") return Response.redirect(url.origin + url.pathname.slice(0, -5) + url.search, 308);
    if (url.pathname === "/index.html") return Response.redirect(url.origin + "/" + url.search, 308);
    const b = BIN[url.pathname];
    if (b) {
      const h = new Headers(COMMON);
      h.set("Content-Type", TYPES[url.pathname.split(".").pop()]);
      h.set("Cache-Control", "public, max-age=31536000, immutable");
      return new Response(request.method === "HEAD" ? null : Uint8Array.from(atob(b), (c) => c.charCodeAt(0)), { headers: h });
    }
    const F = await load();
    const move = moves(F).get(url.pathname.replace(/\.md$/, ""));
    if (move) return Response.redirect(url.origin + move[0], move[1]);
    const key = lookup(F, url.pathname);
    if (!key) return respond(F, "/404.html", 404, request.method);
    if (key.endsWith(".html")) {
      const md = key.slice(0, -5) + ".md";
      if (F[md] && wantsMarkdown(request)) return respond(F, md, 200, request.method, md);
      return respond(F, key, 200, request.method, md);
    }
    return respond(F, key, 200, request.method);
  }
};
