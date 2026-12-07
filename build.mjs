/*
  Static page generator. No dependencies: run from this folder with   node build.mjs
  Reads js/content.js (the single source of truth) and writes:
    work/<id>/index.html   one crawlable page per experience, research and project item
    sitemap.xml            home page + every work page
    index.html             hero name, tagline and About me text written in as plain HTML
    <old-url>/index.html   old redirect folders point at the matching work page
  After any content change, run node build.mjs, then commit.
*/
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const SITE_URL = "https://adityaphadnis.com";
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
const write = (f, s) => { fs.mkdirSync(path.dirname(path.join(ROOT, f)), { recursive: true }); fs.writeFileSync(path.join(ROOT, f), s); };

/* ---- load content + image sizes exactly as the browser does ---- */
const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(read("js/content.js"), ctx);
vm.runInContext(read("js/images.js"), ctx);
const S = ctx.window.SITE;
const SIZES = ctx.window.IMG_SIZES || {};

/* ---- reuse app.js's escaping + number/unit spacing, so the text matches the home page ---- */
const app = read("js/app.js");
const block = app.match(/const UNITS = [\s\S]*?\n\s*const esc = [^\n]*\n/);
if (!block) throw new Error("Could not find the esc() helper in js/app.js");
const esc = new Function(`${block[0]}; return esc;`)();

/* ---- shared head pieces (copied from index.html so they never drift) ---- */
const indexHtml = read("index.html");
const CSP = indexHtml.match(/<meta http-equiv="Content-Security-Policy"[^>]*>/)[0];
const SHARE_ALT = "Aditya Phadnis, Mechanical Engineer";

const byFeatured = (a, b) => (a.featured || 99) - (b.featured || 99) || S.projects.indexOf(a) - S.projects.indexOf(b);
const PROJECTS = S.projects.slice().sort(byFeatured);
const ITEMS = [...S.experience, ...S.research, ...PROJECTS];
const kindOf = (it) => (S.projects.includes(it) ? "Project" : S.research.includes(it) ? "Research" : "Experience");
const img = (p, sm) => `/assets/img/${p}${sm ? "-sm" : ""}.webp`;
const dims = (p) => SIZES[p] || [800, 500];

function describe(t, max = 155) {
  t = String(t).replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max + 1);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:·\s]+$/, "");
}

/* ---- figures: same sizing rules as app.js, links instead of lightbox buttons ---- */
const figInner = (f) =>
  `<a href="${img(f.img)}" aria-label="Open full-size figure: ${esc(f.cap)}"><img src="${img(f.img)}" alt="${esc(f.cap)}" loading="lazy" width="${dims(f.img)[0]}" height="${dims(f.img)[1]}"></a><figcaption><b>FIG.</b>${esc(f.cap)}</figcaption>`;
function single(f) {
  const [w, h] = dims(f.img);
  return `<figure class="fig one" style="--nw:${w}px;--a:${(w / h).toFixed(4)}">${figInner(f)}</figure>`;
}
function pair(list) {
  const a = list.map((f) => dims(f.img)[0] / dims(f.img)[1]);
  if (list.length !== 2 || Math.max(...a) / Math.min(...a) > 2.2) return list.map(single).join("");
  const H = Math.min(270, ...list.map((f) => dims(f.img)[1]));
  const max = Math.round(H * (a[0] + a[1]) + 16);
  return `<div class="fig-row" style="--rowmax:${max}px">${list
    .map((f, i) => `<figure class="fig" style="--a:${a[i].toFixed(4)};--nw:${dims(f.img)[0]}px">${figInner(f)}</figure>`)
    .join("")}</div>`;
}
const blocks = (body) =>
  body
    .map((b) => {
      if (typeof b === "string") return `<p>${esc(b)}</p>`;
      if (Array.isArray(b)) return `<ul>${b.map((li) => `<li>${esc(li)}</li>`).join("")}</ul>`;
      if (b.imgs) return pair(b.imgs);
      if (b.img) return single(b);
      return "";
    })
    .join("\n");

