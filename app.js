/* Ithra Idea Lab — Interactive Manual (risograph broadsheet)
   Hash router (6 separate pages) + reusable modal + drawer + filters + checklists. */
(function () {
  "use strict";
  const D_EN = window.IL_DATA;
  const D_AR = window.IL_AR.localize(D_EN);
  let lang = document.documentElement.getAttribute("lang") === "ar" ? "ar" : "en";
  let D = lang === "ar" ? D_AR : D_EN;
  let NS = D.NS;
  const tr = (v) => lang === "ar" ? window.IL_AR.translate(v) : v;

  function syncQuery(name, value) {
    const url = new URL(location.href);
    if (url.searchParams.has(name)) {
      url.searchParams.set(name, value);
      history.replaceState(history.state, "", url.pathname + url.search + url.hash);
    }
  }

  const PAGES = [
    { id: "quick-start", label: "Quick Start" },
    { id: "identity", label: "Identity" },
    { id: "floor-map", label: "Floor Map" },
    { id: "programs", label: "Programs" },
    { id: "partnerships", label: "Partnerships" },
    { id: "operations", label: "Operations" },
    { id: "ip-ownership", label: "IP & Ownership" },
    { id: "governance", label: "Governance" },
  ];

  /* ---------------- tiny DOM helper ---------------- */
  function h(tag, attrs, ...children) {
    const el = document.createElement(tag);
    if (attrs) for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      if (k === "class") el.className = v;
      else if (k === "text") el.textContent = tr(v);
      else if (k.startsWith("on") && typeof v === "function") el.addEventListener(k.slice(2), v);
      else if (k === "dataset") Object.assign(el.dataset, v);
      else el.setAttribute(k, v === true ? "" : (["aria-label", "title", "alt", "placeholder"].includes(k) ? tr(v) : v));
    }
    for (const c of children.flat(Infinity)) {
      if (c == null || c === false) continue;
      el.append(c instanceof Node ? c : document.createTextNode(String(tr(c))));
    }
    return el;
  }
  const $ = (sel) => document.querySelector(sel);

  // Value or "[Not specified in manual]". "-", "" and blank all count as unspecified.
  function val(v) {
    if (v == null) return h("span", { class: "ns", text: NS });
    const s = String(v).trim();
    if (!s || s === "-") return h("span", { class: "ns", text: NS });
    return s;
  }
  const valText = (v) => { const s = v == null ? "" : String(v).trim(); return !s || s === "-" ? NS : s; };


  /* =========================================================
     Risograph geometric overprint art (decorative inline SVG)
     ========================================================= */
  const SVGNS = "http://www.w3.org/2000/svg";
  let artSeq = 0;
  function s(tag, attrs, ...kids) {
    const el = document.createElementNS(SVGNS, tag);
    for (const [k, v] of Object.entries(attrs || {})) el.setAttribute(k, k === "aria-label" ? tr(v) : v);
    for (const k of kids.flat()) if (k) el.append(k);
    return el;
  }
  const INK = { cobalt: "#0058B8", orange: "#FF5428", yellow: "#F5C400", teal: "#00838A", black: "#1A1A1D" };
  // Halftone dot pattern: dots of colour on transparent ground.
  function dots(id, color, size, r) {
    return s("pattern", { id, width: size, height: size, patternUnits: "userSpaceOnUse" },
      s("circle", { cx: size / 2, cy: size / 2, r, fill: color }));
  }
  function artDefs(p) {
    return s("defs", null,
      dots(p + "fy", INK.yellow, 7, 2.1),
      dots(p + "fc", INK.cobalt, 7, 2.2),
      dots(p + "ft", INK.teal, 6, 1.7),
      dots(p + "fk", "rgba(26,26,29,.55)", 5, 1.1),
      dots(p + "fo", INK.orange, 8, 2.4));
  }
  const ov = (el) => { el.setAttribute("class", "ov"); return el; };

  // Lead feature: mountain / sun / circles / halftone / diagonal bar composition.
  function risoLeadArt() {
    const p = "rl" + (++artSeq);
    const svg = s("svg", { class: "riso-art", viewBox: "0 0 640 380", role: "img", "aria-label": "Risograph illustration: geometric mountains, sun and circles", focusable: "false" });
    svg.append(artDefs(p));
    svg.append(s("rect", { x: 0, y: 0, width: 640, height: 380, fill: "#EDE4CF" }));
    svg.append(ov(s("rect", { x: 0, y: 0, width: 640, height: 380, fill: "url(#" + p + "fk)", opacity: .55 })));
    // yellow sun
    svg.append(ov(s("circle", { cx: 196, cy: 92, r: 52, fill: INK.yellow })));
    // orange disc
    svg.append(ov(s("circle", { cx: 322, cy: 190, r: 118, fill: INK.orange })));
    // cobalt halftone disc, offset (misregistration feel)
    svg.append(ov(s("circle", { cx: 404, cy: 150, r: 96, fill: "url(#" + p + "fc)" })));
    // teal slab, slightly tilted
    svg.append(ov(s("rect", { x: 470, y: 40, width: 92, height: 290, fill: INK.teal, opacity: .78, transform: "rotate(7 516 185)" })));
    // mountains
    svg.append(ov(s("polygon", { points: "236,300 350,128 466,300", fill: INK.cobalt, opacity: .92 })));
    svg.append(ov(s("polygon", { points: "150,300 262,170 372,300", fill: INK.cobalt, opacity: .8 })));
    // yellow halftone block
    svg.append(ov(s("rect", { x: 40, y: 236, width: 250, height: 120, fill: INK.yellow, opacity: .55 })));
    svg.append(ov(s("rect", { x: 40, y: 236, width: 250, height: 120, fill: "url(#" + p + "fy)" })));
    // orange diagonal bar
    svg.append(ov(s("rect", { x: 150, y: 262, width: 190, height: 26, fill: INK.orange, transform: "rotate(-7 245 275)" })));
    // frame line
    svg.append(s("rect", { x: 0.5, y: 0.5, width: 639, height: 379, fill: "none", stroke: INK.black, "stroke-width": 1 }));
    return svg;
  }

  // Small banner variants, one per page, same ink language.
  function risoBanner(variant) {
    const p = "rb" + (++artSeq);
    const W = 320, H = 170;
    const svg = s("svg", { class: "riso-art", viewBox: "0 0 " + W + " " + H, "aria-hidden": "true", focusable: "false" });
    svg.append(artDefs(p));
    svg.append(s("rect", { width: W, height: H, fill: "#EDE4CF" }));
    svg.append(ov(s("rect", { width: W, height: H, fill: "url(#" + p + "fk)", opacity: .5 })));
    const add = (...els) => els.forEach((e) => svg.append(ov(e)));
    switch (variant) {
      case 2: // Identity: rising sun over horizon lines
        add(s("circle", { cx: 160, cy: 112, r: 62, fill: INK.orange }),
            s("circle", { cx: 206, cy: 70, r: 30, fill: INK.yellow }),
            s("rect", { x: 0, y: 112, width: W, height: 58, fill: INK.cobalt, opacity: .85 }),
            s("rect", { x: 30, y: 128, width: 260, height: 5, fill: "#EDE4CF", opacity: .8 }),
            s("rect", { x: 60, y: 144, width: 200, height: 5, fill: "#EDE4CF", opacity: .8 }));
        break;
      case 3: // Floor map: stacked tower slabs
        add(s("rect", { x: 196, y: 16, width: 70, height: 150, fill: INK.teal, opacity: .75 }),
            s("rect", { x: 60, y: 26, width: 150, height: 28, fill: INK.yellow }),
            s("rect", { x: 60, y: 60, width: 150, height: 28, fill: INK.orange, opacity: .9 }),
            s("rect", { x: 60, y: 94, width: 150, height: 28, fill: "url(#" + p + "fc)" }),
            s("rect", { x: 60, y: 128, width: 150, height: 28, fill: INK.cobalt, opacity: .85 }),
            s("circle", { cx: 236, cy: 52, r: 22, fill: INK.yellow }));
        break;
      case 4: // Programs: overlapping circles
        add(s("circle", { cx: 110, cy: 86, r: 58, fill: INK.yellow }),
            s("circle", { cx: 170, cy: 86, r: 58, fill: INK.orange, opacity: .9 }),
            s("circle", { cx: 230, cy: 86, r: 58, fill: "url(#" + p + "fc)" }),
            s("rect", { x: 40, y: 140, width: 240, height: 12, fill: INK.teal, opacity: .85 }));
        break;
      case 5: // Operations: three steps along an arrow line
        add(s("rect", { x: 24, y: 84, width: 272, height: 3, fill: INK.black, opacity: .8 }),
            s("rect", { x: 36, y: 50, width: 64, height: 70, fill: INK.orange, opacity: .9 }),
            s("rect", { x: 128, y: 36, width: 64, height: 84, fill: INK.cobalt, opacity: .88 }),
            s("rect", { x: 220, y: 22, width: 64, height: 98, fill: "url(#" + p + "ft)" }),
            s("rect", { x: 220, y: 22, width: 64, height: 98, fill: INK.teal, opacity: .35 }),
            s("circle", { cx: 286, cy: 140, r: 16, fill: INK.yellow }));
        break;
      default: // 6 · IP: three columns under a seal
        add(s("rect", { x: 40, y: 40, width: 70, height: 110, fill: "url(#" + p + "fc)" }),
            s("rect", { x: 125, y: 40, width: 70, height: 110, fill: INK.orange, opacity: .85 }),
            s("rect", { x: 210, y: 40, width: 70, height: 110, fill: INK.teal, opacity: .7 }),
            s("circle", { cx: 160, cy: 86, r: 40, fill: INK.yellow, opacity: .9 }),
            s("circle", { cx: 160, cy: 86, r: 22, fill: "none", stroke: INK.black, "stroke-width": 1.5 }));
    }
    return svg;
  }

  // Card thumbnail variants (cycled).
  function risoThumb(n) {
    const p = "rt" + (++artSeq);
    const W = 240, H = 96;
    const svg = s("svg", { class: "riso-art", viewBox: "0 0 " + W + " " + H, "aria-hidden": "true", focusable: "false" });
    svg.append(artDefs(p));
    svg.append(s("rect", { width: W, height: H, fill: "#EDE4CF" }));
    svg.append(s("rect", { x: .5, y: .5, width: W - 1, height: H - 1, fill: "none", stroke: "rgba(26,26,29,.35)" }));
    const add = (...els) => els.forEach((e) => svg.append(ov(e)));
    const v = ((n % 4) + 4) % 4;
    if (v === 0) add(s("circle", { cx: 150, cy: 48, r: 34, fill: INK.orange, opacity: .9 }), s("polygon", { points: "40,84 100,20 160,84", fill: INK.cobalt, opacity: .85 }), s("rect", { x: 170, y: 14, width: 26, height: 70, fill: INK.teal, opacity: .7, transform: "rotate(8 183 49)" }));
    else if (v === 1) add(s("circle", { cx: 80, cy: 50, r: 32, fill: INK.yellow }), s("circle", { cx: 118, cy: 50, r: 32, fill: "url(#" + p + "fc)" }), s("rect", { x: 160, y: 40, width: 60, height: 16, fill: INK.orange, transform: "rotate(-8 190 48)" }));
    else if (v === 2) add(s("rect", { x: 30, y: 20, width: 110, height: 60, fill: "url(#" + p + "fy)" }), s("rect", { x: 30, y: 20, width: 110, height: 60, fill: INK.yellow, opacity: .4 }), s("circle", { cx: 150, cy: 46, r: 30, fill: INK.cobalt, opacity: .85 }), s("circle", { cx: 190, cy: 60, r: 20, fill: INK.orange, opacity: .85 }));
    else add(s("rect", { x: 40, y: 56, width: 160, height: 14, fill: INK.teal, opacity: .8 }), s("polygon", { points: "70,70 120,14 170,70", fill: INK.orange, opacity: .85 }), s("circle", { cx: 186, cy: 30, r: 16, fill: INK.yellow }));
    return svg;
  }
  let thumbSeq = 0;

  function diamondRule() {
    return h("div", { class: "diamond-rule", "aria-hidden": "true" }, h("span", { text: "◇" }));
  }

  function pageHead(id, num, title, intro) {
    return h("header", { class: "page-head" },
      h("div", null,
        h("p", { class: "page-kicker", text: "Page " + num + " of 6" }),
        h("h1", { class: "page-title", id: "title-" + id, tabindex: "-1", text: title }),
        intro && h("p", { class: "page-intro", text: intro })),
      h("div", { class: "page-visual", "aria-hidden": "true" }, risoBanner(Number(num))));
  }
  function section(title, note, ...content) {
    return h("section", { class: "section" },
      h("h2", { class: "section-title" }, title),
      note && h("p", { class: "section-note", text: note }),
      ...content);
  }
  function list(items) { return h("ul", { class: "list-plain" }, items.map((t) => h("li", null, t))); }

  function card({ kicker, title, text, meta, visual, onclick, id }) {
    return h("button", { type: "button", class: "card", id, "aria-haspopup": "dialog", onclick },
      visual && h("span", { class: "card-visual", "aria-hidden": "true" }, risoThumb(thumbSeq++)),
      kicker && h("span", { class: "card-kicker", text: kicker }),
      h("span", { class: "card-title", text: title }),
      text && h("span", { class: "card-text", text: text }),
      meta && h("span", { class: "card-meta" }, meta),
      h("span", { class: "card-action", text: "View details" }));
  }

  /* =========================================================
     Modal system: openModal(item) / closeModal()
     item = { kicker, title, facts:[[label,value]], sections:[{title, text|list|node}],
              visual, jumps:[[pageId,label]], links:[{label, note}] }
     ========================================================= */
  const backdrop = $("#modal-backdrop");
  const modalEl = $("#modal");
  let lastFocus = null;
  let modalTrigger = null;

  function pathOf(el) {
    const path = [];
    while (el && el !== document.body) {
      const parent = el.parentElement;
      if (!parent) return null;
      path.unshift(Array.prototype.indexOf.call(parent.children, el));
      el = parent;
    }
    return el === document.body ? path : null;
  }
  function fromPath(path) {
    if (!path) return null;
    let el = document.body;
    for (const i of path) {
      el = el && el.children[i];
    }
    return el || null;
  }

  function openModal(item) {
    lastFocus = document.activeElement;
    const ev = window.event;
    const target = ev && ev.target instanceof Element ? ev.target.closest("button, a") : null;
    modalTrigger = target && target.closest(".page") ? target : (lastFocus && lastFocus.closest && lastFocus.closest(".page") ? lastFocus : null);
    $("#modal-kicker").textContent = tr(item.kicker || "");
    $("#modal-title").textContent = tr(item.title || "");
    const body = $("#modal-body");
    body.replaceChildren();
    if (item.visual) body.append(h("div", { class: "modal-visual", "aria-hidden": "true" }, risoThumb(thumbSeq++)));
    if (item.facts && item.facts.length) {
      const dl = h("dl", { class: "facts" });
      for (const [k, v] of item.facts) dl.append(h("dt", { text: k }), h("dd", null, v instanceof Node ? v : val(v)));
      body.append(dl);
    }
    for (const s of item.sections || []) {
      const sec = h("div", { class: "modal-section" }, s.title && h("h3", { text: s.title }));
      if (s.text) for (const t of [].concat(s.text)) sec.append(h("p", null, t));
      if (s.list) sec.append(s.list.length ? list(s.list) : h("p", { class: "ns", text: NS }));
      if (s.node) sec.append(s.node);
      body.append(sec);
    }
    const foot = $("#modal-footer");
    foot.replaceChildren();
    if (item.jumps && item.jumps.length) {
      foot.append(h("span", { class: "footer-label", text: "Go to page" }));
      for (const [pid, label] of item.jumps) {
        foot.append(h("a", { class: "btn", href: "#" + pid, onclick: () => closeModal(false) }, label + " →"));
      }
    }
    backdrop.hidden = false;
    document.body.classList.add("modal-open");
    $("#modal-close").focus();
  }

  function closeModal(restoreFocus = true) {
    if (backdrop.hidden) return;
    backdrop.hidden = true;
    document.body.classList.remove("modal-open");
    if (restoreFocus && lastFocus && document.contains(lastFocus)) lastFocus.focus();
    lastFocus = null;
    modalTrigger = null;
  }

  $("#modal-close").addEventListener("click", () => closeModal());
  backdrop.addEventListener("mousedown", (e) => { if (e.target === backdrop) closeModal(); });
  document.addEventListener("keydown", (e) => {
    if (backdrop.hidden) return;
    if (e.key === "Escape") { e.preventDefault(); closeModal(); return; }
    if (e.key === "Tab") {
      const f = [...modalEl.querySelectorAll('button, a[href], input, [tabindex]:not([tabindex="-1"])')].filter((x) => !x.disabled);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      else if (!modalEl.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
    }
  });
  window.openModal = openModal;
  window.closeModal = closeModal;

  /* =========================================================
     Checklist builder (clickable checkbox + label that opens popup)
     ========================================================= */
  const checklistState = {};
  function checklist(key, items, describe) {
    checklistState[key] = checklistState[key] || new Set();
    const done = checklistState[key];
    const progress = h("span", { class: "check-progress" });
    const update = () => { progress.textContent = tr(done.size + " of " + items.length + " checked"); };
    const ul = h("ul", { class: "checklist" });
    for (const it of items) {
      const cb = h("input", { type: "checkbox", id: "cb-" + it.id, "aria-label": "Mark as done: " + it.text });
      cb.checked = done.has(it.id);
      cb.addEventListener("change", () => { cb.checked ? done.add(it.id) : done.delete(it.id); update(); });
      ul.append(h("li", null,
        h("span", { class: "check-wrap" }, cb),
        h("button", { type: "button", class: "check-open", "aria-haspopup": "dialog", onclick: () => openModal(describe(it)) },
          h("span", { class: "check-text", text: it.text }),
          h("span", { class: "card-action", text: "Details" }))));
    }
    update();
    return { ul, progress };
  }


  /* ===== Minimal renderers ===== */

  /* ---------------- Riso editorial icons (48×48, line + spot ink) ---------------- */
  const K = "#1A1A1D", C = "#0058B8", O = "#FF5428", Y = "#F5C400", T = "#00838A";
  const P = (d, extra) => ["path", Object.assign({ d, fill: "none", stroke: K, "stroke-width": 2.2, "stroke-linecap": "round", "stroke-linejoin": "round" }, extra || {})];
  const F = (d, fill, extra) => ["path", Object.assign({ d, fill, class: "ov" }, extra || {})];
  const CI = (cx, cy, r, extra) => ["circle", Object.assign({ cx, cy, r, fill: "none", stroke: K, "stroke-width": 2.2 }, extra || {})];
  const CF = (cx, cy, r, fill, extra) => ["circle", Object.assign({ cx, cy, r, fill, class: "ov" }, extra || {})];
  const R = (x, y, w, hh, extra) => ["rect", Object.assign({ x, y, width: w, height: hh, fill: "none", stroke: K, "stroke-width": 2.2 }, extra || {})];
  const RF = (x, y, w, hh, fill, extra) => ["rect", Object.assign({ x, y, width: w, height: hh, fill, class: "ov" }, extra || {})];
  const L = (x1, y1, x2, y2, extra) => ["line", Object.assign({ x1, y1, x2, y2, stroke: K, "stroke-width": 2.2, "stroke-linecap": "round" }, extra || {})];

  const ICONS = {
    person: [CF(30, 14, 9, Y), CI(22, 16, 7), P("M9 40c0-8 6-13 13-13s13 5 13 13")],
    program: [RF(10, 12, 22, 28, O, { opacity: .85 }), R(14, 8, 22, 30), L(19, 17, 31, 17), L(19, 23, 31, 23), L(19, 29, 27, 29)],
    partner: [CF(19, 24, 12, C, { opacity: .85 }), CF(30, 24, 12, Y), CI(19, 24, 12), CI(30, 24, 12)],
    legal: [RF(8, 8, 14, 32, O, { opacity: .8 }), L(24, 8, 24, 40), L(16, 12, 34, 12), L(16, 12, 11, 24), L(16, 12, 21, 24), P("M11 24a5 5 0 0 0 10 0"), L(34, 12, 29, 24), L(34, 12, 39, 24), P("M29 24a5 5 0 0 0 10 0"), L(18, 40, 30, 40)],
    purpose: [RF(8, 10, 16, 28, T, { opacity: .55 }), P("M24 12c-4-3-9-3-14-2v26c5-1 10-1 14 2 4-3 9-3 14-2V10c-5-1-10-1-14 2z"), L(24, 12, 24, 38)],
    approval: [RF(12, 10, 26, 26, Y), R(9, 8, 24, 28), P("M14 27l5 5 9-11"), CI(35, 35, 6, { fill: O, stroke: K })],
    mission: [CF(24, 24, 15, O, { opacity: .85 }), CI(24, 24, 16), CI(24, 24, 9), CI(24, 24, 2.5, { fill: K }), L(24, 24, 37, 11), P("M33 10h5v5")],
    vision: [CF(30, 22, 11, C, { opacity: .5 }), P("M5 24c6-10 12-14 19-14s13 4 19 14c-6 10-12 14-19 14S11 34 5 24z"), CI(24, 24, 6, { fill: K })],
    history: [RF(10, 12, 28, 26, Y), R(8, 10, 30, 28), L(8, 18, 38, 18), L(15, 6, 15, 13), L(31, 6, 31, 13), CI(25, 28, 5), L(25, 25, 25, 28), L(25, 28, 28, 30)],
    priority: [CF(27, 26, 14, T, { opacity: .6 }), P("M24 6l5.5 11.5L42 19l-9 8.8 2.1 12.4L24 34.3 12.9 40.2 15 27.8 6 19l12.5-1.5z")],
    talent: [CF(18, 16, 7, O), CI(18, 17, 6), P("M7 39c0-7 5-11 11-11s11 4 11 11"), CI(33, 18, 5), P("M30 29c6 0 11 4 11 10")],
    content: [RF(10, 10, 22, 26, C, { opacity: .6 }), R(13, 8, 24, 30), P("M31 8v10l-4-3-4 3V8"), L(18, 26, 32, 26), L(18, 31, 28, 31)],
    guidelines: [CF(9, 12, 3, O), CF(9, 24, 3, C), CF(9, 36, 3, T), L(17, 12, 40, 12), L(17, 24, 40, 24), L(17, 36, 34, 36)],
    library: [RF(8, 10, 8, 28, O), R(8, 10, 8, 28), R(16, 10, 7, 28), RF(25, 12, 7, 26, C, { opacity: .7 }), P("M25 12l7-2 6 27-7 2z"), L(6, 40, 42, 40)],
    storage: [RF(9, 16, 30, 22, Y), R(9, 16, 30, 22), P("M7 10h34v6H7z"), L(20, 24, 28, 24)],
    makers: [RF(10, 30, 28, 8, O, { opacity: .8 }), P("M30 8l10 10-5 5-10-10z"), L(27, 16, 12, 31), R(8, 38, 32, 3)],
    office: [R(8, 24, 32, 4), L(12, 28, 12, 40), L(36, 28, 36, 40), RF(16, 10, 16, 12, T, { opacity: .7 }), R(16, 10, 16, 12), L(24, 22, 24, 24)],
    exhibition: [RF(10, 10, 28, 24, C, { opacity: .55 }), R(8, 8, 32, 26), P("M11 30l8-10 6 6 5-5 7 9"), CF(30, 15, 3.5, Y), L(18, 34, 14, 42), L(30, 34, 34, 42)],
    immersive: [RF(8, 18, 32, 18, T, { opacity: .6 }), P("M8 18h32v14c0 3-3 5-6 5-4 0-5-5-10-5s-6 5-10 5c-3 0-6-2-6-5z"), CI(17, 26, 3.5), CI(31, 26, 3.5), P("M18 12l6-4 6 4")],
    think: [RF(10, 10, 28, 20, Y), P("M8 10h32v20H22l-8 8v-8H8z"), CF(17, 20, 2, K), CF(24, 20, 2, K), CF(31, 20, 2, K)],
    print: [RF(10, 8, 28, 12, C, { opacity: .6 }), R(12, 6, 24, 12), R(6, 18, 36, 16), RF(12, 28, 24, 14, O, { opacity: .8 }), R(12, 28, 24, 14), L(17, 34, 31, 34), CF(36, 23, 2, K)],
    societies: [CF(24, 14, 6, O), CI(24, 15, 5.5), CI(11, 19, 4.5), CI(37, 19, 4.5), P("M14 38c0-6 4-10 10-10s10 4 10 10"), P("M3 36c0-5 3-8 8-8"), P("M45 36c0-5-3-8-8-8")],
    workshop: [RF(8, 32, 32, 7, Y), P("M14 34L30 10l6 4-16 24z"), L(30, 10, 36, 14), CI(12, 14, 5), L(12, 9, 12, 19), L(7, 14, 17, 14)],
    designweek: [RF(9, 13, 30, 26, O, { opacity: .75 }), R(8, 11, 32, 28), L(8, 19, 40, 19), L(15, 7, 15, 14), L(33, 7, 33, 14), P("M24 23l2 4 4.5.5-3.3 3 1 4.5-4.2-2.3-4.2 2.3 1-4.5-3.3-3 4.5-.5z")],
    challenge: [CF(14, 10, 8, C, { opacity: .7 }), P("M14 8v32"), P("M14 10h22l-5 7 5 7H14"), L(8, 40, 22, 40)],
    factory: [RF(8, 22, 32, 18, T, { opacity: .6 }), P("M8 40V22l10 6v-6l10 6v-6l12 6v12z"), R(30, 8, 5, 14)],
    community: [CF(24, 26, 14, Y), P("M24 40s-13-8-13-18a7 7 0 0 1 13-3 7 7 0 0 1 13 3c0 10-13 18-13 18z")],
    attendance: [RF(10, 10, 26, 30, C, { opacity: .5 }), R(12, 8, 26, 32), R(18, 5, 14, 6), P("M17 22l3 3 6-6"), L(29, 23, 34, 23), P("M17 32l3 3 6-6"), L(29, 33, 34, 33)],
    tier1: [CF(24, 20, 12, Y), CI(24, 20, 12), P("M24 13l2.2 4.6 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5-3.6-3.5 5-.7z"), P("M17 30l-3 12 10-5 10 5-3-12")],
    tier2: [RF(8, 18, 32, 20, O, { opacity: .7 }), R(8, 18, 32, 20), P("M18 18v-6h12v6"), L(8, 27, 40, 27), R(21, 24, 6, 6)],
    tier3: [CF(24, 24, 14, T, { opacity: .65 }), CI(24, 24, 15), CI(24, 24, 8), P("M24 19v10M21 22h5a2 2 0 0 1 0 4h-4a2 2 0 0 0 0 4h5")],
    conduct: [RF(10, 8, 28, 32, C, { opacity: .45 }), P("M24 6l15 5v11c0 10-6 17-15 20C15 39 9 32 9 22V11z"), P("M17 24l5 5 9-10")],
    volunteers: [CF(33, 30, 9, O, { opacity: .8 }), CI(20, 15, 6), P("M9 38c0-7 5-11 11-11 4 0 7 2 9 5"), L(33, 25, 33, 35), L(28, 30, 38, 30)],
    catering: [RF(8, 32, 32, 5, Y), P("M10 30a14 14 0 0 1 28 0z"), L(6, 36, 42, 36), CI(24, 14, 2, { fill: K })],
    gate: [RF(8, 12, 32, 24, T, { opacity: .5 }), R(8, 12, 32, 24), CI(18, 22, 4), P("M12 32c0-4 3-6 6-6s6 2 6 6"), L(28, 21, 35, 21), L(28, 27, 35, 27)],
    consent: [RF(10, 8, 24, 32, O, { opacity: .55 }), R(11, 7, 24, 32), L(16, 16, 30, 16), L(16, 22, 30, 22), P("M16 31c3-4 6 2 9-2s4 1 6-1")],
    registration: [RF(10, 8, 28, 32, Y), R(11, 8, 26, 32), R(18, 5, 12, 6), CI(24, 20, 4), P("M17 31c1-4 4-6 7-6s6 2 7 6")],
    docs: [RF(12, 10, 24, 30, C, { opacity: .5 }), P("M12 6h16l8 8v28H12z"), P("M28 6v8h8"), L(17, 22, 31, 22), L(17, 28, 31, 28), L(17, 34, 26, 34)],
    safety: [RF(8, 22, 32, 8, Y), P("M10 30v-4a14 14 0 0 1 28 0v4z"), R(7, 30, 34, 5), L(24, 12, 24, 20)],
    outcome: [RF(10, 30, 28, 10, O, { opacity: .7 }), R(10, 30, 28, 10), P("M24 6v17"), P("M17 17l7 7 7-7")],
    collection: [RF(9, 14, 30, 26, T, { opacity: .55 }), P("M8 16l16-8 16 8-16 8z"), P("M8 16v22l16 6 16-6V16"), L(24, 24, 24, 44)],
    checklist: [RF(8, 8, 14, 14, Y), R(8, 8, 13, 13), P("M11 14l3 3 5-6"), L(27, 14, 40, 14), R(8, 27, 13, 13), P("M11 33l3 3 5-6"), L(27, 33, 40, 33)],
    ownership: [CF(30, 18, 8, O, { opacity: .85 }), CI(19, 19, 8), P("M25 25l14 14"), L(34, 34, 38, 30), L(30, 30, 34, 26)],
    credit: [RF(10, 8, 28, 24, C, { opacity: .5 }), R(9, 7, 30, 24), L(24, 31, 24, 36), CF(24, 39, 4, Y), P("M15 19l6-6 6 6 6-6")],
    individual: [CF(30, 14, 8, Y), CI(24, 15, 7), P("M11 40c0-8 6-13 13-13s13 5 13 13")],
    workshopproj: [RF(8, 12, 32, 22, T, { opacity: .5 }), R(8, 12, 32, 22), CI(17, 23, 4), CI(30, 23, 4), L(8, 40, 40, 40)],
    external: [RF(26, 10, 14, 28, O, { opacity: .6 }), P("M26 8h14v32H26"), L(6, 24, 32, 24), P("M26 18l6 6-6 6")],
    audience: [CF(14, 16, 6, C, { opacity: .7 }), CI(14, 17, 5), CI(24, 14, 5), CI(34, 17, 5), P("M6 38c0-6 4-10 8-10"), P("M16 38c0-7 3-11 8-11s8 4 8 11"), P("M34 28c4 0 8 4 8 10")],
    standards: [RF(10, 8, 28, 32, Y), R(10, 8, 28, 32), P("M24 14l7 3v6c0 5-3 8-7 10-4-2-7-5-7-10v-6z"), L(16, 36, 32, 36)],
    comms: [RF(8, 14, 32, 22, C, { opacity: .5 }), R(7, 12, 34, 24), P("M7 13l17 13 17-13"), CF(38, 34, 5, O)],
    governance: [RF(8, 36, 32, 4, T, { opacity: .7 }), P("M6 17L24 7l18 10z"), L(11, 21, 11, 34), L(19, 21, 19, 34), L(29, 21, 29, 34), L(37, 21, 37, 34), L(6, 40, 42, 40)],
    cycle: [CF(30, 30, 10, Y), P("M38 24a14 14 0 1 1-4-10"), P("M38 8v8h-8")],
    sharing: [CF(34, 12, 5, O), CI(12, 24, 5), CI(34, 12, 5), CI(34, 36, 5), L(16, 21, 30, 14), L(16, 27, 30, 34)],
    onboarding: [CF(16, 14, 7, C, { opacity: .7 }), CI(18, 15, 6), P("M7 38c0-7 5-11 11-11s11 4 11 11"), L(36, 16, 36, 30), L(29, 23, 43, 23)],
    validity: [CF(24, 24, 14, T, { opacity: .6 }), CI(24, 24, 15), P("M16 24l6 6 11-12")],
  };
  function icon(name) {
    const svg = s("svg", { class: "ico", viewBox: "0 0 48 48", "aria-hidden": "true", focusable: "false" });
    for (const [tag, attrs] of ICONS[name] || ICONS.docs) svg.append(s(tag, attrs));
    return svg;
  }

  /* ---------------- Minimal tile: icon + short header (+ tiny tag) ---------------- */
  function tile({ ic, title, short, tag, onclick, cls, id, dataset, label }) {
    const b = h("button", { type: "button", class: "tile" + (cls ? " " + cls : ""), id, "aria-haspopup": "dialog",
      "aria-label": label || (title + (tag ? " · " + tag : "")), onclick },
      h("span", { class: "tile-ico", "aria-hidden": "true" }, icon(ic)),
      short ? h("span", { class: "tile-title" }, h("span", { class: "t-long", text: title }), h("span", { class: "t-short", text: short, "aria-hidden": "true" })) : h("span", { class: "tile-title", text: title }),
      tag && h("span", { class: "tile-tag", text: tag }));
    if (dataset) Object.assign(b.dataset, dataset);
    return b;
  }
  function pageHead(id, num, title) {
    return h("header", { class: "page-head" },
      h("span", { class: "page-num", "aria-hidden": "true", text: String(num).padStart(2, "0") }),
      h("h1", { class: "page-title", id: "title-" + id, tabindex: "-1", text: title }));
  }
  const groupLabel = (text) => h("p", { class: "group-label" }, h("span", { text }));

  /* ---------------- Checklists rendered inside the popup ---------------- */
  const mChecklistState = {};
  function checklistNode(key, items, detailOf) {
    mChecklistState[key] = mChecklistState[key] || new Set();
    const done = mChecklistState[key];
    const progress = h("p", { class: "check-progress" });
    const update = () => { progress.textContent = tr(done.size + " of " + items.length + " checked"); };
    const ul = h("ul", { class: "checklist" });
    for (const it of items) {
      const cb = h("input", { type: "checkbox", id: "mcb-" + it.id, "aria-label": "Mark as done: " + it.text });
      cb.checked = done.has(it.id);
      cb.addEventListener("change", () => { cb.checked ? done.add(it.id) : done.delete(it.id); update(); });
      const detail = h("div", { class: "check-detail", id: "det-" + it.id, hidden: true }, detailOf(it));
      const btn = h("button", { type: "button", class: "check-open", "aria-expanded": "false", "aria-controls": detail.id },
        h("span", { class: "check-text", text: it.text }), h("span", { class: "check-caret", "aria-hidden": "true", text: "+" }));
      btn.addEventListener("click", () => {
        const open = btn.getAttribute("aria-expanded") === "true";
        btn.setAttribute("aria-expanded", String(!open));
        detail.hidden = open;
        btn.querySelector(".check-caret").textContent = open ? "+" : "−";
      });
      ul.append(h("li", null, h("div", { class: "check-row" }, h("span", { class: "check-wrap" }, cb), btn), detail));
    }
    update();
    return h("div", { class: "modal-checklist" }, progress, ul);
  }

  function approvalNode() {
    const d = D.doc;
    const meta = h("dl", { class: "doc-meta" });
    [["Document", d.title + " " + d.year], ["Organization / Unit", d.org + " · " + d.unit],
     ["Processes Number", d.processNumber + " — placeholder in manual"], ["Revision No.", d.revision],
     ["Issue Date", d.issueDate], ["Effective Date", d.effectiveDate], ["Status", d.status], ["Classification", d.footer]
    ].forEach(([k, v]) => meta.append(h("div", null, h("dt", { text: k }), h("dd", null, val(v)))));
    const table = h("table", { class: "table" },
      h("thead", null, h("tr", null, ["Step", "Role", "Name, Position", "Signature", "Date"].map((t) => h("th", { scope: "col", text: t })))),
      h("tbody", null, d.approvalSheet.map((r, i) => h("tr", null,
        h("td", { text: String(i + 1) }), h("td", null, h("strong", { text: r.role }), h("br"), r.by),
        h("td", { class: "ns", text: "Blank in manual" }), h("td", { class: "ns", text: "Blank in manual" }), h("td", { class: "ns", text: "Blank in manual" })))));
    return h("div", { class: "approval-node" }, meta, h("div", { class: "table-wrap" }, table),
      h("p", { style: "margin-top:12px", text: d.processOwner }),
      h("p", { class: "section-note", style: "margin-top:4px", text: d.processOwnerExample }),
      h("h3", { class: "block-title", style: "margin-top:16px", text: "Contents" }),
      h("ol", { class: "list-plain" }, d.contents.map((c) => h("li", null, c))));
  }

  /* ---------------- Page 1 — Quick Start ---------------- */
  const ROLE_ICONS = { "role-new-member": "person", "role-running": "program", "role-partner": "partner", "role-legal": "legal" };
  function openRole(r) {
    openModal({ kicker: "Quick Start · Role", title: r.title,
      sections: [{ text: r.summary }, { title: "Quick-start checklist", list: r.checklist }, { title: "Key rules from the manual", list: r.rules }],
      jumps: r.jumps });
  }
  function renderQuickStart() {
    const sw = h("div", { class: "swatches", "aria-hidden": "true" },
      ["#0058B8", "#FF5428", "#F5C400", "#00838A", "#1A1A1D"].map((c) => h("i", { style: "background:" + c })));
    $("#page-quick-start").replaceChildren(
      pageHead("quick-start", 1, "Quick Start"),
      h("div", { class: "qs" },
        h("figure", { class: "qs-figure" },
          h("img", { class: "riso-art qs-building-art", src: "assets/ithra_building_icon_riso.png?v=10", width: "900", height: "494", alt: "Risograph illustration of the Ithra building with the Idea Lab highlighted in orange", decoding: "async" }),
          h("img", { class: "qs-building-app", src: "assets/ithra_building_app_theme.jpg?v=10", width: "1000", height: "562", alt: "", "aria-hidden": "true", decoding: "async" })),
        h("div", { class: "qs-side" },
          h("div", { class: "tiles tiles-roles" }, D.roles.map((r) => tile({ ic: ROLE_ICONS[r.id], title: r.title, onclick: () => openRole(r) }))),
          h("div", { class: "tiles tiles-about" },
            tile({ ic: "purpose", title: "Purpose & Statement", onclick: () => openModal({ kicker: "Sections 1–2", title: "Purpose & Statement",
              sections: [{ title: "1. Policy Manual Purpose", text: D.purpose }, { title: "2. Policy Manual Statement", text: D.statement }] }) }),
            tile({ ic: "approval", title: "Approval Sheet", onclick: () => openModal({ kicker: "Document control · " + D.doc.title + " " + D.doc.year,
              title: "Approval Sheet", sections: [{ node: approvalNode() }] }) })),
          sw)));
  }

  /* ---------------- Page 2 — Identity & Strategy ---------------- */
  function renderIdentity() {
    const I = D.identity;
    const info = (ic, title, text, ref, tag) => tile({ ic, title, tag, onclick: () => openModal({ kicker: ref, title, sections: [{ text }] }) });
    const objShort = ["Local Sector & Talent", "Creative Content"];
    const objIcons = ["talent", "content"];
    $("#page-identity").replaceChildren(
      pageHead("identity", 2, "Identity & Strategy"),
      h("div", { class: "id-wrap" },
        h("div", { class: "tiles tiles-4" },
          info("mission", "Mission", I.mission, "Section 3.1"),
          info("vision", "Vision", I.vision, "Section 3.2"),
          info("history", "History · 2018", I.history, "Section 3.3"),
          info("priority", "Priority", I.priority, "Section 3.4 · Priority Areas")),
        groupLabel("Strategic Objectives"),
        h("div", { class: "tiles tiles-2" }, I.objectives.map((o, i) => tile({ ic: objIcons[i], title: objShort[i], tag: "Objective " + (i + 1),
          label: o.title,
          onclick: () => openModal({ kicker: "Section 3.4", title: o.title,
            sections: [{ title: "Key actions", list: o.actions }, { title: "Proof points (examples)", list: o.proof }] }) }))),
        h("div", { class: "tiles tiles-1" }, tile({ ic: "guidelines", title: "Overall Guidelines", tag: I.guidelines.length + " guidelines", cls: "tile-wide",
          onclick: () => openModal({ kicker: "Section 4", title: "Policies — Overall Guidelines", sections: [{ title: "The Idea Lab will", list: I.guidelines }] }) }))));
  }

  /* ---------------- Page 3 — Knowledge Tower Floor Map ---------------- */
  const ROOM_ICONS = { "material-library": "library", "storage-room": "storage", "red-room": "makers", "office-area": "office",
    "show-tank": "exhibition", "immersive-lab": "immersive", "think-tank": "think", "printing-house": "print" };
  const shortVal = (v) => { const t = v == null ? "" : String(v).trim(); return !t || t === "-" ? "" : t; };
  function openSpace(sp) {
    const sections = [{ title: "Purpose", text: sp.purpose ? sp.purpose : undefined, list: sp.purpose ? undefined : [] }];
    if (sp.extra) sections.push({ title: sp.extra.label, text: sp.extra.text });
    const manual = shortVal(sp.manual);
    sections.push({ title: "Sub-manual", text: manual ? "Reference: " + manual + " (named in the manual; no link or file is provided in the .docx)." : NS });
    sections.push({ title: "Section 10 · All areas", text: "“All listed areas will follow the code of conduct that adheres to maintaining all purchased collections.”" });
    openModal({ kicker: "Level " + sp.level + " · Knowledge Tower", title: sp.name,
      facts: [["Level", "Level " + sp.level + " Knowledge Tower"], ["Age limit", sp.age], ["Maximum capacity", sp.capacity],
        ["Working hours", sp.hours], ["Sub-manual", sp.manual]],
      sections });
  }
  function renderFloorMap() {
    const levels = [7, 6, 5, 4];
    $("#page-floor-map").replaceChildren(
      pageHead("floor-map", 3, "Knowledge Tower Floor Map"),
      h("div", { class: "tower" }, levels.map((lv) => h("div", { class: "floor", dataset: { level: String(lv) } },
        h("div", { class: "floor-label" }, h("strong", { text: "L" + lv }), h("span", { text: "Level " + lv })),
        h("div", { class: "floor-rooms" }, D.spaces.filter((sp) => sp.level === lv).map((sp) =>
          tile({ ic: ROOM_ICONS[sp.id] || "library", title: sp.name, label: sp.name, short: sp.id === "show-tank" ? "Show Tank" : null, tag: shortVal(sp.age) || null, cls: "room", dataset: { room: sp.id }, onclick: () => openSpace(sp) })))))));
  }

  /* ---------------- Page 4 — Programs & Eligibility ---------------- */
  const PROG_ICONS = { "p-societies": "societies", "p-workshops": "workshop", "p-idw": "designweek", "p-challenges": "challenge",
    "p-immersive": "immersive", "p-factory": "factory", "p-community": "community" };
  const PROG_SHORT = { "p-immersive": "Immersive Lab Residency" };
  const PROG_NARROW = { "p-workshops": "Workshops", "p-idw": "Design Week", "p-challenges": "Challenges", "p-immersive": "Immersive Lab",
    "p-factory": "Factory & Library", "p-community": "Community" };
  const filters = { age: new Set(), audience: new Set() };
  function openProgram(p) {
    const sections = [{ title: "Description", text: p.desc }];
    if (p.list) sections.push({ title: p.listLabel, list: p.list });
    if (p.sub) sections.push({ title: p.sub.title, text: p.sub.text });
    sections.push({ title: p.eligibilityLabel || "Target audience & eligibility", list: p.eligibility });
    openModal({ kicker: "Program " + p.num, title: p.name, sections });
  }
  function matchesProgram(p) {
    let okAge = true, okAud = true;
    if (filters.age.size) okAge = [...filters.age].some((a) => a === "ns" ? p.ageGroups.length === 0 : p.ageGroups.includes(a));
    if (filters.audience.size) okAud = [...filters.audience].some((a) => a === "ns" ? p.audiences.length === 0 : p.audiences.includes(a));
    return okAge && okAud;
  }
  const AGE_SHORT = { "3": "3+", "13": "13+", "16": "16+", ns: "N/S" };
  const AUD_SHORT = { societies: "Societies", youth: "Youth", schools: "Schools", students: "Students", corporate: "Corporate", public: "Public",
    professionals: "Professionals", emerging: "Emerging", enthusiasts: "Enthusiasts", practitioners: "Practitioners", sponsors: "Sponsors", xr: "XR", ns: "N/S" };
  function pill(group, f, short) {
    const input = h("input", { type: "checkbox", name: "filter-" + group, value: f.id, id: "f-" + group + "-" + f.id });
    input.addEventListener("change", () => { input.checked ? filters[group].add(f.id) : filters[group].delete(f.id); applyFilters(); });
    return h("label", { class: "chip", for: "f-" + group + "-" + f.id, title: f.label }, input, h("span", { text: short[f.id] || f.label }));
  }
  function applyFilters() {
    const grid = $("#program-grid");
    let shown = 0;
    for (const p of D.programs) {
      const el = grid.querySelector('[data-program="' + p.id + '"]');
      const ok = matchesProgram(p);
      el.hidden = !ok;
      if (ok) shown++;
    }
    $("#filter-count").textContent = shown + " / " + D.programs.length;
    $("#program-empty").hidden = shown !== 0;
  }
  function openAttendance() {
    const A = D.attendance;
    openModal({ kicker: "Attendance & Participation Policy", title: "Attendance Policy",
      sections: [{ text: A.intro }, { title: "A · General eligibility", list: A.general.map((g) => g.t + ": " + g.d) },
        { title: "C · Documentation & tracking", list: A.tracking.map((g) => g.t + ": " + g.d) }] });
  }
  function renderPrograms() {
    const count = h("span", { class: "filter-count", id: "filter-count", "aria-live": "polite" });
    const clear = h("button", { type: "button", class: "btn btn-small", id: "clear-filters" }, "Reset");
    clear.addEventListener("click", () => {
      filters.age.clear(); filters.audience.clear();
      document.querySelectorAll("#program-filters input").forEach((i) => { i.checked = false; });
      const sel = $("#f-audience-select"); if (sel) sel.value = "";
      applyFilters();
    });
    const audSel = h("select", { class: "aud-select", id: "f-audience-select", "aria-label": "Audience type" },
      h("option", { value: "", text: "All audiences" }), D.audienceFilters.map((f) => h("option", { value: f.id, text: AUD_SHORT[f.id] || f.label })));
    if (filters.audience.size === 1) audSel.value = [...filters.audience][0];
    audSel.addEventListener("change", () => { filters.audience.clear(); if (audSel.value) filters.audience.add(audSel.value); applyFilters(); });
    const filtersBox = h("div", { class: "filters", id: "program-filters" }, audSel,
      h("div", { class: "filter-group", role: "group", "aria-label": "Age group" }, h("span", { class: "filter-name", text: "Age" }), D.ageFilters.map((f) => pill("age", f, AGE_SHORT))),
      h("div", { class: "filter-group filter-audience", role: "group", "aria-label": "Audience type" }, h("span", { class: "filter-name", text: "Audience" }), D.audienceFilters.map((f) => pill("audience", f, AUD_SHORT))),
      h("div", { class: "filter-bar" }, count, clear));
    filtersBox.querySelectorAll('input[type="checkbox"]').forEach((input) => {
      const group = input.name === "filter-age" ? "age" : "audience";
      input.checked = filters[group].has(input.value);
    });
    const grid = h("div", { class: "tiles tiles-programs", id: "program-grid" }, D.programs.map((p) =>
      tile({ ic: PROG_ICONS[p.id], title: PROG_SHORT[p.id] || p.name, short: PROG_NARROW[p.id] || null, tag: p.num, label: p.name, cls: "program", dataset: { program: p.id }, onclick: () => openProgram(p) })));
    // keep .card-title for compatibility with existing checks
    grid.querySelectorAll(".tile-title").forEach((t) => t.classList.add("card-title"));
    const empty = h("p", { id: "program-empty", class: "ns", hidden: true, text: "No programs match." });
    $("#page-programs").replaceChildren(
      pageHead("programs", 4, "Programs & Eligibility"),
      h("div", { class: "prog-wrap" }, filtersBox, grid, empty));
    applyFilters();
  }


  /* ---------------- Page 5 — Partnerships & Participation ---------------- */
  function renderPartnerships() {
    const tierIcons = ["tier1", "tier2", "tier3"];
    const tierShort = ["Knowledge Partner", "Execution Partner", "Sponsors"];
    $("#page-partnerships").replaceChildren(
      pageHead("partnerships", 5, "Partnerships & Participation"),
      h("div", { class: "partner-wrap" },
        h("div", { class: "tiles tiles-policies" },
          tile({ ic: "attendance", title: "Attendance Policy", onclick: openAttendance }),
          tile({ ic: "conduct", title: "Code of Conduct", tag: D.conduct.length + " rules",
            onclick: () => openModal({ kicker: "D · Attendance & Participation Policy", title: "Code of Conduct",
              sections: D.conduct.map((c) => ({ title: c.name, text: c.text })) }) }),
          D.partners.map((pt, i) => tile({ ic: tierIcons[i], title: tierShort[i], label: pt.name,
            onclick: () => openModal({ kicker: "Program Partnership Structure", title: pt.name, facts: pt.fields }) })))));
  }

  /* ---------------- Page 5 — Operations & Forms Timeline ---------------- */
  const OP_SHORT = { "op-volunteers": ["Volunteers", "volunteers", "≥ 5 days"], "op-catering": ["Catering", "catering", "≤ 5 days"],
    "op-gatepass": ["Gate Pass", "gate", "7.5"], "op-consent": ["Form 05", "consent", "Consent"], "op-registration": ["Registration", "registration", "Prior"],
    "op-doc-before": ["Documentation", "docs", "8.4"], "op-attendance": ["Attendance", "attendance", null], "op-safety": ["Safety", "safety", null],
    "op-doc-during": ["Documentation", "docs", "8.4"], "op-outcome": ["Outcomes", "outcome", null], "op-collection": ["Collection", "collection", "7.1–7.3"],
    "op-doc-after": ["Documentation", "docs", "8.4"] };
  function openOp(it, phase) {
    const sections = [{ title: "Procedure", text: it.rule }];
    const isCollection = it.id === "op-collection";
    if (it.fields.length) sections.push({ title: "Form must include", list: it.fields });
    if (it.note) sections.push({ title: "Note", text: it.note });
    if (isCollection) sections.push({ title: "7.3 · Collection Record Checklist (minimum information)", node: collectionChecklistNode() });
    openModal({ kicker: phase + " · " + it.ref, title: isCollection ? it.title + " · Collection Checklist" : it.title,
      facts: [["Lead time / timing", it.lead], ["Responsible party", it.party], ["Manual reference", it.ref]], sections });
  }
  function collectionChecklistNode() {
    return checklistNode("collection", D.collectionChecklist, (it) => h("div", null,
      h("p", null, "Collection records should provide the following minimum level of information, including: " + it.text + "."),
      h("p", { class: "section-note", text: "These records are to establish legal title and ownership to collections, identify collections objects and their provenance, and track the location of collections objects." })));
  }
  function renderOperations() {
    $("#page-operations").replaceChildren(
      pageHead("operations", 6, "Operations & Forms Timeline"),
      h("div", { class: "ops-wrap" },
        h("div", { class: "timeline" }, D.timeline.map((col, ci) => h("div", { class: "timeline-col", dataset: { phase: col.phase } },
          h("div", { class: "timeline-head" }, h("span", { class: "tl-step", text: "0" + (ci + 1) }), h("h2", { text: col.phase }),
            ci < 2 && h("span", { class: "tl-arrow", "aria-hidden": "true", text: "→" })),
          h("div", { class: "tl-items" }, col.items.map((it) => {
            const [short, ic, tag] = OP_SHORT[it.id] || [it.title, "docs", null];
            return tile({ ic, title: short, short: short === "Documentation" ? "Docs" : null, tag, label: it.title, cls: "op", onclick: () => openOp(it, col.phase) });
          })))))));
  }

  /* ---------------- Page 6 — IP, Ownership & Governance ---------------- */
  const RIGHT_SHORT = { "r-i1": "Showcase License", "r-i2": "Commercial Use", "r-i3": "Inspired Products", "r-i4": "Designer Credit",
    "r-d1": "Design IP", "r-d2": "Inform & Credit", "r-d3": "Pricing Points", "r-p1": "Product IP", "r-p2": "Installations", "r-p3": "Social & PR" };
  const COL_SHORT = { "rights-ithra": "Ithra / Aramco" };
  const EXT_SHORT = ["Publishing Partners", "Content Acquisition", "Authorized Use"];
  const STD_SHORT = ["IP Compliance", "Publisher Credit", "Publisher Copy"];
  const GOV_ICONS = { "gov-qa": "governance", "gov-cycle": "cycle", "gov-sharing": "sharing", "gov-new": "onboarding", "gov-validity": "validity" };
  const GOV_SHORT = { "gov-qa": "Annual Review", "gov-new": "Onboarding" };
  function ownModal(o) {
    openModal({ kicker: "Section 5 · Ownership and Attribution", title: o.title, facts: o.points, sections: [{ text: o.text }] });
  }
  function openCommsChecklist() {
    const node = checklistNode("comms", D.commsChecklist, (it) => h("div", null,
      h("p", null, it.detail), h("p", { class: "section-note", text: it.ref })));
    openModal({ kicker: "Comms / Logo approval", title: "Comms & Logo Checklist", sections: [{ node }] });
  }
  function renderIP() {
    const O_ = D.ownership;
    const byId = (id) => O_.find((o) => o.id === id);
    $("#page-ip-ownership").replaceChildren(
      pageHead("ip-ownership", 7, "IP & Ownership"),
      h("div", { class: "ip-wrap" },
        h("div", { class: "matrix" }, D.rights.map((col) => h("div", { class: "matrix-col", dataset: { column: col.id } },
          h("div", { class: "matrix-head" }, h("h2", null, h("span", { class: "mh-long", text: COL_SHORT[col.id] || col.column }), col.id === "rights-production" ? h("span", { class: "mh-short", text: "Production", "aria-hidden": "true" }) : col.id === "rights-ithra" ? h("span", { class: "mh-short", text: "Ithra / Aramco", "aria-hidden": "true" }) : null), h("span", { text: col.ref })),
          h("div", { class: "chips-col" }, col.items.map((it) => h("button", { type: "button", class: "chip-btn matrix-item", "aria-haspopup": "dialog",
            "aria-label": it.text, onclick: () => openModal({ kicker: col.ref + " · " + col.column + " Rights", title: RIGHT_SHORT[it.id] || col.column,
              sections: [{ text: it.text }] }) }, RIGHT_SHORT[it.id] || it.text)))))),
        h("div", { class: "tiles tiles-ip" },
          tile({ ic: "individual", title: "Individual Projects", short: "Individuals", label: "Individual Projects", tag: "5.2", onclick: () => ownModal(byId("own-individual")) }),
          tile({ ic: "workshopproj", title: "Workshop Projects", short: "Workshops", label: "Workshop Projects", tag: "5.2", onclick: () => ownModal(byId("own-workshop")) }),
          tile({ ic: "ownership", title: "Ownership", tag: "5.1", onclick: () => ownModal(byId("own-general")) }),
          tile({ ic: "credit", title: "Credit & Attribution", short: "Attribution", label: "Credit and Attribution", tag: "5.2", onclick: () => ownModal(byId("own-credit")) }),
          tile({ ic: "external", title: "External Authorship", short: "Authorship", label: "External Authorship", tag: "5.3",
            onclick: () => openModal({ kicker: "5.3 · Support of External Authorship", title: "External Authorship", sections: [{ list: D.external.map((x) => x.text) }] }) }),
          tile({ ic: "audience", title: "Audience Categories", short: "Audiences", label: "Audience Categories", tag: "5.4",
            onclick: () => openModal({ kicker: "5.4 · Program Categories by Audience", title: "Audience Categories",
              sections: D.audienceCats.map((x) => ({ title: x.title, text: x.text })) }) }),
          tile({ ic: "standards", title: "Standards & Practices", short: "Standards", label: "Standards & Best Practices", tag: "5.5",
            onclick: () => openModal({ kicker: "5.5 · Standards and Best Practices", title: "Standards & Best Practices", sections: [{ list: D.standards.map((x) => x.text) }] }) }),
          tile({ ic: "comms", title: "Comms & Logo", tag: D.commsChecklist.length + " items", onclick: openCommsChecklist })),
      ));
  }

  /* ---------------- Page 8 — Governance & Onboarding ---------------- */
  function renderGovernance() {
    $("#page-governance").replaceChildren(
      pageHead("governance", 8, "Governance & Onboarding"),
      h("div", { class: "gov-wrap" },
        h("div", { class: "tiles tiles-gov" }, D.governance.map((g) => tile({ ic: GOV_ICONS[g.id] || "governance", title: GOV_SHORT[g.id] || g.title, label: g.title,
          onclick: () => openModal({ kicker: g.ref, title: g.title, sections: [{ text: g.text }] }) })))));
  }

  window.IL_MINIMAL = { "quick-start": renderQuickStart, identity: renderIdentity, "floor-map": renderFloorMap, programs: renderPrograms,
    partnerships: renderPartnerships, operations: renderOperations, "ip-ownership": renderIP, governance: renderGovernance };

  /* =========================================================
     Router
     ========================================================= */
  const rendered = {};
  const renderers = window.IL_MINIMAL;

  const PAGE_TITLES = {
    "quick-start": "Quick Start", identity: "Identity & Strategy", "floor-map": "Knowledge Tower Floor Map",
    programs: "Programs & Eligibility", partnerships: "Partnerships & Participation",
    operations: "Operations & Forms Timeline", "ip-ownership": "IP & Ownership", governance: "Governance & Onboarding",
  };
  function buildNav() {
    $("#tab-list").replaceChildren(...PAGES.map((p, i) => {
      const name = PAGE_TITLES[p.id] || p.label;
      return h("li", null, h("a", { href: "#" + p.id, dataset: { route: p.id }, "aria-label": "Page " + (i + 1) + ": " + name, title: name },
        h("img", { class: "tab-num-img", src: "assets/numbers/num_" + (i + 1) + ".png", alt: "", "aria-hidden": "true", decoding: "async" }),
        h("span", { class: "tab-num-txt", "aria-hidden": "true", text: String(i + 1) })));
    }));
  }

  const ROUTE_ALIASES = { "ip-governance": "ip-ownership" };
  function currentRoute() {
    let id = (location.hash || "").replace(/^#/, "");
    if (ROUTE_ALIASES[id]) { id = ROUTE_ALIASES[id]; history.replaceState(null, "", "#" + id); }
    return PAGES.some((p) => p.id === id) ? id : "quick-start";
  }

  function route(focus) {
    const id = currentRoute();
    if (!rendered[id]) { renderers[id](); rendered[id] = true; }
    document.querySelectorAll(".page").forEach((p) => { p.hidden = p.dataset.page !== id; });
    document.querySelectorAll(".page-tabs a").forEach((a) => {
      if (a.dataset.route === id) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    const idx = PAGES.findIndex((p) => p.id === id);
    setDocumentTitle(idx);
    if (!backdrop.hidden) closeModal(false);
    window.scrollTo(0, 0);
    if (focus) { const t = $("#title-" + id); if (t) t.focus({ preventScroll: true }); }
  }

  function setDocumentTitle(idx) {
    document.title = lang === "ar"
      ? tr(PAGE_TITLES[PAGES[idx].id]) + " · مختبر الأفكار · دليل التشغيل والسياسات"
      : PAGES[idx].label + " · Ithra Idea Lab Manual";
  }

  /* ---------------- Theme toggle (top-right Ithra logo) ---------------- */
  const root = document.documentElement;
  function syncTheme() {
    const btn = $("#theme-toggle");
    if (!btn) return;
    const app = root.getAttribute("data-theme") === "ithra-app";
    let label;
    if (lang === "ar") label = app ? "التبديل إلى طابع طباعة الريزو" : "التبديل إلى طابع تطبيق إثراء";
    else label = app ? "Switch to Risograph theme" : "Switch to Ithra App theme";
    btn.setAttribute("aria-pressed", String(app));
    btn.setAttribute("aria-label", label);
    btn.setAttribute("title", label);
  }
  $("#theme-toggle").addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "ithra-app" ? "riso" : "ithra-app";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("ithra-manual-theme", next); } catch (e) {}
    syncQuery("theme", next);
    syncTheme();
  });

  /* ---------------- Language toggle (top-left) ---------------- */
  function syncLanguage() {
    root.setAttribute("lang", lang);
    root.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = tr(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
      el.setAttribute("alt", tr(el.getAttribute("data-i18n-alt")));
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      el.setAttribute("aria-label", tr(el.getAttribute("data-i18n-aria")));
    });
    $(".np-name").textContent = lang === "ar" ? "مختبر الأفكار" : "Idea Lab";
    $(".np-kind").textContent = lang === "ar" ? "دليل التشغيل والسياسات" : "Policy Manual";
    const btn = $("#lang-toggle");
    btn.replaceChildren();
    if (lang === "ar") {
      btn.append(h("span", { class: "lang-long", text: "English", lang: "en" }), h("span", { class: "lang-short", text: "EN", lang: "en" }));
      btn.setAttribute("aria-label", "التبديل إلى اللغة الإنجليزية");
      btn.setAttribute("title", "التبديل إلى اللغة الإنجليزية");
    } else {
      btn.append(h("span", { text: "العربية", lang: "ar" }));
      btn.setAttribute("aria-label", "Switch to Arabic");
      btn.setAttribute("title", "Switch to Arabic");
    }
    $("#modal-close").setAttribute("title", tr("Close popup"));
    syncTheme();
  }

  $("#lang-toggle").addEventListener("click", () => {
    const wasOpen = !backdrop.hidden;
    const triggerPath = wasOpen ? pathOf(modalTrigger || lastFocus) : null;
    const focusPath = pathOf(document.activeElement);
    const focusedId = document.activeElement && document.activeElement.id;
    const scrollY = window.scrollY;
    const modalScroll = $("#modal").scrollTop;
    const bodyScroll = $("#modal-body").scrollTop;
    const expanded = [...document.querySelectorAll("#modal .check-open")].map((b) => b.getAttribute("aria-expanded") === "true");

    lang = lang === "ar" ? "en" : "ar";
    D = lang === "ar" ? D_AR : D_EN;
    NS = D.NS;
    try { localStorage.setItem("ithra-manual-lang", lang); } catch (e) {}
    syncQuery("lang", lang);
    syncLanguage();

    const id = currentRoute();
    for (const key of Object.keys(rendered)) {
      if (key !== id) {
        $("#page-" + key).replaceChildren();
        delete rendered[key];
      }
    }
    renderers[id]();
    rendered[id] = true;
    buildNav();
    document.querySelectorAll(".page-tabs a").forEach((link) => {
      if (link.dataset.route === id) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
    setDocumentTitle(PAGES.findIndex((p) => p.id === id));

    if (wasOpen) {
      const trigger = fromPath(triggerPath);
      if (trigger) {
        trigger.focus({ preventScroll: true });
        trigger.click();
        [...document.querySelectorAll("#modal .check-open")].forEach((b, i) => {
          if (expanded[i] && b.getAttribute("aria-expanded") !== "true") b.click();
        });
        const restored = (focusedId && document.getElementById(focusedId)) || fromPath(focusPath);
        if (restored && modalEl.contains(restored)) restored.focus({ preventScroll: true });
        else $("#modal-close").focus({ preventScroll: true });
        $("#modal").scrollTop = modalScroll;
        $("#modal-body").scrollTop = bodyScroll;
      }
    } else {
      $("#lang-toggle").focus({ preventScroll: true });
    }
    window.scrollTo(0, scrollY);
  });

  syncLanguage();

  buildNav();
  if (!location.hash) history.replaceState(null, "", "#quick-start");
  route(false);
  window.addEventListener("hashchange", () => route(true));
})();
