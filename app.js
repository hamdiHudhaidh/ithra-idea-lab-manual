/* Ithra Idea Lab — Interactive Manual (risograph broadsheet)
   Hash router (6 separate pages) + reusable modal + drawer + filters + checklists. */
(function () {
  "use strict";
  const D = window.IL_DATA;
  const NS = D.NS;

  const PAGES = [
    { id: "quick-start", label: "Quick Start" },
    { id: "identity", label: "Identity & Strategy" },
    { id: "floor-map", label: "Knowledge Tower Floor Map" },
    { id: "programs", label: "Programs & Eligibility" },
    { id: "operations", label: "Operations & Forms Timeline" },
    { id: "ip-governance", label: "IP, Ownership & Governance" },
  ];

  /* ---------------- tiny DOM helper ---------------- */
  function h(tag, attrs, ...children) {
    const el = document.createElement(tag);
    if (attrs) for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      if (k === "class") el.className = v;
      else if (k === "text") el.textContent = v;
      else if (k.startsWith("on") && typeof v === "function") el.addEventListener(k.slice(2), v);
      else if (k === "dataset") Object.assign(el.dataset, v);
      else el.setAttribute(k, v === true ? "" : v);
    }
    for (const c of children.flat(Infinity)) {
      if (c == null || c === false) continue;
      el.append(c instanceof Node ? c : document.createTextNode(String(c)));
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
    for (const [k, v] of Object.entries(attrs || {})) el.setAttribute(k, v);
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

  function openModal(item) {
    lastFocus = document.activeElement;
    $("#modal-kicker").textContent = item.kicker || "";
    $("#modal-title").textContent = item.title || "";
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
    const update = () => { progress.textContent = done.size + " of " + items.length + " checked"; };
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

  /* =========================================================
     Page 1 — Quick Start
     ========================================================= */

  function leadFeature() {
    const d = D.doc;
    const index = h("nav", { class: "lead-index", "aria-label": "Manual contents" },
      h("p", { class: "lead-label", text: "In this issue · Contents" }),
      h("ol", null, d.contents.map((c, i) => {
        const target = CONTENTS_ROUTES[i] || "quick-start";
        return h("li", null, h("a", { href: "#" + target }, h("span", { class: "idx", text: String(i + 1).padStart(2, "0") }), h("span", { text: c })));
      })));
    const figure = h("figure", { class: "lead-figure" }, risoLeadArt(),
      h("figcaption", { class: "lead-caption" },
        h("span", null, h("span", { class: "cap-bar", "aria-hidden": "true" }), d.unit),
        h("span", { text: "Issue " + d.year })));
    const sw = h("div", { class: "swatches", "aria-hidden": "true" },
      ["#0058B8", "#FF5428", "#F5C400", "#00838A", "#1A1A1D"].map((c) => h("i", { style: "background:" + c })));
    const rail = h("aside", { class: "lead-rail", "aria-label": "Edition" },
      h("p", { class: "lead-label", text: "Riso edition · Spot inks" }), sw,
      h("div", { class: "rail-lines" },
        h("div", null, h("span", { class: "k", text: "Organization" }), d.org),
        h("div", null, h("span", { class: "k", text: "Issue date" }), d.issueDate),
        h("div", null, h("span", { class: "k", text: "Status" }), "Revision " + d.revision + " · " + d.status)),
      h("div", { class: "rail-box" }, h("p", { text: d.footer })),
      h("div", { class: "rail-emblem" }, h("div", null, h("span", { class: "ring", "aria-hidden": "true" }), h("span", { class: "est", text: "Ithra · Est. 2018" }))));
    return h("div", { class: "lead" }, index, figure, rail);
  }
  // Contents entries (from the manual) mapped to the page that covers them.
  const CONTENTS_ROUTES = ["quick-start", "quick-start", "identity", "identity", "ip-governance",
    "programs", "operations", "ip-governance", "ip-governance", "floor-map"];

  function renderQuickStart() {
    const root = $("#page-quick-start");
    root.replaceChildren(
      pageHead("quick-start", 1, "Quick Start",
        "Start here. Choose the card that matches what you are doing to see the key steps and rules, or jump straight to the page you need. Source: " + D.doc.title + " (" + D.doc.year + ", " + D.doc.status + ")."),
      leadFeature(),
      section("Choose your role", null,
        h("div", { class: "grid grid-4" }, D.roles.map((r, i) => card({
          visual: true, kicker: "Role " + (i + 1), title: r.title, text: r.summary, onclick: () => openRole(r) })))),
      section("About this manual", null,
        h("div", { class: "grid grid-2" },
          h("button", { type: "button", class: "block", style: "text-align:left;cursor:pointer", "aria-haspopup": "dialog",
            onclick: () => openModal({ kicker: "Section 1", title: "Policy Manual Purpose", sections: [{ text: D.purpose }] }) },
            h("h3", { class: "block-title", text: "1. Policy Manual Purpose" }), h("p", { text: D.purpose }), h("span", { class: "card-action", text: "View details" })),
          h("button", { type: "button", class: "block", style: "text-align:left;cursor:pointer", "aria-haspopup": "dialog",
            onclick: () => openModal({ kicker: "Section 2", title: "Policy Manual Statement", sections: [{ text: D.statement }] }) },
            h("h3", { class: "block-title", text: "2. Policy Manual Statement" }), h("p", { text: D.statement }), h("span", { class: "card-action", text: "View details" })))),
      approvalDrawer());
  }

  function openRole(r) {
    openModal({
      kicker: "Quick Start · Role", title: r.title,
      sections: [{ title: "Quick-start checklist", list: r.checklist }, { title: "Key rules from the manual", list: r.rules }],
      jumps: r.jumps,
    });
  }

  function approvalDrawer() {
    const d = D.doc;
    const panel = h("div", { class: "drawer-panel", id: "approval-panel", hidden: true });
    const icon = h("span", { class: "drawer-icon", "aria-hidden": "true", text: "+" });
    const toggle = h("button", { type: "button", class: "drawer-toggle", id: "approval-toggle", "aria-expanded": "false", "aria-controls": "approval-panel" },
      h("span", null, h("span", { class: "drawer-kicker", text: "Document control · " + d.title + " " + d.year }), "Approval Sheet"), icon);
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      panel.hidden = open;
      icon.textContent = open ? "+" : "−";
    });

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

    panel.append(meta, h("div", { class: "table-wrap" }, table),
      h("p", { style: "margin-top:12px", text: d.processOwner }),
      h("p", { class: "section-note", style: "margin-top:4px", text: d.processOwnerExample }),
      h("h3", { class: "block-title", style: "margin-top:16px", text: "Contents" }), list(d.contents));
    return h("div", { class: "drawer", id: "approval-drawer" }, toggle, panel);
  }

  /* =========================================================
     Page 2 — Identity & Strategy
     ========================================================= */
  function renderIdentity() {
    const I = D.identity;
    const info = (kicker, title, text, ref) => card({
      kicker, title, text, onclick: () => openModal({ kicker: ref, title, visual: "Image placeholder", sections: [{ text }] }) });
    $("#page-identity").replaceChildren(
      pageHead("identity", 2, "Identity & Strategy", "Mission, vision, history and the two strategic objectives of the Idea Lab (section 3)."),
      section("Mission, Vision & History", null,
        h("div", { class: "grid grid-3" },
          info("3.1", "Mission", I.mission, "Section 3.1"),
          info("3.2", "Vision", I.vision, "Section 3.2"),
          info("3.3 · Since 2018", "History", I.history, "Section 3.3"))),
      section("Priority Areas & Strategic Objectives", I.priority,
        h("div", { class: "grid grid-2" }, I.objectives.map((o) => card({
          visual: true, kicker: "3.4 · Strategic Objective " + (o === I.objectives[0] ? "1" : "2"),
          title: o.title.replace(/^Strategic Objective \d:\s*/, ""),
          text: o.actions.length + " key actions · " + o.proof.length + " proof points",
          onclick: () => openModal({ kicker: "Section 3.4", title: o.title,
            sections: [{ title: "Key actions", list: o.actions }, { title: "Proof points (examples)", list: o.proof }] }) })))),
      section("Policies — Overall Guidelines", "Section 4 · “The Idea Lab will:”",
        h("button", { type: "button", class: "card", "aria-haspopup": "dialog",
          onclick: () => openModal({ kicker: "Section 4", title: "Policies — Overall Guidelines", sections: [{ title: "The Idea Lab will", list: I.guidelines }] }) },
          h("span", { class: "card-text", text: I.guidelines.length + " overall guidelines covering content, copyright, community access, documentation and authorship." }),
          h("span", { class: "card-action", text: "View all guidelines" }))));
  }

  /* =========================================================
     Page 3 — Knowledge Tower Floor Map
     ========================================================= */
  function openSpace(s) {
    const sections = [{ title: "Purpose", text: s.purpose ? s.purpose : undefined, list: s.purpose ? undefined : [] }];
    if (s.extra) sections.push({ title: s.extra.label, text: s.extra.text });
    const manual = valText(s.manual);
    sections.push({ title: "Sub-manual", text: manual === NS ? NS : "Reference: " + manual + " (named in the manual; no link or file is provided in the .docx)." });
    openModal({
      kicker: "Level " + s.level + " · Knowledge Tower", title: s.name, visual: "Floor plan / photo placeholder",
      facts: [["Level", "Level " + s.level + " Knowledge Tower"], ["Age limit", s.age], ["Maximum capacity", s.capacity],
        ["Working hours", s.hours], ["Sub-manual", s.manual]],
      sections,
    });
  }
  function renderFloorMap() {
    const levels = [7, 6, 5, 4];
    $("#page-floor-map").replaceChildren(
      pageHead("floor-map", 3, "Knowledge Tower Floor Map",
        "Spaces on Levels 4–7 of the Knowledge Tower (section 10). Select a room to see its purpose, age limit, capacity, working hours and sub-manual."),
      section("Levels 4–7", "Working hours are blank for every space in the manual’s table.",
        ...levels.map((lv) => h("div", { class: "floor", dataset: { level: String(lv) } },
          h("div", { class: "floor-label" }, h("strong", { text: "Level " + lv }), h("span", { text: "Knowledge Tower" })),
          h("div", { class: "floor-rooms" }, D.spaces.filter((s) => s.level === lv).map((s) => card({
            visual: true, title: s.name,
            meta: ["Age: " + valText(s.age), "Capacity: " + valText(s.capacity)].join(" · "),
            onclick: () => openSpace(s) }))))),
        h("p", { class: "section-note", style: "margin-top:16px",
          text: "Section 10: “All listed areas will follow the code of conduct that adheres to maintaining all purchased collections.”" })));
  }

  /* =========================================================
     Page 4 — Programs & Eligibility Explorer
     ========================================================= */
  const filters = { age: new Set(), audience: new Set() };
  function openProgram(p) {
    const sections = [{ title: "Description", text: p.desc }];
    if (p.list) sections.push({ title: p.listLabel, list: p.list });
    if (p.sub) sections.push({ title: p.sub.title, text: p.sub.text });
    sections.push({ title: p.eligibilityLabel || "Target audience & eligibility", list: p.eligibility });
    openModal({ kicker: "Program " + p.num, title: p.name, visual: "Program image placeholder", sections });
  }
  function matchesProgram(p) {
    let okAge = true, okAud = true;
    if (filters.age.size) okAge = [...filters.age].some((a) => a === "ns" ? p.ageGroups.length === 0 : p.ageGroups.includes(a));
    if (filters.audience.size) okAud = [...filters.audience].some((a) => a === "ns" ? p.audiences.length === 0 : p.audiences.includes(a));
    return okAge && okAud;
  }
  function chip(group, f) {
    const input = h("input", { type: "checkbox", name: "filter-" + group, value: f.id, id: "f-" + group + "-" + f.id });
    input.addEventListener("change", () => { input.checked ? filters[group].add(f.id) : filters[group].delete(f.id); applyFilters(); });
    return h("label", { class: "chip", for: "f-" + group + "-" + f.id }, input, h("span", { text: f.label }));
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
    $("#filter-count").textContent = "Showing " + shown + " of " + D.programs.length + " programs";
    $("#program-empty").hidden = shown !== 0;
  }
  function renderPrograms() {
    const count = h("p", { class: "filter-count", id: "filter-count", "aria-live": "polite" });
    const clear = h("button", { type: "button", class: "btn btn-small", id: "clear-filters" }, "Clear filters");
    clear.addEventListener("click", () => {
      filters.age.clear(); filters.audience.clear();
      document.querySelectorAll('#program-filters input').forEach((i) => { i.checked = false; });
      applyFilters();
    });
    const filtersBox = h("div", { class: "filters", id: "program-filters" }, h("div", { class: "filters-inner" },
      h("fieldset", { class: "filter-group" }, h("legend", { text: "Age group" }), h("div", { class: "chips" }, D.ageFilters.map((f) => chip("age", f)))),
      h("fieldset", { class: "filter-group" }, h("legend", { text: "Audience type" }), h("div", { class: "chips" }, D.audienceFilters.map((f) => chip("audience", f)))),
      h("div", { class: "filter-bar" }, count, clear)));
    const grid = h("div", { class: "grid grid-3", id: "program-grid" }, D.programs.map((p) => {
      const c = card({ visual: true, kicker: "Program " + p.num, title: p.name, text: p.desc,
        meta: p.eligibility.length ? p.eligibility[0] + (p.num === "6.2" ? " · see details" : "") : h("span", { class: "ns", text: "Eligibility " + NS }),
        onclick: () => openProgram(p) });
      c.dataset.program = p.id;
      return c;
    }));
    const empty = h("p", { id: "program-empty", class: "ns", hidden: true, text: "No programs match these filters." });

    $("#page-programs").replaceChildren(
      pageHead("programs", 4, "Programs & Eligibility Explorer",
        "The 7 Idea Lab programs (section 6). Filter by age group or audience type using the eligibility criteria in the Attendance & Participation Policy."),
      section("Programs", "Filters: within one group a program matches any selected option; age and audience groups combine.",
        filtersBox, grid, empty),
      section("Attendance & Participation Policy", D.attendance.intro,
        h("div", { class: "grid grid-3" }, D.attendance.general.map((g) => card({ kicker: "A · General eligibility", title: g.t, text: g.d,
          onclick: () => openModal({ kicker: "General Eligibility", title: g.t, sections: [{ text: g.d }] }) }))),
        h("div", { class: "grid grid-3", style: "margin-top:16px" }, D.attendance.tracking.map((g) => card({ kicker: "C · Documentation & tracking", title: g.t, text: g.d,
          onclick: () => openModal({ kicker: "Documentation & Tracking", title: g.t, sections: [{ text: g.d }] }) })))),
      section("Partnership Tiers", "Program Partnership Structure",
        h("div", { class: "grid grid-3" }, D.partners.map((pt) => card({ visual: true, title: pt.name, text: pt.fields[0][1],
          onclick: () => openModal({ kicker: "Program Partnership Structure", title: pt.name, facts: pt.fields }) })))),
      section("Code of Conduct", "D · Attendance & Participation Policy",
        h("div", { class: "grid grid-4" }, D.conduct.map((c) => card({ title: c.name, text: c.text,
          onclick: () => openModal({ kicker: "Code of Conduct", title: c.name, sections: [{ text: c.text }] }) })))));
    applyFilters();
  }

  /* =========================================================
     Page 5 — Operations & Forms Timeline
     ========================================================= */
  function openOp(it, phase) {
    const sections = [{ title: "Procedure", text: it.rule }];
    if (it.fields.length) sections.push({ title: "Form must include", list: it.fields });
    if (it.note) sections.push({ title: "Note", text: it.note });
    openModal({ kicker: phase + " · " + it.ref, title: it.title,
      facts: [["Lead time / timing", it.lead], ["Responsible party", it.party], ["Manual reference", it.ref]],
      sections });
  }
  function renderOperations() {
    const cl = checklist("collection", D.collectionChecklist, (it) => ({
      kicker: "7.3 · Minimum Information for Collection Records", title: it.text,
      sections: [{ text: "Collection records should provide the following minimum level of information, including: " + it.text + "." },
        { title: "Context", text: "These records are to establish legal title and ownership to collections, identify collections objects and their provenance, and track the location of collections objects." }] }));
    $("#page-operations").replaceChildren(
      pageHead("operations", 5, "Operations & Forms Timeline",
        "Before → During → After. Select any form or step to see its lead time, responsible party and procedure (sections 7 and 8.4)."),
      section("Timeline", null,
        h("p", { class: "timeline-arrow", text: "Before  →  During  →  After" }),
        h("div", { class: "timeline" }, D.timeline.map((col) => h("div", { class: "timeline-col", dataset: { phase: col.phase } },
          h("div", { class: "timeline-head" }, h("h3", { text: col.phase }), h("span", { text: col.when })),
          col.items.map((it) => card({ kicker: it.ref, title: it.title, meta: "Timing: " + it.lead, onclick: () => openOp(it, col.phase) })))))),
      section("Collection Record Checklist", "7.3 Minimum Information for Collection Records · tick items as recorded; select an item for details.",
        h("p", { style: "margin-bottom:8px" }, cl.progress), cl.ul));
  }

  /* =========================================================
     Page 6 — IP, Ownership & Governance
     ========================================================= */
  function renderIP() {
    const cl = checklist("comms", D.commsChecklist, (it) => ({ kicker: it.ref + " · Comms / Logo approval", title: it.text, sections: [{ text: it.detail }] }));
    const ownCard = (o, kicker) => card({ kicker, title: o.title, text: o.text,
      onclick: () => openModal({ kicker: "Section 5 · Ownership and Attribution", title: o.title,
        facts: o.points, sections: [{ text: o.text }] }) });
    const simple = (arr, kicker) => h("div", { class: "grid grid-3" }, arr.map((x) => h("button", { type: "button", class: "card", "aria-haspopup": "dialog",
      onclick: () => openModal({ kicker, title: x.title || kicker, sections: [{ text: x.text }] }) },
      x.title && h("span", { class: "card-title", text: x.title }),
      h("span", { class: "card-text", text: x.text.length > 140 ? x.text.slice(0, 137) + "…" : x.text }),
      h("span", { class: "card-action", text: "View details" }))));

    $("#page-ip-governance").replaceChildren(
      pageHead("ip-governance", 6, "IP, Ownership & Governance",
        "Intellectual property rights, ownership and attribution, communications approval, and how this manual is governed (sections 5, 8 and 9)."),
      section("Rights Matrix", "Section 8 · select any item for details",
        h("div", { class: "matrix" }, D.rights.map((col) => h("div", { class: "matrix-col", dataset: { column: col.id } },
          h("div", { class: "matrix-head" }, h("h3", { text: col.column }), h("span", { text: "Section " + col.ref })),
          col.items.map((it) => h("button", { type: "button", class: "matrix-item", "aria-haspopup": "dialog",
            onclick: () => openModal({ kicker: col.ref + " · " + col.column + " Rights", title: col.column, sections: [{ text: it.text }] }) }, it.text)))))),
      section("Individual vs Workshop Projects", "Section 5 · Ownership and Attribution",
        h("div", { class: "grid grid-2" },
          ownCard(D.ownership[2], "5.2 · Individual"), ownCard(D.ownership[3], "5.2 · Workshop")),
        h("div", { class: "grid grid-2", style: "margin-top:16px" },
          ownCard(D.ownership[0], "Ownership"), ownCard(D.ownership[1], "Credit"))),
      section("Support of External Authorship", "5.3", simple(D.external, "5.3 · Support of External Authorship")),
      section("Program Categories by Audience", "5.4", simple(D.audienceCats, "5.4 · Program Categories by Audience")),
      section("Standards and Best Practices", "5.5", simple(D.standards, "5.5 · Standards and Best Practices")),
      section("Comms / Logo Approval Checklist", "Tick items as completed; select an item for details.",
        h("p", { style: "margin-bottom:8px" }, cl.progress), cl.ul),
      section("Governance & Onboarding", "Section 9 · Responsibilities and Report Updates",
        h("div", { class: "grid grid-3" }, D.governance.map((g) => card({ kicker: g.ref, title: g.title, text: g.text,
          onclick: () => openModal({ kicker: g.ref, title: g.title, sections: [{ text: g.text }] }) })))));
  }

  /* =========================================================
     Router
     ========================================================= */
  const rendered = {};
  const renderers = { "quick-start": renderQuickStart, identity: renderIdentity, "floor-map": renderFloorMap,
    programs: renderPrograms, operations: renderOperations, "ip-governance": renderIP };

  function buildNav() {
    $("#nav-list").replaceChildren(...PAGES.map((p, i) => h("li", null,
      h("a", { href: "#" + p.id, dataset: { route: p.id } }, h("span", { class: "nav-num", text: String(i + 1) }), h("span", { class: "nav-label", text: p.label })))));
    $("#footer-doc").textContent = D.doc.org + " · " + D.doc.title + " · Revision " + D.doc.revision + " · " + D.doc.status + " · " + D.doc.footer;
  }

  function currentRoute() {
    const id = (location.hash || "").replace(/^#/, "");
    return PAGES.some((p) => p.id === id) ? id : "quick-start";
  }

  function route(focus) {
    const id = currentRoute();
    if (!rendered[id]) { renderers[id](); rendered[id] = true; }
    document.querySelectorAll(".page").forEach((p) => { p.hidden = p.dataset.page !== id; });
    document.querySelectorAll(".site-nav a").forEach((a) => {
      if (a.dataset.route === id) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    const idx = PAGES.findIndex((p) => p.id === id);
    document.title = PAGES[idx].label + " · Ithra Idea Lab Manual";
    const prev = $("#pager-prev"), next = $("#pager-next");
    if (idx > 0) { prev.href = "#" + PAGES[idx - 1].id; prev.removeAttribute("aria-disabled"); } else { prev.removeAttribute("href"); prev.setAttribute("aria-disabled", "true"); }
    if (idx < PAGES.length - 1) { next.href = "#" + PAGES[idx + 1].id; next.removeAttribute("aria-disabled"); } else { next.removeAttribute("href"); next.setAttribute("aria-disabled", "true"); }
    $("#pager-pos").textContent = (idx + 1) + " / " + PAGES.length;
    if (!backdrop.hidden) closeModal(false);
    window.scrollTo(0, 0);
    if (focus) { const t = $("#title-" + id); if (t) t.focus({ preventScroll: true }); }
  }

  buildNav();
  if (!location.hash) history.replaceState(null, "", "#quick-start");
  route(false);
  window.addEventListener("hashchange", () => route(true));
})();