const NEUTRAL = `<svg class="neutral-graphic" viewBox="0 0 320 200" role="img" aria-label="Confidential project: images withheld">
    <rect width="320" height="200" fill="#1b222b"/>
    <g fill="none" stroke="#4fd1e8" stroke-width="1.4"><path d="M160 52 L204 77 V127 L160 152 L116 127 V77 Z"/><path d="M160 52 V102 M116 77 L160 102 L204 77" opacity=".6"/></g>
    <g stroke="#8a97a3" stroke-width="1" fill="none" opacity=".8"><path d="M100 168 H220 M100 162 v12 M220 162 v12"/><path d="M86 40 l14 0 M86 40 l0 14 M234 40 l-14 0 M234 40 l0 14"/></g>
    <text x="160" y="190" fill="#8a97a3" font-family="IBM Plex Mono, monospace" font-size="12" text-anchor="middle" letter-spacing="1">CONFIDENTIAL · IMAGES WITHHELD</text>
  </svg>`;

/* Top media: real media only. AI illustrations never appear here. Items with no images at all get the neutral graphic. */
function heroMedia(it) {
  if (it.video) {
    const v = it.video;
    return `<div class="d-hero"><video controls muted loop playsinline autoplay preload="metadata" poster="${img(v.poster)}" aria-label="${esc(it.title)} video"><source src="/assets/img/${esc(v.src)}" type="video/mp4"></video></div>`;
  }
  const hasFigs = (it.sections || []).some((s) => s.body.some((b) => b && (b.img || b.imgs)));
  if (it.coverAI) return hasFigs ? "" : `<div class="d-hero neutral">${NEUTRAL}</div>`;
  if (it.cover === false) return `<div class="d-hero neutral">${NEUTRAL}</div>`;
  const c = it.cover || `covers/${it.id}`;
  return `<div class="d-hero"><img src="${img(c)}" alt="${esc(it.title)}"></div>`;
}

const readouts = (r, cls) =>
  r && r.length ? `<ul class="${cls}">${r.map((x) => `<li><span class="v">${esc(x.value)}</span><span class="l">${esc(x.label)}</span></li>`).join("")}</ul>` : "";

/* ---- per-page share images (assets/og/<id>.jpg, made by build_og.py) ----
   Source: the item's ogImage if set in content.js, else its real cover, else a landscape video poster, else its first real figure.
   AI covers are never used. Items with no images at all (Rowship) keep assets/share.jpg. */
const exists = (f) => fs.existsSync(path.join(ROOT, f));
const ogLabel = (it) => (kindOf(it) === "Experience" ? `${it.title}, ${it.org}` : it.title);
function ogSource(it) {
  if (it.ogImage && exists(`assets/img/${it.ogImage}.webp`)) return `assets/img/${it.ogImage}.webp`; // chosen in content.js
  if (!it.coverAI && it.cover !== false && exists(`assets/img/${it.cover || `covers/${it.id}`}.webp`)) return `assets/img/${it.cover || `covers/${it.id}`}.webp`;
  // a landscape video poster is real media and shows the project best
  if (it.video && SIZES[it.video.poster] && SIZES[it.video.poster][0] > SIZES[it.video.poster][1]) return `assets/img/${it.video.poster}.webp`;
  for (const s of it.sections || []) for (const b of s.body) {
    const f = b && (b.img || (b.imgs && b.imgs[0].img));
    if (f && exists(`assets/img/${f}.webp`)) return `assets/img/${f}.webp`;
  }
  return null;
}
function buildOgImages(items) {
  const spec = items.map((it) => ({ id: it.id, title: ogLabel(it), src: ogSource(it) })).filter((x) => x.src);
  const tmp = path.join(ROOT, ".og-spec.json");
  fs.writeFileSync(tmp, JSON.stringify(spec));
  let ok = false;
  for (const py of ["python", "py", "python3"]) {
    const r = spawnSync(py, [path.join(ROOT, "build_og.py"), tmp], { stdio: "inherit" });
    if (r.status === 0) { ok = true; break; }
  }
  fs.rmSync(tmp, { force: true });
  if (!ok) console.warn("Could not run build_og.py (needs Python with Pillow and fonttools): keeping the existing share images.");
}
const ogFor = (it) =>
  exists(`assets/og/${it.id}.jpg`) && ogSource(it)
    ? { url: `${SITE_URL}/assets/og/${it.id}.jpg`, alt: `${ogLabel(it)}: project image with title` }
    : { url: `${SITE_URL}/assets/share.jpg`, alt: SHARE_ALT };

