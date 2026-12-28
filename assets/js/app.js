const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const chips = (a, cls = "") => `<div class="chips">${a.map(t => `<span class="chip ${cls}">${t}</span>`).join("")}</div>`;
const pic = (name, cap, dir = IMG) => `<img class="zoom" loading="lazy" src="${dir}${name}.jpg" alt="${cap}" data-cap="${cap}">`;
const fmt = (x, n = 1) => isFinite(x) ? x.toLocaleString("en", { maximumFractionDigits: n, minimumFractionDigits: 0 }) : "–";
const INK = "#0b1f3a", TEAL = "#0b8f9c", TEALD = "#087480", GOLD = "#d99a1c", MUTED = "#566579", LINE = "#c9d3df", HOT = "#c2410c";

/* ---------- illustration drawn by code (made for this site) ---------- */
const GFX = {
  bridge() {
    const wave = (x0, w, y, f, ph) => `<polyline fill="none" stroke="${TEAL}" stroke-width="2" points="${Array.from({ length: 90 }, (_, i) => { const t = i / 89; return `${(x0 + t * w).toFixed(1)},${(y - 15 * Math.sin(t * f + ph) * Math.exp(-1.4 * t) - 5 * Math.sin(t * f * 2.7)).toFixed(1)}`; }).join(" ")}"/>`;
    const sx = [190, 293, 396, 499, 602, 705, 808, 910];
    return `<svg viewBox="0 0 1100 300" role="img" aria-label="A three-span bridge with vibration sensors">
      <path d="M0 262H140L170 232H240L330 286H770L860 232H930L960 262H1100" fill="none" stroke="${LINE}" stroke-width="3"/>
      <path d="M330 286H770" stroke="#9fd8de" stroke-width="5" stroke-linecap="round"/>
      <rect x="150" y="150" width="800" height="18" rx="3" fill="${INK}"/>
      <path d="M150 168h46l-14 62h-32zM950 168h-46l14 62h32z" fill="#33475f"/>
      <rect x="402" y="168" width="16" height="116" fill="#33475f"/><rect x="682" y="168" width="16" height="116" fill="#33475f"/>
      ${sx.map(x => `<line x1="${x}" y1="150" x2="${x}" y2="112" stroke="${GOLD}" stroke-width="1.5" stroke-dasharray="4 4"/><circle cx="${x}" cy="150" r="6.5" fill="${GOLD}" stroke="#fff" stroke-width="2"/>`).join("")}
      ${wave(160, 250, 78, 46, 0)}${wave(440, 250, 78, 60, 1)}${wave(720, 250, 78, 38, 2)}
      <text x="160" y="36" font-size="21" font-weight="700" fill="#0b1f3a">Vibration signals from the sensors</text>
      <text x="550" y="212" text-anchor="middle" font-size="19" font-weight="600" fill="#566579">Sensors along the bridge deck</text>
    </svg>`;
  }
};

