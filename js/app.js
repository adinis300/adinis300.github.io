/* Renders the page from window.SITE (js/content.js). You shouldn't need to edit this file for content changes. */

/* Never run inside another site's frame (clickjacking): hide, then try to take over the top window */
if (window.top !== window.self) {
  document.documentElement.style.display = "none";
  try { window.top.location.replace(window.self.location.href); } catch (e) { /* blocked: page stays hidden */ }
}

(function () {
  "use strict";
  const S = window.SITE;
  const $ = (sel, el = document) => el.querySelector(sel);
  const $$ = (sel, el = document) => Array.from(el.querySelectorAll(sel));
  /* Keep a number and its unit on one line: "58 °C", "450 kN", "2.0 × 10⁶ mm⁴" get non-breaking spaces */
  const UNITS = ["kN·m", "N·m", "mm⁴", "mm²", "m/s", "K/W", "kWh", "Grms", "CFM", "rpm", "GSM", "MPa", "°C", "kN", "kW", "kg", "km", "mm", "Hz", "bar", "m", "g", "N", "W", "V", "L", "s"];
  const UNIT_RE = new RegExp(`([\\d⁰¹²³⁴⁵⁶⁷⁸⁹]) (${UNITS.map((u) => u.replace(/[/]/g, "\\/")).join("|")})(?![A-Za-z0-9²³⁴⁶·/-])`, "g");
  const keepUnits = (t) => t.replace(UNIT_RE, "$1\u00A0$2").replace(/(\d) ×/g, "$1\u00A0×").replace(/× (?=\d)/g, "×\u00A0");
  /* Every piece of content goes through esc(): HTML is escaped, so pasted text can never inject markup */
  const esc = (s) => keepUnits(String(s == null ? "" : s)).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const src = (p, sm) => `assets/img/${p}${sm ? "-sm" : ""}.webp`;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const BRK = '<i class="brk tl"></i><i class="brk tr"></i><i class="brk bl"></i><i class="brk br"></i>';

  const byFeatured = (a, b) => (a.featured || 99) - (b.featured || 99) || S.projects.indexOf(a) - S.projects.indexOf(b);
  const PROJECTS = S.projects.slice().sort(byFeatured);
  // Page order, used for previous/next in the detail view
  const ITEMS = [...S.experience, ...S.research, ...PROJECTS];
  const BY_ID = Object.fromEntries(ITEMS.map((x) => [x.id, x]));
  const kindOf = (it) => (S.projects.includes(it) ? "Project" : S.research.includes(it) ? "Research" : "Experience");

  /* ---------------- Icons ---------------- */
  const ICON = {
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="1"/><path d="m3 7 9 6 9-6"/></svg>',
    in: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4v11H3v-11Zm6.5 0h3.8v1.6h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.6 4.77 5.98v5.48h-4v-4.86c0-1.16-.02-2.65-1.62-2.65-1.62 0-1.87 1.26-1.87 2.57v4.94h-4v-11Z"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="1"/><path d="M16 8V4H4v12h4"/></svg>',
    doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M12 6.5C9.5 4.8 6.5 4.5 3 5.5v13c3.5-1 6.5-.7 9 1 2.5-1.7 5.5-2 9-1v-13c-3.5-1-6.5-.7-9 1Z"/><path d="M12 6.5v13"/></svg>',
  };

  /* Neutral abstract graphic for confidential work (no hint of the design) */
  const NEUTRAL = `<svg class="neutral-graphic" viewBox="0 0 320 200" role="img" aria-label="Confidential project: images withheld">
    <rect width="320" height="200" fill="#1b222b"/>
    <g fill="none" stroke="#4fd1e8" stroke-width="1.4">
      <path d="M160 52 L204 77 V127 L160 152 L116 127 V77 Z"/>
      <path d="M160 52 V102 M116 77 L160 102 L204 77" opacity=".6"/>
    </g>
    <g stroke="#8a97a3" stroke-width="1" fill="none" opacity=".8">
      <path d="M100 168 H220 M100 162 v12 M220 162 v12"/>
      <path d="M86 40 l14 0 M86 40 l0 14 M234 40 l-14 0 M234 40 l0 14"/>
    </g>
    <text x="160" y="190" fill="#8a97a3" font-family="IBM Plex Mono, monospace" font-size="12" text-anchor="middle" letter-spacing="1">CONFIDENTIAL · IMAGES WITHHELD</text>
  </svg>`;
  const NEUTRAL_ICON = '<svg viewBox="0 0 32 32" fill="none" stroke="#4fd1e8" stroke-width="1.4" aria-hidden="true"><path d="M16 4 L27 10 V22 L16 28 L5 22 V10 Z"/><path d="M16 4 V16 M5 10 L16 16 L27 10" opacity=".6"/></svg>';

  /* Event counter; does nothing if GoatCounter is off or blocked */
  function track(path, title) {
    try {
      const g = window.goatcounter;
      if (g && typeof g.count === "function") g.count({ path, title: title || path, event: true });
    } catch (e) { /* never break the page over analytics */ }
  }

  const SIZES = window.IMG_SIZES || {};
  const coverOf = (it) => (it.cover === false ? null : it.cover || `covers/${it.id}`);
  const videoTag = (v, label, sm) =>
    `<video muted loop playsinline preload="none" poster="${src(v.poster, sm)}" data-autoplay aria-label="${esc(label)} video" style="object-position:${esc(v.pos || "50% 50%")}"><source src="assets/img/${esc(v.src)}" type="video/mp4"></video>`;
  /* Card / timeline media: one 16:10 frame. AI covers are labeled as illustrations. */
  function mediaFrame(it, { sm = true } = {}) {
    if (it.cardVideo && it.video) {
      return `<div class="frame ${it.video.fit === "cover" ? "fill" : ""}">${videoTag(it.video, it.title, sm)}</div>`;
    }
    const c = coverOf(it);
    if (!c) return `<div class="frame" style="padding:0">${NEUTRAL}</div>`;
    const alt = it.coverAI || it.title;
    return `<div class="frame fill"><img src="${src(c, sm)}" alt="${esc(alt)}" loading="lazy" width="640" height="400" style="object-position:${esc(it.coverPos || "50% 50%")}"></div>`;
  }
  /* Top of the detail view: real media only (never the AI illustrations), shown uncropped. */
  function detailHero(it) {
    if (it.video) return `<div class="d-hero">${videoTag(it.video, it.title, false)}</div>`;
    if (it.coverAI) return "";
    const c = coverOf(it);
    return c ? `<div class="d-hero"><img src="${src(c)}" alt="${esc(it.title)}"></div>` : "";
  }
  const readoutsHTML = (r, cls = "readouts") =>
    r && r.length ? `<ul class="${cls}">${r.map((x) => `<li><span class="v">${esc(x.value)}</span><span class="l">${esc(x.label)}</span></li>`).join("")}</ul>` : "";

  /* ---------------- Hero ---------------- */
  function renderHero() {
    const p = S.person;
    const parts = p.name.split(" ");
    $("#hero-name").innerHTML = `${esc(parts.slice(0, -1).join(" "))} <span class="last">${esc(parts.at(-1))}</span>`;
    const i = p.tagline.indexOf(". ");
    $("#hero-tag").innerHTML = i > 0 ? `${esc(p.tagline.slice(0, i + 1))}<span class="sub">${esc(p.tagline.slice(i + 2))}</span>` : esc(p.tagline);
    $("#hero-photo").src = src(p.headshot);
    // Two groups (documents, contact) so a narrow row wraps between them, never leaving one button on its own
    $("#hero-actions").innerHTML = `
      <span class="act-group docs-group" hidden>
        ${p.resume ? `<a class="btn primary resume-btn" href="${esc(p.resume)}" target="_blank" rel="noopener" hidden>${ICON.doc}Resume</a>` : ""}
        ${p.portfolio ? `<a class="btn portfolio-btn" href="${esc(p.portfolio)}" target="_blank" rel="noopener" hidden>${ICON.book}Portfolio</a>` : ""}
      </span>
      <span class="act-group">
        <span class="email-pair"><a class="btn primary email-btn" href="mailto:${esc(p.email)}">${ICON.mail}Email</a><button class="btn copy-btn icon" type="button" data-copy aria-label="Copy email address" title="Copy email address">${ICON.copy}<span class="cl"></span></button></span>
        <a class="btn" href="${esc(p.linkedin)}" target="_blank" rel="noopener">${ICON.in}LinkedIn</a>
      </span>`;
    if (p.availability) {
      $("#hero-open").innerHTML = `<i class="dot" aria-hidden="true"></i>${esc(p.availability)}`;
      $("#hero-open").hidden = false;
    }
    const cells = S.stats.map((s) => `<td><span class="tb-label">${esc(s.label)}</span><span class="tb-value">${esc(s.value)}</span></td>`).join("");
    $("#title-block").innerHTML = `<tbody><tr class="tb-row">${cells}</tr></tbody>`;
    // The Resume button appears once person.resume is set and the PDF exists (no request while it is empty).
    if (p.resume) fetch(p.resume, { method: "HEAD" })
      .then((r) => {
        if (!r.ok) return;
        $$(".resume-btn, .docs-group").forEach((b) => (b.hidden = false));
        $$(".hero .email-btn").forEach((b) => b.classList.remove("primary"));
      })
      .catch(() => {});
    // Same for the Portfolio button and person.portfolio.
    if (p.portfolio) fetch(p.portfolio, { method: "HEAD" })
      .then((r) => { if (r.ok) $$(".portfolio-btn, .docs-group").forEach((b) => (b.hidden = false)); })
      .catch(() => {});
  }

  function renderAbout() {
    $("#about-text").innerHTML = S.about.map((t) => `<p class="reveal">${esc(t)}</p>`).join("");
  }

  /* ---------------- Experience timeline ---------------- */
  function renderTimeline() {
    $("#timeline").innerHTML = S.experience
      .map(
        (e) => `<li class="tl-item reveal">
        <a class="tl-card" href="/work/${e.id}/" data-open="${e.id}" aria-label="Open details: ${esc(e.title)} at ${esc(e.org)}">
          ${BRK}
          <div>
            <div class="tl-top">
              ${e.logo ? `<span class="logo-tile"><img src="${src(e.logo)}" alt="${esc(e.org)} logo" loading="lazy"></span>` : `<span class="logo-tile blank">${NEUTRAL_ICON}</span>`}
              <div>
                <div class="meta-row"><span class="code">${esc(e.code)}</span><span>${esc(e.dates)}</span><span>${esc(e.location)}</span></div>
                <h3>${esc(e.title)}</h3>
                <p class="org">${esc(e.org)}</p>
              </div>
            </div>
            <p class="sum">${esc(e.summary)}</p>
            ${readoutsHTML(e.readouts)}
            <span class="open-hint">Open details →</span>
          </div>
          ${mediaFrame(e)}
        </a></li>`
      )
      .join("");
  }

  /* ---------------- Cards ---------------- */
  function card(p) {
    const chips = (p.tags || []).map((t) => `<span class="chip">${esc(t)}</span>`).join("");
    const kind = kindOf(p);
    const meta = kind === "Experience" ? `${p.org} · ${p.dates}` : `${p.org} · ${p.dates}`;
    return `<a class="card reveal" href="/work/${p.id}/" data-open="${p.id}" data-tags="${esc((p.tags || []).join("|"))}" aria-label="Open ${kind.toLowerCase()}: ${esc(p.title)}">
      ${BRK}
      <span class="tag-id">${esc(p.code)}</span>
      ${mediaFrame(p)}
      <div class="card-body">
        ${chips ? `<div class="chips">${chips}</div>` : ""}
        <h3>${esc(p.title)}</h3>
        <p class="card-meta">${esc(meta)}</p>
        <p class="sum">${esc(p.summary)}</p>
        ${readoutsHTML((p.readouts || []).slice(0, 2))}
      </div>
    </a>`;
  }
  function renderResearch() {
    $("#research-cards").innerHTML = S.research.map(card).join("");
  }

  /* Projects: category filters + skill filter */
  let category = "All";
  let skill = null;
  function renderProjects() {
    $("#filters").innerHTML = ["All", ...S.filters]
      .map((f) => `<button class="filter" aria-pressed="${f === "All"}" data-filter="${esc(f)}">${esc(f)}</button>`)
      .join("");
    // phones: fade the right edge while the filter row can still scroll sideways
    const fl = $("#filters");
    const edge = () => fl.classList.toggle("at-end", fl.scrollLeft + fl.clientWidth >= fl.scrollWidth - 4);
    fl.addEventListener("scroll", edge, { passive: true });
    window.addEventListener("resize", edge);
    requestAnimationFrame(edge);
    $("#filters").addEventListener("click", (ev) => {
      const b = ev.target.closest(".filter");
      if (!b) return;
      skill = null;
      category = b.dataset.filter;
      drawProjects();
    });
    $("#skill-active").addEventListener("click", (ev) => {
      if (ev.target.closest("button")) {
        skill = null;
        drawProjects();
        const chip = $(`.skill[data-skill="${CSS.escape(lastSkill)}"]`);
        if (chip) chip.focus({ preventScroll: true });
      }
    });
    $("#projects").addEventListener("click", (ev) => {
      const t = ev.target.closest(".grp-toggle");
      if (!t) return;
      const body = document.getElementById(t.getAttribute("aria-controls"));
      setGroup(body, body.dataset.state !== "open", true);
    });
    drawProjects();
  }
  let lastSkill = "";
  const usesSkill = (it, s) => (it.tools || []).some((t) => t.toLowerCase() === s.toLowerCase());
  /* Collapsible groups ("Featured", "More projects"): the whole header row is a toggle button */
  const grpHead = (label, n, body) =>
    `<button class="grp-toggle" aria-expanded="true" aria-controls="${body}"><span class="pm" aria-hidden="true">−</span><span class="lbl">${label}</span> <span class="n">${n}</span></button>`;
  function setGroup(body, open, animate) {
    const btn = $(`.grp-toggle[aria-controls="${body.id}"]`);
    if (btn) {
      btn.setAttribute("aria-expanded", open);
      $(".pm", btn).textContent = open ? "−" : "+";
    }
    body.dataset.state = open ? "open" : "shut";
    body.inert = !open;
    clearTimeout(body._t);
    if (!animate || reduceMotion) {
      body.classList.remove("anim");
      body.classList.toggle("shut", !open);
      body.style.height = open ? "" : "0px";
      return;
    }
    const full = body.scrollHeight;
    body.classList.add("anim");
    body.style.height = (body.classList.contains("shut") ? 0 : body.offsetHeight) + "px";
    body.classList.remove("shut");
    void body.offsetHeight; // start the transition from the current height
    body.style.height = (open ? full : 0) + "px";
    body._t = setTimeout(() => {
      body.classList.remove("anim");
      if (body.dataset.state === "open") body.style.height = "";
      else body.classList.add("shut");
    }, 320);
  }
  function drawProjects() {
    $$(".filter").forEach((x) => x.setAttribute("aria-pressed", !skill && x.dataset.filter === category));
    const fh = $("#featured-head"), mh = $("#more-head"), fc = $("#featured-cards"), mc = $("#more-cards");
    const fb = $("#featured-body"), mb = $("#more-body");
    const sa = $("#skill-active");
    let list;
    if (skill) {
      list = ITEMS.filter((it) => usesSkill(it, skill));
      sa.hidden = false;
      sa.innerHTML = `Used <b>${esc(skill)}</b> · ${list.length} item${list.length === 1 ? "" : "s"}<button aria-label="Clear skill filter">✕</button>`;
      fh.hidden = true; fb.hidden = true; fc.innerHTML = "";
      mh.hidden = false;
      mh.innerHTML = grpHead(`Work using ${esc(skill)}`, list.length, "more-body");
      mc.innerHTML = list.map(card).join("");
    } else if (category === "All") {
      sa.hidden = true;
      fh.hidden = false; fb.hidden = false; mh.hidden = false;
      fh.innerHTML = grpHead("Featured", PROJECTS.filter((p) => p.featured).length, "featured-body");
      mh.innerHTML = grpHead("More projects", PROJECTS.filter((p) => !p.featured).length, "more-body");
      fc.innerHTML = PROJECTS.filter((p) => p.featured).map(card).join("");
      mc.innerHTML = PROJECTS.filter((p) => !p.featured).map(card).join("");
      list = PROJECTS;
    } else {
      sa.hidden = true;
      list = [...PROJECTS, ...S.research].filter((p) => (p.tags || []).includes(category));
      fh.hidden = true; fb.hidden = true; fc.innerHTML = "";
      mh.hidden = false;
      mh.innerHTML = grpHead(esc(category), list.length, "more-body");
      mc.innerHTML = list.map(card).join("");
    }
    // a filter always shows its results: open any group that was collapsed
    setGroup(fb, true, false);
    setGroup(mb, true, false);
    $("#no-match").hidden = list.length > 0;
    $$("#projects .card").forEach((c) => c.classList.add("in"));
    bindVideos($("#projects"));
  }

  /* ---------------- Leadership / education / skills / contact ---------------- */
  function renderLeadership() {
    const L = S.leadership;
    $("#leadership-body").innerHTML = `
      <div class="lead-top reveal">
        <div>
          <div class="meta-row"><span class="code">LDR-01</span><span>${esc(L.dates)}</span><span>${esc(L.location)}</span></div>
          <h3>${esc(L.role)}, ${esc(L.org)}</h3>
          ${readoutsHTML(L.readouts)}
        </div>
        <ul>${L.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
      </div>
      <div class="gallery">${L.photos
        .map((ph, i) => `<button class="reveal" data-gallery="${i}" aria-label="Enlarge photo: ${esc(ph.cap)}"><div class="frame"><img src="${src(ph.img, true)}" alt="${esc(ph.cap)}" loading="lazy" width="640" height="400"></div><span>${esc(ph.cap)}</span></button>`)
        .join("")}</div>`;
    $("#leadership-body").addEventListener("click", (ev) => {
      const b = ev.target.closest("[data-gallery]");
      if (b) openLightbox(L.photos, +b.dataset.gallery);
    });
  }
  function renderEducation() {
    $("#edu").innerHTML = S.education
      .map(
        (e) => `<article class="edu reveal">
        <span class="logo-tile"><img src="${src(e.logo)}" alt="${esc(e.school)} logo" loading="lazy"></span>
        <div class="meta-row"><span>${esc(e.dates)}</span><span>${esc(e.location)}</span></div>
        <h3>${esc(e.school)}</h3>
        <p class="deg">${esc(e.degree)}</p>
        ${readoutsHTML(e.readouts)}
        ${(e.badges || []).map((b) => `<span class="badge">${esc(b)}</span>`).join("")}
        <p class="cw-label">Coursework</p>
        <div class="chips">${e.coursework.map((c) => `<span class="chip">${esc(c)}</span>`).join("")}</div>
      </article>`
      )
      .join("");
    $("#honors").innerHTML = S.honors
      .map(
        (g) => `<div class="honor-group ${g.items.length > 3 ? "wide" : ""}">
          <h4>${esc(g.group)}</h4>
          <div class="honor-list">${g.items
            .map((h) => `<div class="honor reveal"><span class="yr">${esc(h.year)}</span><div><div class="t">${esc(h.title)}</div><div class="w">${esc(h.where)}</div></div></div>`)
            .join("")}</div>
        </div>`
      )
      .join("");
  }
  function renderSkills() {
    const count = (s) => ITEMS.filter((it) => usesSkill(it, s)).length;
    $("#skills-body").innerHTML = S.skills
      .map(
        (g) => `<div class="skill-group reveal"><h3>${esc(g.group)}</h3><div class="chips">${g.items
          .map((i) => {
            const n = count(i);
            return `<button class="skill" data-skill="${esc(i)}" ${n ? "" : "disabled"} aria-label="${esc(i)}${n ? `: show ${n} item${n === 1 ? "" : "s"}` : ""}">${esc(i)}<span class="c">${n}</span></button>`;
          })
          .join("")}</div></div>`
      )
      .join("");
    $("#skills-body").addEventListener("click", (ev) => {
      const b = ev.target.closest(".skill");
      if (!b || b.disabled) return;
      skill = lastSkill = b.dataset.skill;
      drawProjects();
      $("#projects").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    });
  }
  function renderRecs() {
    const R = S.recommendations || [];
    if (!R.length) {
      // nothing to show: remove the section and its nav link entirely
      $("#recommendations").remove();
      $("#nav-recs").remove();
      return;
    }
    const initials = (n) => n.split(/\s+/).filter(Boolean).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
    $("#recs").classList.toggle("single", R.length === 1);
    $("#recs").innerHTML = R.map(
      (r) => `<figure class="rec reveal">
        <blockquote>“${esc(r.quote)}”</blockquote>
        <figcaption>
          <span class="av" aria-hidden="true">${esc(initials(r.name))}</span>
          <span class="who">
            <b>${esc(r.name)}</b>
            ${r.title ? `<span class="rt">${esc(r.title)}</span>` : ""}
            ${r.relationship ? `<span class="rt">${esc(r.relationship)}</span>` : ""}
            ${r.link ? `<a class="rl" href="${esc(r.link)}" target="_blank" rel="noopener">${ICON.in}View on LinkedIn</a>` : ""}
          </span>
        </figcaption>
      </figure>`
    ).join("");
  }
  /* Section numbers and alternating backgrounds follow the sections that are actually shown */
  function numberSections() {
    $$("main > section.section").forEach((sec, i) => {
      const idx = $(".sec-head .idx", sec);
      if (idx) idx.textContent = `${String(i + 1).padStart(2, "0")} /`;
      sec.classList.toggle("alt", i % 2 === 0);
    });
  }
  function renderContact() {
    const p = S.person;
    const C = S.contact || {};
    $("#contact-body").innerHTML = `${BRK}
      <div>
        <h3>${esc(C.heading)}</h3>
        <p>${esc(C.text)}</p>
      </div>
      <div class="contact-actions">
        <div class="email-row">
          <a class="btn primary" href="mailto:${esc(p.email)}">${ICON.mail}<span class="sub addr">${esc(p.email).replace("@", "@<wbr>")}</span></a>
          <button class="btn copy-btn" type="button" data-copy aria-label="Copy email address">${ICON.copy}<span class="cl">Copy</span></button>
        </div>
        <a class="btn" href="${esc(p.linkedin)}" target="_blank" rel="noopener">${ICON.in}<span class="sub wide-only">${esc(p.linkedin.replace(/^https?:\/\/(www\.)?/, ""))}</span><span class="narrow-only">LinkedIn</span></a>
      </div>`;
    $("#year").textContent = new Date().getFullYear();
    if (C.web3formsKey) contactForm(C.web3formsKey, p.email);
  }

  /* Contact form: sends to Web3Forms as JSON, no page reload */
  function contactForm(key, email) {
    $("#contact-body").insertAdjacentHTML(
      "afterend",
      `<form class="cform reveal" id="cform">
        <p class="cform-head">Or send a message</p>
        <div class="cform-row">
          <label>Name<input name="name" type="text" required maxlength="120" autocomplete="name"></label>
          <label>Email<input name="email" type="email" required maxlength="200" autocomplete="email"></label>
        </div>
        <label>Message<textarea name="message" rows="5" required maxlength="5000"></textarea></label>
        <input type="checkbox" name="botcheck" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
        <div class="cform-foot">
          <button class="btn primary" type="submit">Send</button>
          <p class="cform-status" role="status" aria-live="polite"></p>
        </div>
      </form>`
    );
    const f = $("#cform"), field = (n) => f.elements.namedItem(n), btn = $("button[type=submit]", f), status = $(".cform-status", f);
    f.addEventListener("submit", async (ev) => {
      ev.preventDefault();
      if (!f.reportValidity()) return;
      const data = {
        access_key: key,
        subject: "New message from adityaphadnis.com",
        from_name: "Portfolio site",
        name: field("name").value.trim(),
        email: field("email").value.trim(),
        message: field("message").value.trim(),
      };
      if (field("botcheck").checked) data.botcheck = true;
      btn.disabled = true;
      btn.textContent = "Sending...";
      status.className = "cform-status";
      status.textContent = "";
      let ok = false;
      try {
        const r = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(data),
        });
        const j = await r.json().catch(() => ({}));
        ok = r.ok && j.success !== false;
      } catch (e) {
        ok = false;
      }
      btn.disabled = false;
      btn.textContent = "Send";
      if (ok) {
        f.reset();
        status.classList.add("ok");
        status.textContent = "Thanks, I'll get back to you soon.";
        track("form/sent", "Contact form sent");
      } else {
        status.classList.add("err");
        status.innerHTML = `Something went wrong. Please email me directly at <a href="mailto:${esc(email)}">${esc(email)}</a>.`;
      }
    });
  }

  /* Copy the email address (webmail users often can't use mailto links) */
  function copyText(t) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(t);
    return new Promise((ok, fail) => {
      const ta = document.createElement("textarea");
      ta.value = t; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      const done = document.execCommand("copy");
      ta.remove();
      done ? ok() : fail();
    });
  }
  document.addEventListener("click", (ev) => {
    const b = ev.target.closest("[data-copy]");
    if (!b) return;
    const label = $(".cl", b);
    if (b._orig == null) b._orig = label.textContent;
    copyText(S.person.email).then(() => {
      label.textContent = "Copied";
      b.classList.add("done");
      b.setAttribute("aria-label", "Email address copied");
      track("click/copy-email", "Copy email");
      clearTimeout(b._t);
      b._t = setTimeout(() => { label.textContent = b._orig; b.classList.remove("done"); b.setAttribute("aria-label", "Copy email address"); }, 2000);
    }).catch(() => { location.href = "mailto:" + S.person.email; });
  });

  /* ---------------- Visitor counts (GoatCounter: no cookies, no banner) ---------------- */
  function analytics() {
    const code = S.analytics && S.analytics.goatcounter;
    if (!code) return;
    const sc = document.createElement("script");
    sc.async = true;
    sc.src = "js/count.js"; // self-hosted copy of GoatCounter count.v5.js (sha384 checked)
    sc.dataset.goatcounter = `https://${code}.goatcounter.com/count`;
    document.head.appendChild(sc);
    document.addEventListener("click", (ev) => {
      const a = ev.target.closest("a[href]");
      if (!a) return;
      const h = a.getAttribute("href");
      const name = h.startsWith("mailto:") ? "email" : /linkedin\.com/i.test(h) ? "linkedin" : /github\.com/i.test(h) ? "github" : /resume/i.test(h) ? "resume" : /portfolio\.pdf/i.test(h) ? "portfolio" : "";
      if (name) track("click/" + name, a.textContent.trim() || name);
    });
  }

  /* =====================================================================
     Detail view
     ===================================================================== */
  const HOME_TITLE = document.title;
  const modal = $("#modal");
  const panel = $(".modal-panel", modal);
  let current = null;
  let lastFocus = null;
  let openedByPush = false;

  const dims = (p) => SIZES[p] || [800, 500];
  const figInner = (f) =>
    `<button data-zoom="${esc(f.img)}" data-cap="${esc(f.cap)}" aria-label="Enlarge figure: ${esc(f.cap)}"><img src="${src(f.img)}" alt="${esc(f.cap)}" loading="lazy" width="${dims(f.img)[0]}" height="${dims(f.img)[1]}"></button><figcaption><b>FIG.</b>${esc(f.cap)}</figcaption>`;
  function single(f) {
    const [w, h] = dims(f.img);
    return `<figure class="fig one" style="--nw:${w}px;--a:${(w / h).toFixed(4)}">${figInner(f)}</figure>`;
  }
  function pair(list) {
    const a = list.map((f) => dims(f.img)[0] / dims(f.img)[1]);
    // a very tall image never sits beside a wide one
    if (list.length !== 2 || Math.max(...a) / Math.min(...a) > 2.2) return list.map(single).join("");
    const H = Math.min(270, ...list.map((f) => dims(f.img)[1])); // equal height, never upscaled
    const max = Math.round(H * (a[0] + a[1]) + 16);
    return `<div class="fig-row" style="--rowmax:${max}px">${list
      .map((f, i) => `<figure class="fig" style="--a:${a[i].toFixed(4)};--nw:${dims(f.img)[0]}px">${figInner(f)}</figure>`)
      .join("")}</div>`;
  }
  function blocks(body) {
    return body
      .map((b) => {
        if (typeof b === "string") return `<p>${esc(b)}</p>`;
        if (Array.isArray(b)) return `<ul>${b.map((li) => `<li>${esc(li)}</li>`).join("")}</ul>`;
        if (b.imgs) return pair(b.imgs);
        if (b.img) return single(b);
        return "";
      })
      .join("");
  }
  const neighbors = (it) => {
    const i = ITEMS.indexOf(it);
    return [ITEMS[(i - 1 + ITEMS.length) % ITEMS.length], ITEMS[(i + 1) % ITEMS.length]];
  };

  function detailHTML(it) {
    const kind = kindOf(it);
    const [prev, next] = neighbors(it);
    const ro = (it.detailReadouts || it.readouts || []).slice(0, 3);
    const secs = it.sections || [];
    const n = (i) => String(i + 1).padStart(2, "0");
    const quote = it.endorsement && (S.recommendations || []).length
      ? `<figure class="d-quote"><blockquote>“${esc(it.endorsement.quote)}”</blockquote><figcaption>${esc(it.endorsement.by)}</figcaption><a href="#recommendations" data-recs>Read full recommendation →</a></figure>`
      : "";
    const toolsSec = `<section class="d-sec"><h3><span class="n">${n(secs.length)}</span>Tools &amp; Methods</h3><div class="d-tools">${(it.tools || []).map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</div></section>`;
    return `
      <div class="d-top">
        <p class="d-eyebrow">${esc(it.code)} · ${kind.toUpperCase()}${it.tags ? " · " + it.tags.map(esc).join(" · ").toUpperCase() : ""}</p>
        <div class="d-tools-top">
          <button class="icon-btn" data-goto="${prev.id}" aria-label="Previous: ${esc(prev.title)}" title="Previous (←)">←</button>
          <button class="icon-btn" data-goto="${next.id}" aria-label="Next: ${esc(next.title)}" title="Next (→)">→</button>
          <button class="icon-btn" data-close aria-label="Close details" title="Close (Esc)">✕</button>
        </div>
      </div>
      <h2 class="d-title" id="modal-title">${esc(it.title)}</h2>
      <p class="d-org">${esc(it.org)}${it.location ? " · " + esc(it.location) : ""}<a class="d-page" href="/work/${it.id}/" target="_blank" rel="noopener">Open as page ↗</a></p>
      <div class="d-short"><p class="k">In short</p><p>${esc(it.inShort || it.summary)}</p></div>
      <div class="d-mob">
        ${ro.length ? `<ul class="d-mob-ro">${ro.map((x) => `<li><span class="v">${esc(x.value)}</span><span class="l">${esc(x.label)}</span></li>`).join("")}</ul>` : ""}
        <p class="d-mob-meta"><b>${esc(it.role || it.title)}</b> · ${esc(it.dates)}<br><span>Tools: ${(it.tools || []).map(esc).join(", ")}</span></p>
        ${quote}
      </div>
      <div class="d-grid">
        <div class="d-main">
          ${detailHero(it)}
          ${it.callout ? `<div class="callout"><p class="k">${esc(it.callout.label)}</p><p class="t">"${esc(it.callout.title)}"</p><p>${esc(it.callout.where)}</p><p>Authors: ${esc(it.callout.authors)}</p></div>` : ""}
          ${secs.map((s, i) => `<section class="d-sec"><h3><span class="n">${n(i)}</span>${esc(s.h)}</h3>${blocks(s.body)}</section>`).join("")}
          ${toolsSec}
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
          ${readoutsHTML(ro, "d-readouts")}
          <nav class="d-nav" aria-label="More work">
            <button data-goto="${prev.id}"><span class="k">← Previous</span><span class="t">${esc(prev.title)}</span></button>
            <button class="nx" data-goto="${next.id}"><span class="k">Next →</span><span class="t">${esc(next.title)}</span></button>
          </nav>
          <p class="d-hint">← → keys · Esc to close</p>
        </aside>
      </div>`;
  }

  function openItem(id, push) {
    const it = BY_ID[id];
    if (!it) return false;
    if (!current) lastFocus = document.activeElement;
    current = it;
    $("#modal-content").innerHTML = detailHTML(it);
    modal.hidden = false;
    document.body.classList.add("locked");
    modal.scrollTop = 0;
    panel.focus({ preventScroll: true });
    bindVideos(modal);
    document.title = `${it.title} · Aditya Phadnis`;
    track("open/" + it.id, it.title);
    if (push) {
      history.pushState({ item: id }, "", "#" + id);
      openedByPush = true;
    }
    return true;
  }
  function go(id) {
    history.replaceState({ item: id }, "", "#" + id);
    openItem(id, false);
  }
  function closeModal(fromHistory) {
    if (!current) return;
    current = null;
    modal.hidden = true;
    $("#modal-content").innerHTML = "";
    document.body.classList.remove("locked");
    document.title = HOME_TITLE;
    if (!fromHistory) {
      if (openedByPush) history.back();
      else history.replaceState(null, "", location.pathname + location.search);
    }
    openedByPush = false;
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus({ preventScroll: true });
  }

  modal.addEventListener("click", (ev) => {
    if (ev.target.closest("[data-close]")) return closeModal(false);
    if (ev.target.closest("[data-recs]")) {
      ev.preventDefault();
      closeModal(false);
      // wait for the history step to settle, then scroll to the full quote
      setTimeout(() => { const r = $("#recommendations"); if (r) r.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" }); }, 150);
      return;
    }
    const g = ev.target.closest("[data-goto]");
    if (g) return go(g.dataset.goto);
    const z = ev.target.closest("[data-zoom]");
    if (z) {
      const figs = $$("[data-zoom]", modal).map((b) => ({ img: b.dataset.zoom, cap: b.dataset.cap }));
      openLightbox(figs, figs.findIndex((f) => f.img === z.dataset.zoom));
    }
  });
  /* Cards are real links to /work/<id>/. A plain click opens the detail view here;
     Ctrl/Cmd/Shift-click and middle-click keep the browser's normal "open the page" behaviour. */
  document.addEventListener("click", (ev) => {
    const o = ev.target.closest("[data-open]");
    if (!o) return;
    if (ev.button !== 0 || ev.ctrlKey || ev.metaKey || ev.shiftKey || ev.altKey) return;
    ev.preventDefault();
    openItem(o.dataset.open, true);
  });

  /* Hash routing: #<id> opens a detail view; the back button closes it */
  function route() {
    const id = decodeURIComponent(location.hash.slice(1));
    if (BY_ID[id]) {
      if (!current || current.id !== id) openItem(id, false);
    } else if (current) {
      closeModal(true);
    }
  }
  window.addEventListener("popstate", () => { openedByPush = false; route(); });
  window.addEventListener("hashchange", route);

  /* Keyboard: Esc closes, ←/→ move between items (or images in the lightbox), focus stays inside */
  document.addEventListener("keydown", (ev) => {
    if (!lb.hidden) {
      if (ev.key === "Escape") closeLightbox();
      else if (ev.key === "ArrowLeft") lbStep(-1);
      else if (ev.key === "ArrowRight") lbStep(1);
      else if (ev.key === "Tab") { ev.preventDefault(); $(".lb-close", lb).focus(); }
      return;
    }
    if (!current) return;
    if (ev.key === "Escape") return closeModal(false);
    if (ev.key === "ArrowLeft" || ev.key === "ArrowRight") {
      ev.preventDefault();
      const [prev, next] = neighbors(current);
      go(ev.key === "ArrowLeft" ? prev.id : next.id);
      return;
    }
    if (ev.key === "Tab") {
      const f = $$('button, a[href], [tabindex="0"]', panel).filter((x) => x.offsetParent !== null);
      if (!f.length) return;
      if (ev.shiftKey && (document.activeElement === f[0] || document.activeElement === panel)) { ev.preventDefault(); f.at(-1).focus(); }
      else if (!ev.shiftKey && document.activeElement === f.at(-1)) { ev.preventDefault(); f[0].focus(); }
    }
  });

  /* ---------------- Lightbox ---------------- */
  const lb = document.createElement("div");
  lb.className = "lightbox";
  lb.hidden = true;
  lb.setAttribute("role", "dialog");
  lb.setAttribute("aria-modal", "true");
  lb.setAttribute("aria-label", "Enlarged image");
  lb.innerHTML = `<button class="icon-btn lb-close" aria-label="Close image">✕</button><button class="icon-btn lb-prev" aria-label="Previous image">←</button><img alt=""><p></p><button class="icon-btn lb-next" aria-label="Next image">→</button>`;
  document.body.appendChild(lb);
  let lbList = [], lbI = 0, lbFocus = null;
  function openLightbox(list, i) {
    lbList = list; lbI = Math.max(0, i);
    lbFocus = document.activeElement;
    lb.hidden = false;
    document.body.classList.add("locked");
    $(".lb-prev", lb).hidden = $(".lb-next", lb).hidden = list.length < 2;
    lbShow();
    $(".lb-close", lb).focus();
  }
  function lbShow() {
    const f = lbList[lbI];
    $("img", lb).src = src(f.img);
    $("img", lb).alt = f.cap;
    $("p", lb).textContent = f.cap;
  }
  function lbStep(d) { lbI = (lbI + d + lbList.length) % lbList.length; lbShow(); }
  function closeLightbox() {
    lb.hidden = true;
    if (!current) document.body.classList.remove("locked");
    if (lbFocus) lbFocus.focus({ preventScroll: true });
  }
  lb.addEventListener("click", (e) => {
    if (e.target.closest(".lb-close") || e.target === lb) closeLightbox();
    else if (e.target.closest(".lb-prev")) lbStep(-1);
    else if (e.target.closest(".lb-next")) lbStep(1);
  });

  /* ---------------- Videos: play only while visible ---------------- */
  const vio = "IntersectionObserver" in window
    ? new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting && !reduceMotion) en.target.play().catch(() => {});
          else en.target.pause();
        });
      }, { threshold: 0.35 })
    : null;
  function bindVideos(root = document) {
    $$("video[data-autoplay]", root).forEach((v) => {
      if (v.dataset.bound) return;
      v.dataset.bound = "1";
      v.muted = true;
      if (vio) vio.observe(v);
    });
  }

  /* ---------------- Reveal on scroll + nav ---------------- */
  function reveal() {
    const els = $$(".reveal");
    if (reduceMotion || !("IntersectionObserver" in window)) return els.forEach((e) => e.classList.add("in"));
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    }), { rootMargin: "0px 0px -6% 0px" });
    els.forEach((e) => io.observe(e));
  }
  function nav() {
    const t = $(".nav-toggle"), links = $("#nav-links");
    t.addEventListener("click", () => {
      const open = t.getAttribute("aria-expanded") !== "true";
      t.setAttribute("aria-expanded", open);
      t.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      links.classList.toggle("open", open);
    });
    const closeMenu = () => { t.setAttribute("aria-expanded", "false"); t.setAttribute("aria-label", "Open menu"); links.classList.remove("open"); };
    links.addEventListener("click", (e) => {
      if (e.target.closest("a")) closeMenu();
    });
    // "Back to top" (logo and footer link): scroll to the very top, drop the hash, keep focus sensible
    document.addEventListener("click", (e) => {
      const a = e.target.closest('a[href="#top"]');
      if (!a) return;
      e.preventDefault();
      closeMenu();
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
      if (location.hash) history.replaceState(null, "", location.pathname + location.search);
      $("#main").focus({ preventScroll: true });
    });
    const map = new Map($$("a", links).map((a) => [a.getAttribute("href").slice(1), a]));
    if (!("IntersectionObserver" in window)) return;
    // the hero has no nav link, so reaching it clears the highlight
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { map.forEach((a) => a.classList.remove("active")); const a = map.get(en.target.id); if (a) a.classList.add("active"); }
    }), { rootMargin: "-45% 0px -50% 0px" });
    $$("main > section").forEach((s) => io.observe(s));
  }

  /* ---------------- Hero: CFD-style streamlines bending around the headshot frame ----------------
     Streamlines of potential flow past a cylinder, stretched into an ellipse around the photo frame.
     Faint full lines are drawn once per frame, with slow brighter pulses travelling along them.
     With prefers-reduced-motion, only the static lines are drawn. */
  function flowField() {
    const cv = $("#flow");
    const hero = $(".hero");
    const body = $(".hero-photo .crop");
    if (!cv || !cv.getContext || !body) return;
    const ctx = cv.getContext("2d");
    let W = 0, H = 0, lines = [], running = false, raf = 0, t0 = 0;
    function build() {
      const r = cv.getBoundingClientRect(), b = body.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = r.width; H = r.height;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const cx = b.left - r.left + b.width / 2, cy = b.top - r.top + b.height / 2;
      const a = (b.width / 2) * 1.18, bb = (b.height / 2) * 1.08; // ellipse just outside the frame
      lines = [];
      const gap = W < 700 ? 18 : 22;
      for (let y0 = gap / 2, k = 0; y0 < H; y0 += gap, k++) {
        // integrate in the scaled (unit-circle) space, map back to the screen
        let xs = (-40 - cx) / a, ys = (y0 - cy) / bb;
        if (Math.abs(ys) < 0.06) continue; // skip the stagnation line
        const pts = [];
        const wob = 6 * Math.sin(k * 1.7);
        for (let i = 0; i < 4000; i++) {
          const r2 = xs * xs + ys * ys;
          if (r2 < 1.0005) break;
          const r4 = r2 * r2;
          let u = 1 - (xs * xs - ys * ys) / r4, v = (-2 * xs * ys) / r4;
          const m = Math.hypot(u, v) || 1;
          const ds = 6 / Math.max(a, bb); // ~6 px per step
          xs += (u / m) * ds; ys += (v / m) * ds;
          const X = cx + xs * a, Y = cy + ys * bb + wob * Math.sin(X / 260 + k);
          pts.push(X, Y);
          if (X > W + 40) break;
        }
        if (pts.length > 8) lines.push({ pts, len: pts.length / 2 * 6, phase: (k * 137) % 400 });
      }
    }
    function trace(l) {
      const p = l.pts;
      ctx.beginPath(); ctx.moveTo(p[0], p[1]);
      for (let i = 2; i < p.length; i += 2) ctx.lineTo(p[i], p[i + 1]);
      ctx.stroke();
    }
    function draw(ts) {
      ctx.clearRect(0, 0, W, H);
      ctx.lineWidth = 1;
      ctx.setLineDash([]);
      ctx.strokeStyle = "rgba(79,209,232,.17)";
      lines.forEach(trace);
      if (ts == null) return;
      const off = -((ts - t0) / 1000) * 22; // slow: ~22 px per second
      ctx.strokeStyle = "rgba(79,209,232,.5)";
      ctx.lineWidth = 1.2;
      ctx.setLineDash([140, 320]);
      lines.forEach((l) => { ctx.lineDashOffset = off + l.phase; trace(l); });
    }
    let last = 0;
    function loop(ts) {
      if (!running) return;
      if (ts - last > 33) { draw(ts); last = ts; } // ~30 fps is plenty for slow motion
      raf = requestAnimationFrame(loop);
    }
    const start = () => { if (!running && !reduceMotion) { running = true; t0 = t0 || performance.now(); raf = requestAnimationFrame(loop); } };
    const stop = () => { running = false; cancelAnimationFrame(raf); };
    const refresh = () => { build(); draw(reduceMotion ? null : performance.now()); };
    refresh();
    const img = $("#hero-photo");
    if (img && !img.complete) img.addEventListener("load", refresh, { once: true });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(refresh);
    let tm;
    window.addEventListener("resize", () => { clearTimeout(tm); tm = setTimeout(refresh, 150); });
    if ("IntersectionObserver" in window) new IntersectionObserver((e) => (e[0].isIntersecting ? start() : stop())).observe(hero);
    else start();
    document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
  }

  /* ---------------- Boot ---------------- */
  renderHero();
  flowField();
  renderAbout();
  renderTimeline();
  renderResearch();
  renderProjects();
  renderLeadership();
  renderEducation();
  renderSkills();
  renderRecs();
  renderContact();
  numberSections();
  analytics();
  bindVideos();
  reveal();
  nav();
  route();
})();