function headCommon({ title, desc, canonical, ogType = "website", og = { url: `${SITE_URL}/assets/share.jpg`, alt: SHARE_ALT } }) {
  return `<meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  ${CSP}
  <meta name="referrer" content="strict-origin-when-cross-origin">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(desc)}">
  <link rel="canonical" href="${canonical}">
  <meta name="theme-color" content="#0E1115">
  <meta property="og:type" content="${ogType}">
  <meta property="og:site_name" content="Aditya Phadnis">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(desc)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${og.url}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${esc(og.alt)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${esc(desc)}">
  <meta name="twitter:image" content="${og.url}">
  <meta name="twitter:image:alt" content="${esc(og.alt)}">
  <link rel="icon" href="/favicon.ico" sizes="any">
  <link rel="icon" type="image/png" sizes="32x32" href="/assets/icons/favicon-32.png">
  <link rel="icon" type="image/png" sizes="48x48" href="/assets/icons/favicon-48.png">
  <link rel="apple-touch-icon" href="/assets/icons/apple-touch-icon.png">
  <link rel="preload" href="/assets/fonts/IBMPlexSans-Regular.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/css/style.css">`;
}

function workPage(it, i) {
  const kind = kindOf(it);
  const prev = ITEMS[(i - 1 + ITEMS.length) % ITEMS.length];
  const next = ITEMS[(i + 1) % ITEMS.length];
  const url = `${SITE_URL}/work/${it.id}/`;
  // Experience pages name the company in the title, and lead the description with it unless the summary already does
  const isExp = kind === "Experience";
  const title = isExp ? `${it.title}, ${it.org} | Aditya Phadnis` : `${it.title} | Aditya Phadnis`;
  const desc = describe(isExp && !it.summary.toLowerCase().includes(it.org.toLowerCase()) ? `${it.org}: ${it.summary}` : it.summary);
  const ro = (it.detailReadouts || it.readouts || []).slice(0, 3);
  const secs = it.sections || [];
  const n = (k) => String(k + 1).padStart(2, "0");
  const quote = it.endorsement && (S.recommendations || []).length
    ? `<figure class="d-quote"><blockquote>“${esc(it.endorsement.quote)}”</blockquote><figcaption>${esc(it.endorsement.by)}</figcaption><a href="/#recommendations">Read full recommendation →</a></figure>`
    : "";
  const ld = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: it.title,
    description: desc,
    url,
    author: { "@type": "Person", name: S.person.name, url: SITE_URL },
  };
  const tools = (it.tools || []).map((t) => `<span class="chip">${esc(t)}</span>`).join("");
  return `<!doctype html>
<html lang="en">
<head>
  ${headCommon({ title, desc, canonical: url, ogType: "article", og: ogFor(it) })}
  <script type="application/ld+json">
${JSON.stringify(ld, null, 2)}
  </script>
  <script data-goatcounter="https://${S.analytics.goatcounter}.goatcounter.com/count" async src="/js/count.js"></script>
  <script src="/js/page.js" defer></script>
</head>
<body class="work">
  <a class="skip" href="#main">Skip to content</a>
  <div class="grid-bg" aria-hidden="true"></div>
  <header class="nav">
    <div class="nav-inner">
      <a class="nav-mark" href="/" aria-label="Aditya Phadnis, home"><img src="/assets/img/profile/logo_ap_light.png" alt="AP monogram" width="40" height="35"></a>
      <a class="nav-back" href="/#${it.id}">← Back to portfolio</a>
    </div>
  </header>
  <main id="main" tabindex="-1" class="work-main">
    <article class="wrap work-page">
      <p class="d-eyebrow">${esc(it.code)} · ${kind.toUpperCase()}${it.tags ? " · " + it.tags.map(esc).join(" · ").toUpperCase() : ""}</p>
      <h1 class="d-title">${esc(it.title)}</h1>
      <p class="d-org">${esc(it.org)}${it.location ? " · " + esc(it.location) : ""} · ${esc(it.dates)}</p>
      <div class="d-short"><p class="k">In short</p><p>${esc(it.inShort || it.summary)}</p></div>
      <div class="d-mob">
        ${ro.length ? `<ul class="d-mob-ro">${ro.map((x) => `<li><span class="v">${esc(x.value)}</span><span class="l">${esc(x.label)}</span></li>`).join("")}</ul>` : ""}
        <p class="d-mob-meta"><b>${esc(it.role || it.title)}</b> · ${esc(it.dates)}<br><span>Tools: ${(it.tools || []).map(esc).join(", ")}</span></p>
        ${quote}
      </div>
      <div class="d-grid">
        <div class="d-main">
          ${heroMedia(it)}
          ${it.callout ? `<div class="callout"><p class="k">${esc(it.callout.label)}</p><p class="t">"${esc(it.callout.title)}"</p><p>${esc(it.callout.where)}</p><p>Authors: ${esc(it.callout.authors)}</p></div>` : ""}
          ${secs.map((s, k) => `<section class="d-sec"><h2><span class="n">${n(k)}</span>${esc(s.h)}</h2>\n${blocks(s.body)}\n</section>`).join("\n")}
          <section class="d-sec"><h2><span class="n">${n(secs.length)}</span>Tools &amp; Methods</h2><div class="d-tools">${tools}</div></section>
        </div>
        <aside class="d-aside" aria-label="Key facts">
          <div class="d-box">
            <span class="k">Role</span><span class="v">${esc(it.role || it.title)}</span>
            <span class="k">Dates</span><span class="v">${esc(it.dates)}</span>
            ${kind === "Experience" ? `<span class="k">Company</span><span class="v">${esc(it.org)}</span>` : ""}
            <span class="k">Tools</span>
            <div class="chips">${(it.tools || []).slice(0, 6).map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</div>
          </div>
          ${quote}
          ${readouts(ro, "d-readouts")}
        </aside>
      </div>
      <nav class="work-nav" aria-label="More work">
        <a href="/work/${prev.id}/" rel="prev"><span class="k">← Previous</span><span class="t">${esc(prev.title)}</span></a>
        <a href="/work/${next.id}/" rel="next" class="nx"><span class="k">Next →</span><span class="t">${esc(next.title)}</span></a>
      </nav>
      <p class="work-back"><a class="btn" href="/#${it.id}">← Back to portfolio</a></p>
    </article>
  </main>
  <footer class="footer">
    <div class="wrap footer-inner mono">
      <span>© ${new Date().getFullYear()} ${esc(S.person.name)}</span>
      <a href="/">adityaphadnis.com</a>
    </div>
  </footer>
</body>
</html>
`;
}