/* ---------- render content from data.js ---------- */
const ratio = n => RATIO[n] || 1.4;
function strip(imgs) {
  const it = imgs.map(i => ({ n: i[0], c: i[1], d: i[2] === "cert" ? CERT : IMG, r: ratio(i[0]) })), sum = a => a.reduce((t, x) => t + x.r, 0), W = 1116, CAP = 350;
  let rows = [it];
  if (it.length > 3 && (W - 10 * (it.length - 1)) / sum(it) < 230) {
    let best = 1, bd = 1e9; for (let k = 1; k < it.length; k++) { const d = Math.abs(sum(it.slice(0, k)) - sum(it.slice(k))); if (d < bd) { bd = d; best = k; } }
    rows = [it.slice(0, best), it.slice(best)];
  }
  return `<div class="strip">${rows.map(r => `<div class="srow" style="max-width:${Math.round(sum(r) * CAP + (r.length - 1) * 10)}px">${r.map(x => `<figure style="--r:${x.r}">${pic(x.n, x.c, x.d)}<figcaption>${x.c}</figcaption></figure>`).join("")}</div>`).join("")}</div>`;
}
function media(d) {
  if (d.gfx) return `<div class="strip"><figure class="gfxb">${GFX[d.gfx]()}<figcaption>${d.gfxCap}</figcaption></figure></div>`;
  return d.imgs && d.imgs.length ? strip(d.imgs) : "";
}
function rowCard(d, i, head) {
  return `<article class="card rowx rv">
    <div class="rx-top"><div class="rx-head">${head}</div>
      <div class="rx-body"><ul class="clean">${d.points.map(p => `<li>${p}</li>`).join("")}</ul>
        <div style="margin-top:16px">${chips(d.tags, "teal")}</div>
        ${d.cert ? `<a class="more zoom" style="margin-top:14px" data-full="${CERT}${d.cert}.jpg" data-cap="${d.title}" href="${CERT}${d.cert}.jpg">${d.certLabel || "View certificate"}</a>` : ""}
      </div></div>${media(d)}</article>`;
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
$("#gallery-list").innerHTML = GALLERY.map(g => `<figure style="--r:${ratio(g[0])}">${pic(g[0], g[1])}<figcaption>${g[1]}</figcaption></figure>`).join("");
/* photos and certificates: no dragging and no right-click save (a deterrent only) */
document.addEventListener("contextmenu", e => { if (e.target.tagName === "IMG") e.preventDefault(); });
document.addEventListener("dragstart", e => { if (e.target.tagName === "IMG") e.preventDefault(); });

/* ---------- tabs (pages) ---------- */
const pages = $$(".page").map(p => p.id);
function show() {
  const id = (location.hash || "#home").slice(1), page = pages.includes(id) ? id : "home";
  $$(".page").forEach(p => p.classList.toggle("active", p.id === page));
  $$(".links a").forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + page));
  $(".links").classList.remove("open"); window.scrollTo({ top: 0, behavior: "auto" }); reveal();
  if (page === "home") frame.start(); else frame.stop();
  if (page === "research") sig.draw();
}
window.addEventListener("hashchange", show);
$(".burger").addEventListener("click", () => $(".links").classList.toggle("open"));

