const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const chips = (a, cls = "") => `<div class="chips">${a.map(t => `<span class="chip ${cls}">${t}</span>`).join("")}</div>`;
const pic = (name, cap, dir = IMG) => `<img class="zoom" loading="lazy" src="${dir}${name}.jpg" alt="${cap}" data-cap="${cap}">`;
const fmt = (x, n = 1) => isFinite(x) ? x.toLocaleString("en", { maximumFractionDigits: n, minimumFractionDigits: 0 }) : "–";
const INK = "#0b1f3a", TEAL = "#0b8f9c", TEALD = "#087480", GOLD = "#d99a1c", MUTED = "#566579", LINE = "#c9d3df", HOT = "#c2410c";

/* ---------- small graphics drawn by code (made for this site, not taken from any paper) ---------- */
const GFX = {
  pipeline() {
    const box = (x, y, w, h, lines, cls = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" class="gb ${cls}"/>` +
      lines.map((t, i) => `<text x="${x + w / 2}" y="${y + h / 2 + 5 + (i - (lines.length - 1) / 2) * 16}" class="${i ? "gs" : "gt"}">${t}</text>`).join("");
    const arr = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}L${x2} ${y2}" class="ga" marker-end="url(#ah)"/>`;
    return `<svg viewBox="0 0 460 596" role="img" aria-label="Flow of the framework from vibration signals to damage states">
      <defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="${MUTED}"/></marker></defs>
      ${box(90, 6, 280, 54, ["Bridge vibration signals", "recorded by accelerometers"])}${arr(230, 60, 230, 82)}
      ${box(90, 84, 280, 54, ["Variational Mode Decomposition", "splits each signal into its modes"], "t")}
      ${arr(180, 138, 120, 168)}${arr(280, 138, 340, 168)}
      <text x="115" y="188" class="gl">FEATURE ROUTE</text><text x="345" y="188" class="gl">SIGNAL ROUTE</text>
      ${box(10, 198, 210, 54, ["Statistical features", "taken from every mode"])}${box(240, 198, 210, 54, ["Reconstructed signals", "cleaned time series"])}
      ${arr(115, 252, 115, 274)}${arr(345, 252, 345, 366)}
      ${box(10, 276, 210, 70, ["Feature selection", "variance, mutual information,", "LightGBM ranking"])}${arr(115, 346, 115, 366)}
      ${box(10, 368, 210, 54, ["FT-Transformer", "learns from the features"], "g")}${box(240, 368, 210, 54, ["CNN-MSTCN", "learns from the signal itself"], "g")}
      ${arr(115, 422, 190, 452)}${arr(345, 422, 270, 452)}
      ${box(110, 454, 240, 54, ["Five damage states", "healthy and four kinds of damage"], "t")}${arr(230, 508, 230, 530)}
      ${box(70, 532, 320, 54, ["Why the model decided", "SHAP, Grad-CAM, attention weights"])}</svg>`;
  },
  split() {
    const W = 460, rows = [["Recorded signal", null, INK], ["Part 1, slow", 2, TEALD], ["Part 2", 5, GOLD], ["Part 3, fast", 11, MUTED]];
    const f = (i, t) => i === 2 ? Math.sin(2 * Math.PI * 2 * t) * Math.exp(-.25 * t) : i === 5 ? .6 * Math.sin(2 * Math.PI * 5 * t + 1) * Math.exp(-.5 * t) : .38 * Math.sin(2 * Math.PI * 11 * t + 2) * Math.exp(-.8 * t);
    return `<svg viewBox="0 0 ${W} 300" role="img" aria-label="A signal and its three separated parts">` + rows.map(([name, k, col], r) => {
      const y0 = 44 + r * 70, pts = Array.from({ length: 300 }, (_, i) => { const t = i / 300 * 3, y = k ? f(k, t) : f(2, t) + f(5, t) + f(11, t); return `${20 + i / 300 * (W - 40)},${(y0 - y * (k ? 24 : 15)).toFixed(1)}`; }).join(" ");
      return `<text x="20" y="${y0 - 28}" class="gk">${name}</text><line x1="20" y1="${y0}" x2="${W - 20}" y2="${y0}" stroke="${LINE}"/><polyline points="${pts}" fill="none" stroke="${col}" stroke-width="1.8"/>`;
    }).join("") + `</svg>`;
  }
};

/* ---------- render content from data.js ---------- */
function media(d) {
  if (d.gfx) return `<div class="media contain gfx">${d.gfx.map(g => `<figure>${GFX[g[0]]()}<figcaption>${g[1]}</figcaption></figure>`).join("")}</div>`;
  if (!d.imgs || !d.imgs.length) return "";
  return `<div class="media ${["", "one", "two"][d.imgs.length] || ""} ${d.contain ? "contain" : ""} ${d.fit ? "fitc" : ""}">${d.imgs.map(([n, c, dir]) => pic(n, c, dir === "cert" ? CERT : IMG)).join("")}</div>`;
}
function rowCard(d, i, head) {
  const m = media(d);
  return `<article class="card row ${i % 2 ? "flip" : ""} rv" style="${m ? "" : "grid-template-columns:1fr"}">
    <div class="tx">${head}
      <ul class="clean">${d.points.map(p => `<li>${p}</li>`).join("")}</ul>
      <div style="margin-top:16px">${chips(d.tags, "teal")}</div>
      ${d.cert ? `<a class="more zoom" style="margin-top:14px" data-full="${CERT}${d.cert}.jpg" data-cap="${d.title}" href="${CERT}${d.cert}.jpg">${d.certLabel || "View certificate"}</a>` : ""}
    </div>${m}</article>`;
}
$("#research-list").innerHTML = RESEARCH.map((d, i) => rowCard(d, i,
  `<div class="meta">${d.when}</div><h3>${d.title}</h3><div class="meta" style="margin-bottom:10px">${d.place}<br>${d.who}</div>
   <p><b>Topic:</b> ${d.topic}</p>`)).join("");
$("#pub-list").innerHTML = PUBS.map(p => `<div class="card pub rv"><span class="badge ${p.cls}">${p.status}</span>
  <h4 style="margin-top:10px">${p.title}</h4><div class="meta">${p.role} · ${p.venue}</div></div>`).join("");
$("#interest-list").innerHTML = INTERESTS.map(t => `<span class="chip teal">${t}</span>`).join("");
$("#exp-list").innerHTML = EXPERIENCE.map((d, i) => rowCard(d, i,
  `<div class="meta">${d.when} · ${d.city}</div><h3>${d.org}</h3><div class="meta" style="margin-bottom:10px">${d.role}</div><p>${d.text}</p>`)).join("");
$("#feat-list").innerHTML = FEATURED.map((d, i) => rowCard(d, i,
  `<span class="badge ${d.badge[1]}">${d.badge[0]}</span><h3 style="margin-top:10px">${d.title}</h3>
   <div class="meta" style="margin-bottom:10px">${d.tool} · ${d.when}<br>${d.course}</div><p>${d.text}</p>`)).join("");
$("#proj-list").innerHTML = PROJECTS.map(p => `<article class="card feat hover rv">
  ${p.img ? `<div class="ph" style="${p.contain ? "background:#fff" : ""}">${pic(p.img, p.title).replace("<img", `<img style="${p.contain ? "object-fit:contain;padding:10px" : ""}"`)}</div>` : `<div class="ph plan"><span>${p.tool}</span></div>`}
  <div class="tx"><span class="badge ${p.badge[1]}">${p.badge[0]}</span><h3 style="margin-top:10px">${p.title}</h3>
  <div class="meta" style="margin-bottom:8px">${p.tool} · ${p.when}</div><p>${p.text}</p></div></article>`).join("");
$("#lead-list").innerHTML = LEADERSHIP.map(l => `<article class="card hover rv">
  ${l.img ? `<div style="aspect-ratio:16/9;overflow:hidden">${pic(l.img, l.title).replace("<img", '<img style="width:100%;height:100%;object-fit:cover"')}</div>` : ""}
  <div style="padding:22px"><div class="meta">${l.when}</div><h3 class="h-sm" style="margin:4px 0 2px">${l.title}</h3>
  <div class="meta" style="margin-bottom:8px">${l.org}</div><p class="mut">${l.text}</p>
  ${l.cert ? `<a class="more zoom" data-full="${CERT}${l.cert}.jpg" data-cap="${l.title}" href="${CERT}${l.cert}.jpg">${l.certLabel || "View certificate"}</a>` : ""}</div></article>`).join("");
$("#service-list").innerHTML = SERVICE.map((d, i) => rowCard(d, i,
  `<div class="meta">${d.when}</div><h3>${d.title}</h3><div class="meta" style="margin-bottom:10px">${d.role}</div><p>${d.text}</p>`)).join("");
$("#award-list").innerHTML = AWARDS.map(a => `<div class="card pad rv"><div class="icon g">★</div><h3 style="font-size:1.05rem;margin-bottom:4px">${a[0]}</h3><p class="meta" style="margin:0">${a[1]}</p></div>`).join("");

function filterBar(barSel, cats, draw) {
  const bar = $(barSel);
  bar.innerHTML = cats.map((c, i) => `<button class="${i ? "" : "on"}" data-cat="${c}">${c}</button>`).join("");
  bar.addEventListener("click", e => { if (!e.target.dataset.cat) return; $$("button", bar).forEach(b => b.classList.toggle("on", b === e.target)); draw(e.target.dataset.cat); });
  draw(cats[0]);
}
filterBar("#cert-filters", ["All", ...new Set(CERTS.map(c => c[3]))], cat => {
  $("#cert-list").innerHTML = CERTS.filter(c => cat === "All" || c[3] === cat).map(c => `<article class="card cert hover">
    <div class="ph">${pic(c[0], c[1], CERT)}</div><div class="tx"><h4>${c[1]}</h4><div class="meta">${c[2]}</div></div></article>`).join("");
});
$("#gallery-list").innerHTML = GALLERY.map(g => `<figure style="--r:${g[2]}">${pic(g[0], g[1])}<figcaption>${g[1]}</figcaption></figure>`).join("");
/* photos and certificates: no dragging and no right-click save (a deterrent only) */
document.addEventListener("contextmenu", e => { if (e.target.tagName === "IMG") e.preventDefault(); });
document.addEventListener("dragstart", e => { if (e.target.tagName === "IMG") e.preventDefault(); });

/* ---------- tabs (pages) ---------- */
const pages = $$(".page").map(p => p.id);
function show() {
  const id = (location.hash || "#home").slice(1), page = pages.includes(id) ? id : "home";
  $$(".page").forEach(p => p.classList.toggle("active", p.id === page));
  $$(".links a").forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + page));
  $(".links").classList.remove("open"); window.scrollTo(0, 0); reveal();
  if (page === "home") frame.start(); else frame.stop();
  if (page === "research") sig.draw();
}
window.addEventListener("hashchange", show);
$(".burger").addEventListener("click", () => $(".links").classList.toggle("open"));

/* ---------- reveal on scroll ---------- */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .06 });
function reveal() { $$(".page.active .rv:not(.in)").forEach(n => io.observe(n)); }

/* ---------- lightbox ---------- */
const lb = $(".lb");
document.addEventListener("click", e => {
  const z = e.target.closest(".zoom");
  if (z) { e.preventDefault(); $("img", lb).src = z.dataset.full || z.src; $("p", lb).textContent = z.dataset.cap || ""; lb.classList.add("on"); }
  else if (e.target.closest(".lb")) lb.classList.remove("on");
});
document.addEventListener("keydown", e => { if (e.key === "Escape") lb.classList.remove("on"); });

function fit(cv) { const r = cv.getBoundingClientRect(), d = Math.min(window.devicePixelRatio || 1, 2); if (cv.width !== Math.round(r.width * d) || cv.height !== Math.round(r.height * d)) { cv.width = Math.round(r.width * d); cv.height = Math.round(r.height * d); } const c = cv.getContext("2d"); c.setTransform(d, 0, 0, d, 0, 0); return r; }

/* ---------- 3D frame: natural modes of a six-storey shear building, with damage ---------- */
const frame = (() => {
  const cv = $("#frame"), ctx = cv.getContext("2d"), N = 6, NX = 3, NZ = 3, B = 1.45, H = 1;
  let mode = 1, storey = 0, loss = .3, yaw = .72, pitch = .26, drag = null, raf = 0, auto = true, t0 = 0, ph = 0, last = 0;
  const healthy = CALC.shearModes(Array(N).fill(1)); let cur = healthy;
  function update() {
    cur = CALC.shearModes(Array.from({ length: N }, (_, i) => i === storey - 1 ? 1 - loss : 1));
    const rel = Math.sqrt(cur[mode - 1].lam / healthy[0].lam), ch = (Math.sqrt(cur[mode - 1].lam / healthy[mode - 1].lam) - 1) * 100;
    $("#fread").innerHTML = `<div><b>${rel.toFixed(2)} × f₁</b><span>Frequency of mode ${mode}, where f₁ is the first frequency of the healthy frame</span></div>
      <div class="${storey ? "hot" : ""}"><b>${storey ? ch.toFixed(1) + "%" : "0%"}</b><span>${storey ? "Change in this frequency caused by the damage" : "No damage yet. Pick a storey above."}</span></div>`;
    $("#loss").disabled = !storey; $("#lossv").textContent = Math.round(loss * 100) + "%";
  }
  function draw(ts) {
    const r = fit(cv), W = r.width, Hh = r.height, dt = Math.min(.05, (ts - last) / 1000 || 0); last = ts;
    if (auto) yaw += dt * .22;
    const m = cur[mode - 1], sp = (1.5 + .75 * (mode - 1)) * Math.sqrt(m.lam / healthy[mode - 1].lam); ph += dt * sp * 2;
    const amp = .5 / (1 + .5 * (mode - 1)) * Math.sin(ph), sc = Math.min(W / 6.4, Hh / 8.4), cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sn = Math.sin(pitch), D = 16;
    const P = (x, y, z) => { const X = x * cy - z * sy, Z = x * sy + z * cy, Y = y - N * H / 2, Y2 = Y * cp - Z * sn, Z2 = Y * sn + Z * cp, k = D / (D + Z2); return [W / 2 + X * sc * k, Hh / 2 - Y2 * sc * k + 4, Z2, k]; };
    const u = i => i ? amp * m.shape[i - 1] : 0, gx = ix => (ix - (NX - 1) / 2) * B, gz = iz => (iz - (NZ - 1) / 2) * B;
    const els = [];
    ctx.clearRect(0, 0, W, Hh);
    // ground with grid
    const g = 2.6, corners = [[-g, -g], [g, -g], [g, g], [-g, g]].map(q => P(q[0] * B * .9, 0, q[1] * B * .9));
    ctx.fillStyle = "rgba(11,143,156,.07)"; ctx.beginPath(); corners.forEach((p, k) => k ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "rgba(11,31,58,.07)"; ctx.lineWidth = 1;
    for (let k = -4; k <= 4; k++) { let a = P(k * .585 * B, 0, -g * B * .9), b = P(k * .585 * B, 0, g * B * .9); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); a = P(-g * B * .9, 0, k * .585 * B); b = P(g * B * .9, 0, k * .585 * B); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
    // ghost of the frame at rest
    ctx.strokeStyle = "rgba(11,31,58,.16)"; ctx.setLineDash([4, 5]);
    [[0, 0], [NX - 1, 0], [NX - 1, NZ - 1], [0, NZ - 1]].forEach(([ix, iz]) => { const a = P(gx(ix), 0, gz(iz)), b = P(gx(ix), N * H, gz(iz)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); });
    ctx.setLineDash([]);
    for (let i = 1; i <= N; i++) { // slabs and beams
      const q = [[0, 0], [NX - 1, 0], [NX - 1, NZ - 1], [0, NZ - 1]].map(([ix, iz]) => P(gx(ix) + u(i), i * H, gz(iz)));
      els.push({ z: q.reduce((s, p) => s + p[2], 0) / 4 + .01, f() { ctx.fillStyle = "rgba(11,143,156,.13)"; ctx.beginPath(); q.forEach((p, k) => k ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); ctx.fill(); } });
      const beam = (a, b) => els.push({ z: (a[2] + b[2]) / 2, f() { ctx.strokeStyle = TEAL; ctx.lineWidth = 2.4 * (a[3] + b[3]) / 2; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } });
      for (let iz = 0; iz < NZ; iz++) for (let ix = 0; ix < NX - 1; ix++) beam(P(gx(ix) + u(i), i * H, gz(iz)), P(gx(ix + 1) + u(i), i * H, gz(iz)));
      for (let ix = 0; ix < NX; ix++) for (let iz = 0; iz < NZ - 1; iz++) beam(P(gx(ix) + u(i), i * H, gz(iz)), P(gx(ix) + u(i), i * H, gz(iz + 1)));
    }
    for (let ix = 0; ix < NX; ix++) for (let iz = 0; iz < NZ; iz++) for (let i = 0; i < N; i++) { // columns bend in double curvature between floors
      const pts = []; for (let s = 0; s <= 6; s++) { const e = s / 6, h = 3 * e * e - 2 * e * e * e; pts.push(P(gx(ix) + u(i) + (u(i + 1) - u(i)) * h, (i + e) * H, gz(iz))); }
      const hot = storey && i === storey - 1, top = pts[6];
      els.push({ z: (pts[0][2] + top[2]) / 2 - .01, f() { ctx.strokeStyle = hot ? HOT : INK; ctx.lineWidth = (hot ? 3.6 : 2.9) * top[3]; ctx.lineJoin = "round"; ctx.beginPath(); pts.forEach((p, k) => k ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke();
        ctx.fillStyle = GOLD; ctx.beginPath(); ctx.arc(top[0], top[1], 3.3 * top[3], 0, 7); ctx.fill(); } });
    }
    els.sort((a, b) => b.z - a.z).forEach(e => e.f());
    if (storey) { const p = P(gx(NX - 1) + u(storey), (storey - .5) * H, gz(0)); ctx.fillStyle = HOT; ctx.font = "700 12px Inter Variable, Segoe UI, sans-serif"; ctx.textAlign = "left"; ctx.fillText("damaged storey", Math.min(p[0] + 14, W - 104), p[1]); }
    raf = requestAnimationFrame(draw);
  }
  cv.addEventListener("pointerdown", e => { drag = [e.clientX, e.clientY]; auto = false; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener("pointermove", e => { if (drag) { yaw += (e.clientX - drag[0]) * .01; pitch = Math.max(.02, Math.min(.95, pitch + (e.clientY - drag[1]) * .006)); drag = [e.clientX, e.clientY]; } });
  cv.addEventListener("pointerup", () => { drag = null; });
  const seg = (sel, key, fn) => $$(sel + " button").forEach(b => b.addEventListener("click", () => { fn(+b.dataset[key]); $$(sel + " button").forEach(x => x.classList.toggle("on", x === b)); update(); }));
  seg("#modes", "m", v => mode = v); seg("#dmg", "s", v => storey = v);
  $("#loss").addEventListener("input", e => { loss = +e.target.value / 100; update(); });
  update();
  return { start() { cancelAnimationFrame(raf); last = 0; raf = requestAnimationFrame(draw); }, stop() { cancelAnimationFrame(raf); } };
})();

/* ---------- signal demo: a real Fourier transform and band split on a made-up signal ---------- */
const sig = (() => {
  const cv = $("#sig"), ctx = cv.getContext("2d"), n = 512, fs = 64, base = [2, 5.5, 9], amp = [1, .62, .42], cols = [TEALD, GOLD, MUTED];
  function rng(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function draw() {
    const loss = +$("#sLoss").value / 100, noise = +$("#sNoise").value / 100, k = Math.sqrt(1 - loss), rnd = rng(11);
    $("#sLossv").textContent = Math.round(loss * 100) + "%"; $("#sNoisev").textContent = Math.round(noise * 100) + "%";
    const x = new Float64Array(n);
    for (let i = 0; i < n; i++) { const t = i / fs; let s = 0; base.forEach((f, j) => s += amp[j] * Math.exp(-.012 * 2 * Math.PI * f * k * t) * Math.sin(2 * Math.PI * f * k * t + j)); x[i] = s + noise * .9 * Math.sqrt(-2 * Math.log(rnd() + 1e-12)) * Math.cos(2 * Math.PI * rnd()); }
    const re = Float64Array.from(x), im = new Float64Array(n); CALC.fft(re, im);
    const n2 = 4096, wr = new Float64Array(n2), wi = new Float64Array(n2); for (let i = 0; i < n; i++) wr[i] = x[i] * (.5 - .5 * Math.cos(2 * Math.PI * i / (n - 1))); CALC.fft(wr, wi);
    const df = fs / n2, mag = Array.from({ length: n2 / 2 }, (_, i) => Math.hypot(wr[i], wi[i]) * 4 / n), lo = Math.round(.8 / df);
    const cand = []; for (let i = lo; i < n2 / 2 - 2; i++) if (mag[i] > mag[i - 1] && mag[i] >= mag[i + 1]) cand.push(i);
    cand.sort((a, b) => mag[b] - mag[a]); const pk = []; for (const c of cand) { if (pk.every(p => Math.abs(p - c) * df >= 1.2)) pk.push(c); if (pk.length === 3) break; } pk.sort((a, b) => a - b);
    const freq = pk.map(i => { const a = Math.log(mag[i - 1]), b = Math.log(mag[i]), c = Math.log(mag[i + 1]); return (i + .5 * (a - c) / (a - 2 * b + c)) * df; });
    const bin = f => Math.round(f * n / fs), edges = [3, bin((freq[0] + freq[1]) / 2), bin((freq[1] + freq[2]) / 2), n / 2];
    const parts = [0, 1, 2].map(j => { const r2 = new Float64Array(n), i2 = new Float64Array(n); for (let b = edges[j]; b < edges[j + 1]; b++) { r2[b] = re[b]; i2[b] = im[b]; r2[n - b] = re[n - b]; i2[n - b] = im[n - b]; } CALC.fft(r2, i2, true); return r2; });
    $("#sOut").innerHTML = freq.map((f, j) => `<div><b>${f.toFixed(2)} Hz</b><span>Part ${j + 1}, was ${base[j].toFixed(2)} Hz when healthy (${(Math.round((f / base[j] - 1) * 1000) / 10 || 0).toFixed(1)}%)</span></div>`).join("");
    // drawing
    const r = fit(cv), W = r.width, H = r.height, L = 14, R = W - 14, font = (w, s) => `${w} ${s}px Inter Variable, Segoe UI, sans-serif`;
    ctx.clearRect(0, 0, W, H);
    const rowsH = [.2, .26, .18, .18, .18], tops = []; let y = 0; rowsH.forEach(h => { tops.push(y); y += h * H; });
    const title = (t, i, col = INK) => { ctx.fillStyle = col; ctx.font = font(700, 12); ctx.textAlign = "left"; ctx.fillText(t, L, tops[i] + 18); };
    const wave = (arr, i, col, scale) => { const y0 = tops[i] + rowsH[i] * H * .6, a = rowsH[i] * H * .3 / scale; ctx.strokeStyle = LINE; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(L, y0); ctx.lineTo(R, y0); ctx.stroke();
      ctx.strokeStyle = col; ctx.lineWidth = 1.5; ctx.beginPath(); for (let q = 0; q < n; q++) { const px = L + q / (n - 1) * (R - L), py = y0 - arr[q] * a; q ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); };
    title("Recorded signal: everything mixed together", 0); wave(x, 0, INK, 2.2);
    title("Frequency spectrum: three clear peaks", 1);
    const sy0 = tops[1] + rowsH[1] * H - 22, sh = rowsH[1] * H - 72, fmax = 14, mmax = Math.max(...mag.slice(lo)), X = f => L + f / fmax * (R - L);
    ctx.strokeStyle = LINE; ctx.beginPath(); ctx.moveTo(L, sy0); ctx.lineTo(R, sy0); ctx.stroke();
    ctx.fillStyle = MUTED; ctx.font = font(600, 10.5); ctx.textAlign = "center"; for (let f = 0; f <= fmax; f += 2) ctx.fillText(f + (f === fmax ? " Hz" : ""), Math.min(X(f), R - 12), sy0 + 14);
    ctx.fillStyle = "rgba(11,143,156,.16)"; ctx.strokeStyle = TEAL; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(L, sy0);
    for (let i = 0; i * df <= fmax; i++) ctx.lineTo(X(i * df), sy0 - Math.min(1, mag[i] / mmax) * sh); ctx.lineTo(R, sy0); ctx.closePath(); ctx.fill(); ctx.stroke();
    freq.forEach((f, j) => { ctx.fillStyle = cols[j]; ctx.font = font(700, 11.5); ctx.textAlign = "center"; ctx.fillText(f.toFixed(2) + " Hz", X(f), sy0 - Math.min(1, mag[pk[j]] / mmax) * sh - 6);
      ctx.strokeStyle = "rgba(11,31,58,.25)"; ctx.setLineDash([3, 4]); ctx.beginPath(); ctx.moveTo(X(base[j]), sy0); ctx.lineTo(X(base[j]), sy0 - sh); ctx.stroke(); ctx.setLineDash([]); });
    parts.forEach((p, j) => { title(`Part ${j + 1}: ${freq[j].toFixed(2)} Hz`, 2 + j, cols[j]); wave(p, 2 + j, cols[j], 1.15); });
  }
  ["sLoss", "sNoise"].forEach(id => $("#" + id).addEventListener("input", draw)); window.addEventListener("resize", () => { if ($("#research").classList.contains("active")) draw(); });
  return { draw };
})();

/* ---------- structures lab ---------- */
$$("#lab-tabs button").forEach(b => b.addEventListener("click", () => {
  $$("#lab-tabs button").forEach(x => x.classList.toggle("on", x === b)); $$("#slab .tpanel").forEach(p => p.classList.toggle("on", p.dataset.p === b.dataset.t));
}));
const val = id => Math.max(0, parseFloat($("#" + id).value) || 0);
const S = { // svg pieces
  pin: (x, y) => `<path d="M${x} ${y}l-13 22h26z" fill="${GOLD}"/><line x1="${x - 22}" y1="${y + 23}" x2="${x + 22}" y2="${y + 23}" stroke="${INK}" stroke-width="2"/>`,
  roller: (x, y) => `<path d="M${x} ${y}l-12 18h24z" fill="${GOLD}"/><circle cx="${x - 6}" cy="${y + 22}" r="3.6" fill="${GOLD}"/><circle cx="${x + 6}" cy="${y + 22}" r="3.6" fill="${GOLD}"/><line x1="${x - 22}" y1="${y + 27}" x2="${x + 22}" y2="${y + 27}" stroke="${INK}" stroke-width="2"/>`,
  wall: (x, y, dir) => `<line x1="${x}" y1="${y - 30}" x2="${x}" y2="${y + 30}" stroke="${INK}" stroke-width="4"/>` + [-24, -12, 0, 12, 24].map(d => `<line x1="${x}" y1="${y + d - 4}" x2="${x + dir * 11}" y2="${y + d + 5}" stroke="${INK}" stroke-width="1.5"/>`).join(""),
  down: (x, y1, y2, col, w = 1.6) => `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2 - 2}" stroke="${col}" stroke-width="${w}"/><path d="M${x - 4.5} ${y2 - 8}L${x} ${y2}L${x + 4.5} ${y2 - 8}" fill="none" stroke="${col}" stroke-width="${w}"/>`,
  txt: (x, y, t, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.a || "middle"}" font-size="${o.s || 12.5}" font-weight="${o.w || 700}" fill="${o.c || INK}">${t}</text>`
};
function beam() {
  const sup = $("#bSup").value, load = $("#bLoad").value, L = Math.max(.5, val("bL")), w = load === "point" ? 0 : val("bw"), P = load === "udl" ? 0 : val("bP");
  const b = val("bb"), h = val("bh"), E = val("bE"), EI = E * b * h ** 3 / 12 * 1e-6, a = +$("#ba").value / 20 * L;
  $$("#slab [data-for=udl]").forEach(e => e.style.display = load === "point" ? "none" : ""); $$("#slab [data-for=point]").forEach(e => e.style.display = load === "udl" ? "none" : "");
  $("#bav").textContent = `${fmt(a, 2)} m from the left end`;
  const r = EI > 0 ? CALC.beam({ L, w, P, a, EI, sup }) : null;
  if (!r) { $("#bOut").innerHTML = `<div><b>–</b><span>Enter a section and a modulus above zero</span></div>`; return; }
  const tol = 1e-6 * Math.max(r.Msag, -r.Mhog, 1e-9); if (r.Msag < tol) r.Msag = 0; if (-r.Mhog < tol) r.Mhog = 0;
  const d = r.dmax * 1000, x0 = 70, x1 = 570, X = x => x0 + x / L * (x1 - x0), yb = 104;
  $("#bOut").innerHTML = `<div><b>${fmt(r.Msag)} kN·m</b><span>Largest sagging moment${r.Msag ? `, at ${fmt(r.xsag, 2)} m` : ""}</span></div>
    <div><b>${fmt(Math.abs(r.Mhog))} kN·m</b><span>Largest hogging moment${r.Mhog ? `, at ${fmt(r.xhog, 2)} m` : ""}</span></div>
    <div><b>${fmt(r.Vmax)} kN</b><span>Largest shear force</span></div>
    <div><b>${fmt(Math.abs(d), 2)} mm</b><span>Largest deflection, at ${fmt(r.xd, 2)} m</span></div>
    <div><b>${Math.abs(d) > 1e-9 ? "L / " + fmt(L * 1000 / Math.abs(d), 0) : "–"}</b><span>Span to deflection ratio</span></div>
    <div><b>${fmt(r.RA)} | ${fmt(r.RB)} kN</b><span>Reactions, left and right</span></div>`;
  let s = "";
  if (w) s += `<line x1="${x0}" y1="48" x2="${x1}" y2="48" stroke="${TEAL}" stroke-width="1.6"/>` + Array.from({ length: 13 }, (_, i) => S.down(x0 + i * (x1 - x0) / 12, 48, yb - 8, TEAL)).join("") + S.txt(x0 + 4, 40, `w = ${fmt(w)} kN/m`, { a: "start", c: TEALD });
  if (P) s += S.down(X(r.xa), 12, yb - 8, HOT, 2.6) + S.txt(X(r.xa) + (r.xa > L * .8 ? -10 : 10), 24, `P = ${fmt(P)} kN`, { a: r.xa > L * .8 ? "end" : "start", c: HOT });
  s += `<line x1="${x0}" y1="${yb}" x2="${x1}" y2="${yb}" stroke="${LINE}" stroke-width="2" stroke-dasharray="6 6"/>`;
  const sc = Math.abs(d) > 1e-9 ? 26 / Math.abs(r.dmax) : 0;
  s += `<polyline points="${r.x.map((x, i) => `${X(x).toFixed(1)},${(yb + r.v[i] * sc).toFixed(1)}`).join(" ")}" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`;
  s += sup === "ss" ? S.pin(x0, yb + 5) + S.roller(x1, yb + 5) : sup === "cant" ? S.wall(x0, yb, -1) : sup === "prop" ? S.wall(x0, yb, -1) + S.roller(x1, yb + 5) : S.wall(x0, yb, -1) + S.wall(x1, yb, 1);
  s += S.txt((x0 + x1) / 2, 158, `L = ${fmt(L, 2)} m`, { c: MUTED });
  const diagram = (y0, label, pts, maxAbs, col, fill, marks) => {
    const k = maxAbs ? 36 / maxAbs : 0, path = pts.map(([x, v], i) => `${i ? "L" : "M"}${X(x).toFixed(1)} ${(y0 + v * k).toFixed(1)}`).join("");
    return S.txt(x0, y0 - 60, label, { a: "start", s: 12, c: MUTED }) + `<path d="M${x0} ${y0}${path.replace("M", "L")}L${x1} ${y0}Z" fill="${fill}"/><path d="${path}" fill="none" stroke="${col}" stroke-width="2"/><line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y0}" stroke="${INK}" stroke-width="1.2"/>` +
      marks.map(([x, v, t]) => Math.abs(v) > 1e-9 ? `<circle cx="${X(x)}" cy="${y0 + v * k}" r="3.2" fill="${col}"/>` + S.txt(Math.max(x0 + 24, Math.min(x1 - 24, X(x))), y0 + v * k + (v > 0 ? 15 : -7), t, { s: 11.5, c: col }) : "").join("");
  };
  const vp = []; r.x.forEach((x, i) => { vp.push([x, -r.Vl[i]]); vp.push([x, -r.Vr[i]]); });
  const iV = r.Vr.map(Math.abs).indexOf(Math.max(...r.Vr.map(Math.abs))), iV2 = r.Vl.map(Math.abs).indexOf(Math.max(...r.Vl.map(Math.abs))), useR = Math.abs(r.Vr[iV]) >= Math.abs(r.Vl[iV2]);
  s += diagram(256, "Shear force (kN)", vp, r.Vmax, TEALD, "rgba(11,143,156,.15)", [[r.x[useR ? iV : iV2], -(useR ? r.Vr[iV] : r.Vl[iV2]), fmt(Math.abs(useR ? r.Vr[iV] : r.Vl[iV2]))]]);
  const mAbs = Math.max(r.Msag, -r.Mhog);
  s += diagram(388, "Bending moment (kN·m), drawn on the tension side", r.x.map((x, i) => [x, r.M[i]]), mAbs, "#8a5d06", "rgba(217,154,28,.2)", [[r.xsag, r.Msag, fmt(r.Msag)], [r.xhog, r.Mhog, fmt(Math.abs(r.Mhog))]]);
  $("#bSvg").innerHTML = s;
}
function column() {
  const kinds = [["pp", "Pinned, pinned", 1], ["ff", "Fixed, fixed", .5], ["fp", "Fixed, pinned", .7], ["fr", "Fixed, free", 2]], sel = $("#cEnd").value, K = kinds.find(k => k[0] === sel)[2];
  const L = val("cL"), b = val("cb"), h = val("ch"), E = val("cE"), r = CALC.euler({ L, b, h, E, K });
  $("#cOut").innerHTML = `<div><b>${fmt(r.Pcr, 0)} kN</b><span>Critical buckling load</span></div><div><b>K = ${K}</b><span>Effective length ${fmt(r.Le, 2)} m</span></div>
    <div><b>${fmt(r.slender, 0)}</b><span>Slenderness ratio, KL / r</span></div><div><b>${fmt(r.stress, 0)} MPa</b><span>Stress at buckling</span></div>`;
  $("#cSvg").innerHTML = kinds.map(([id, name, k], q) => {
    const cx = 80 + q * 160, top = 70, bot = 330, on = id === sel, col = on ? INK : "#9fb0c3", pts = Array.from({ length: 41 }, (_, i) => { const e = i / 40; return `${(cx + CALC.buckleShape(id, e) * 34).toFixed(1)},${(bot - e * (bot - top)).toFixed(1)}`; }).join(" ");
    const xt = cx + CALC.buckleShape(id, 1) * 34, base = id === "pp" ? S.pin(cx, bot + 2) : `<line x1="${cx - 24}" y1="${bot}" x2="${cx + 24}" y2="${bot}" stroke="${INK}" stroke-width="4"/>` + [-18, -6, 6, 18].map(d => `<line x1="${cx + d}" y1="${bot}" x2="${cx + d - 7}" y2="${bot + 10}" stroke="${INK}" stroke-width="1.5"/>`).join("");
    const head = id === "fr" ? "" : id === "ff" ? `<rect x="${cx - 16}" y="${top - 12}" width="32" height="12" rx="3" fill="${GOLD}"/>` : `<circle cx="${cx}" cy="${top}" r="6" fill="#fff" stroke="${GOLD}" stroke-width="3"/>`;
    return `<g opacity="${on ? 1 : .72}"><rect x="${cx - 70}" y="6" width="140" height="388" rx="14" fill="${on ? "#f1f8fa" : "transparent"}" stroke="${on ? TEAL : "transparent"}"/>
      ${S.down(xt, 22, top - (id === "fr" ? 4 : 16), HOT, 2.4)}<line x1="${cx}" y1="${top}" x2="${cx}" y2="${bot}" stroke="${LINE}" stroke-width="2" stroke-dasharray="5 5"/>
      <polyline points="${pts}" fill="none" stroke="${col}" stroke-width="6" stroke-linecap="round"/>${base}${head}${S.txt(cx, 366, name, { s: 12, c: on ? INK : MUTED })}${S.txt(cx, 384, "K = " + k, { s: 12, c: on ? TEALD : MUTED })}</g>`;
  }).join("");
}
function truss() {
  const Sp = Math.max(.5, val("tS")), H = Math.max(.1, val("tH")), P = val("tP"), r = CALC.truss({ S: Sp, H, P });
  $("#tOut").innerHTML = `<div><b>${fmt(-r.rafter)} kN</b><span>Each sloping member, compression</span></div><div><b>${fmt(r.tie)} kN</b><span>Bottom tie, tension</span></div>
    <div><b>${fmt(r.R)} kN</b><span>Reaction at each support</span></div><div><b>${fmt(r.angle)}°</b><span>Slope of the top members</span></div>`;
  const ax = 90, bx = 550, y = 280, hp = Math.max(36, Math.min(215, (bx - ax) * H / Sp)), cx = 320, cy = y - hp, C = "#8a5d06";
  $("#tSvg").innerHTML = `<line x1="${ax}" y1="${y}" x2="${cx}" y2="${cy}" stroke="${C}" stroke-width="7" stroke-linecap="round"/><line x1="${cx}" y1="${cy}" x2="${bx}" y2="${y}" stroke="${C}" stroke-width="7" stroke-linecap="round"/>
    <line x1="${ax}" y1="${y}" x2="${bx}" y2="${y}" stroke="${TEAL}" stroke-width="7" stroke-linecap="round"/>${S.pin(ax, y + 8)}${S.roller(bx, y + 8)}
    ${[[ax, y], [bx, y], [cx, cy]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="7" fill="#fff" stroke="${INK}" stroke-width="3"/>`).join("")}
    ${S.down(cx, cy - 52, cy - 9, HOT, 2.6)}${S.txt(cx + 12, cy - 38, `P = ${fmt(P)} kN`, { a: "start", c: HOT })}
    ${S.txt((ax + cx) / 2 - 16, (y + cy) / 2 - 8, `${fmt(-r.rafter)} kN (C)`, { a: "end", c: C })}${S.txt((bx + cx) / 2 + 16, (y + cy) / 2 - 8, `${fmt(-r.rafter)} kN (C)`, { a: "start", c: C })}
    ${S.txt(cx, y - 12, `${fmt(r.tie)} kN (T)`, { c: TEALD })}${S.txt(ax, y + 56, `${fmt(r.R)} kN ↑`, { c: MUTED })}${S.txt(bx, y + 56, `${fmt(r.R)} kN ↑`, { c: MUTED })}
    ${S.txt(cx, 348, `Span ${fmt(Sp, 2)} m, height ${fmt(H, 2)} m. C = compression, T = tension.`, { s: 12, c: MUTED, w: 600 })}`;
}
$$("#slab [data-p=beam] input, #slab [data-p=beam] select").forEach(i => i.addEventListener("input", beam));
$$("#slab [data-p=column] input, #slab [data-p=column] select").forEach(i => i.addEventListener("input", column));
$$("#slab [data-p=truss] input").forEach(i => i.addEventListener("input", truss));
beam(); column(); truss();

show();