/* ---- 1. share images, then work pages ---- */
buildOgImages(ITEMS);
fs.rmSync(path.join(ROOT, "work"), { recursive: true, force: true });
ITEMS.forEach((it, i) => write(`work/${it.id}/index.html`, workPage(it, i)));

/* ---- 2. sitemap ---- */
const d = new Date();
const today = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const urls = [`${SITE_URL}/`, ...ITEMS.map((it) => `${SITE_URL}/work/${it.id}/`)];
write(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u}</loc><lastmod>${today}</lastmod></url>`).join("\n")}
</urlset>
`
);

/* ---- 3. home page text written into index.html (app.js renders the same text over it) ---- */
let html = indexHtml;
const setInner = (id, tag, inner) => {
  const re = new RegExp(`(<${tag}[^>]*\\bid="${id}"[^>]*>)[\\s\\S]*?(</${tag}>)`);
  if (!re.test(html)) throw new Error(`index.html: #${id} not found`);
  html = html.replace(re, (_, a, b) => a + inner + b);
};
const parts = S.person.name.split(" ");
setInner("hero-name", "h1", `${esc(parts.slice(0, -1).join(" "))} <span class="last">${esc(parts.at(-1))}</span>`);
const tg = S.person.tagline, cut = tg.indexOf(". ");
setInner("hero-tag", "p", cut > 0 ? `${esc(tg.slice(0, cut + 1))}<span class="sub">${esc(tg.slice(cut + 2))}</span>` : esc(tg));
setInner("about-text", "div", "\n" + S.about.map((t) => `            <p>${esc(t)}</p>`).join("\n") + "\n          ");
write("index.html", html);

/* ---- 4. old redirect folders -> work pages ---- */
const ids = new Set(ITEMS.map((it) => it.id));
let redirects = 0;
for (const dir of fs.readdirSync(ROOT, { withFileTypes: true })) {
  if (!dir.isDirectory() || ["work", "assets", "css", "js", "node_modules"].includes(dir.name)) continue;
  const f = path.join(dir.name, "index.html");
  if (!fs.existsSync(path.join(ROOT, f))) continue;
  let r = read(f);
  const m = r.match(/url=\/(?:work\/([^/"]+)\/|#([^"]+))"/);
  const id = m && (m[1] || m[2]);
  if (!id || !ids.has(id)) continue;
  r = r.replaceAll(`/#${id}`, `/work/${id}/`).replaceAll(`${SITE_URL}/#${id}`, `${SITE_URL}/work/${id}/`);
  write(f, r);
  redirects++;
}

console.log(`Built ${ITEMS.length} work pages, sitemap with ${urls.length} URLs, home page text, ${redirects} redirects -> work pages.`);