/* ---------- reveal on scroll ---------- */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .06 });
function reveal() { $$(".page.active .rv:not(.in)").forEach(n => io.observe(n)); }
$$(".grid, .stats, .journey, .miles").forEach(g => [...g.children].forEach((c, i) => { if (c.classList.contains("rv")) c.style.transitionDelay = Math.min(i, 5) * 70 + "ms"; }));
const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const cio = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; cio.unobserve(e.target);
  const el = e.target, end = +el.dataset.count, dec = +(el.dataset.dec || 0), t0 = performance.now();
  if (still) return;
  const tick = t => { const k = Math.min(1, (t - t0) / 1100), v = end * (1 - Math.pow(1 - k, 3)); el.textContent = v.toFixed(dec); if (k < 1) requestAnimationFrame(tick); else el.textContent = end.toFixed(dec); };
  requestAnimationFrame(tick);
}), { threshold: .6 });
$$("[data-count]").forEach(n => cio.observe(n));
const bar = $(".progress"), topBtn = $(".totop");
window.addEventListener("scroll", () => { const h = document.documentElement, m = h.scrollHeight - h.clientHeight; bar.style.transform = `scaleX(${m > 0 ? h.scrollTop / m : 0})`; topBtn.classList.toggle("on", h.scrollTop > 700); }, { passive: true });
topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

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
    $("#fread").innerHTML = `<div><b>${rel.toFixed(2)} × f₁</b><span>Frequency of mode ${mode}. Here f₁ is the frequency of mode 1 in the undamaged building.</span></div>
      <div class="${storey ? "hot" : ""}"><b>${storey ? ch.toFixed(1) + "%" : "0%"}</b><span>${storey ? "Drop in this frequency caused by the damage" : "No damage yet. Choose a damaged storey above."}</span></div>`;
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
    for (let i = 0; i < n; i++) { const t = i / fs; let s = 0; base.forEach((f, j) => s += amp[j] * Math.exp(-.16 * t) * Math.sin(2 * Math.PI * f * k * t + j)); x[i] = s + noise * .9 * Math.sqrt(-2 * Math.log(rnd() + 1e-12)) * Math.cos(2 * Math.PI * rnd()); }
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
  const mat = +$("#bMat").value; $("#bEf").style.display = mat ? "none" : ""; if (mat) $("#bE").value = mat;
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
    <div class="${Math.abs(d) > L * 4 ? "hot" : ""}"><b>${Math.abs(d) > 1e-9 ? "L / " + fmt(L * 1000 / Math.abs(d), 0) : "–"}</b><span>${Math.abs(d) > L * 4 ? "Deflection is more than the common limit of L / 250" : "Span to deflection ratio, within the common limit of L / 250"}</span></div>
    <div><b>${fmt(r.RA)} | ${fmt(r.RB)} kN</b><span>Reactions, left and right</span></div>`;
  let s = "";
  if (w) s += `<line x1="${x0}" y1="48" x2="${x1}" y2="48" stroke="${TEAL}" stroke-width="1.6"/>` + Array.from({ length: 13 }, (_, i) => S.down(x0 + i * (x1 - x0) / 12, 48, yb - 8, TEAL)).join("") + S.txt(x0 + 4, 40, `w = ${fmt(w)} kN/m`, { a: "start", c: TEALD });
  if (P) s += S.down(X(r.xa), 12, yb - 8, HOT, 2.6) + S.txt(X(r.xa) + (r.xa > L * .8 ? -10 : 10), 24, `P = ${fmt(P)} kN`, { a: r.xa > L * .8 ? "end" : "start", c: HOT });
  s += `<line x1="${x0}" y1="${yb}" x2="${x1}" y2="${yb}" stroke="${LINE}" stroke-width="2" stroke-dasharray="6 6"/>`;
  const sc = Math.abs(d) > 1e-9 ? 26 / Math.abs(r.dmax) : 0;
  s += `<polyline points="${r.x.map((x, i) => `${X(x).toFixed(1)},${(yb + r.v[i] * sc).toFixed(1)}`).join(" ")}" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`;
  s += sup === "ss" ? S.pin(x0, yb + 5) + S.roller(x1, yb + 5) : sup === "cant" ? S.wall(x0, yb, -1) : sup === "prop" ? S.wall(x0, yb, -1) + S.roller(x1, yb + 5) : S.wall(x0, yb, -1) + S.wall(x1, yb, 1);
  s += S.txt((x0 + x1) / 2, 160, `L = ${fmt(L, 2)} m`, { c: MUTED });
  if (Math.abs(r.RA) > 1e-9) s += S.txt(x0 - 6, 160, `↑ ${fmt(r.RA)} kN`, { a: "start", s: 12, c: TEALD });
  if (Math.abs(r.RB) > 1e-9) s += S.txt(x1 + 6, 160, `↑ ${fmt(r.RB)} kN`, { a: "end", s: 12, c: TEALD });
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
  const type = $("#tType").value, n = +$("#tN").value, L = Math.max(1, val("tS")), H = Math.max(.2, val("tH")), P = val("tP"), load = $("#tLoad").value;
  const r = CALC.trussFE({ type, n, L, H, P, load }); if (!r) return;
  const big = Math.max(r.maxT, -r.maxC, 1e-9), mT = r.mem.find(m => m.N === r.maxT), mC = r.mem.find(m => m.N === r.maxC), nm = { bottom: "bottom chord", top: "top chord", web: "web member" };
  $("#tOut").innerHTML = `<div><b>${fmt(r.maxT)} kN</b><span>Largest tension${r.maxT ? ", in a " + nm[mT.kind] : ""}</span></div><div><b>${fmt(-r.maxC)} kN</b><span>Largest compression${r.maxC ? ", in a " + nm[mC.kind] : ""}</span></div>
    <div><b>${fmt(r.RA)} | ${fmt(r.RB)} kN</b><span>Reactions, left and right</span></div><div><b>${r.mem.length} | ${r.nodes.length}</b><span>Members and joints</span></div>`;
  const x0 = 50, x1 = 590, yb = 262, hp = Math.max(60, Math.min(175, (x1 - x0) * H / L)), X = x => x0 + x / L * (x1 - x0), Y = y => yb - y / H * hp, C = "#b45309", Z = "#9fb0c3";
  let s = r.mem.map(m => { const a = r.nodes[m.i], b = r.nodes[m.j], col = m.N > 0 ? TEAL : m.N < 0 ? C : Z;
    return `<line x1="${X(a[0])}" y1="${Y(a[1])}" x2="${X(b[0])}" y2="${Y(b[1])}" stroke="${col}" stroke-width="${(2 + 5 * Math.abs(m.N) / big).toFixed(1)}" stroke-linecap="round" ${m.N ? "" : 'stroke-dasharray="5 5"'}/>`; }).join("");
  s += r.mem.map(m => { if (n > 6 && m.kind === "web") return ""; const a = r.nodes[m.i], b = r.nodes[m.j], mx = (X(a[0]) + X(b[0])) / 2, my = (Y(a[1]) + Y(b[1])) / 2, dy = m.kind === "bottom" ? 15 : m.kind === "top" ? -7 : 4, t = fmt(Math.abs(m.N), 0);
    return `<text x="${mx}" y="${my + dy}" text-anchor="middle" font-size="${n > 6 ? 9.5 : 11}" font-weight="700" fill="${m.N > 0 ? TEALD : m.N < 0 ? C : MUTED}" stroke="#fff" stroke-width="3" paint-order="stroke">${t}</text>`; }).join("");
  s += r.nodes.map(q => `<circle cx="${X(q[0])}" cy="${Y(q[1])}" r="4.5" fill="#fff" stroke="${INK}" stroke-width="2"/>`).join("");
  s += r.loaded.map(i => S.down(X(r.nodes[i][0]), yb + 8, yb + 40, HOT, 2.2)).join("") + S.pin(x0, yb + 6) + S.roller(x1, yb + 6);
  s += S.txt(320, 326, `${fmt(P)} kN at ${load === "all" ? "every bottom joint" : "midspan"}. Forces in kN:`, { a: "end", s: 11.5, c: MUTED, w: 600 }) + `<line x1="330" y1="322" x2="356" y2="322" stroke="${TEAL}" stroke-width="5"/>` + S.txt(362, 326, "tension", { a: "start", s: 11.5, c: TEALD }) + `<line x1="420" y1="322" x2="446" y2="322" stroke="${C}" stroke-width="5"/>` + S.txt(452, 326, "compression", { a: "start", s: 11.5, c: C });
  $("#tSvg").innerHTML = s;
}
function rc() {
  const b = val("rb"), h = val("rh"), d = h - val("rcv"), fc = +$("#rfc").value, fy = +$("#rfy").value, Mu = val("rM"), db = +$("#rdb").value, ab = Math.PI * db * db / 4, svg = $("#rSvg");
  const des = b > 0 && d > 0 ? CALC.rcDesign({ b, d, fc, fy, Mu }) : { ok: false };
  if (!des.ok) { $("#rOut").innerHTML = `<div class="hot" style="grid-column:1/-1"><b>Section too small</b><span>This moment is more than the section can carry with tension steel alone. Increase the width or the depth.</span></div>`; svg.innerHTML = ""; return; }
  const n = Math.max(2, Math.ceil(des.As / ab - 1e-9)), As = n * ab, ck = CALC.rcCheck({ b, d, fc, fy, As }), clear = (b - 100 - n * db) / (n - 1), fits = clear >= Math.max(25, db), okM = ck.phiMn >= Mu - 1e-9;
  $("#rOut").innerHTML = `<div><b>${fmt(des.AsReq, 0)} mm²</b><span>Steel required for the moment</span></div>
    <div><b>${fmt(des.AsMin, 0)} mm²</b><span>Minimum steel${des.AsMin > des.AsReq ? ", which governs here" : ""}</span></div>
    <div class="${fits ? "" : "hot"}"><b>${n} Ø${db}</b><span>${fmt(As, 0)} mm² provided. ${fits ? `Clear spacing ${fmt(clear, 0)} mm` : "These bars do not fit in one layer"}</span></div>
    <div class="${okM ? "" : "hot"}"><b>${fmt(ck.phiMn)} kN·m</b><span>Design strength φMn, ${fmt(Mu / ck.phiMn * 100, 0)}% used</span></div>
    <div class="${ck.et >= .005 ? "" : "hot"}"><b>εt = ${ck.et.toFixed(4)}</b><span>${ck.et >= .005 ? "Tension-controlled, φ = 0.90" : ck.et >= .004 ? "Transition zone, φ = " + ck.phi.toFixed(2) : "Below 0.004, not allowed for a beam"}</span></div>
    <div><b>a = ${fmt(ck.a)} mm</b><span>Stress block depth. Neutral axis at c = ${fmt(ck.c)} mm</span></div>`;
  const k = Math.min(190 / b, 280 / h), bw = b * k, hh = h * k, x0 = 36 + (190 - bw) / 2, y0 = 52, yd = y0 + d * k, ya = y0 + ck.a * k, yc = y0 + ck.c * k, rb = Math.max(3.5, db * k / 2);
  let s = S.txt(x0 + bw / 2, 24, "Section", { c: MUTED, s: 12 }) + `<rect x="${x0}" y="${y0}" width="${bw}" height="${hh}" fill="#eef3f8" stroke="${INK}" stroke-width="2"/><rect x="${x0}" y="${y0}" width="${bw}" height="${ck.a * k}" fill="rgba(11,143,156,.28)"/>
    <line x1="${x0 - 8}" y1="${yc}" x2="${x0 + bw + 8}" y2="${yc}" stroke="${INK}" stroke-dasharray="5 4"/>`;
  for (let i = 0; i < n; i++) s += `<circle cx="${x0 + (n > 1 ? 50 * k + rb + i * (bw - 100 * k - 2 * rb) / (n - 1) : bw / 2)}" cy="${yd}" r="${rb}" fill="${HOT}"/>`;
  s += S.txt(x0 + bw / 2, y0 + hh + 18, `b = ${fmt(b, 0)} mm`, { s: 11.5, c: MUTED }) + S.txt(x0 + bw / 2, y0 + hh + 34, `h = ${fmt(h, 0)} mm, d = ${fmt(d, 0)} mm`, { s: 11.5, c: MUTED });
  const xs = 330, sc = Math.min(60 / .003, 105 / ck.et);
  s += S.txt(xs + 20, 24, "Strain", { c: MUTED, s: 12 }) + `<line x1="${xs}" y1="${y0}" x2="${xs}" y2="${yd}" stroke="${INK}" stroke-width="1.5"/><path d="M${xs} ${y0}H${xs - .003 * sc}L${xs + ck.et * sc} ${yd}H${xs}" fill="rgba(217,154,28,.2)" stroke="#8a5d06" stroke-width="1.8"/>
    <line x1="${xs - 70}" y1="${yc}" x2="${xs + 20}" y2="${yc}" stroke="${INK}" stroke-dasharray="5 4"/>` + S.txt(xs - 74, yc + 4, "N.A.", { a: "end", s: 11, c: MUTED }) + S.txt(xs - .003 * sc / 2, y0 - 7, "0.003", { s: 11.5, c: "#8a5d06" }) + S.txt(xs + ck.et * sc / 2, yd + 16, ck.et.toFixed(4), { s: 11.5, c: "#8a5d06" });
  const xf = 478, C = .85 * fc * ck.a * b / 1000, yC = y0 + ck.a * k / 2;
  s += S.txt(xf + 60, 24, "Forces", { c: MUTED, s: 12 }) + `<line x1="${xf}" y1="${y0}" x2="${xf}" y2="${yd}" stroke="${INK}" stroke-width="1.5"/><rect x="${xf}" y="${y0}" width="46" height="${ck.a * k}" fill="rgba(11,143,156,.28)" stroke="${TEALD}"/>
    <path d="M${xf + 112} ${yC}H${xf + 54}m9 -5l-9 5 9 5" fill="none" stroke="${TEALD}" stroke-width="2.4"/><path d="M${xf} ${yd}H${xf + 62}m-9 -5l9 5 -9 5" fill="none" stroke="${HOT}" stroke-width="2.4"/>
    <path d="M${xf + 132} ${yC}V${yd}m-5 -${yd - yC}h10m-10 ${yd - yC}h10" fill="none" stroke="${MUTED}" stroke-width="1.2"/>`
    + S.txt(xf + 56, yC - 10, `C = ${fmt(C, 0)} kN`, { a: "start", s: 11.5, c: TEALD }) + S.txt(xf + 4, yd + 18, `T = ${fmt(As * fy / 1000, 0)} kN`, { a: "start", s: 11.5, c: HOT }) + S.txt(xf + 126, (yC + yd) / 2 + 4, `${fmt(d - ck.a / 2, 0)} mm`, { a: "end", s: 11, c: MUTED });
  svg.innerHTML = s;
}
function sdof() {
  const m = Math.max(.01, val("vm")), k = Math.max(.001, val("vk")), z = Math.min(.95, Math.max(0, val("vz") / 100)), f = val("vf"), r = CALC.sdof({ m, k, zeta: z }), rr = f / r.fn, daf = CALC.daf(rr, z);
  $("#vOut").innerHTML = `<div><b>${r.fn.toFixed(2)} Hz</b><span>Natural frequency</span></div><div><b>${r.T.toFixed(3)} s</b><span>Natural period</span></div>
    <div class="${daf > 3 ? "hot" : ""}"><b>${isFinite(daf) ? daf.toFixed(2) : "∞"}</b><span>Dynamic amplification at ${fmt(f, 2)} Hz (ratio ${rr.toFixed(2)})</span></div><div><b>${isFinite(r.half) ? r.half.toFixed(1) : "–"}</b><span>Cycles for the amplitude to halve</span></div>`;
  const x0 = 56, x1 = 606, tm = 10 * r.T, ya = 100, A = 58, pts = [], e1 = [], e2 = [];
  for (let i = 0; i <= 400; i++) { const t = i / 400 * tm, e = Math.exp(-z * r.wn * t), u = e * (Math.cos(r.wd * t) + (z < 1 ? z / Math.sqrt(1 - z * z) : 0) * Math.sin(r.wd * t)), x = x0 + i / 400 * (x1 - x0); pts.push(`${x.toFixed(1)},${(ya - u * A).toFixed(1)}`); e1.push(`${x.toFixed(1)},${(ya - e * A).toFixed(1)}`); e2.push(`${x.toFixed(1)},${(ya + e * A).toFixed(1)}`); }
  let s = S.txt(x0, 22, "Free vibration after a push: displacement ÷ initial displacement", { a: "start", s: 12, c: MUTED }) + `<line x1="${x0}" y1="${ya}" x2="${x1}" y2="${ya}" stroke="${LINE}"/><polyline points="${e1.join(" ")}" fill="none" stroke="${GOLD}" stroke-dasharray="5 4"/><polyline points="${e2.join(" ")}" fill="none" stroke="${GOLD}" stroke-dasharray="5 4"/><polyline points="${pts.join(" ")}" fill="none" stroke="${INK}" stroke-width="2"/>`;
  [0, .5, 1].forEach(q => s += S.txt(x0 + q * (x1 - x0), 180, (q * tm).toFixed(2) + (q === 1 ? " s" : ""), { a: q === 1 ? "end" : q ? "middle" : "start", s: 11, c: MUTED, w: 600 }));
  const yb = 386, hh = 150, peak = z > 0 ? 1 / (2 * z * Math.sqrt(1 - z * z)) : 99, ym = Math.min(12, Math.max(3, Math.ceil(peak * 1.15))), XX = q => x0 + q / 3 * (x1 - x0), YY = v => yb - Math.min(v, ym) / ym * hh, c2 = [];
  for (let i = 0; i <= 300; i++) { const q = i / 100; c2.push(`${XX(q).toFixed(1)},${YY(CALC.daf(q, z)).toFixed(1)}`); }
  s += S.txt(x0, 222, "Dynamic amplification against forcing frequency ÷ natural frequency", { a: "start", s: 12, c: MUTED }) + `<line x1="${x0}" y1="${yb}" x2="${x1}" y2="${yb}" stroke="${INK}" stroke-width="1.2"/><line x1="${x0}" y1="${YY(1)}" x2="${x1}" y2="${YY(1)}" stroke="${LINE}" stroke-dasharray="4 4"/><line x1="${XX(1)}" y1="${yb}" x2="${XX(1)}" y2="${yb - hh}" stroke="${LINE}" stroke-dasharray="4 4"/>
    <path d="M${x0} ${yb}L${c2.join("L")}L${x1} ${yb}Z" fill="rgba(11,143,156,.14)"/><polyline points="${c2.join(" ")}" fill="none" stroke="${TEALD}" stroke-width="2"/>`;
  [0, 1, 2, 3].forEach(q => s += S.txt(XX(q), yb + 16, q, { s: 11, c: MUTED, w: 600, a: q === 3 ? "end" : q ? "middle" : "start" }));
  s += S.txt(x0 - 8, YY(1) + 4, "1", { a: "end", s: 11, c: MUTED, w: 600 }) + S.txt(x0 - 8, yb - hh + 4, ym, { a: "end", s: 11, c: MUTED, w: 600 });
  if (rr <= 3) s += `<circle cx="${XX(rr)}" cy="${YY(daf)}" r="5.5" fill="${HOT}" stroke="#fff" stroke-width="2"/>` + S.txt(Math.max(x0 + 40, Math.min(x1 - 40, XX(rr))), YY(daf) - 11, isFinite(daf) ? daf.toFixed(2) : "∞", { c: HOT, s: 12 });
  $("#vSvg").innerHTML = s;
}
$$("#slab [data-p=beam] input, #slab [data-p=beam] select").forEach(i => i.addEventListener("input", beam));
$$("#slab [data-p=column] input, #slab [data-p=column] select").forEach(i => i.addEventListener("input", column));
[["truss", truss], ["rc", rc], ["sdof", sdof]].forEach(([p, fn]) => $$(`#slab [data-p=${p}] input, #slab [data-p=${p}] select`).forEach(i => i.addEventListener("input", fn)));
beam(); column(); truss(); rc(); sdof();

show();
